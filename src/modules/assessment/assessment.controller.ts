import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsInt, Max, Min, IsOptional, IsObject } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { AssessmentService } from './assessment.service';
import { UserRole } from '../users/user.entity';

class SubmitAssessmentDto {
  @IsInt() @Min(0) @Max(100) vocabularyScore: number;
  @IsInt() @Min(0) @Max(100) grammarScore: number;
  @IsInt() @Min(0) @Max(100) listeningScore: number;
  @IsInt() @Min(0) @Max(100) readingScore: number;
  @IsInt() @Min(0) @Max(100) speakingScore: number;

  @IsOptional()
  @IsObject()
  rawAnswers?: Record<string, unknown>;
}

@ApiTags('assessment')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('assessment')
export class AssessmentController {
  constructor(private readonly service: AssessmentService) {}

  @Post('submit')
  @ApiOperation({ summary: '提交测评结果' })
  submit(@CurrentUser('userId') userId: string, @Body() dto: SubmitAssessmentDto) {
    return this.service.submit(userId, dto);
  }

  @Get('latest')
  @ApiOperation({ summary: '获取最近一次测评结果' })
  latest(@CurrentUser('userId') userId: string) {
    return this.service.latest(userId);
  }
}
