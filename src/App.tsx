import React, { useState, useCallback } from 'react';
import { Header } from './components/layout/Header';
import { DashboardPage } from './components/pages/DashboardPage';
import { CurriculumPage } from './components/pages/CurriculumPage';
import { VirtualLabPage } from './components/pages/VirtualLabPage';
import { FormulaExplorerPage } from './components/pages/FormulaExplorerPage';
import { QuizPage } from './components/pages/QuizPage';
import { ProgressPage } from './components/pages/ProgressPage';
import { NavTab, SimulationId } from './types/physics';
import {
  ALL_CHAPTERS,
  SIMULATION_LESSONS,
  findLessonBySimulationId,
} from './data/curriculum';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('chuong-2');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('bai-12');
  const [activeSimId, setActiveSimId] = useState<SimulationId>('bai-12-chuyen-dong-nem');

  const handleSelectChapterFromHome = useCallback((chapterId: string) => {
    const ch = ALL_CHAPTERS.find((c) => c.id === chapterId) ?? ALL_CHAPTERS[0];
    const firstSimLesson = ch.lessons.find((l) => l.hasSimulation) ?? ch.lessons[0];
    setSelectedChapterId(ch.id);
    setSelectedLessonId(firstSimLesson.id);
    if (firstSimLesson.simulationId) {
      setActiveSimId(firstSimLesson.simulationId);
    }
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSwitchChapterInCurriculum = useCallback((chapterId: string) => {
    const ch = ALL_CHAPTERS.find((c) => c.id === chapterId) ?? ALL_CHAPTERS[0];
    const firstSimLesson = ch.lessons.find((l) => l.hasSimulation) ?? ch.lessons[0];
    setSelectedChapterId(ch.id);
    setSelectedLessonId(firstSimLesson.id);
  }, []);

  const handleOpenSimulation = useCallback((simId: SimulationId) => {
    setActiveSimId(simId);
    const lesson = findLessonBySimulationId(simId);
    if (lesson) {
      setSelectedChapterId(lesson.chapterId);
      setSelectedLessonId(lesson.id);
    }
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoToLesson = useCallback((chapterId: string, lessonId: string) => {
    setSelectedChapterId(chapterId);
    setSelectedLessonId(lessonId);
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col lab-grid-bg">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        totalSimulationsCount={SIMULATION_LESSONS.length}
      />

      <div className="flex-1">
        {activeTab === 'dashboard' && (
          <DashboardPage
            onSelectChapter={handleSelectChapterFromHome}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumPage
            selectedChapterId={selectedChapterId}
            selectedLessonId={selectedLessonId}
            onSelectChapter={handleSwitchChapterInCurriculum}
            onSelectLesson={setSelectedLessonId}
            onOpenSimulation={handleOpenSimulation}
          />
        )}

        {activeTab === 'lab' && (
          <VirtualLabPage
            activeSimId={activeSimId}
            onSelectSim={setActiveSimId}
            onGoToLesson={handleGoToLesson}
          />
        )}

        {activeTab === 'formulas' && (
          <FormulaExplorerPage onOpenSimulation={handleOpenSimulation} />
        )}

        {activeTab === 'quiz' && <QuizPage onOpenSimulation={handleOpenSimulation} />}

        {activeTab === 'progress' && (
          <ProgressPage
            onSelectChapter={handleSelectChapterFromHome}
            onOpenSimulation={handleOpenSimulation}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#080E1A]/90 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <strong className="text-slate-800 dark:text-cyan-400">
              VIRTUAL PHYSICS LAB – PHÒNG THÍ NGHIỆM VẬT LÝ 10
            </strong>{' '}
            • Học qua Quan sát – Hiểu qua Tương tác – Ghi nhớ qua Thực hành
          </div>
          <div className="font-mono">
            7 Chương • {SIMULATION_LESSONS.length} Mô phỏng Tương tác • Chuẩn đơn vị SI
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
