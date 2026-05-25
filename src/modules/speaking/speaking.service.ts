import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  SpeakingTopic,
  SpeakingRecord,
  IeltsPart,
  SpeakingTopicCategory,
} from './speaking.entity';

export interface SubmitRecordInput {
  topicId: string;
  audioUrl: string;
  durationSec?: number;
}

@Injectable()
export class SpeakingService {
  constructor(
    @InjectRepository(SpeakingTopic)
    private readonly topicRepo: Repository<SpeakingTopic>,
    @InjectRepository(SpeakingRecord)
    private readonly recordRepo: Repository<SpeakingRecord>,
  ) {}

  async listTopics(filter: {
    category?: SpeakingTopicCategory;
    ieltsPart?: IeltsPart;
    scenarioTag?: string;
  }) {
    const where: any = { isPublished: true };
    if (filter.category) where.category = filter.category;
    if (filter.ieltsPart) where.ieltsPart = filter.ieltsPart;
    if (filter.scenarioTag) where.scenarioTag = filter.scenarioTag;
    return this.topicRepo.find({
      where,
      order: { frequency: 'DESC', createdAt: 'DESC' },
      take: 100,
    });
  }

  async getTopic(id: string) {
    const t = await this.topicRepo.findOne({ where: { id, isPublished: true } });
    if (!t) throw new NotFoundException('题目不存在');
    return t;
  }

  /**
   * 提交录音 - 这里返回 record 立刻,后续可接入独立评分队列回填结果
   */
  async submitRecord(userId: string, input: SubmitRecordInput) {
    const rec = this.recordRepo.create({
      userId,
      topicId: input.topicId,
      audioUrl: input.audioUrl,
      durationSec: input.durationSec,
    });
    return this.recordRepo.save(rec);
  }

  async getMyRecords(userId: string) {
    return this.recordRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: 50,
    });
  }
}
