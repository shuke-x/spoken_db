import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiOperation,
  ApiTags,
  PartialType,
} from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

import { Roles } from '../../common/decorators/roles.decorator';
import { AdminService } from './admin.service';
import { ContentCategoryKind } from './content-category.entity';
import { CourseCategory } from '../courses/course.entity';
import { ListeningType } from '../listening/listening.entity';
import { ReadingType } from '../reading/reading.entity';
import { EnglishLevel, UserRole } from '../users/user.entity';
import { IeltsPart, SpeakingTopicCategory } from '../speaking/speaking.entity';

enum MaterialKind {
  LISTENING = 'listening',
  READING = 'reading',
  SPEAKING = 'speaking',
  VOCABULARY = 'vocabulary',
}

class ToggleActiveDto {
  @IsBoolean()
  isActive: boolean;
}

class TogglePublishedDto {
  @IsBoolean()
  isPublished: boolean;
}

class CategoryListQuery {
  @IsOptional()
  @IsEnum(ContentCategoryKind)
  kind?: ContentCategoryKind;
}

class CategoryDto {
  @IsEnum(ContentCategoryKind)
  kind: ContentCategoryKind;

  @IsString()
  @MaxLength(64)
  code: string;

  @IsString()
  @MaxLength(128)
  label: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

class UpdateCategoryDto extends PartialType(CategoryDto) {}

class CourseDto {
  @IsString()
  @MaxLength(128)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  coverUrl?: string;

  @IsEnum(CourseCategory)
  category: CourseCategory;

  @IsEnum(EnglishLevel)
  level: EnglishLevel;

  @IsOptional()
  @IsInt()
  @Min(0)
  totalMinutes?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  lessonCount?: number;

  @IsOptional()
  @IsBoolean()
  vipOnly?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

class UpdateCourseDto extends PartialType(CourseDto) {}

class LessonDto {
  @IsString()
  @MaxLength(128)
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  audioUrl?: string;

  @IsOptional()
  keyPoints?: Record<string, unknown>;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  estimatedMinutes?: number;
}

class UpdateLessonDto extends PartialType(LessonDto) {}

class ListeningDto {
  @IsString()
  @MaxLength(128)
  title: string;

  @IsEnum(ListeningType)
  type: ListeningType;

  @IsEnum(EnglishLevel)
  level: EnglishLevel;

  @IsString()
  audioUrl: string;

  @IsOptional()
  @IsString()
  transcript?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  durationSec?: number;

  @IsOptional()
  questions?: Record<string, unknown>;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

class UpdateListeningDto extends PartialType(ListeningDto) {}

class ReadingDto {
  @IsString()
  @MaxLength(255)
  title: string;

  @IsEnum(ReadingType)
  type: ReadingType;

  @IsEnum(EnglishLevel)
  level: EnglishLevel;

  @IsString()
  content: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  wordCount?: number;

  @IsOptional()
  questions?: Record<string, unknown>;

  @IsOptional()
  glossary?: Record<string, unknown>;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

class UpdateReadingDto extends PartialType(ReadingDto) {}

class SpeakingDto {
  @IsString()
  @MaxLength(255)
  question: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  questionZh?: string;

  @IsEnum(SpeakingTopicCategory)
  category: SpeakingTopicCategory;

  @IsOptional()
  @IsEnum(IeltsPart)
  ieltsPart?: IeltsPart;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  scenarioTag?: string;

  @IsOptional()
  sampleAnswer?: Record<string, unknown>;

  @IsOptional()
  hints?: Record<string, unknown>;

  @IsOptional()
  @IsInt()
  @Min(0)
  frequency?: number;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

class UpdateSpeakingDto extends PartialType(SpeakingDto) {}

class WordDto {
  @IsString()
  @MaxLength(64)
  word: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  category?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  phoneticUs?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  phoneticUk?: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  audioUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  pos?: string;

  @IsOptional()
  @IsString()
  meaning?: string;

  @IsOptional()
  @IsString()
  example?: string;

  @IsOptional()
  @IsString()
  exampleZh?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  frequency?: number;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

class UpdateWordDto extends PartialType(WordDto) {}

class UploadDto {
  @IsOptional()
  @IsString()
  category?: string;
}

class MaterialParams {
  @IsEnum(MaterialKind)
  kind: MaterialKind;
}

@ApiTags('admin')
@ApiBearerAuth()
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('overview')
  @ApiOperation({ summary: '后台总览统计' })
  overview() {
    return this.admin.overview();
  }

  @Get('categories')
  @ApiOperation({ summary: '分类列表' })
  categories(@Query() query: CategoryListQuery) {
    return this.admin.listCategories(query.kind);
  }

  @Post('categories')
  @ApiOperation({ summary: '创建分类' })
  createCategory(@Body() dto: CategoryDto) {
    return this.admin.createCategory(dto);
  }

  @Patch('categories/:id')
  @ApiOperation({ summary: '更新分类' })
  updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.admin.updateCategory(id, dto);
  }

  @Delete('categories/:id')
  @ApiOperation({ summary: '删除分类' })
  deleteCategory(@Param('id') id: string) {
    return this.admin.deleteCategory(id);
  }

  @Get('users')
  @ApiOperation({ summary: '后台用户列表' })
  users() {
    return this.admin.listUsers();
  }

  @Patch('users/:id/active')
  @ApiOperation({ summary: '启用/停用用户' })
  setUserActive(@Param('id') id: string, @Body() dto: ToggleActiveDto) {
    return this.admin.setUserActive(id, dto.isActive);
  }

  @Get('courses')
  @ApiOperation({ summary: '课程列表' })
  courses() {
    return this.admin.listCourses();
  }

  @Get('courses/:id')
  @ApiOperation({ summary: '课程详情' })
  courseDetail(@Param('id') id: string) {
    return this.admin.getCourse(id);
  }

  @Post('courses')
  @ApiOperation({ summary: '创建课程草稿' })
  createCourse(@Body() dto: CourseDto) {
    return this.admin.createCourse(dto);
  }

  @Patch('courses/:id')
  @ApiOperation({ summary: '更新课程' })
  updateCourse(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
    return this.admin.updateCourse(id, dto);
  }

  @Delete('courses/:id')
  @ApiOperation({ summary: '删除课程' })
  deleteCourse(@Param('id') id: string) {
    return this.admin.deleteCourse(id);
  }

  @Patch('courses/:id/published')
  @ApiOperation({ summary: '发布/下架课程' })
  setCoursePublished(@Param('id') id: string, @Body() dto: TogglePublishedDto) {
    return this.admin.setCoursePublished(id, dto.isPublished);
  }

  @Get('courses/:courseId/lessons')
  @ApiOperation({ summary: '课程课时列表' })
  listLessons(@Param('courseId') courseId: string) {
    return this.admin.listLessons(courseId);
  }

  @Get('lessons/:id')
  @ApiOperation({ summary: '课时详情' })
  lessonDetail(@Param('id') id: string) {
    return this.admin.getLesson(id);
  }

  @Post('courses/:courseId/lessons')
  @ApiOperation({ summary: '创建课时' })
  createLesson(@Param('courseId') courseId: string, @Body() dto: LessonDto) {
    return this.admin.createLesson(courseId, dto);
  }

  @Patch('lessons/:id')
  @ApiOperation({ summary: '更新课时' })
  updateLesson(@Param('id') id: string, @Body() dto: UpdateLessonDto) {
    return this.admin.updateLesson(id, dto);
  }

  @Delete('lessons/:id')
  @ApiOperation({ summary: '删除课时' })
  deleteLesson(@Param('id') id: string) {
    return this.admin.deleteLesson(id);
  }

  @Get('materials')
  @ApiOperation({ summary: '学习资料列表' })
  materials() {
    return this.admin.listMaterials();
  }

  @Get('materials/:kind/:id')
  @ApiOperation({ summary: '学习资料详情' })
  materialDetail(@Param() params: MaterialParams, @Param('id') id: string) {
    return this.admin.getMaterial(params.kind, id);
  }

  @Patch('materials/:kind/:id')
  @ApiOperation({ summary: '更新学习资料' })
  updateMaterial(
    @Param() params: MaterialParams,
    @Param('id') id: string,
    @Body() dto: any,
  ) {
    return this.admin.updateMaterial(params.kind, id, dto);
  }

  @Delete('materials/:kind/:id')
  @ApiOperation({ summary: '删除学习资料' })
  deleteMaterial(@Param() params: MaterialParams, @Param('id') id: string) {
    return this.admin.deleteMaterial(params.kind, id);
  }

  @Patch('materials/:kind/:id/published')
  @ApiOperation({ summary: '发布/下架学习资料' })
  setMaterialPublished(
    @Param() params: MaterialParams,
    @Param('id') id: string,
    @Body() dto: TogglePublishedDto,
  ) {
    return this.admin.setMaterialPublished(params.kind, id, dto.isPublished);
  }

  @Post('uploads')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: '后台上传资料文件' })
  @UseInterceptors(FileInterceptor('file'))
  upload(@Body() dto: UploadDto, @UploadedFile() file: Express.Multer.File) {
    return this.admin.saveUpload(file, (dto.category || 'misc') as any);
  }

  @Post('materials/listening')
  @ApiOperation({ summary: '创建听力资料草稿' })
  createListening(@Body() dto: ListeningDto) {
    return this.admin.createListening(dto);
  }

  @Patch('materials/listening/:id')
  @ApiOperation({ summary: '更新听力资料' })
  updateListening(@Param('id') id: string, @Body() dto: UpdateListeningDto) {
    return this.admin.updateListening(id, dto);
  }

  @Delete('materials/listening/:id')
  @ApiOperation({ summary: '删除听力资料' })
  deleteListening(@Param('id') id: string) {
    return this.admin.deleteListening(id);
  }

  @Post('materials/reading')
  @ApiOperation({ summary: '创建阅读资料草稿' })
  createReading(@Body() dto: ReadingDto) {
    return this.admin.createReading(dto);
  }

  @Patch('materials/reading/:id')
  @ApiOperation({ summary: '更新阅读资料' })
  updateReading(@Param('id') id: string, @Body() dto: UpdateReadingDto) {
    return this.admin.updateReading(id, dto);
  }

  @Delete('materials/reading/:id')
  @ApiOperation({ summary: '删除阅读资料' })
  deleteReading(@Param('id') id: string) {
    return this.admin.deleteReading(id);
  }

  @Post('materials/speaking')
  @ApiOperation({ summary: '创建口语题目草稿' })
  createSpeaking(@Body() dto: SpeakingDto) {
    return this.admin.createSpeaking(dto);
  }

  @Patch('materials/speaking/:id')
  @ApiOperation({ summary: '更新口语题目' })
  updateSpeaking(@Param('id') id: string, @Body() dto: UpdateSpeakingDto) {
    return this.admin.updateSpeaking(id, dto);
  }

  @Delete('materials/speaking/:id')
  @ApiOperation({ summary: '删除口语题目' })
  deleteSpeaking(@Param('id') id: string) {
    return this.admin.deleteSpeaking(id);
  }

  @Post('materials/words')
  @ApiOperation({ summary: '创建词汇资料' })
  createWord(@Body() dto: WordDto) {
    return this.admin.createWord(dto);
  }

  @Patch('materials/words/:id')
  @ApiOperation({ summary: '更新单词' })
  updateWord(@Param('id') id: string, @Body() dto: UpdateWordDto) {
    return this.admin.updateWord(id, dto);
  }

  @Delete('materials/words/:id')
  @ApiOperation({ summary: '删除单词' })
  deleteWord(@Param('id') id: string) {
    return this.admin.deleteWord(id);
  }
}
