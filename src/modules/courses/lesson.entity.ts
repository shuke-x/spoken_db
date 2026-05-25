import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index,
} from 'typeorm';
import { Course } from './course.entity';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column('uuid')
  courseId: string;

  @ManyToOne(() => Course, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'courseId' })
  course: Course;

  @Column({ length: 128 })
  title: string;

  @Column({ type: 'text', nullable: true, comment: '课文/材料正文' })
  content: string;

  @Column({ length: 512, nullable: true, comment: '音频文件 URL' })
  audioUrl: string;

  @Column({ type: 'jsonb', nullable: true, comment: '关键词/重点表达' })
  keyPoints: Record<string, unknown>;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ default: 0, comment: '预计完成时长(分钟)' })
  estimatedMinutes: number;
}
