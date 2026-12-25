import React, { useState, useMemo } from 'react';
import { ClipboardCheck, RotateCcw, Trophy } from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/curriculum';
import { CHAPTER_QUIZ_BANK } from '../../data/quizBank';
import { QuestionCard } from '../common/QuestionCard';
import { SimulationId } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface QuizPageProps {
  onOpenSimulation: (simId: SimulationId) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ onOpenSimulation }) => {
  const { progress, recordQuizScore } = useLab();
  const [selectedSet, setSelectedSet] = useState<string>('all');
  const [attemptKey, setAttemptKey] = useState<number>(0);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const questions = useMemo(() => {
    if (selectedSet === 'all') return CHAPTER_QUIZ_BANK;
    return CHAPTER_QUIZ_BANK.filter((q) => q.chapterId === selectedSet);
  }, [selectedSet]);

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;

  const handleQuestionResult = (qId: string, isCorrect: boolean) => {
    setResults((prev) => {
      const next = { ...prev, [qId]: isCorrect };
      const newCorrect = Object.values(next).filter(Boolean).length;
      if (Object.keys(next).length === questions.length) {
        recordQuizScore(selectedSet, newCorrect, questions.length);
      }
      return next;
    });
  };

  const resetAttempt = (newSet?: string) => {
    if (newSet !== undefined) setSelectedSet(newSet);
    setResults({});
    setAttemptKey((k) => k + 1);
  };

  const savedRecord = progress.quizScores[selectedSet];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Quiz Header */}
      <div className="rounded-3xl border border-slate-200 dark:border-cyan-500/25 bg-gradient-to-br from-white to-blue-50/70 dark:from-[#111A2E] dark:to-[#0D1526] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/25 dark:border-cyan-400/25 text-xs font-bold text-blue-600 dark:text-cyan-300">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>KHU VỰC KIỂM TRA & ĐÁNH GIÁ NĂNG LỰC</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Thử thách Vật Lý 10 Đa định dạng
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Bao gồm 5 dạng bài: Trắc nghiệm 4 đáp án, Điền kết quả tính toán, Nhận diện hiện tượng qua hình ảnh, Dự đoán thí nghiệm và Bài tập vận dụng.
          </p>
        </div>

        {/* Live Score Card */}
        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 min-w-[210px] space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Điểm lượt này</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-mono font-extrabold text-blue-600 dark:text-cyan-400">
            {correctCount} / {questions.length}
            <span className="text-xs font-normal text-slate-400 ml-2">
              (Đã làm {answeredCount})
            </span>
          </div>
          {savedRecord && (
            <div className="text-[11px] font-mono text-emerald-500">
              Kỷ lục cao nhất: {savedRecord.bestScore}/{savedRecord.total}
            </div>
          )}
          <button
            onClick={() => resetAttempt()}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-cyan-400"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Làm lại bộ đề này</span>
          </button>
        </div>
      </div>

      {/* Chapter Quiz Selector */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => resetAttempt('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
            selectedSet === 'all'
              ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
              : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Đề Tổng hợp 7 Chương ({CHAPTER_QUIZ_BANK.length} câu)
        </button>
        {ALL_CHAPTERS.map((ch) => {
          const count = CHAPTER_QUIZ_BANK.filter((q) => q.chapterId === ch.id).length;
          return (
            <button
              key={ch.id}
              onClick={() => resetAttempt(ch.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                selectedSet === ch.id
                  ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
                  : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {ch.roman}: {ch.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Completion Banner */}
      {answeredCount === questions.length && questions.length > 0 && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
              🎉 Đã hoàn thành bộ câu hỏi! Kết quả: {correctCount}/{questions.length} câu đúng (
              {Math.round((correctCount / questions.length) * 100)}%)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Kết quả đã được tự động lưu vào hồ sơ Tiến độ học tập của bạn.
            </div>
          </div>
          <button
            onClick={() => resetAttempt()}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950"
          >
            Luyện tập lại
          </button>
        </div>
      )}

      {/* Question Cards */}
      <div key={`${selectedSet}-${attemptKey}`} className="space-y-4">
        {questions.map((q, idx) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={idx}
            onOpenSimulation={onOpenSimulation}
            onResult={handleQuestionResult}
          />
        ))}
      </div>
    </div>
  );
};
