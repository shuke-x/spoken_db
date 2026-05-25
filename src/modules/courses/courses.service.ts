import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course, CourseCategory } from './course.entity';
import { Lesson } from './lesson.entity';
import { EnglishLevel } from '../users/user.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course) private readonly courseRepo: Repository<Course>,
    @InjectRepository(Lesson) private readonly lessonRepo: Repository<Lesson>,
  ) {}

  async list(filter: { category?: CourseCategory; level?: EnglishLevel }) {
    const where: any = { isPublished: true };
    if (filter.category) where.category = filter.category;
    if (filter.level) where.level = filter.level;
    return this.courseRepo.find({
      where,
      order: { sortOrder: 'ASC', createdAt: 'DESC' },
    });
  }

  async detail(id: string) {
    const course = await this.courseRepo.findOne({ where: { id, isPublished: true } });
    if (!course) throw new NotFoundException('课程不存在');
    const lessons = await this.lessonRepo.find({
      where: { courseId: id },
      order: { sortOrder: 'ASC' },
    });
    return { ...course, lessons };
  }

  async lessonDetail(lessonId: string) {
    const lesson = await this.lessonRepo.findOne({
      where: { id: lessonId },
      relations: { course: true },
    });
    if (!lesson || !lesson.course?.isPublished) throw new NotFoundException('课时不存在');
    return lesson;
  }
}
