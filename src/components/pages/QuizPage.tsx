import React, { useState, useMemo } from 'react';
import {
  ClipboardCheck,
  RotateCcw,
  Trophy,
  Shuffle,
  Layers,
  Filter,
} from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/curriculum';
import { CHAPTER_QUIZ_BANK, QUIZ_CATEGORIES } from '../../data/quizBank';
import { QuestionCard } from '../common/QuestionCard';
import { QuizQuestion, SimulationId } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface QuizPageProps {
  onOpenSimulation: (simId: SimulationId) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ onOpenSimulation }) => {
  const { progress, recordQuizScore } = useLab();
  const [selectedType, setSelectedType] = useState<'all' | QuizQuestion['type']>('all');
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [isShuffled, setIsShuffled] = useState<boolean>(false);
  const [attemptKey, setAttemptKey] = useState<number>(0);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const scoreKey = `${selectedChapter}__${selectedType}`;

  const questions = useMemo(() => {
    const filtered = CHAPTER_QUIZ_BANK.filter((q) => {
      const matchType = selectedType === 'all' || q.type === selectedType;
      const matchChapter = selectedChapter === 'all' || q.chapterId === selectedChapter;
      return matchType && matchChapter;
    });

    if (!isShuffled) return filtered;

    // Deterministic shuffle per attemptKey so order stays stable while answering
    const arr = [...filtered];
    let seed = attemptKey + 17;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [selectedType, selectedChapter, isShuffled, attemptKey]);

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;

  const handleQuestionResult = (qId: string, isCorrect: boolean) => {
    setResults((prev) => {
      const next = { ...prev, [qId]: isCorrect };
      const newCorrect = Object.values(next).filter(Boolean).length;
      if (Object.keys(next).length === questions.length && questions.length > 0) {
        recordQuizScore(
          selectedType === 'all' ? selectedChapter : scoreKey,
          newCorrect,
          questions.length
        );
      }
      return next;
    });
  };

  const applyFilter = (
    nextType: 'all' | QuizQuestion['type'],
    nextChapter: string,
    shuffle = isShuffled
  ) => {
    setSelectedType(nextType);
    setSelectedChapter(nextChapter);
    setIsShuffled(shuffle);
    setResults({});
    setAttemptKey((k) => k + 1);
  };

  const savedRecord =
    progress.quizScores[selectedType === 'all' ? selectedChapter : scoreKey];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-200 dark:border-cyan-500/25 bg-gradient-to-br from-white to-blue-50/70 dark:from-[#111A2E] dark:to-[#0D1526] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/25 dark:border-cyan-400/25 text-xs font-bold text-blue-600 dark:text-cyan-300">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>NGÂN HÀNG 50 CÂU HỎI LUYỆN TẬP • 5 DẠNG × 10 CÂU</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Luyện tập & Kiểm tra Vật Lý 10
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Mỗi dạng bài đều có đủ <strong>10 câu hỏi chuyên sâu</strong> kèm lời giải bản chất, công thức KaTeX và nút mở trực tiếp thí nghiệm mô phỏng tương ứng.
          </p>
        </div>

        {/* Live Score Card */}
        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 min-w-[230px] space-y-2 shrink-0">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Kết quả bộ đang chọn</span>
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
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              onClick={() => applyFilter(selectedType, selectedChapter, isShuffled)}
              className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-cyan-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
            <button
              onClick={() => applyFilter(selectedType, selectedChapter, true)}
              className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-xs font-bold bg-blue-600/10 dark:bg-cyan-400/15 text-blue-600 dark:text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Trộn đề</span>
            </button>
          </div>
        </div>
      </div>

      {/* FILTER 1: BY QUESTION FORMAT (5 TYPES x 10 QUESTIONS) */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
          <Layers className="w-3.5 h-3.5" />
          <span>Chọn dạng bài luyện tập (Mỗi dạng đủ 10 câu hỏi):</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {QUIZ_CATEGORIES.map((cat) => {
            const count = CHAPTER_QUIZ_BANK.filter((q) => {
              const matchType = cat.id === 'all' || q.type === cat.id;
              const matchChapter =
                selectedChapter === 'all' || q.chapterId === selectedChapter;
              return matchType && matchChapter;
            }).length;
            const active = selectedType === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => applyFilter(cat.id, selectedChapter)}
                className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between gap-1.5 ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 dark:bg-gradient-to-br dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950 dark:border-cyan-300 shadow-cyan-glow'
                    : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-extrabold leading-snug">{cat.label}</span>
                  <span
                    className={`text-[11px] font-mono font-extrabold px-1.5 py-0.5 rounded-md ${
                      active
                        ? 'bg-slate-950/20 text-white dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-900 text-blue-600 dark:text-cyan-400'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <span
                  className={`text-[10.5px] leading-tight ${
                    active ? 'text-blue-100 dark:text-slate-900 font-medium' : 'text-slate-400'
                  }`}
                >
                  {cat.shortDesc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FILTER 2: BY CHAPTER */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Filter className="w-3.5 h-3.5" />
          <span>Lọc theo Chương học:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => applyFilter(selectedType, 'all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              selectedChapter === 'all'
                ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
                : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tất cả 7 Chương (
            {
              CHAPTER_QUIZ_BANK.filter(
                (q) => selectedType === 'all' || q.type === selectedType
              ).length
            }
            )
          </button>
          {ALL_CHAPTERS.map((ch) => {
            const count = CHAPTER_QUIZ_BANK.filter(
              (q) =>
                q.chapterId === ch.id &&
                (selectedType === 'all' || q.type === selectedType)
            ).length;
            return (
              <button
                key={ch.id}
                onClick={() => applyFilter(selectedType, ch.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedChapter === ch.id
                    ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
                    : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {ch.roman}: {ch.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Completion Banner */}
      {answeredCount === questions.length && questions.length > 0 && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
              🎉 Đã hoàn thành bộ luyện tập! Kết quả: {correctCount}/{questions.length} câu đúng (
              {Math.round((correctCount / questions.length) * 100)}%)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Kết quả đã được lưu tự động vào bảng Tiến độ học tập.
            </div>
          </div>
          <button
            onClick={() => applyFilter(selectedType, selectedChapter, true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950"
          >
            Trộn đề luyện tập lại
          </button>
        </div>
      )}

      {/* Question List */}
      {questions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-8 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Chương này hiện không có câu hỏi thuộc riêng dạng đang lọc. Hãy chọn <strong>Tất cả 7 Chương</strong> hoặc chuyển sang <strong>Tất cả 5 dạng</strong> để xem đầy đủ!
          </p>
          <button
            onClick={() => applyFilter(selectedType, 'all')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
          >
            Xem đủ 10 câu của dạng này trên cả 7 Chương
          </button>
        </div>
      ) : (
        <div key={`${scoreKey}-${attemptKey}`} className="space-y-4">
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
      )}
    </div>
  );
};
