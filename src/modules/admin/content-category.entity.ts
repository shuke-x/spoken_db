import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum ContentCategoryKind {
  COURSE = 'course',
  VOCABULARY = 'vocabulary',
  LISTENING = 'listening',
  READING = 'reading',
  SPEAKING = 'speaking',
}

@Entity('content_categories')
@Index(['kind', 'code'], { unique: true })
export class ContentCategory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ContentCategoryKind })
  kind: ContentCategoryKind;

  @Column({ length: 64 })
  code: string;

  @Column({ length: 128 })
  label: string;

  @Column({ length: 255, nullable: true })
  description: string;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
