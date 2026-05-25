import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsEnum, IsInt, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { ListeningService } from './listening.service';
import { ListeningType } from './listening.entity';
import { EnglishLevel, UserRole } from '../users/user.entity';

class ListQuery {
  @IsOptional() @IsEnum(ListeningType) type?: ListeningType;
  @IsOptional() @IsEnum(EnglishLevel) level?: EnglishLevel;
}

class SubmitAnswerDto {
  @IsString() materialId: string;
  @IsObject() answers: Record<string, unknown>;
  @IsInt() @Min(0) correctCount: number;
  @IsInt() @Min(0) totalCount: number;
}

@ApiTags('listening')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('listening')
export class ListeningController {
  constructor(private readonly service: ListeningService) {}

  @Get() @ApiOperation({ summary: '听力材料列表' })
  list(@Query() q: ListQuery) { return this.service.list(q); }

  @Get(':id') @ApiOperation({ summary: '听力材料详情' })
  detail(@Param('id') id: string) { return this.service.detail(id); }

  @Post('submit') @ApiOperation({ summary: '提交听力答题' })
  submit(@CurrentUser('userId') userId: string, @Body() dto: SubmitAnswerDto) {
    return this.service.submitAnswer(userId, dto);
  }
}
