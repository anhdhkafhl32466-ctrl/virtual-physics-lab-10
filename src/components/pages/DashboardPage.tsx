import React from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  FlaskConical,
  BookOpen,
  Calculator,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { ALL_CHAPTERS, ALL_FORMULAS, SIMULATION_LESSONS } from '../../data/curriculum';
import { HeroLabArtwork, ChapterArtwork } from '../common/ChapterIllustration';
import { NavTab } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface DashboardPageProps {
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (tab: NavTab) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onSelectChapter,
  onNavigate,
}) => {
  const { progress } = useLab();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* HERO SECTION */}
      <section className="relative rounded-3xl border border-slate-200 dark:border-cyan-500/25 bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/50 dark:from-[#0F1A30] dark:via-[#0B1220] dark:to-[#112240] p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/10 dark:bg-cyan-400/10 border border-blue-500/25 dark:border-cyan-400/30 text-xs font-bold text-blue-700 dark:text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HỌC QUA QUAN SÁT • HIỂU QUA TƯƠNG TÁC • GHI NHỚ QUA THỰC HÀNH</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              KHÁM PHÁ{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-300 dark:to-blue-400">
                THẾ GIỚI VẬT LÝ
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Đừng chỉ học thuộc công thức. Hãy quan sát, thử nghiệm và khám phá cách thế giới vận hành.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => onSelectChapter('chuong-2')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white dark:text-slate-950 shadow-cyan-glow transition-all"
              >
                <Rocket className="w-4 h-4" />
                <span>BẮT ĐẦU KHÁM PHÁ</span>
              </button>

              <button
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold border border-slate-300 dark:border-cyan-500/35 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-cyan-300 hover:border-cyan-400 transition-colors"
              >
                <FlaskConical className="w-4 h-4" />
                <span>MỞ PHÒNG THÍ NGHIỆM ({SIMULATION_LESSONS.length})</span>
              </button>
            </div>

            {/* Control Center Quick Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-xl sm:text-2xl font-extrabold font-mono text-blue-600 dark:text-cyan-400">
                  7
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Chương Vật lý 10
                </div>
              </div>
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                  {SIMULATION_LESSONS.length}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Mô phỏng tương tác
                </div>
              </div>
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-xl sm:text-2xl font-extrabold font-mono text-amber-600 dark:text-amber-400">
                  {ALL_FORMULAS.length}+
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Hệ công thức & Định luật
                </div>
              </div>
            </div>
          </div>

          {/* Animated Science Lab Illustration */}
          <div className="lg:col-span-5">
            <HeroLabArtwork />
          </div>
        </div>
      </section>

      {/* LEARNING DASHBOARD: 7 CHAPTER CARDS */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              TRUNG TÂM ĐIỀU KHIỂN HỌC TẬP
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              7 Chương trình Vật Lý 10
            </h2>
          </div>
          <button
            onClick={() => onNavigate('formulas')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline self-start sm:self-auto"
          >
            <Calculator className="w-4 h-4" />
            <span>Thử thách dự đoán “What If?”</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_CHAPTERS.map((chapter, idx) => {
            const chapterSimIds = chapter.lessons
              .filter((l) => l.hasSimulation && l.simulationId)
              .map((l) => l.simulationId!);
            const doneSims = chapterSimIds.filter((id) =>
              progress.exploredSimulations.includes(id)
            ).length;
            const pct = Math.round((doneSims / Math.max(1, chapterSimIds.length)) * 100);

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                onClick={() => onSelectChapter(chapter.id)}
                className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-cyan-400/70 bg-white dark:bg-[#111A2E] p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-cyan-glow"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold text-white bg-gradient-to-r ${chapter.accentColor}`}
                    >
                      {chapter.roman}
                    </span>
                    {doneSims === chapterSimIds.length && chapterSimIds.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                        <CheckCircle2 className="w-4 h-4" /> Đã thực hành
                      </span>
                    )}
                  </div>

                  {/* Characteristic SVG Artwork */}
                  <div className="rounded-xl bg-slate-950/95 border border-slate-800 p-2 overflow-hidden">
                    <ChapterArtwork chapterId={chapter.id} />
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {chapter.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                      {chapter.totalLessonsCount} bài học
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-cyan-400">
                      <FlaskConical className="w-3.5 h-3.5" />
                      {chapter.simulationsCount} thí nghiệm mô phỏng
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>Thực hành mô phỏng</span>
                      <span>
                        {doneSims}/{chapterSimIds.length} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-extrabold bg-slate-100 dark:bg-slate-900 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950 text-slate-800 dark:text-cyan-300 transition-colors"
                  >
                    <span>Khám phá</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
