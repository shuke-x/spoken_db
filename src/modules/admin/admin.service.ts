import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { mkdir, writeFile } from 'fs/promises';
import { basename, extname, join } from 'path';
import { randomUUID } from 'crypto';

import { ContentCategory, ContentCategoryKind } from './content-category.entity';
import { Course, CourseCategory } from '../courses/course.entity';
import { Lesson } from '../courses/lesson.entity';
import { ListeningMaterial, ListeningType } from '../listening/listening.entity';
import { ReadingArticle, ReadingType } from '../reading/reading.entity';
import { IeltsPart, SpeakingTopic, SpeakingTopicCategory } from '../speaking/speaking.entity';
import { EnglishLevel, User } from '../users/user.entity';
import { Word } from '../vocabulary/vocabulary.entity';

/* =========================================================================
 * Types & Configs
 * ========================================================================= */

type MaterialKind = 'listening' | 'reading' | 'speaking' | 'vocabulary';
export type UploadCategory = 'audio' | 'image' | 'document' | 'json' | 'misc';

interface UploadConfig {
  allowedMime: string[];
  allowedExt: string[];
  maxSize: number;
  subDir: string;
}

const UPLOAD_CONFIGS: Record<UploadCategory, UploadConfig> = {
  audio: {
    allowedMime: ['audio/mpeg', 'audio/wav', 'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/x-m4a'],
    allowedExt: ['.mp3', '.wav', '.webm', '.ogg', '.m4a', '.mp4'],
    maxSize: 50 * 1024 * 1024,
    subDir: 'audio',
  },
  image: {
    allowedMime: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    allowedExt: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
    maxSize: 5 * 1024 * 1024,
    subDir: 'image',
  },
  document: {
    allowedMime: [
      'application/pdf',
      'text/plain',
      'text/markdown',
      'text/csv',
      'application/json',
      'application/ld+json',
      'application/octet-stream',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ],
    allowedExt: [
      '.pdf',
      '.txt',
      '.md',
      '.csv',
      '.json',
      '.doc',
      '.docx',
      '.ppt',
      '.pptx',
      '.xls',
      '.xlsx',
    ],
    maxSize: 20 * 1024 * 1024,
    subDir: 'document',
  },
  json: {
    allowedMime: ['application/json', 'application/ld+json', 'text/plain', 'application/octet-stream'],
    allowedExt: ['.json'],
    maxSize: 5 * 1024 * 1024,
    subDir: 'json',
  },
  misc: {
    allowedMime: [],
    allowedExt: [],
    maxSize: 20 * 1024 * 1024,
    subDir: 'misc',
  },
};

interface CategoryInput {
  kind: ContentCategoryKind;
  code: string;
  label: string;
  description?: string;
  sortOrder?: number;
  isActive?: boolean;
}

interface CourseInput {
  title: string;
  description?: string;
  coverUrl?: string;
  category: CourseCategory;
  level: EnglishLevel;
  totalMinutes?: number;
  lessonCount?: number;
  vipOnly?: boolean;
  sortOrder?: number;
  isPublished?: boolean;
}

interface LessonInput {
  title: string;
  content?: string;
  audioUrl?: string;
  keyPoints?: Record<string, unknown>;
  sortOrder?: number;
  estimatedMinutes?: number;
}

interface ListeningInput {
  title: string;
  type: ListeningType;
  level: EnglishLevel;
  audioUrl: string;
  transcript?: string;
  durationSec?: number;
  questions?: Record<string, unknown>;
  isPublished?: boolean;
}

interface ReadingInput {
  title: string;
  type: ReadingType;
  level: EnglishLevel;
  content: string;
  wordCount?: number;
  questions?: Record<string, unknown>;
  glossary?: Record<string, unknown>;
  isPublished?: boolean;
}

interface SpeakingInput {
  question: string;
  questionZh?: string;
  category: SpeakingTopicCategory;
  ieltsPart?: IeltsPart;
  scenarioTag?: string;
  sampleAnswer?: Record<string, unknown>;
  hints?: Record<string, unknown>;
  frequency?: number;
  isPublished?: boolean;
}

interface WordInput {
  word: string;
  category?: string;
  phoneticUs?: string;
  phoneticUk?: string;
  audioUrl?: string;
  pos?: string;
  meaning?: string;
  example?: string;
  exampleZh?: string;
  frequency?: number;
  isPublished?: boolean;
}

/* =========================================================================
 * AdminService
 * ========================================================================= */

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);
  private readonly uploadRoot = join(process.cwd(), 'uploads');
  private readonly publicBaseUrl = process.env.PUBLIC_BASE_URL || '';

  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Course) private readonly courses: Repository<Course>,
    @InjectRepository(Lesson) private readonly lessons: Repository<Lesson>,
    @InjectRepository(ListeningMaterial) private readonly listening: Repository<ListeningMaterial>,
    @InjectRepository(ReadingArticle) private readonly reading: Repository<ReadingArticle>,
    @InjectRepository(SpeakingTopic) private readonly speaking: Repository<SpeakingTopic>,
    @InjectRepository(Word) private readonly words: Repository<Word>,
    @InjectRepository(ContentCategory) private readonly categories: Repository<ContentCategory>,
  ) {}

  /* ----------------------------------------------------------------------
   * 数据概览 / Dashboard
   * ---------------------------------------------------------------------- */

  async overview() {
    const [
      totalUsers,
      activeUsers,
      totalCourses,
      publishedCourses,
      totalLessons,
      listeningCount,
      readingCount,
      speakingCount,
      wordCount,
      courseCategoryCount,
      vocabularyCategoryCount,
      recentUsers,
    ] = await Promise.all([
      this.users.count(),
      this.users.count({ where: { isActive: true } }),
      this.courses.count(),
      this.courses.count({ where: { isPublished: true } }),
      this.lessons.count(),
      this.listening.count(),
      this.reading.count(),
      this.speaking.count(),
      this.words.count(),
      this.categories.count({ where: { kind: ContentCategoryKind.COURSE } }),
      this.categories.count({ where: { kind: ContentCategoryKind.VOCABULARY } }),
      this.users.find({ order: { createdAt: 'DESC' }, take: 5 }),
    ]);

    return {
      totals: {
        users: totalUsers,
        activeUsers,
        courses: totalCourses,
        publishedCourses,
        lessons: totalLessons,
        materials: listeningCount + readingCount + speakingCount + wordCount,
        categories: courseCategoryCount + vocabularyCategoryCount,
      },
      materialBreakdown: {
        listening: listeningCount,
        reading: readingCount,
        speaking: speakingCount,
        vocabulary: wordCount,
      },
      categoryBreakdown: {
        course: courseCategoryCount,
        vocabulary: vocabularyCategoryCount,
      },
      recentUsers: recentUsers.map((u) => this.toUserRow(u)),
    };
  }

  /* ----------------------------------------------------------------------
   * 分类管理
   * ---------------------------------------------------------------------- */

  listCategories(kind?: ContentCategoryKind) {
    const where = kind ? { kind } : {};
    return this.categories.find({
      where,
      order: { sortOrder: 'ASC', createdAt: 'DESC' },
    });
  }

  async createCategory(input: CategoryInput) {
    await this.ensureUniqueCategory(input.kind, input.code);
    return this.categories.save(this.categories.create({
      kind: input.kind,
      code: input.code,
      label: input.label,
      description: input.description,
      sortOrder: input.sortOrder ?? 0,
      isActive: input.isActive ?? true,
    }));
  }

  async updateCategory(id: string, input: Partial<CategoryInput>) {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) throw new NotFoundException('分类不存在');

    const nextKind = input.kind ?? category.kind;
    const nextCode = input.code ?? category.code;
    if (nextKind !== category.kind || nextCode !== category.code) {
      await this.ensureUniqueCategory(nextKind, nextCode, id);
    }

    if (input.kind !== undefined) category.kind = input.kind;
    if (input.code !== undefined) category.code = input.code;
    if (input.label !== undefined) category.label = input.label;
    if (input.description !== undefined) category.description = input.description;
    if (input.sortOrder !== undefined) category.sortOrder = input.sortOrder;
    if (input.isActive !== undefined) category.isActive = input.isActive;
    return this.categories.save(category);
  }

  async deleteCategory(id: string) {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) throw new NotFoundException('分类不存在');

    if (category.kind === ContentCategoryKind.COURSE) {
      const used = await this.courses.count({ where: { category: category.code as CourseCategory } });
      if (used > 0) {
        throw new BadRequestException('该课程分类下还有课程，不能删除');
      }
    }

    if (category.kind === ContentCategoryKind.VOCABULARY) {
      const used = await this.words.count({ where: { category: category.code } });
      if (used > 0) {
        throw new BadRequestException('该词汇分类下还有单词，不能删除');
      }
    }

    await this.categories.remove(category);
    return { deleted: true };
  }

  /* ----------------------------------------------------------------------
   * 用户管理
   * ---------------------------------------------------------------------- */

  async listUsers() {
    const users = await this.users.find({
      order: { createdAt: 'DESC' },
      take: 200,
    });
    return users.map((u) => this.toUserRow(u));
  }

  async setUserActive(id: string, isActive: boolean) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('用户不存在');
    user.isActive = isActive;
    return this.toUserRow(await this.users.save(user));
  }

  /* ----------------------------------------------------------------------
   * 课程管理
   * ---------------------------------------------------------------------- */

  async listCourses() {
    return this.courses.find({
      order: { sortOrder: 'ASC', createdAt: 'DESC' },
    });
  }

  async getCourse(id: string) {
    const course = await this.courses.findOne({ where: { id } });
    if (!course) throw new NotFoundException('课程不存在');
    const lessons = await this.lessons.find({
      where: { courseId: id },
      order: { sortOrder: 'ASC' },
    });
    return { ...course, lessons };
  }

  async createCourse(input: CourseInput) {
    await this.ensureCategory(ContentCategoryKind.COURSE, input.category);
    const course = this.courses.create({
      title: input.title,
      description: input.description,
      coverUrl: input.coverUrl,
      category: input.category,
      level: input.level,
      totalMinutes: input.totalMinutes ?? 0,
      lessonCount: input.lessonCount ?? 0,
      vipOnly: input.vipOnly ?? false,
      sortOrder: input.sortOrder ?? 0,
      isPublished: input.isPublished ?? false,
    });
    return this.courses.save(course);
  }

  async updateCourse(id: string, input: Partial<CourseInput>) {
    const course = await this.courses.findOne({ where: { id } });
    if (!course) throw new NotFoundException('课程不存在');

    if (input.category) {
      await this.ensureCategory(ContentCategoryKind.COURSE, input.category);
      course.category = input.category;
    }
    if (input.title !== undefined) course.title = input.title;
    if (input.description !== undefined) course.description = input.description;
    if (input.coverUrl !== undefined) course.coverUrl = input.coverUrl;
    if (input.level !== undefined) course.level = input.level;
    if (input.totalMinutes !== undefined) course.totalMinutes = input.totalMinutes;
    if (input.lessonCount !== undefined) course.lessonCount = input.lessonCount;
    if (input.vipOnly !== undefined) course.vipOnly = input.vipOnly;
    if (input.sortOrder !== undefined) course.sortOrder = input.sortOrder;
    if (input.isPublished !== undefined) course.isPublished = input.isPublished;
    return this.courses.save(course);
  }

  async deleteCourse(id: string) {
    const course = await this.courses.findOne({ where: { id } });
    if (!course) throw new NotFoundException('课程不存在');
    await this.courses.remove(course);
    return { deleted: true };
  }

  async setCoursePublished(id: string, isPublished: boolean) {
    const course = await this.courses.findOne({ where: { id } });
    if (!course) throw new NotFoundException('课程不存在');
    course.isPublished = isPublished;
    return this.courses.save(course);
  }

  async listLessons(courseId: string) {
    const course = await this.courses.findOne({ where: { id: courseId } });
    if (!course) throw new NotFoundException('课程不存在');
    return this.lessons.find({
      where: { courseId },
      order: { sortOrder: 'ASC' },
    });
  }

  async getLesson(id: string) {
    const lesson = await this.lessons.findOne({ where: { id } });
    if (!lesson) throw new NotFoundException('课时不存在');
    return lesson;
  }

  async createLesson(courseId: string, input: LessonInput) {
    const course = await this.courses.findOne({ where: { id: courseId } });
    if (!course) throw new NotFoundException('课程不存在');
    return this.lessons.save(this.lessons.create({
      courseId,
      title: input.title,
      content: input.content,
      audioUrl: input.audioUrl,
      keyPoints: input.keyPoints,
      sortOrder: input.sortOrder ?? 0,
      estimatedMinutes: input.estimatedMinutes ?? 0,
    }));
  }

  async updateLesson(id: string, input: Partial<LessonInput>) {
    const lesson = await this.lessons.findOne({ where: { id } });
    if (!lesson) throw new NotFoundException('课时不存在');
    if (input.title !== undefined) lesson.title = input.title;
    if (input.content !== undefined) lesson.content = input.content;
    if (input.audioUrl !== undefined) lesson.audioUrl = input.audioUrl;
    if (input.keyPoints !== undefined) lesson.keyPoints = input.keyPoints;
    if (input.sortOrder !== undefined) lesson.sortOrder = input.sortOrder;
    if (input.estimatedMinutes !== undefined) lesson.estimatedMinutes = input.estimatedMinutes;
    return this.lessons.save(lesson);
  }

  async deleteLesson(id: string) {
    const lesson = await this.lessons.findOne({ where: { id } });
    if (!lesson) throw new NotFoundException('课时不存在');
    await this.lessons.remove(lesson);
    return { deleted: true };
  }

  /* ----------------------------------------------------------------------
   * 学习资料统一管理(听力 / 阅读 / 口语 / 词汇)
   * ---------------------------------------------------------------------- */

  async listMaterials() {
    const [listening, reading, speaking, words] = await Promise.all([
      this.listening.find({ order: { createdAt: 'DESC' }, take: 120 }),
      this.reading.find({ order: { createdAt: 'DESC' }, take: 120 }),
      this.speaking.find({ order: { createdAt: 'DESC' }, take: 120 }),
      this.words.find({ order: { frequency: 'DESC' }, take: 120 }),
    ]);

    return [
      ...listening.map((item) => ({
        id: item.id,
        kind: 'listening' as const,
        title: item.title,
        category: item.type,
        level: item.level,
        status: item.isPublished ? 'published' : 'draft',
        metric: `${Math.round(item.durationSec / 60)} min`,
        createdAt: item.createdAt,
      })),
      ...reading.map((item) => ({
        id: item.id,
        kind: 'reading' as const,
        title: item.title,
        category: item.type,
        level: item.level,
        status: item.isPublished ? 'published' : 'draft',
        metric: `${item.wordCount} words`,
        createdAt: item.createdAt,
      })),
      ...speaking.map((item) => ({
        id: item.id,
        kind: 'speaking' as const,
        title: item.question,
        category: item.category,
        level: item.ieltsPart || item.scenarioTag || '-',
        status: item.isPublished ? 'published' : 'draft',
        metric: `freq ${item.frequency}`,
        createdAt: item.createdAt,
      })),
      ...words.map((item) => ({
        id: item.id,
        kind: 'vocabulary' as const,
        title: item.word,
        category: item.category || '-',
        level: item.phoneticUs || item.phoneticUk || '-',
        status: item.isPublished ? 'published' : 'draft',
        metric: `freq ${item.frequency}`,
        createdAt: item.createdAt,
      })),
    ];
  }

  async getMaterial(kind: MaterialKind, id: string) {
    if (kind === 'listening') {
      const item = await this.listening.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      return item;
    }
    if (kind === 'reading') {
      const item = await this.reading.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      return item;
    }
    if (kind === 'speaking') {
      const item = await this.speaking.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      return item;
    }
    const item = await this.words.findOne({ where: { id } });
    if (!item) throw new NotFoundException('学习资料不存在');
    return item;
  }

  async updateMaterial(
    kind: MaterialKind,
    id: string,
    input: any,
  ) {
    if (kind === 'listening') return this.updateListening(id, input);
    if (kind === 'reading') return this.updateReading(id, input);
    if (kind === 'speaking') return this.updateSpeaking(id, input);
    if (kind === 'vocabulary') return this.updateWord(id, input);
    throw new BadRequestException(`不支持的资料类型: ${kind}`);
  }

  async deleteMaterial(kind: MaterialKind, id: string) {
    if (kind === 'listening') return this.deleteListening(id);
    if (kind === 'reading') return this.deleteReading(id);
    if (kind === 'speaking') return this.deleteSpeaking(id);
    if (kind === 'vocabulary') return this.deleteWord(id);
    throw new BadRequestException(`不支持的资料类型: ${kind}`);
  }

  async setMaterialPublished(kind: MaterialKind, id: string, isPublished: boolean) {
    if (kind === 'listening') {
      const item = await this.listening.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      item.isPublished = isPublished;
      return this.listening.save(item);
    }

    if (kind === 'reading') {
      const item = await this.reading.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      item.isPublished = isPublished;
      return this.reading.save(item);
    }

    if (kind === 'speaking') {
      const item = await this.speaking.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      item.isPublished = isPublished;
      return this.speaking.save(item);
    }

    if (kind === 'vocabulary') {
      const item = await this.words.findOne({ where: { id } });
      if (!item) throw new NotFoundException('学习资料不存在');
      item.isPublished = isPublished;
      return this.words.save(item);
    }

    throw new BadRequestException(`不支持的资料类型: ${kind}`);
  }

  async createListening(input: ListeningInput) {
    return this.listening.save(this.listening.create({
      title: input.title,
      type: input.type,
      level: input.level,
      audioUrl: input.audioUrl,
      transcript: input.transcript,
      durationSec: input.durationSec ?? 0,
      questions: input.questions,
      isPublished: input.isPublished ?? false,
    }));
  }

  async updateListening(id: string, input: Partial<ListeningInput>) {
    const item = await this.listening.findOne({ where: { id } });
    if (!item) throw new NotFoundException('听力材料不存在');
    if (input.title !== undefined) item.title = input.title;
    if (input.type !== undefined) item.type = input.type;
    if (input.level !== undefined) item.level = input.level;
    if (input.audioUrl !== undefined) item.audioUrl = input.audioUrl;
    if (input.transcript !== undefined) item.transcript = input.transcript;
    if (input.durationSec !== undefined) item.durationSec = input.durationSec;
    if (input.questions !== undefined) item.questions = input.questions;
    if (input.isPublished !== undefined) item.isPublished = input.isPublished;
    return this.listening.save(item);
  }

  async deleteListening(id: string) {
    const item = await this.listening.findOne({ where: { id } });
    if (!item) throw new NotFoundException('听力材料不存在');
    await this.listening.remove(item);
    return { deleted: true };
  }

  async createReading(input: ReadingInput) {
    return this.reading.save(this.reading.create({
      title: input.title,
      type: input.type,
      level: input.level,
      content: input.content,
      wordCount:
        input.wordCount ?? input.content.split(/\s+/).filter(Boolean).length,
      questions: input.questions,
      glossary: input.glossary,
      isPublished: input.isPublished ?? false,
    }));
  }

  async updateReading(id: string, input: Partial<ReadingInput>) {
    const item = await this.reading.findOne({ where: { id } });
    if (!item) throw new NotFoundException('阅读文章不存在');
    if (input.title !== undefined) item.title = input.title;
    if (input.type !== undefined) item.type = input.type;
    if (input.level !== undefined) item.level = input.level;
    if (input.content !== undefined) item.content = input.content;
    if (input.wordCount !== undefined) {
      item.wordCount = input.wordCount;
    } else if (input.content !== undefined) {
      item.wordCount = input.content.split(/\s+/).filter(Boolean).length;
    }
    if (input.questions !== undefined) item.questions = input.questions;
    if (input.glossary !== undefined) item.glossary = input.glossary;
    if (input.isPublished !== undefined) item.isPublished = input.isPublished;
    return this.reading.save(item);
  }

  async deleteReading(id: string) {
    const item = await this.reading.findOne({ where: { id } });
    if (!item) throw new NotFoundException('阅读文章不存在');
    await this.reading.remove(item);
    return { deleted: true };
  }

  async createSpeaking(input: SpeakingInput) {
    return this.speaking.save(this.speaking.create({
      question: input.question,
      questionZh: input.questionZh,
      category: input.category,
      ieltsPart: input.ieltsPart,
      scenarioTag: input.scenarioTag,
      sampleAnswer: input.sampleAnswer,
      hints: input.hints,
      frequency: input.frequency ?? 0,
      isPublished: input.isPublished ?? false,
    }));
  }

  async updateSpeaking(id: string, input: Partial<SpeakingInput>) {
    const item = await this.speaking.findOne({ where: { id } });
    if (!item) throw new NotFoundException('口语题目不存在');
    if (input.question !== undefined) item.question = input.question;
    if (input.questionZh !== undefined) item.questionZh = input.questionZh;
    if (input.category !== undefined) item.category = input.category;
    if (input.ieltsPart !== undefined) item.ieltsPart = input.ieltsPart;
    if (input.scenarioTag !== undefined) item.scenarioTag = input.scenarioTag;
    if (input.sampleAnswer !== undefined) item.sampleAnswer = input.sampleAnswer;
    if (input.hints !== undefined) item.hints = input.hints;
    if (input.frequency !== undefined) item.frequency = input.frequency;
    if (input.isPublished !== undefined) item.isPublished = input.isPublished;
    return this.speaking.save(item);
  }

  async deleteSpeaking(id: string) {
    const item = await this.speaking.findOne({ where: { id } });
    if (!item) throw new NotFoundException('口语题目不存在');
    await this.speaking.remove(item);
    return { deleted: true };
  }

  async createWord(input: WordInput) {
    await this.ensureUniqueWord(input.word);
    await this.ensureCategory(ContentCategoryKind.VOCABULARY, input.category);

    const definitions = input.meaning
      ? [{ pos: input.pos || '', meaning: input.meaning }]
      : null;
    const examples = input.example
      ? [{ en: input.example, zh: input.exampleZh || '' }]
      : null;

    const entity = this.words.create({
      word: input.word,
      category: input.category,
      phoneticUs: input.phoneticUs,
      phoneticUk: input.phoneticUk,
      audioUrl: input.audioUrl,
      definitions,
      examples,
      frequency: input.frequency ?? 50,
      isPublished: input.isPublished ?? false,
    } as Partial<Word>);
    return this.words.save(entity);
  }

  async updateWord(id: string, input: Partial<WordInput>) {
    const item = await this.words.findOne({ where: { id } });
    if (!item) throw new NotFoundException('单词不存在');

    if (input.word !== undefined && input.word !== item.word) {
      await this.ensureUniqueWord(input.word, id);
      item.word = input.word;
    }
    if (input.category !== undefined) {
      await this.ensureCategory(ContentCategoryKind.VOCABULARY, input.category);
      item.category = input.category;
    }
    if (input.phoneticUs !== undefined) item.phoneticUs = input.phoneticUs;
    if (input.phoneticUk !== undefined) item.phoneticUk = input.phoneticUk;
    if (input.audioUrl !== undefined) item.audioUrl = input.audioUrl;
    if (
      input.meaning !== undefined ||
      input.example !== undefined ||
      input.exampleZh !== undefined ||
      input.pos !== undefined
    ) {
      const currentDefinition = Array.isArray(item.definitions)
        ? (item.definitions[0] as { pos?: string; meaning?: string })
        : null;
      const nextMeaning = input.meaning ?? currentDefinition?.meaning;
      const nextPos = input.pos ?? currentDefinition?.pos;

      item.definitions = nextMeaning
        ? [{ pos: nextPos || '', meaning: nextMeaning }]
        : null;

      const currentExample = Array.isArray(item.examples)
        ? (item.examples[0] as { en?: string; zh?: string })
        : null;
      const nextExample = input.example ?? currentExample?.en;
      const nextExampleZh = input.exampleZh ?? currentExample?.zh;

      item.examples = nextExample
        ? [{ en: nextExample, zh: nextExampleZh || '' }]
        : null;
    }
    if (input.frequency !== undefined) item.frequency = input.frequency;
    if (input.isPublished !== undefined) item.isPublished = input.isPublished;
    return this.words.save(item);
  }

  async deleteWord(id: string) {
    const item = await this.words.findOne({ where: { id } });
    if (!item) throw new NotFoundException('单词不存在');
    await this.words.remove(item);
    return { deleted: true };
  }

  /* ----------------------------------------------------------------------
   * 文件上传(支持多类型,带校验)
   * ---------------------------------------------------------------------- */

  async saveUpload(
    file: Express.Multer.File,
    category: UploadCategory = 'misc',
  ) {
    if (!file) {
      throw new BadRequestException('未提供文件');
    }

    const config = UPLOAD_CONFIGS[category];
    if (!config) {
      throw new BadRequestException(`不支持的上传类型: ${category}`);
    }

    if (file.size > config.maxSize) {
      throw new BadRequestException(
        `文件过大,${category} 类型最大允许 ${this.formatSize(config.maxSize)}`,
      );
    }

    const safeOriginalName = basename(file.originalname);
    const ext = extname(safeOriginalName).toLowerCase();

    if (config.allowedExt.length > 0 && !config.allowedExt.includes(ext)) {
      throw new BadRequestException(
        `不支持的文件类型 ${ext},${category} 仅支持: ${config.allowedExt.join(', ')}`,
      );
    }

    if (config.allowedMime.length > 0 && !config.allowedMime.includes(file.mimetype)) {
      throw new BadRequestException(`不支持的 MIME 类型: ${file.mimetype}`);
    }

    const filename = `${Date.now()}-${randomUUID()}${ext}`;
    const dir = join(this.uploadRoot, config.subDir);
    const fullPath = join(dir, filename);

    try {
      await mkdir(dir, { recursive: true });
      await writeFile(fullPath, file.buffer);
    } catch (err) {
      this.logger.error(`文件写入失败 ${fullPath}`, err);
      throw new InternalServerErrorException('文件保存失败');
    }

    const relativeUrl = `/uploads/${config.subDir}/${filename}`;
    const fullUrl = this.publicBaseUrl
      ? `${this.publicBaseUrl}${relativeUrl}`
      : relativeUrl;

    this.logger.log(
      `Uploaded: ${filename} (${this.formatSize(file.size)}) -> ${config.subDir}/`,
    );

    return {
      url: fullUrl,
      relativeUrl,
      filename,
      originalName: safeOriginalName,
      size: file.size,
      mimetype: file.mimetype,
      category,
    };
  }

  /* ----------------------------------------------------------------------
   * 工具方法
   * ---------------------------------------------------------------------- */

  private async ensureCategory(
    kind: ContentCategoryKind,
    code?: string,
  ) {
    if (!code) return null;
    const category = await this.categories.findOne({ where: { kind, code } });
    if (!category || !category.isActive) {
      throw new BadRequestException(`分类不存在或已停用: ${code}`);
    }
    return category;
  }

  private async ensureUniqueCategory(
    kind: ContentCategoryKind,
    code: string,
    ignoreId?: string,
  ) {
    const existed = await this.categories.findOne({ where: { kind, code } });
    if (existed && existed.id !== ignoreId) {
      throw new BadRequestException(`分类已存在: ${code}`);
    }
  }

  private async ensureUniqueWord(word: string, ignoreId?: string) {
    const existed = await this.words.findOne({ where: { word } });
    if (existed && existed.id !== ignoreId) {
      throw new BadRequestException(`单词已存在: ${word}`);
    }
  }

  private toUserRow(user: User) {
    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      role: user.role,
      englishLevel: user.englishLevel,
      learningGoal: user.learningGoal,
      streakDays: user.streakDays,
      totalMinutes: user.totalMinutes,
      isActive: user.isActive,
      createdAt: user.createdAt,
    };
  }

  private formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
  }
}
