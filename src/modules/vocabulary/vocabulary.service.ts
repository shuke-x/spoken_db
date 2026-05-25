import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, LessThanOrEqual, Repository } from 'typeorm';
import { Word, UserWord } from './vocabulary.entity';

@Injectable()
export class VocabularyService {
  constructor(
    @InjectRepository(Word) private readonly wordRepo: Repository<Word>,
    @InjectRepository(UserWord) private readonly userWordRepo: Repository<UserWord>,
  ) {}

  listWords(category?: string) {
    const where: any = {};
    where.isPublished = true;
    if (category) where.category = category;
    return this.wordRepo.find({ where, order: { frequency: 'DESC' }, take: 200 });
  }

  /** 今日待复习单词(间隔记忆) */
  async todayReview(userId: string) {
    const items = await this.userWordRepo.find({
      where: { userId, nextReviewAt: LessThanOrEqual(new Date()) },
      take: 30,
    });
    return this.attachWords(items);
  }

  async listWordBook(userId: string) {
    const items = await this.userWordRepo.find({
      where: { userId },
      order: { updatedAt: 'DESC' },
      take: 200,
    });
    return this.attachWords(items);
  }

  async addToWordBook(userId: string, wordId: string) {
    const word = await this.wordRepo.findOne({ where: { id: wordId, isPublished: true } });
    if (!word) throw new NotFoundException('单词不存在或未发布');

    const existing = await this.userWordRepo.findOne({ where: { userId, wordId } });
    if (existing) return { ...existing, word };

    const saved = await this.userWordRepo.save(this.userWordRepo.create({
      userId,
      wordId,
      nextReviewAt: new Date(),
    }));
    return { ...saved, word };
  }

  /** 复习结果 - 更新掌握度 & 下次复习时间(Ebbinghaus 简化版) */
  async submitReview(userId: string, wordId: string, isCorrect: boolean) {
    const uw = await this.userWordRepo.findOne({ where: { userId, wordId } });
    if (!uw) return null;
    uw.reviewCount += 1;
    if (isCorrect) {
      uw.correctCount += 1;
      uw.masteryLevel = Math.min(5, uw.masteryLevel + 1);
    } else {
      uw.masteryLevel = Math.max(0, uw.masteryLevel - 1);
    }
    // 间隔: 1d, 2d, 4d, 7d, 15d, 30d
    const intervals = [1, 2, 4, 7, 15, 30];
    const days = intervals[uw.masteryLevel] || 1;
    const next = new Date();
    next.setDate(next.getDate() + days);
    uw.nextReviewAt = next;
    const saved = await this.userWordRepo.save(uw);
    const word = await this.wordRepo.findOne({ where: { id: wordId, isPublished: true } });
    return { ...saved, word };
  }

  private async attachWords(items: UserWord[]) {
    const wordIds = items.map((item) => item.wordId);
    if (!wordIds.length) return [];

    const words = await this.wordRepo.find({
      where: { id: In(wordIds), isPublished: true },
    });
    const wordsById = new Map(words.map((word) => [word.id, word]));
    return items.map((item) => ({
      ...item,
      word: wordsById.get(item.wordId) || null,
    }));
  }
}
