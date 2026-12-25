import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SimulationId, UserProgressState } from '../types/physics';

const PROGRESS_STORAGE_KEY = 'virtual_physics_lab_10_progress_v1';
const THEME_STORAGE_KEY = 'virtual_physics_lab_10_theme_v1';

const DEFAULT_PROGRESS: UserProgressState = {
  completedLessons: [],
  exploredSimulations: [],
  solvedWhatIfs: [],
  quizScores: {},
  answeredQuestions: [],
};

interface LabContextValue {
  progress: UserProgressState;
  isDark: boolean;
  toggleTheme: () => void;
  markLessonCompleted: (lessonId: string) => void;
  toggleLessonCompleted: (lessonId: string) => void;
  markSimulationExplored: (simId: SimulationId) => void;
  markWhatIfSolved: (id: string) => void;
  markQuestionAnswered: (questionId: string) => void;
  recordQuizScore: (chapterId: string, score: number, total: number) => void;
  resetAllProgress: () => void;
}

const LabContext = createContext<LabContextValue | null>(null);

export const LabProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [progress, setProgress] = useState<UserProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        exploredSimulations: Array.isArray(parsed.exploredSimulations) ? parsed.exploredSimulations : [],
        solvedWhatIfs: Array.isArray(parsed.solvedWhatIfs) ? parsed.solvedWhatIfs : [],
        quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
        answeredQuestions: Array.isArray(parsed.answeredQuestions) ? parsed.answeredQuestions : [],
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const markLessonCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  }, []);

  const toggleLessonCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const markSimulationExplored = useCallback((simId: SimulationId) => {
    setProgress((prev) => {
      if (prev.exploredSimulations.includes(simId)) return prev;
      return { ...prev, exploredSimulations: [...prev.exploredSimulations, simId] };
    });
  }, []);

  const markWhatIfSolved = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.solvedWhatIfs.includes(id)) return prev;
      return { ...prev, solvedWhatIfs: [...prev.solvedWhatIfs, id] };
    });
  }, []);

  const markQuestionAnswered = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (prev.answeredQuestions.includes(questionId)) return prev;
      return { ...prev, answeredQuestions: [...prev.answeredQuestions, questionId] };
    });
  }, []);

  const recordQuizScore = useCallback((chapterId: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizScores[chapterId];
      const bestScore = existing ? Math.max(existing.bestScore, score) : score;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [chapterId]: {
            score,
            total,
            bestScore,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return (
    <LabContext.Provider
      value={{
        progress,
        isDark,
        toggleTheme,
        markLessonCompleted,
        toggleLessonCompleted,
        markSimulationExplored,
        markWhatIfSolved,
        markQuestionAnswered,
        recordQuizScore,
        resetAllProgress,
      }}
    >
      {children}
    </LabContext.Provider>
  );
};

export const useLab = (): LabContextValue => {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error('useLab must be used inside LabProvider');
  return ctx;
};
