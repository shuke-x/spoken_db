import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index,
} from 'typeorm';
import { EnglishLevel } from '../users/user.entity';

export enum ListeningType {
  INTENSIVE = 'intensive',  // 精听
  EXTENSIVE = 'extensive',  // 泛听
  IELTS = 'ielts',
}

@Entity('listening_materials')
export class ListeningMaterial {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 128 })
  title: string;

  @Column({ type: 'enum', enum: ListeningType })
  type: ListeningType;

  @Column({ type: 'enum', enum: EnglishLevel })
  level: EnglishLevel;

  @Column({ length: 512 })
  audioUrl: string;

  @Column({ type: 'text', nullable: true, comment: '原文' })
  transcript: string;

  @Column({ type: 'jsonb', nullable: true, comment: '题目列表' })
  questions: Record<string, unknown>;

  @Column({ default: 0 })
  durationSec: number;

  @Column({ default: true })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('listening_records')
export class ListeningRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index() @Column('uuid') userId: string;
  @Index() @Column('uuid') materialId: string;

  @Column({ type: 'int', default: 0 })
  correctCount: number;

  @Column({ type: 'int', default: 0 })
  totalCount: number;

  @Column({ type: 'jsonb', nullable: true })
  answers: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
