import React, { useState, useMemo } from 'react';
import {
  ClipboardCheck,
  RotateCcw,
  Trophy,
  CheckCircle2,
  BookOpen,
  FlaskConical,
  Calculator,
  ArrowRight,
} from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/curriculum';
import { CHAPTER_QUIZ_BANK, QUIZ_SECTION_GROUPS } from '../../data/quizBank';
import { QuestionCard } from '../common/QuestionCard';
import { SimulationId } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface QuizPageProps {
  onOpenSimulation: (simId: SimulationId) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ onOpenSimulation }) => {
  const { progress, recordQuizScore } = useLab();
  const [selectedChapterId, setSelectedChapterId] = useState<string>('chuong-1');
  const [attemptKey, setAttemptKey] = useState<number>(0);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const activeChapter = useMemo(
    () => ALL_CHAPTERS.find((c) => c.id === selectedChapterId) ?? ALL_CHAPTERS[0],
    [selectedChapterId]
  );

  // Ordered 10 questions belonging strictly to the selected chapter
  const chapterQuestions = useMemo(
    () => CHAPTER_QUIZ_BANK.filter((q) => q.chapterId === activeChapter.id),
    [activeChapter.id]
  );

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;

  const handleQuestionResult = (qId: string, isCorrect: boolean) => {
    setResults((prev) => {
      const next = { ...prev, [qId]: isCorrect };
      const newCorrect = Object.values(next).filter(Boolean).length;
      if (
        Object.keys(next).length === chapterQuestions.length &&
        chapterQuestions.length > 0
      ) {
        recordQuizScore(activeChapter.id, newCorrect, chapterQuestions.length);
      }
      return next;
    });
  };

  const selectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setResults({});
    setAttemptKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetCurrentChapter = () => {
    setResults({});
    setAttemptKey((k) => k + 1);
  };

  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`quiz-item-${qId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const savedRecord = progress.quizScores[activeChapter.id];
  const currentChapterIndex = ALL_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const nextChapter =
    currentChapterIndex >= 0 && currentChapterIndex < ALL_CHAPTERS.length - 1
      ? ALL_CHAPTERS[currentChapterIndex + 1]
      : null;

  const getSectionIcon = (groupId: string) => {
    if (groupId === 'theory') return BookOpen;
    if (groupId === 'experiment') return FlaskConical;
    return Calculator;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Intro */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/25 dark:border-cyan-400/25 text-xs font-bold text-blue-600 dark:text-cyan-300">
          <ClipboardCheck className="w-3.5 h-3.5" />
          <span>HỆ THỐNG BÀI TẬP THEO CHƯƠNG • 7 CHƯƠNG × 10 CÂU HỎI = 70 CÂU</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Luyện tập & Kiểm tra Kiến thức Từng Chương
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Chọn một chương bên dưới để làm bộ <strong>10 câu hỏi chuyên biệt</strong> của chương đó. Các câu hỏi trong mỗi chương được phân tách rõ ràng thành 3 phần: <strong>Lý thuyết bản chất</strong>, <strong>Hình ảnh & Thí nghiệm</strong>, và <strong>Tính toán vận dụng</strong>.
        </p>
      </div>

      {/* 7 CHAPTER SELECTOR CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-2.5">
        {ALL_CHAPTERS.map((ch) => {
          const active = ch.id === activeChapter.id;
          const count = CHAPTER_QUIZ_BANK.filter((q) => q.chapterId === ch.id).length;
          const rec = progress.quizScores[ch.id];

          return (
            <button
              key={ch.id}
              onClick={() => selectChapter(ch.id)}
              className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 dark:bg-gradient-to-br dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950 dark:border-cyan-300 shadow-cyan-glow'
                  : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-cyan-400/60'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[11px] font-mono font-extrabold uppercase ${
                      active ? 'text-blue-100 dark:text-slate-900' : 'text-blue-600 dark:text-cyan-400'
                    }`}
                  >
                    {ch.roman}
                  </span>
                  <span
                    className={`text-[10.5px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-slate-950/20 text-white dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {count} câu
                  </span>
                </div>
                <div className="text-xs font-extrabold leading-snug line-clamp-2">
                  {ch.title}
                </div>
              </div>

              <div className="pt-1 border-t border-current/10 flex items-center justify-between text-[10.5px] font-mono">
                {rec ? (
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      active ? 'text-white dark:text-slate-950' : 'text-emerald-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    Đạt {rec.bestScore}/{rec.total}
                  </span>
                ) : (
                  <span className={active ? 'opacity-85' : 'text-slate-400'}>Chưa làm</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ACTIVE CHAPTER HEADER + 1..10 QUESTION MAP */}
      <div className="rounded-3xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#111A2E] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              ĐANG LUYỆN TẬP • {activeChapter.roman.toUpperCase()} ({chapterQuestions.length} CÂU HỎI)
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {activeChapter.roman}: {activeChapter.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeChapter.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="text-[10.5px] text-slate-500">Điểm chương này</div>
                <div className="text-lg font-mono font-extrabold text-blue-600 dark:text-cyan-400">
                  {correctCount} / {chapterQuestions.length}
                  <span className="text-xs font-normal text-slate-400 ml-1.5">
                    (Đã trả lời {answeredCount}/{chapterQuestions.length})
                  </span>
                </div>
              </div>
            </div>

            {savedRecord && (
              <div className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-300">
                Kỷ lục: {savedRecord.bestScore}/{savedRecord.total}
              </div>
            )}

            <button
              onClick={resetCurrentChapter}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-cyan-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại chương này</span>
            </button>
          </div>
        </div>

        {/* 1 -> 10 Question Map grouped cleanly by 3 Sections */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              Sơ đồ 10 câu:
            </span>
            {chapterQuestions.map((q, idx) => {
              const status = results[q.id];
              let pillCls =
                'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-400';
              if (status === true) {
                pillCls =
                  'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-extrabold';
              } else if (status === false) {
                pillCls =
                  'bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300 font-extrabold';
              }
              return (
                <React.Fragment key={q.id}>
                  {(idx === 4 || idx === 7) && (
                    <span className="mx-1 text-slate-300 dark:text-slate-700">|</span>
                  )}
                  <button
                    onClick={() => scrollToQuestion(q.id)}
                    title={`Đi tới Câu ${idx + 1}: ${q.lessonLabel ?? ''}`}
                    className={`w-8 h-8 rounded-lg border text-xs font-mono transition-all ${pillCls}`}
                  >
                    {idx + 1}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Câu 1–4: Lý thuyết</span>
            <span>•</span>
            <span>Câu 5–7: Hình ảnh & Thí nghiệm</span>
            <span>•</span>
            <span>Câu 8–10: Tính toán & Vận dụng</span>
          </div>
        </div>
      </div>

      {/* Completion Banner for Active Chapter */}
      {answeredCount === chapterQuestions.length && chapterQuestions.length > 0 && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
              🎉 Hoàn thành {activeChapter.roman}: {activeChapter.title}! Đạt {correctCount}/
              {chapterQuestions.length} câu đúng (
              {Math.round((correctCount / chapterQuestions.length) * 100)}%)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Điểm số của chương đã được lưu vào bảng Tiến độ học tập.
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={resetCurrentChapter}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
            >
              Làm lại chương này
            </button>
            {nextChapter && (
              <button
                onClick={() => selectChapter(nextChapter.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950"
              >
                <span>Sang {nextChapter.roman}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3 CLEARLY SEPARATED SECTIONS INSIDE THE SELECTED CHAPTER */}
      <div key={`${activeChapter.id}-${attemptKey}`} className="space-y-10">
        {QUIZ_SECTION_GROUPS.map((section) => {
          const sectionQuestions = chapterQuestions
            .map((q, globalIdx) => ({ q, globalIdx }))
            .filter((item) => item.q.sectionGroup === section.id);

          if (sectionQuestions.length === 0) return null;
          const SectionIcon = getSectionIcon(section.id);

          return (
            <section key={section.id} className="space-y-4">
              {/* Distinct Section Header Banner */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-[#0E1729] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r ${section.badgeColor} shrink-0 flex items-center gap-1.5`}
                  >
                    <SectionIcon className="w-3.5 h-3.5" />
                    <span>{section.roman}</span>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {section.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {section.subtitle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-blue-600 dark:text-cyan-400">
                  {sectionQuestions.length} câu hỏi
                </span>
              </div>

              {/* Questions in this Section */}
              <div className="space-y-4 pl-0 sm:pl-2">
                {sectionQuestions.map(({ q, globalIdx }) => (
                  <div key={q.id} id={`quiz-item-${q.id}`}>
                    <QuestionCard
                      question={q}
                      index={globalIdx}
                      onOpenSimulation={onOpenSimulation}
                      onResult={handleQuestionResult}
                    />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
