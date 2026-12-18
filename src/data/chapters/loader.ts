import { ChapterData, ChapterReviewData } from '../types';
import { CHAPTERS_META } from '../catalog';

const chapterCache = new Map<string, ChapterData>();
const reviewCache = new Map<string, ChapterReviewData>();

export async function loadChapter(chapterId: string): Promise<ChapterData | null> {
  const cached = chapterCache.get(chapterId);
  if (cached) return cached;

  let data: ChapterData | null = null;
  switch (chapterId) {
    case 'ch-1': {
      const m = await import('./ch-01');
      data = m.SY_CHAPTER1;
      break;
    }
    case 'ch-2': {
      const m = await import('./ch-02');
      data = m.SY_CHAPTER2;
      break;
    }
    case 'ch-3': {
      const m = await import('./ch-03');
      data = m.SY_CHAPTER3;
      break;
    }
    case 'ch-4': {
      const m = await import('./ch-04');
      data = m.SY_CHAPTER4;
      break;
    }
    case 'ch-5': {
      const m = await import('./ch-05');
      data = m.SY_CHAPTER5;
      break;
    }
    case 'ch-6': {
      const m = await import('./ch-06');
      data = m.SY_CHAPTER6;
      break;
    }
    default:
      data = null;
  }

  if (data) chapterCache.set(chapterId, data);
  return data;
}

export async function loadChapterReview(
  chapterId: string
): Promise<ChapterReviewData | null> {
  const cached = reviewCache.get(chapterId);
  if (cached) return cached;

  const meta = CHAPTERS_META.find((c) => c.id === chapterId);
  const chapterLabel = meta?.hebrewNumber ?? 'פרק א׳';
  const chapterSubtitle = meta?.reviewSubtitle ?? meta?.subtitle ?? '';

  let data: ChapterReviewData | null = null;
  switch (chapterId) {
    case 'ch-1': {
      const m = await import('./review-01');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH1_PILLARS, questions: m.SY_CH1_QUIZ };
      break;
    }
    case 'ch-2': {
      const m = await import('./review-02');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH2_PILLARS, questions: m.SY_CH2_QUIZ };
      break;
    }
    case 'ch-3': {
      const m = await import('./review-03');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH3_PILLARS, questions: m.SY_CH3_QUIZ };
      break;
    }
    case 'ch-4': {
      const m = await import('./review-04');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH4_PILLARS, questions: m.SY_CH4_QUIZ };
      break;
    }
    case 'ch-5': {
      const m = await import('./review-05');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH5_PILLARS, questions: m.SY_CH5_QUIZ };
      break;
    }
    case 'ch-6': {
      const m = await import('./review-06');
      data = { chapterLabel, chapterSubtitle, pillars: m.SY_CH6_PILLARS, questions: m.SY_CH6_QUIZ };
      break;
    }
    default:
      data = null;
  }

  if (data) reviewCache.set(chapterId, data);
  return data;
}
