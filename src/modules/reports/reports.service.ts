import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { SpeakingRecord } from '../speaking/speaking.entity';
import { ListeningRecord } from '../listening/listening.entity';
import { ReadingRecord } from '../reading/reading.entity';
import { UserWord } from '../vocabulary/vocabulary.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(SpeakingRecord) private readonly speakRepo: Repository<SpeakingRecord>,
    @InjectRepository(ListeningRecord) private readonly listenRepo: Repository<ListeningRecord>,
    @InjectRepository(ReadingRecord) private readonly readRepo: Repository<ReadingRecord>,
    @InjectRepository(UserWord) private readonly userWordRepo: Repository<UserWord>,
    private readonly users: UsersService,
  ) {}

  /** 今日学习数据(给首页仪表盘用) */
  async today(userId: string) {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const range = Between(start, end);

    const [user, speak, listen, read, words] = await Promise.all([
      this.users.findById(userId),
      this.speakRepo.count({ where: { userId, createdAt: range } }),
      this.listenRepo.count({ where: { userId, createdAt: range } }),
      this.readRepo.count({ where: { userId, createdAt: range } }),
      this.userWordRepo.count({ where: { userId, updatedAt: range } }),
    ]);

    return {
      user: {
        nickname: user.nickname,
        englishLevel: user.englishLevel,
        learningGoal: user.learningGoal,
        ieltsTargetScore: user.ieltsTargetScore,
        streakDays: user.streakDays,
        totalMinutes: user.totalMinutes,
      },
      today: {
        speakingCount: speak,
        listeningCount: listen,
        readingCount: read,
        wordsReviewed: words,
      },
    };
  }

  /** 一周学习汇总 */
  async weekly(userId: string) {
    const end = new Date();
    const start = new Date(); start.setDate(start.getDate() - 7);
    const range = Between(start, end);

    const records = await this.speakRepo.find({
      where: { userId, createdAt: range },
      take: 100,
    });

    const avgBand = records.length
      ? records.reduce((s, r) => s + (r.ieltsBand || 0), 0) / records.length
      : 0;

    return {
      range: { start, end },
      speakingCount: records.length,
      averageBand: Number(avgBand.toFixed(1)),
      records: records.slice(0, 10),
    };
  }
}
