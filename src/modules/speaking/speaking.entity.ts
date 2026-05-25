import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index,
} from 'typeorm';

export enum IeltsPart {
  PART1 = 'part1',
  PART2 = 'part2',
  PART3 = 'part3',
}

export enum SpeakingTopicCategory {
  IELTS = 'ielts',
  SCENARIO = 'scenario',   // 出国场景
  FREE_TALK = 'free_talk',
}

@Entity('speaking_topics')
export class SpeakingTopic {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  question: string;

  @Column({ length: 255, nullable: true, comment: '中文翻译' })
  questionZh: string;

  @Column({ type: 'enum', enum: SpeakingTopicCategory })
  category: SpeakingTopicCategory;

  @Column({ type: 'enum', enum: IeltsPart, nullable: true })
  ieltsPart: IeltsPart;

  @Column({ length: 64, nullable: true, comment: '场景标签,如 airport/hotel' })
  scenarioTag: string;

  @Column({ type: 'jsonb', nullable: true, comment: '高分范例答案' })
  sampleAnswer: Record<string, unknown>;

  @Column({ type: 'jsonb', nullable: true, comment: '答题思路、关键词' })
  hints: Record<string, unknown>;

  @Column({ default: 0, comment: '出题频次(越高越常见)' })
  frequency: number;

  @Column({ default: true })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('speaking_records')
export class SpeakingRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column('uuid')
  userId: string;

  @Index()
  @Column('uuid')
  topicId: string;

  @Column({ length: 512, comment: '录音文件 URL' })
  audioUrl: string;

  @Column({ type: 'int', nullable: true, comment: '录音时长(秒)' })
  durationSec: number;

  @Column({ type: 'text', nullable: true, comment: 'ASR 转写文本' })
  transcript: string;

  // === 评分(雅思 4 项 + 综合) ===
  @Column({ type: 'float', nullable: true })
  fluencyScore: number;

  @Column({ type: 'float', nullable: true })
  pronunciationScore: number;

  @Column({ type: 'float', nullable: true })
  vocabularyScore: number;

  @Column({ type: 'float', nullable: true })
  grammarScore: number;

  @Column({ type: 'float', nullable: true, comment: '预估雅思 band 分' })
  ieltsBand: number;

  @Column({ type: 'jsonb', nullable: true, comment: '评分反馈详情' })
  feedback: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
