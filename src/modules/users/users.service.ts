import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, EnglishLevel, LearningGoal } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(email: string, password: string, nickname?: string): Promise<User> {
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException('Email 已被注册');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({
      email,
      passwordHash,
      nickname: nickname ?? email.split('@')[0],
    });
    return this.userRepo.save(user);
  }

  /** 包含密码字段的查询(用于登录验证) */
  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepo
      .createQueryBuilder('u')
      .addSelect('u.passwordHash')
      .where('u.email = :email', { email })
      .getOne();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('用户不存在');
    return user;
  }

  async updateLevel(id: string, level: EnglishLevel): Promise<User> {
    await this.userRepo.update(id, { englishLevel: level });
    return this.findById(id);
  }

  async updateLearningGoal(
    id: string,
    goal: LearningGoal,
    ieltsTargetScore?: number,
  ): Promise<User> {
    await this.userRepo.update(id, { learningGoal: goal, ieltsTargetScore });
    return this.findById(id);
  }

  async incrementStreak(id: string): Promise<void> {
    await this.userRepo.increment({ id }, 'streakDays', 1);
  }

  async addLearningTime(id: string, minutes: number): Promise<void> {
    await this.userRepo.increment({ id }, 'totalMinutes', minutes);
  }
}
