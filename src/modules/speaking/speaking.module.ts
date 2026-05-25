import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SpeakingTopic, SpeakingRecord } from './speaking.entity';
import { SpeakingService } from './speaking.service';
import { SpeakingController } from './speaking.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SpeakingTopic, SpeakingRecord])],
  providers: [SpeakingService],
  controllers: [SpeakingController],
  exports: [SpeakingService],
})
export class SpeakingModule {}
