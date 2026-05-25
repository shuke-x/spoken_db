import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'student@speakup.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '8dN0lLQCd4bMjAwKmXg_RBuWJc9BMEJY' })
  @IsString()
  @MinLength(16)
  @MaxLength(512)
  password: string;

  @ApiProperty({ required: false, example: 'Alice' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  nickname?: string;

  @ApiProperty({ example: '482913', description: '邮箱验证码' })
  @IsString()
  @Matches(/^\d{6}$/)
  code: string;

  @ApiProperty({
    example: '8edcf8f9-0b3e-4f61-9d71-58e4b86ac5c7',
    description: '客户端每次注册请求随机生成的 UUID,用于防重放',
  })
  @IsUUID('4')
  nonce: string;

  @ApiProperty({
    example: 'f1d2d2f924e986ac86fdf7b36c94bcdf',
    description: 'md5(email:encryptedPassword:nickname:nonce:AUTH_SIGNATURE_SECRET)',
  })
  @IsString()
  @Matches(/^[a-f0-9]{32}$/i)
  signature: string;
}

export class RegisterCodeDto {
  @ApiProperty({ example: 'student@speakup.com' })
  @IsEmail()
  email: string;
}

export class LoginDto {
  @ApiProperty({ example: 'student@speakup.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '8dN0lLQCd4bMjAwKmXg_RBuWJc9BMEJY' })
  @IsString()
  @MinLength(16)
  @MaxLength(512)
  password: string;

  @ApiProperty({
    example: '8edcf8f9-0b3e-4f61-9d71-58e4b86ac5c7',
    description: '客户端每次登录请求随机生成的 UUID,用于防重放',
  })
  @IsUUID('4')
  nonce: string;

  @ApiProperty({
    example: 'f1d2d2f924e986ac86fdf7b36c94bcdf',
    description: 'md5(email:encryptedPassword::nonce:AUTH_SIGNATURE_SECRET)',
  })
  @IsString()
  @Matches(/^[a-f0-9]{32}$/i)
  signature: string;
}
