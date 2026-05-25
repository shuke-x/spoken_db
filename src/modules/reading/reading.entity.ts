import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index,
} from 'typeorm';
import { EnglishLevel } from '../users/user.entity';

export enum ReadingType {
  GRADED = 'graded',  // 分级阅读
  IELTS = 'ielts',
  ARTICLE = 'article',
}

@Entity('reading_articles')
export class ReadingArticle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'enum', enum: ReadingType })
  type: ReadingType;

  @Column({ type: 'enum', enum: EnglishLevel })
  level: EnglishLevel;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'int', default: 0, comment: '词数' })
  wordCount: number;

  @Column({ type: 'jsonb', nullable: true, comment: '题目列表' })
  questions: Record<string, unknown>;

  @Column({ type: 'jsonb', nullable: true, comment: '生词及解析' })
  glossary: Record<string, unknown>;

  @Column({ default: true })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('reading_records')
export class ReadingRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index() @Column('uuid') userId: string;
  @Index() @Column('uuid') articleId: string;

  @Column({ type: 'int', default: 0 }) correctCount: number;
  @Column({ type: 'int', default: 0 }) totalCount: number;
  @Column({ type: 'int', default: 0, comment: '阅读用时(秒)' }) durationSec: number;
  @Column({ type: 'jsonb', nullable: true }) answers: Record<string, unknown>;

  @CreateDateColumn() createdAt: Date;
}
