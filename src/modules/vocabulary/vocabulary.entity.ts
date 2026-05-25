import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index,
} from 'typeorm';

export interface WordDefinition {
  pos?: string;
  meaning?: string;
}

export interface WordExample {
  en?: string;
  zh?: string;
}

@Entity('words')
export class Word {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ length: 64 })
  word: string;

  @Column({ length: 32, nullable: true, comment: '美式音标' })
  phoneticUs: string;

  @Column({ length: 32, nullable: true, comment: '英式音标' })
  phoneticUk: string;

  @Column({ length: 255, nullable: true })
  audioUrl: string;

  @Column({ type: 'jsonb', nullable: true, comment: '释义,可多词性' })
  definitions: WordDefinition[];

  @Column({ type: 'jsonb', nullable: true, comment: '例句' })
  examples: WordExample[];

  @Column({ length: 64, nullable: true, comment: '主分类,如 ielts/travel' })
  category: string;

  @Column({ default: 0, comment: '词频(越高越常用)' })
  frequency: number;

  @Column({ default: true })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('user_words')
@Index(['userId', 'wordId'], { unique: true })
export class UserWord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index() @Column('uuid') userId: string;
  @Index() @Column('uuid') wordId: string;

  @Column({ default: 0, comment: '掌握度 0-5' })
  masteryLevel: number;

  @Column({ default: 0 })
  reviewCount: number;

  @Column({ default: 0 })
  correctCount: number;

  @Column({ type: 'timestamp', nullable: true, comment: '下次复习时间(间隔记忆)' })
  nextReviewAt: Date;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
