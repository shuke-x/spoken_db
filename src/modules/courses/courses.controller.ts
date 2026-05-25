import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { CoursesService } from './courses.service';
import { CourseCategory } from './course.entity';
import { EnglishLevel, UserRole } from '../users/user.entity';
import { Roles } from '../../common/decorators/roles.decorator';

class CourseListQuery {
  @IsOptional() @IsEnum(CourseCategory) category?: CourseCategory;
  @IsOptional() @IsEnum(EnglishLevel) level?: EnglishLevel;
}

@ApiTags('courses')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('courses')
export class CoursesController {
  constructor(private readonly service: CoursesService) {}

  @Get()
  @ApiOperation({ summary: '课程列表(可按分类、等级过滤)' })
  list(@Query() q: CourseListQuery) {
    return this.service.list(q);
  }

  @Get(':id')
  @ApiOperation({ summary: '课程详情(含课时列表)' })
  detail(@Param('id') id: string) {
    return this.service.detail(id);
  }

  @Get('lessons/:lessonId')
  @ApiOperation({ summary: '单课时详情' })
  lessonDetail(@Param('lessonId') lessonId: string) {
    return this.service.lessonDetail(lessonId);
  }
}
