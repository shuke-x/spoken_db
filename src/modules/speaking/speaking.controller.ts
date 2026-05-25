import {
  BadRequestException, Body, Controller, Get, Post, Query, Param,
  UploadedFile, UseInterceptors,
  InternalServerErrorException,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { IsEnum, IsOptional, IsString, IsInt, Min } from 'class-validator';
import { mkdir, writeFile } from 'fs/promises';
import { basename, extname, join } from 'path';
import { randomUUID } from 'crypto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { SpeakingService } from './speaking.service';
import { IeltsPart, SpeakingTopicCategory } from './speaking.entity';
import { UserRole } from '../users/user.entity';

class TopicListQuery {
  @IsOptional() @IsEnum(SpeakingTopicCategory) category?: SpeakingTopicCategory;
  @IsOptional() @IsEnum(IeltsPart) ieltsPart?: IeltsPart;
  @IsOptional() @IsString() scenarioTag?: string;
}

class SubmitRecordDto {
  @IsString() topicId: string;
  @IsString() audioUrl: string;
  @IsOptional() @IsInt() @Min(0) durationSec?: number;
}

@ApiTags('speaking')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('speaking')
export class SpeakingController {
  constructor(private readonly service: SpeakingService) {}

  @Get('topics')
  @ApiOperation({ summary: '雅思/场景口语题库列表' })
  listTopics(@Query() q: TopicListQuery) {
    return this.service.listTopics(q);
  }

  @Get('topics/:id')
  @ApiOperation({ summary: '题目详情' })
  getTopic(@Param('id') id: string) {
    return this.service.getTopic(id);
  }

  @Post('records')
  @ApiOperation({ summary: '提交录音记录(评分异步回填)' })
  submitRecord(
    @CurrentUser('userId') userId: string,
    @Body() dto: SubmitRecordDto,
  ) {
    return this.service.submitRecord(userId, dto);
  }

  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: '上传音频文件(返回 URL,需配合 /records 接口)' })
  @UseInterceptors(FileInterceptor('file'))
  async uploadAudio(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('未提供音频文件');

    const allowedMime = ['audio/webm', 'audio/ogg', 'audio/mpeg', 'audio/mp4', 'audio/wav', 'audio/x-m4a'];
    if (!allowedMime.includes(file.mimetype)) {
      throw new BadRequestException(`不支持的音频类型: ${file.mimetype}`);
    }

    const safeOriginalName = basename(file.originalname);
    const ext = extname(safeOriginalName).toLowerCase() || this.audioExt(file.mimetype);
    const filename = `${Date.now()}-${randomUUID()}${ext}`;
    const dir = join(process.cwd(), 'uploads', 'speaking');
    const fullPath = join(dir, filename);

    try {
      await mkdir(dir, { recursive: true });
      await writeFile(fullPath, file.buffer);
    } catch {
      throw new InternalServerErrorException('音频保存失败');
    }

    return {
      url: `/uploads/speaking/${filename}`,
      filename,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  @Get('my-records')
  @ApiOperation({ summary: '我的录音历史' })
  myRecords(@CurrentUser('userId') userId: string) {
    return this.service.getMyRecords(userId);
  }

  private audioExt(mimetype: string) {
    if (mimetype.includes('mpeg')) return '.mp3';
    if (mimetype.includes('mp4') || mimetype.includes('m4a')) return '.m4a';
    if (mimetype.includes('ogg')) return '.ogg';
    if (mimetype.includes('wav')) return '.wav';
    return '.webm';
  }
}
