import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SpeakingRecord } from '../speaking/speaking.entity';
import { ListeningRecord } from '../listening/listening.entity';
import { ReadingRecord } from '../reading/reading.entity';
import { UserWord } from '../vocabulary/vocabulary.entity';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([SpeakingRecord, ListeningRecord, ReadingRecord, UserWord]),
    UsersModule,
  ],
  providers: [ReportsService],
  controllers: [ReportsController],
})
export class ReportsModule {}
