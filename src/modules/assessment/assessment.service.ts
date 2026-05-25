import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assessment } from './assessment.entity';
import { UsersService } from '../users/users.service';
import { EnglishLevel } from '../users/user.entity';

export interface SubmitAssessmentInput {
  vocabularyScore: number;
  grammarScore: number;
  listeningScore: number;
  readingScore: number;
  speakingScore: number;
  rawAnswers?: Record<string, unknown>;
}

@Injectable()
export class AssessmentService {
  constructor(
    @InjectRepository(Assessment)
    private readonly repo: Repository<Assessment>,
    private readonly users: UsersService,
  ) {}

  /** 简单的等级映射规则 - 后期可替换为更复杂的算法 */
  private mapScoreToLevel(total: number): EnglishLevel {
    if (total < 30) return EnglishLevel.A1;
    if (total < 50) return EnglishLevel.A2;
    if (total < 70) return EnglishLevel.B1;
    if (total < 85) return EnglishLevel.B2;
    if (total < 95) return EnglishLevel.C1;
    return EnglishLevel.C2;
  }

  async submit(userId: string, input: SubmitAssessmentInput) {
    const totalScore = Math.round(
      (input.vocabularyScore +
        input.grammarScore +
        input.listeningScore +
        input.readingScore +
        input.speakingScore) /
        5,
    );
    const resultLevel = this.mapScoreToLevel(totalScore);

    const entity = this.repo.create({
      userId,
      ...input,
      totalScore,
      resultLevel,
    });
    const saved = await this.repo.save(entity);
    await this.users.updateLevel(userId, resultLevel);
    return saved;
  }

  async latest(userId: string) {
    return this.repo.findOne({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }
}
