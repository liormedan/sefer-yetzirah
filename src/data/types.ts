export type VisualDiagramId =
  | `sy-ch1-${string}`
  | `sy-ch2-${string}`
  | `sy-ch3-${string}`
  | `sy-ch4-${string}`
  | `sy-ch5-${string}`
  | `sy-ch6-${string}`;

export interface TextSegment {
  text: string;
  termId?: string;
}

export interface CommentaryLink {
  id: string;
  quote: string;
  sourceTitle: string;
  commentaryText: string;
  plainSummary: string;
  termIds?: string[];
}

export interface StepBreakdown {
  stepNumber: number;
  heading: string;
  explanation: string;
}

export interface SimpleExplanation {
  oneSentence: string;
  everydayAnalogy: {
    title: string;
    body: string;
  };
  steps: StepBreakdown[];
  keyTakeaways: string[];
  antiCorporealityNote: string;
}

export interface DiagramStepInfo {
  label: string;
  description: string;
}

export interface MishnaDocument {
  id: string;
  mishnaLabel: string;
  order: number;
  shortTitle: string;
  subtitle: string;
  graSourceRef: string;
  graText: TextSegment[];
  commentaries: CommentaryLink[];
  simpleExplanation: SimpleExplanation;
  visualDiagramId: VisualDiagramId;
  diagramSteps: DiagramStepInfo[];
  illustration: {
    src: string;
    alt: string;
    caption: string;
  };
  glossaryIds: string[];
}

export interface ChapterData {
  id: string;
  chapterNumber: number;
  numberLabel: string;
  title: string;
  intro: string;
  mishnayot: MishnaDocument[];
}

export interface ChapterMeta {
  id: string;
  chapterNumber: number;
  hebrewNumber: string;
  title: string;
  subtitle: string;
  available: boolean;
  reviewSubtitle: string;
}

export interface SummaryPillar {
  number: number;
  title: string;
  coreIdea: string;
  practicalTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterReviewData {
  chapterLabel: string;
  chapterSubtitle: string;
  pillars: SummaryPillar[];
  questions: QuizQuestion[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  shortDef: string;
  simpleExplanation: string;
  analogy: string;
  category: 'ספירות' | 'אותיות' | 'עולם-שנה-נפש' | 'יסודות';
}
