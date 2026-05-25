import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingArticle, ReadingRecord } from './reading.entity';
import { ReadingService } from './reading.service';
import { ReadingController } from './reading.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ReadingArticle, ReadingRecord])],
  providers: [ReadingService],
  controllers: [ReadingController],
})
export class ReadingModule {}
