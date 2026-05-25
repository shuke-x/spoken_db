import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
} from 'typeorm';
import { EnglishLevel } from '../users/user.entity';

export enum CourseCategory {
  NEW_CONCEPT = 'new_concept',  // 新概念风格
  IELTS = 'ielts',                // 雅思
  TRAVEL = 'travel',              // 出国场景
  DAILY = 'daily',                // 日常
  WORKPLACE = 'workplace',        // 职场
}

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 128 })
  title: string;

  @Column({ length: 512, nullable: true })
  description: string;

  @Column({ length: 255, nullable: true })
  coverUrl: string;

  @Column({ type: 'enum', enum: CourseCategory })
  category: CourseCategory;

  @Column({ type: 'enum', enum: EnglishLevel })
  level: EnglishLevel;

  @Column({ default: 0, comment: '课程总课时数' })
  lessonCount: number;

  @Column({ default: 0, comment: '总学习时长(分钟)' })
  totalMinutes: number;

  @Column({ default: false, comment: '是否会员专享' })
  vipOnly: boolean;

  @Column({ default: true })
  isPublished: boolean;

  @Column({ default: 0 })
  sortOrder: number;

  @CreateDateColumn()
  createdAt: Date;
}
