import React, { useMemo } from 'react';
import {
  BookOpen,
  FlaskConical,
  Calculator,
  Award,
  CheckCircle2,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/curriculum';
import { CHAPTER_QUIZ_BANK } from '../../data/quizBank';
import { SimulationId } from '../../types/physics';
import { SimulationRenderer } from '../simulations/SimulationRenderer';
import { MathFormula } from '../common/MathFormula';
import { QuestionCard } from '../common/QuestionCard';
import { useLab } from '../../hooks/useProgress';

interface CurriculumPageProps {
  selectedChapterId: string;
  selectedLessonId: string;
  onSelectChapter: (chapterId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
}

export const CurriculumPage: React.FC<CurriculumPageProps> = ({
  selectedChapterId,
  selectedLessonId,
  onSelectChapter,
  onSelectLesson,
  onOpenSimulation,
}) => {
  const { progress, toggleLessonCompleted } = useLab();

  const currentChapter = useMemo(
    () => ALL_CHAPTERS.find((c) => c.id === selectedChapterId) ?? ALL_CHAPTERS[0],
    [selectedChapterId]
  );

  const currentLesson = useMemo(() => {
    const found = currentChapter.lessons.find((l) => l.id === selectedLessonId);
    if (found) return found;
    return currentChapter.lessons.find((l) => l.hasSimulation) ?? currentChapter.lessons[0];
  }, [currentChapter, selectedLessonId]);

  const isCompleted = progress.completedLessons.includes(currentLesson.id);

  const lessonPracticeQuestions = useMemo(() => {
    const base = [...currentLesson.miniQuestions];
    if (currentLesson.simulationId) {
      const seen = new Set(base.map((q) => q.id));
      for (const q of CHAPTER_QUIZ_BANK) {
        if (q.simulationId === currentLesson.simulationId && !seen.has(q.id)) {
          base.push(q);
          seen.add(q.id);
        }
      }
    }
    return base;
  }, [currentLesson]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Chapter Horizontal Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {ALL_CHAPTERS.map((ch) => {
          const active = ch.id === currentChapter.id;
          return (
            <button
              key={ch.id}
              onClick={() => onSelectChapter(ch.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400 shadow-sm'
                  : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              {ch.roman}: {ch.title}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Chapter Lesson List */}
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              {currentChapter.roman}
            </div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {currentChapter.title}
            </h2>
          </div>

          <div className="space-y-1.5">
            {currentChapter.lessons.map((lesson) => {
              const active = lesson.id === currentLesson.id;
              const done = progress.completedLessons.includes(lesson.id);
              const simDone =
                lesson.simulationId &&
                progress.exploredSimulations.includes(lesson.simulationId);

              return (
                <button
                  key={lesson.id}
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                    active
                      ? 'border-blue-500 dark:border-cyan-400 bg-blue-50/90 dark:bg-cyan-500/15'
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-400">
                        {lesson.code}
                      </span>
                      {lesson.hasSimulation && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 text-[10px] font-bold">
                          <FlaskConical className="w-2.5 h-2.5" /> Lab
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                      {lesson.title}
                    </div>
                  </div>
                  {(done || simDone) && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Content: 4-PART LEARNING MODULE (A, B, C, D) */}
        <main className="lg:col-span-9 space-y-6">
          {/* Lesson Title Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-[#111A2E] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                {currentChapter.roman} • {currentLesson.code}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                {currentLesson.title}
              </h1>
              {currentLesson.generalExperimentDocx && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                  <strong>Thí nghiệm trọng tâm:</strong> {currentLesson.generalExperimentDocx}
                </p>
              )}
            </div>

            <button
              onClick={() => toggleLessonCompleted(currentLesson.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                isCompleted
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}</span>
            </button>
          </div>

          {/* SECTION A: TÌM HIỂU LÝ THUYẾT */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              <BookOpen className="w-4 h-4" />
              <span>A. TÌM HIỂU LÝ THUYẾT</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Hiện tượng vật lý thực tế
                </div>
                <p className="text-slate-800 dark:text-slate-200">{currentLesson.theory.phenomenon}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Bản chất khoa học của hiện tượng
                </div>
                <p className="text-slate-800 dark:text-slate-200">{currentLesson.theory.essence}</p>
              </div>
            </div>

            {/* Physical Quantities Table (Vector vs Scalar distinction!) */}
            {currentLesson.theory.quantities && currentLesson.theory.quantities.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Các đại lượng vật lý liên quan (Phân biệt Vectơ & Vô hướng):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentLesson.theory.quantities.map((q, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1220] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <MathFormula
                            math={q.symbolLatex}
                            className="font-bold text-blue-600 dark:text-cyan-300"
                          />
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {q.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              q.isVector
                                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {q.isVector ? 'Đại lượng Vectơ' : 'Vô hướng'}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            {q.unit}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{q.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentLesson.theory.idealAssumptions && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong>Giả thiết mô hình lý tưởng hóa: </strong>
                  {currentLesson.theory.idealAssumptions.join(' • ')}
                </div>
              </div>
            )}

            {currentLesson.theory.sgkNote && (
              <div className="rounded-xl bg-blue-500/10 border border-blue-500/25 p-3.5 text-xs text-blue-900 dark:text-cyan-200 flex items-start gap-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{currentLesson.theory.sgkNote}</span>
              </div>
            )}
          </section>

          {/* SECTION B: QUAN SÁT THÍ NGHIỆM */}
          {currentLesson.hasSimulation && currentLesson.simulationId && (
            <section className="rounded-2xl border border-blue-500/30 dark:border-cyan-400/35 bg-white dark:bg-[#111A2E] p-5 sm:p-6 space-y-4 shadow-cyan-glow">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  <FlaskConical className="w-4 h-4" />
                  <span>B. QUAN SÁT & ĐIỀU KHIỂN THÍ NGHIỆM MÔ PHỎNG</span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-bold">
                  ● Tương tác Vật lý Thời gian thực
                </span>
              </div>

              <SimulationRenderer simulationId={currentLesson.simulationId} />
            </section>
          )}

          {/* SECTION C: KHÁM PHÁ CÔNG THỨC */}
          {currentLesson.formulas.length > 0 && (
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                <Calculator className="w-4 h-4" />
                <span>C. KHÁM PHÁ CÔNG THỨC & ĐỊNH LUẬT</span>
              </div>

              <div className="space-y-4">
                {currentLesson.formulas.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1220] p-4 space-y-3"
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{f.title}</div>
                    <div className="py-2 px-3 rounded-lg bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-cyan-500/20 text-center overflow-x-auto">
                      <MathFormula math={f.latex} block />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {f.symbols.map((s, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200/60 dark:border-slate-800"
                        >
                          <span className="flex items-center gap-1.5">
                            <MathFormula math={s.symbolLatex} className="font-bold text-cyan-400" />
                            <span className="text-slate-700 dark:text-slate-300">{s.meaning}</span>
                          </span>
                          <span className="font-mono text-emerald-500">[{s.unit}]</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1 pt-1">
                      <div>
                        <strong>Mối quan hệ giữa các đại lượng:</strong> {f.relationships}
                      </div>
                      <div>
                        <strong>Ứng dụng thực tế:</strong> {f.realWorldExample}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SECTION D: THỬ THÁCH KIẾN THỨC */}
          {lessonPracticeQuestions.length > 0 && (
            <section key={currentLesson.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  <Award className="w-4 h-4" />
                  <span>D. THỬ THÁCH KIẾN THỨC VẬN DỤNG ({lessonPracticeQuestions.length} CÂU)</span>
                </div>
              </div>
              {lessonPracticeQuestions.map((q, idx) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  index={idx}
                  onOpenSimulation={onOpenSimulation}
                />
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
