import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { ChapterItem, FormulaItem, LessonItem, SimulationId } from '../types/physics';

export const ALL_CHAPTERS: ChapterItem[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export const ALL_LESSONS: LessonItem[] = ALL_CHAPTERS.flatMap((ch) => ch.lessons);

export const SIMULATION_LESSONS: LessonItem[] = ALL_LESSONS.filter(
  (l) => l.hasSimulation && l.simulationId
);

export const ALL_FORMULAS: FormulaItem[] = ALL_LESSONS.flatMap((l) => l.formulas);

export function findLessonBySimulationId(simId: SimulationId): LessonItem | undefined {
  return SIMULATION_LESSONS.find((l) => l.simulationId === simId);
}

export function findChapterById(chapterId: string): ChapterItem | undefined {
  return ALL_CHAPTERS.find((c) => c.id === chapterId);
}
