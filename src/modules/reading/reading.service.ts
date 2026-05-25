import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReadingArticle, ReadingRecord, ReadingType } from './reading.entity';
import { EnglishLevel } from '../users/user.entity';

@Injectable()
export class ReadingService {
  constructor(
    @InjectRepository(ReadingArticle) private readonly articleRepo: Repository<ReadingArticle>,
    @InjectRepository(ReadingRecord) private readonly recordRepo: Repository<ReadingRecord>,
  ) {}

  list(filter: { type?: ReadingType; level?: EnglishLevel }) {
    const where: any = { isPublished: true };
    if (filter.type) where.type = filter.type;
    if (filter.level) where.level = filter.level;
    return this.articleRepo.find({ where, order: { createdAt: 'DESC' } });
  }

  async detail(id: string) {
    const a = await this.articleRepo.findOne({ where: { id, isPublished: true } });
    if (!a) throw new NotFoundException('文章不存在');
    return a;
  }

  submit(userId: string, input: {
    articleId: string;
    answers: Record<string, unknown>;
    correctCount: number;
    totalCount: number;
    durationSec: number;
  }) {
    return this.recordRepo.save(this.recordRepo.create({ userId, ...input }));
  }
}
