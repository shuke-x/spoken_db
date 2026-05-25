import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { VocabularyService } from './vocabulary.service';
import { UserRole } from '../users/user.entity';

class ReviewDto {
  @IsString() wordId: string;
  @IsBoolean() isCorrect: boolean;
}

@ApiTags('vocabulary')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('vocabulary')
export class VocabularyController {
  constructor(private readonly service: VocabularyService) {}

  @Get('words')
  @ApiOperation({ summary: '单词列表(可按分类)' })
  list(@Query('category') category?: string) {
    return this.service.listWords(category);
  }

  @Get('review/today')
  @ApiOperation({ summary: '今日待复习单词' })
  todayReview(@CurrentUser('userId') userId: string) {
    return this.service.todayReview(userId);
  }

  @Get('wordbook')
  @ApiOperation({ summary: '我的单词本' })
  wordBook(@CurrentUser('userId') userId: string) {
    return this.service.listWordBook(userId);
  }

  @Post('wordbook/:wordId')
  @ApiOperation({ summary: '加入单词本' })
  addToWordBook(@CurrentUser('userId') userId: string, @Param('wordId') wordId: string) {
    return this.service.addToWordBook(userId, wordId);
  }

  @Post('review')
  @ApiOperation({ summary: '提交单词复习结果' })
  submitReview(@CurrentUser('userId') userId: string, @Body() dto: ReviewDto) {
    return this.service.submitReview(userId, dto.wordId, dto.isCorrect);
  }
}
