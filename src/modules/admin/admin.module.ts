import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';
import { Lesson } from '../courses/lesson.entity';
import { ListeningMaterial } from '../listening/listening.entity';
import { ReadingArticle } from '../reading/reading.entity';
import { SpeakingTopic } from '../speaking/speaking.entity';
import { Word } from '../vocabulary/vocabulary.entity';
import { ContentCategory } from './content-category.entity';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Course,
      Lesson,
      ListeningMaterial,
      ReadingArticle,
      SpeakingTopic,
      Word,
      ContentCategory,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
