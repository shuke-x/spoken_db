import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListeningMaterial, ListeningRecord } from './listening.entity';
import { ListeningService } from './listening.service';
import { ListeningController } from './listening.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ListeningMaterial, ListeningRecord])],
  providers: [ListeningService],
  controllers: [ListeningController],
})
export class ListeningModule {}
