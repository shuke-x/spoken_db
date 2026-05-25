import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsEnum, IsInt, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { ReadingService } from './reading.service';
import { ReadingType } from './reading.entity';
import { EnglishLevel, UserRole } from '../users/user.entity';

class ListQuery {
  @IsOptional() @IsEnum(ReadingType) type?: ReadingType;
  @IsOptional() @IsEnum(EnglishLevel) level?: EnglishLevel;
}

class SubmitDto {
  @IsString() articleId: string;
  @IsObject() answers: Record<string, unknown>;
  @IsInt() @Min(0) correctCount: number;
  @IsInt() @Min(0) totalCount: number;
  @IsInt() @Min(0) durationSec: number;
}

@ApiTags('reading')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('reading')
export class ReadingController {
  constructor(private readonly service: ReadingService) {}

  @Get() list(@Query() q: ListQuery) { return this.service.list(q); }
  @Get(':id') detail(@Param('id') id: string) { return this.service.detail(id); }

  @Post('submit')
  submit(@CurrentUser('userId') userId: string, @Body() dto: SubmitDto) {
    return this.service.submit(userId, dto);
  }
}
