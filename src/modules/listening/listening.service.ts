import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListeningMaterial, ListeningRecord, ListeningType } from './listening.entity';
import { EnglishLevel } from '../users/user.entity';

@Injectable()
export class ListeningService {
  constructor(
    @InjectRepository(ListeningMaterial)
    private readonly materialRepo: Repository<ListeningMaterial>,
    @InjectRepository(ListeningRecord)
    private readonly recordRepo: Repository<ListeningRecord>,
  ) {}

  list(filter: { type?: ListeningType; level?: EnglishLevel }) {
    const where: any = { isPublished: true };
    if (filter.type) where.type = filter.type;
    if (filter.level) where.level = filter.level;
    return this.materialRepo.find({ where, order: { createdAt: 'DESC' } });
  }

  async detail(id: string) {
    const m = await this.materialRepo.findOne({ where: { id, isPublished: true } });
    if (!m) throw new NotFoundException('听力材料不存在');
    return m;
  }

  submitAnswer(userId: string, input: {
    materialId: string;
    answers: Record<string, unknown>;
    correctCount: number;
    totalCount: number;
  }) {
    return this.recordRepo.save(this.recordRepo.create({ userId, ...input }));
  }
}
