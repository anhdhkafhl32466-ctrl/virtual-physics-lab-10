export type NavTab =
  | 'dashboard'
  | 'curriculum'
  | 'lab'
  | 'formulas'
  | 'quiz'
  | 'progress';

export type SimulationId =
  | 'bai-3-sai-so'
  | 'bai-4-quang-duong-do-dich-chuyen'
  | 'bai-6-do-toc-do'
  | 'bai-9-bien-doi-deu'
  | 'bai-10-roi-tu-do'
  | 'bai-11-do-gia-toc-roi'
  | 'bai-12-chuyen-dong-nem'
  | 'bai-13-22-tong-hop-luc'
  | 'bai-14-dinh-luat-1-newton'
  | 'bai-15-dinh-luat-2-newton'
  | 'bai-16-dinh-luat-3-newton'
  | 'bai-18-luc-ma-sat'
  | 'bai-21-moment-luc'
  | 'bai-26-bao-toan-co-nang'
  | 'bai-29-30-bao-toan-dong-luong'
  | 'bai-32-luc-huong-tam'
  | 'bai-33-bien-dang-lo-xo'
  | 'bai-34-ap-suat-chat-long';

export interface PhysicalQuantity {
  symbolLatex: string;
  name: string;
  unit: string;
  isVector: boolean;
  description: string;
}

export interface FormulaItem {
  id: string;
  chapterId: string;
  lessonId: string;
  lessonTitle: string;
  title: string;
  latex: string;
  rawDocxText: string;
  symbols: {
    symbolLatex: string;
    meaning: string;
    unit: string;
    isVector: boolean;
  }[];
  conditions: string;
  relationships: string;
  realWorldExample: string;
  simulationId: SimulationId;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  lessonId?: string;
  lessonLabel?: string;
  sectionGroup?: 'theory' | 'experiment' | 'calculation';
  simulationId: SimulationId;
  type: 'mcq' | 'numeric' | 'visual' | 'prediction' | 'application';
  typeLabel: string;
  question: string;
  visualType?:
    | 'ruler-reading'
    | 'vt-graph-accel'
    | 'newton-tube'
    | 'projectile-dual'
    | 'force-parallelogram'
    | 'lever-moment'
    | 'pendulum-energy'
    | 'cart-collision'
    | 'circular-vectors'
    | 'hooke-spring'
    | 'fluid-pressure';
  options?: string[];
  correctOptionIndex?: number;
  correctNumeric?: number;
  numericTolerance?: number;
  numericUnit?: string;
  explanation: string;
  relatedFormulaLatex: string;
}

export interface LessonItem {
  id: string;
  code: string;
  title: string;
  chapterId: string;
  hasSimulation: boolean;
  simulationId?: SimulationId;
  generalExperimentDocx?: string;
  theory: {
    phenomenon: string;
    essence: string;
    idealAssumptions?: string[];
    quantities?: PhysicalQuantity[];
    sgkNote?: string;
  };
  formulas: FormulaItem[];
  miniQuestions: QuizQuestion[];
}

export interface ChapterItem {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  accentColor: string;
  iconName: string;
  totalLessonsCount: number;
  simulationsCount: number;
  lessons: LessonItem[];
}

export interface WhatIfScenario {
  id: string;
  chapterId: string;
  chapterLabel: string;
  title: string;
  question: string;
  formulaLatex: string;
  options: string[];
  correctIndex: number;
  beforeLabel: string;
  afterLabel: string;
  beforeValue: number;
  afterValue: number;
  unit: string;
  parameterChangeText: string;
  explanation: string;
  simulationId: SimulationId;
}

export interface SimulationDisplayToggles {
  showVectors: boolean;
  showTrajectory: boolean;
  showAnnotations: boolean;
  showGraph: boolean;
}

export interface UserProgressState {
  completedLessons: string[];
  exploredSimulations: SimulationId[];
  solvedWhatIfs: string[];
  quizScores: Record<string, { score: number; total: number; bestScore: number; updatedAt: string }>;
  answeredQuestions: string[];
}
