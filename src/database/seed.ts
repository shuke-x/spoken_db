/**
 * 数据库种子数据导入脚本
 *
 * 使用方法:
 *   docker compose exec api npm run seed       # Docker 环境
 *   npm run seed                                # 本地环境
 *
 * 特性:
 * - 幂等执行(已存在的不重复插入)
 * - 可单独导入某一类:npm run seed -- --only=speaking
 */

import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AppModule } from '../app.module';

import { SpeakingTopic } from '../modules/speaking/speaking.entity';
import { Course, CourseCategory } from '../modules/courses/course.entity';
import { Lesson } from '../modules/courses/lesson.entity';
import { ListeningMaterial } from '../modules/listening/listening.entity';
import { ReadingArticle } from '../modules/reading/reading.entity';
import { ContentCategory, ContentCategoryKind } from '../modules/admin/content-category.entity';
import { ListeningType } from '../modules/listening/listening.entity';
import { ReadingType } from '../modules/reading/reading.entity';
import { SpeakingTopicCategory } from '../modules/speaking/speaking.entity';
import { Word } from '../modules/vocabulary/vocabulary.entity';

import { SPEAKING_TOPICS_SEED } from './seeds/speaking-topics.seed';
import { LESSONS_SEED, COURSES_SEED } from './seeds/lessons.seed';
import { LISTENING_SEED } from './seeds/listening.seed';
import { READING_SEED } from './seeds/reading.seed';
import { WORDS_SEED } from './seeds/words.seed';

const DEFAULT_CATEGORIES = [
  { kind: ContentCategoryKind.COURSE, code: CourseCategory.NEW_CONCEPT, label: '新概念风格', sortOrder: 1 },
  { kind: ContentCategoryKind.COURSE, code: CourseCategory.IELTS, label: '雅思', sortOrder: 2 },
  { kind: ContentCategoryKind.COURSE, code: CourseCategory.TRAVEL, label: '出国场景', sortOrder: 3 },
  { kind: ContentCategoryKind.COURSE, code: CourseCategory.DAILY, label: '日常', sortOrder: 4 },
  { kind: ContentCategoryKind.COURSE, code: CourseCategory.WORKPLACE, label: '职场', sortOrder: 5 },
  { kind: ContentCategoryKind.VOCABULARY, code: 'general', label: '通用词汇', sortOrder: 1 },
  { kind: ContentCategoryKind.VOCABULARY, code: 'ielts', label: '雅思词汇', sortOrder: 2 },
  { kind: ContentCategoryKind.VOCABULARY, code: 'travel', label: '出国旅行词汇', sortOrder: 3 },
  { kind: ContentCategoryKind.VOCABULARY, code: 'daily', label: '日常词汇', sortOrder: 4 },
  { kind: ContentCategoryKind.VOCABULARY, code: 'workplace', label: '职场词汇', sortOrder: 5 },
  { kind: ContentCategoryKind.LISTENING, code: ListeningType.INTENSIVE, label: '精听', sortOrder: 1 },
  { kind: ContentCategoryKind.LISTENING, code: ListeningType.EXTENSIVE, label: '泛听', sortOrder: 2 },
  { kind: ContentCategoryKind.LISTENING, code: ListeningType.IELTS, label: '雅思听力', sortOrder: 3 },
  { kind: ContentCategoryKind.READING, code: ReadingType.GRADED, label: '分级阅读', sortOrder: 1 },
  { kind: ContentCategoryKind.READING, code: ReadingType.IELTS, label: '雅思阅读', sortOrder: 2 },
  { kind: ContentCategoryKind.READING, code: ReadingType.ARTICLE, label: '文章', sortOrder: 3 },
  { kind: ContentCategoryKind.SPEAKING, code: SpeakingTopicCategory.IELTS, label: '雅思口语', sortOrder: 1 },
  { kind: ContentCategoryKind.SPEAKING, code: SpeakingTopicCategory.SCENARIO, label: '场景口语', sortOrder: 2 },
  { kind: ContentCategoryKind.SPEAKING, code: SpeakingTopicCategory.FREE_TALK, label: '自由对话', sortOrder: 3 },
];

async function bootstrap() {
  const logger = new Logger('Seed');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });
  const ds = app.get(DataSource);

  // 解析参数 --only=speaking
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const only = onlyArg ? onlyArg.split('=')[1] : null;
  const should = (name: string) => !only || only === name;

  try {
    // ============ 0. 分类表 ============
    {
      logger.log('🏷️ Seeding categories...');
      const repo = ds.getRepository(ContentCategory);
      let inserted = 0;
      let skipped = 0;
      for (const c of DEFAULT_CATEGORIES) {
        const exists = await repo.findOne({ where: { kind: c.kind, code: c.code } });
        if (exists) {
          skipped++;
          continue;
        }
        await repo.save(repo.create({
          kind: c.kind,
          code: c.code,
          label: c.label,
          sortOrder: c.sortOrder,
          isActive: true,
        }));
        inserted++;
      }
      logger.log(`   ✓ ${inserted} categories inserted, ${skipped} skipped`);
    }

    // ============ 1. 口语题库 ============
    if (should('speaking')) {
      logger.log('🎤 Seeding speaking topics...');
      const repo = ds.getRepository(SpeakingTopic);
      let inserted = 0, skipped = 0;
      for (const t of SPEAKING_TOPICS_SEED) {
        const exists = await repo.findOne({ where: { question: t.question } });
        if (exists) { skipped++; continue; }
        await repo.save(repo.create(t as any));
        inserted++;
      }
      logger.log(`   ✓ ${inserted} topics inserted, ${skipped} skipped (already exist)`);
    }

    // ============ 2. 课程 + 课时 ============
    if (should('courses')) {
      logger.log('📚 Seeding courses & lessons...');
      const courseRepo = ds.getRepository(Course);
      const lessonRepo = ds.getRepository(Lesson);

      let coursesInserted = 0, coursesSkipped = 0;
      let lessonsInserted = 0, lessonsSkipped = 0;
      for (const c of COURSES_SEED) {
        let course = await courseRepo.findOne({ where: { title: c.title } });
        if (course) {
          coursesSkipped++;
        } else {
          course = await courseRepo.save(courseRepo.create({
            title: c.title,
            description: c.description,
            category: c.category as any,
            level: c.level as any,
            lessonCount: c.lessonCount,
            totalMinutes: c.totalMinutes,
            vipOnly: c.vipOnly,
            sortOrder: c.sortOrder,
          }));
          coursesInserted++;
        }

        for (const lessonTitle of c.lessonTitles) {
          const l = LESSONS_SEED.find((item) => item.title === lessonTitle);
          if (!l) continue;

          const exists = await lessonRepo.findOne({ where: { title: l.title } });
          if (exists) {
            lessonsSkipped++;
            if (exists.courseId !== course.id) {
              await lessonRepo.update(exists.id, { courseId: course.id });
            }
            continue;
          }

          await lessonRepo.save(lessonRepo.create({
            title: l.title,
            content: l.content,
            keyPoints: l.keyPoints as any,
            sortOrder: l.sortOrder,
            estimatedMinutes: l.estimatedMinutes,
            courseId: course.id,
          }));
          lessonsInserted++;
        }
      }

      logger.log(`   ✓ ${coursesInserted} courses, ${lessonsInserted} lessons inserted; ${coursesSkipped}/${lessonsSkipped} skipped`);
    }

    // ============ 3. 听力材料 ============
    if (should('listening')) {
      logger.log('🎧 Seeding listening materials...');
      const repo = ds.getRepository(ListeningMaterial);
      let inserted = 0, skipped = 0;
      for (const l of LISTENING_SEED) {
        const exists = await repo.findOne({ where: { title: l.title } });
        if (exists) { skipped++; continue; }
        await repo.save(repo.create({
          title: l.title,
          type: l.type as any,
          level: l.level as any,
          audioUrl: l.audioUrl,
          transcript: l.transcript,
          durationSec: l.durationSec,
          questions: l.questions as any,
        }));
        inserted++;
      }
      logger.log(`   ✓ ${inserted} listening materials inserted, ${skipped} skipped`);
    }

    // ============ 4. 阅读文章 ============
    if (should('reading')) {
      logger.log('📰 Seeding reading articles...');
      const repo = ds.getRepository(ReadingArticle);
      let inserted = 0, skipped = 0;
      for (const r of READING_SEED) {
        const exists = await repo.findOne({ where: { title: r.title } });
        if (exists) { skipped++; continue; }
        await repo.save(repo.create({
          title: r.title,
          type: r.type as any,
          level: r.level as any,
          content: r.content,
          wordCount: r.wordCount,
          questions: r.questions as any,
          glossary: r.glossary as any,
        }));
        inserted++;
      }
      logger.log(`   ✓ ${inserted} reading articles inserted, ${skipped} skipped`);
    }

    // ============ 5. 词汇 ============
    if (should('words')) {
      logger.log('📖 Seeding words...');
      const repo = ds.getRepository(Word);
      let inserted = 0, skipped = 0;
      for (const w of WORDS_SEED) {
        const exists = await repo.findOne({ where: { word: w.word } });
        if (exists) { skipped++; continue; }
        await repo.save(repo.create({
          word: w.word,
          phoneticUs: w.phoneticUs,
          phoneticUk: w.phoneticUk,
          definitions: w.definitions as any,
          examples: w.examples as any,
          category: w.category,
          frequency: w.frequency,
        }));
        inserted++;
      }
      logger.log(`   ✓ ${inserted} words inserted, ${skipped} skipped`);
    }

    logger.log('✅ All seed data processed successfully.');
  } catch (err) {
    logger.error('❌ Seed failed:', err);
    process.exit(1);
  } finally {
    await app.close();
  }
}

bootstrap();
