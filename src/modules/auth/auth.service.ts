import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import {
  createAuthSignature,
  isSameSignature,
} from './register-signature.util';
import { decryptPassword } from './password-crypto.util';

const AUTH_NONCE_TTL_MS = 5 * 60 * 1000;
const REGISTER_CODE_TTL_MS = 10 * 60 * 1000;
const REGISTER_CODE_COOLDOWN_MS = 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  async sendRegisterCode(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await this.users.findByEmailWithPassword(normalizedEmail);
    if (existing) {
      throw new ConflictException('Email 已被注册');
    }

    const cooldownKey = this.registerCodeCooldownKey(normalizedEmail);
    if (await this.cache.get(cooldownKey)) {
      throw new BadRequestException('验证码发送太频繁,请稍后再试');
    }

    const code = this.createRegisterCode();
    await this.cache.set(this.registerCodeKey(normalizedEmail), code, REGISTER_CODE_TTL_MS);
    await this.cache.set(cooldownKey, '1', REGISTER_CODE_COOLDOWN_MS);
    await this.deliverRegisterCode(normalizedEmail, code);

    const devCode = this.isEmailDevMode ? code : undefined;
    return { sent: true, expiresIn: REGISTER_CODE_TTL_MS / 1000, devCode };
  }

  async register(dto: RegisterDto) {
    await this.verifyAuthSignature('register', dto);
    await this.verifyRegisterCode(dto.email, dto.code);
    const password = this.decryptRequestPassword(dto.password, dto.nonce);
    this.assertPlainPassword(password);
    const user = await this.users.create(dto.email, dto.username, password, dto.nickname);
    return this.issueTokens(user.id, user.email, user.role);
  }

  async login(dto: LoginDto) {
    await this.verifyAuthSignature('login', dto);
    const password = this.decryptRequestPassword(dto.password, dto.nonce);
    const user = await this.users.findByIdentifierWithPassword(dto.identifier);
    if (!user) throw new UnauthorizedException('账号或密码错误');

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('账号或密码错误');

    return this.issueTokens(user.id, user.email, user.role);
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwt.verifyAsync(refreshToken, {
        secret: this.config.get('JWT_REFRESH_SECRET'),
      });
      return this.issueTokens(payload.userId, payload.email, payload.role);
    } catch {
      throw new UnauthorizedException('Refresh token 无效');
    }
  }

  private async issueTokens(userId: string, email: string, role: string) {
    const payload = { userId, email, role };
    const accessToken = await this.jwt.signAsync(payload);
    const refreshToken = await this.jwt.signAsync(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN'),
    });
    return { accessToken, refreshToken, user: { userId, email, role } };
  }

  private async verifyAuthSignature(
    scope: 'login' | 'register',
    dto: LoginDto | RegisterDto,
  ): Promise<void> {
    const nonceKey = `auth:${scope}:nonce:${dto.nonce}`;
    const usedNonce = await this.cache.get(nonceKey);
    if (usedNonce) {
      throw new BadRequestException('请求已过期或已被使用');
    }

    const expected = createAuthSignature(dto, this.authSignatureSecret);
    if (!isSameSignature(dto.signature, expected)) {
      throw new UnauthorizedException('请求签名无效');
    }

    await this.cache.set(nonceKey, '1', AUTH_NONCE_TTL_MS);
  }

  private async verifyRegisterCode(email: string, code: string): Promise<void> {
    const normalizedEmail = email.trim().toLowerCase();
    const key = this.registerCodeKey(normalizedEmail);
    const cachedCode = await this.cache.get<string>(key);
    if (!cachedCode || cachedCode !== code) {
      throw new BadRequestException('邮箱验证码错误或已过期');
    }

    await this.cache.del(key);
  }

  private registerCodeKey(email: string): string {
    return `auth:register:code:${email}`;
  }

  private registerCodeCooldownKey(email: string): string {
    return `auth:register:code-cooldown:${email}`;
  }

  private createRegisterCode(): string {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  private async deliverRegisterCode(email: string, code: string): Promise<void> {
    const resendApiKey = this.config.get<string>('RESEND_API_KEY');
    const from =
      this.config.get<string>('AUTH_EMAIL_FROM') ||
      'SpeakUp <onboarding@resend.dev>';

    if (!resendApiKey) {
      if (this.isEmailDevMode) {
        console.log(`[auth] register code for ${email}: ${code}`);
        return;
      }
      throw new BadRequestException('邮件服务未配置');
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: email,
        subject: 'SpeakUp 注册验证码',
        html: `<p>你的 SpeakUp 注册验证码是:</p><p style="font-size:24px;font-weight:700;letter-spacing:4px">${code}</p><p>验证码 10 分钟内有效。</p>`,
      }),
    });

    if (!response.ok) {
      throw new BadRequestException('验证码邮件发送失败');
    }
  }

  private get isEmailDevMode(): boolean {
    return (
      this.config.get<string>('AUTH_EMAIL_DEV_MODE') === 'true' ||
      this.config.get<string>('NODE_ENV') !== 'production'
    );
  }

  private get authSignatureSecret(): string {
    return (
      this.config.get<string>('AUTH_SIGNATURE_SECRET') ||
      this.config.get<string>('REGISTER_SIGNATURE_SECRET') ||
      this.config.get<string>('JWT_SECRET') ||
      ''
    );
  }

  private get authPasswordSecret(): string {
    return (
      this.config.get<string>('AUTH_PASSWORD_SECRET') ||
      this.authSignatureSecret
    );
  }

  private decryptRequestPassword(encryptedPassword: string, nonce: string): string {
    try {
      return decryptPassword(encryptedPassword, nonce, this.authPasswordSecret);
    } catch {
      throw new UnauthorizedException('密码加密数据无效');
    }
  }

  private assertPlainPassword(password: string): void {
    if (password.length < 8 || password.length > 64) {
      throw new BadRequestException('密码长度必须在 8 到 64 位之间');
    }
  }
}
