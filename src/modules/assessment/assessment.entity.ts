import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index,
} from 'typeorm';
import { EnglishLevel } from '../users/user.entity';

@Entity('assessments')
export class Assessment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column('uuid')
  userId: string;

  @Column({ type: 'enum', enum: EnglishLevel })
  resultLevel: EnglishLevel;

  @Column({ type: 'int', comment: '词汇得分' })
  vocabularyScore: number;

  @Column({ type: 'int', comment: '语法得分' })
  grammarScore: number;

  @Column({ type: 'int', comment: '听力得分' })
  listeningScore: number;

  @Column({ type: 'int', comment: '阅读得分' })
  readingScore: number;

  @Column({ type: 'int', comment: '口语得分' })
  speakingScore: number;

  @Column({ type: 'int', comment: '综合得分' })
  totalScore: number;

  @Column({ type: 'jsonb', nullable: true, comment: '原始答题记录' })
  rawAnswers: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
