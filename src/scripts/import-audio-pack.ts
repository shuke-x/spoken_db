import { existsSync, mkdirSync, readFileSync, cpSync } from 'fs';
import { join, resolve } from 'path';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DataSource, Repository } from 'typeorm';
import { AppModule } from '../app.module';
import { ListeningMaterial } from '../modules/listening/listening.entity';
import { SpeakingTopic } from '../modules/speaking/speaking.entity';
import { Word } from '../modules/vocabulary/vocabulary.entity';

type AudioPack<T> = {
  category: string;
  categoryZh?: string;
  total: number;
  items: T[];
};

type ListeningItem = {
  title: string;
  audioUrl: string;
  type: string;
  level: string;
  durationSec: number;
  transcript: string;
  questions: unknown[];
};

type SpeakingItem = {
  question: string;
  questionZh?: string;
  category: string;
  ieltsPart?: string | null;
  scenarioTag?: string | null;
  questionAudioUrl: string;
  sampleAnswerAudioUrl: string;
  sampleAnswer: Record<string, unknown>;
  hints?: Record<string, unknown>;
  frequency: number;
};

type VocabularyItem = {
  word: string;
  phoneticUs?: string;
  meaning: string;
  pos?: string;
  example?: string;
  exampleZh?: string;
  audioUrl: string;
  frequency: number;
};

type Counts = { inserted: number; updated: number };

const DEFAULT_SOURCE = '/Users/shuke/Downloads/audio-pack';
type ImportTarget = 'listening' | 'speaking' | 'vocabulary';

function argValue(name: string) {
  const prefix = `--${name}=`;
  return process.argv.find((arg) => arg.startsWith(prefix))?.slice(prefix.length);
}

function hasArg(name: string) {
  return process.argv.includes(`--${name}`);
}

function readPack<T>(sourceDir: string, fileName: string): AudioPack<T> {
  const filePath = join(sourceDir, 'data', fileName);
  if (!existsSync(filePath)) {
    throw new Error(`Missing audio-pack JSON file: ${filePath}`);
  }
  return JSON.parse(readFileSync(filePath, 'utf8')) as AudioPack<T>;
}

async function upsertBy<T extends { id: string }>(
  repo: Repository<T>,
  where: Partial<T>,
  values: Partial<T>,
): Promise<'inserted' | 'updated'> {
  const existing = await repo.findOne({ where: where as any });
  if (existing) {
    await repo.save(repo.create({ ...existing, ...values } as any));
    return 'updated';
  }
  await repo.save(repo.create(values as any));
  return 'inserted';
}

function addCount(counts: Counts, result: 'inserted' | 'updated') {
  counts[result] += 1;
}

function copyAudio(sourceDir: string, logger: Logger) {
  const sourceAudioDir = join(sourceDir, 'audio');
  if (!existsSync(sourceAudioDir)) {
    throw new Error(`Missing audio directory: ${sourceAudioDir}`);
  }

  const targetAudioDir = resolve(process.cwd(), 'uploads', 'audio');
  mkdirSync(targetAudioDir, { recursive: true });
  cpSync(sourceAudioDir, targetAudioDir, { recursive: true });
  logger.log(`Audio files copied to ${targetAudioDir}`);
}

async function importListening(ds: DataSource, sourceDir: string) {
  const pack = readPack<ListeningItem>(sourceDir, 'listening-with-audio.json');
  const repo = ds.getRepository(ListeningMaterial);
  const counts: Counts = { inserted: 0, updated: 0 };

  for (const item of pack.items) {
    const result = await upsertBy(repo, { title: item.title } as any, {
      title: item.title,
      type: item.type as any,
      level: item.level as any,
      audioUrl: item.audioUrl,
      transcript: item.transcript,
      durationSec: item.durationSec,
      questions: item.questions as any,
      isPublished: true,
    });
    addCount(counts, result);
  }

  return counts;
}

async function importSpeaking(ds: DataSource, sourceDir: string) {
  const pack = readPack<SpeakingItem>(sourceDir, 'speaking-with-audio.json');
  const repo = ds.getRepository(SpeakingTopic);
  const counts: Counts = { inserted: 0, updated: 0 };

  for (const item of pack.items) {
    const result = await upsertBy(repo, { question: item.question } as any, {
      question: item.question,
      questionZh: item.questionZh || null,
      category: item.category as any,
      ieltsPart: (item.ieltsPart || null) as any,
      scenarioTag: item.scenarioTag || null,
      frequency: item.frequency,
      hints: {
        ...(item.hints || {}),
        questionAudioUrl: item.questionAudioUrl,
      },
      sampleAnswer: {
        ...item.sampleAnswer,
        audioUrl: item.sampleAnswerAudioUrl,
      },
      isPublished: true,
    });
    addCount(counts, result);
  }

  return counts;
}

async function importVocabulary(ds: DataSource, sourceDir: string) {
  const pack = readPack<VocabularyItem>(sourceDir, 'vocabulary-with-audio.json');
  const repo = ds.getRepository(Word);
  const counts: Counts = { inserted: 0, updated: 0 };

  for (const item of pack.items) {
    const result = await upsertBy(repo, { word: item.word } as any, {
      word: item.word,
      phoneticUs: item.phoneticUs || null,
      phoneticUk: null,
      audioUrl: item.audioUrl,
      definitions: [{ pos: item.pos, meaning: item.meaning }],
      examples: [{ en: item.example, zh: item.exampleZh, audioUrl: item.audioUrl }] as any,
      category: 'general',
      frequency: item.frequency,
      isPublished: true,
    });
    addCount(counts, result);
  }

  return counts;
}

async function bootstrap() {
  const logger = new Logger('AudioPackImport');
  const sourceDir = resolve(argValue('source') || process.env.AUDIO_PACK_DIR || DEFAULT_SOURCE);
  const only = argValue('only') as ImportTarget | undefined;
  const should = (target: ImportTarget) => !only || only === target;

  if (!existsSync(sourceDir)) {
    throw new Error(`Audio pack directory does not exist: ${sourceDir}`);
  }
  if (only && !['listening', 'speaking', 'vocabulary'].includes(only)) {
    throw new Error(`Invalid --only value: ${only}`);
  }

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });
  const ds = app.get(DataSource);

  try {
    if (hasArg('skip-audio-copy')) {
      logger.log('Audio copy skipped by --skip-audio-copy');
    } else {
      copyAudio(sourceDir, logger);
    }

    if (should('listening')) {
      const listening = await importListening(ds, sourceDir);
      logger.log(`Listening: ${listening.inserted} inserted, ${listening.updated} updated`);
    }

    if (should('speaking')) {
      const speaking = await importSpeaking(ds, sourceDir);
      logger.log(`Speaking: ${speaking.inserted} inserted, ${speaking.updated} updated`);
    }

    if (should('vocabulary')) {
      const vocabulary = await importVocabulary(ds, sourceDir);
      logger.log(`Vocabulary: ${vocabulary.inserted} inserted, ${vocabulary.updated} updated`);
    }

    logger.log('Audio pack import completed.');
  } finally {
    await app.close();
  }
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
