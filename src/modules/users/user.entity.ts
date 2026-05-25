import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
}

export enum EnglishLevel {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2',
}

export enum LearningGoal {
  TRAVEL = 'travel',       // 出国交流
  IELTS = 'ielts',         // 雅思备考
  DAILY = 'daily',         // 日常口语
  SYSTEM = 'system',       // 系统提升
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ length: 64 })
  email: string;

  @Index({ unique: true })
  @Column({ length: 32, nullable: true })
  username: string;

  @Column({ length: 32, nullable: true })
  nickname: string;

  @Column({ select: false }) // 默认查询不返回密码
  passwordHash: string;

  @Column({ length: 16, nullable: true })
  phone: string;

  @Column({ length: 255, nullable: true })
  avatarUrl: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.STUDENT })
  role: UserRole;

  @Column({
    type: 'enum',
    enum: EnglishLevel,
    nullable: true,
    comment: '当前英语等级,通过测评得到',
  })
  englishLevel: EnglishLevel;

  @Column({ type: 'enum', enum: LearningGoal, nullable: true })
  learningGoal: LearningGoal;

  @Column({ type: 'float', nullable: true, comment: '雅思目标分数' })
  ieltsTargetScore: number;

  @Column({ default: 0, comment: '连续打卡天数' })
  streakDays: number;

  @Column({ default: 0, comment: '累计学习时长(分钟)' })
  totalMinutes: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
