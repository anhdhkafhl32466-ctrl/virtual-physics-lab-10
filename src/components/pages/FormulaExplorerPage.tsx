import React, { useState } from 'react';
import {
  Calculator,
  Sparkles,
  FlaskConical,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { ALL_CHAPTERS, ALL_FORMULAS } from '../../data/curriculum';
import { WHAT_IF_SCENARIOS } from '../../data/whatIfScenarios';
import { MathFormula } from '../common/MathFormula';
import { SimulationId } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface FormulaExplorerPageProps {
  onOpenSimulation: (simId: SimulationId) => void;
}

export const FormulaExplorerPage: React.FC<FormulaExplorerPageProps> = ({
  onOpenSimulation,
}) => {
  const { progress, markWhatIfSolved } = useLab();
  const [subTab, setSubTab] = useState<'whatif' | 'library'>('library');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [predictions, setPredictions] = useState<Record<string, number>>({});

  const filteredFormulas =
    chapterFilter === 'all'
      ? ALL_FORMULAS
      : ALL_FORMULAS.filter((f) => f.chapterId === chapterFilter);

  const filteredWhatIfs =
    chapterFilter === 'all'
      ? WHAT_IF_SCENARIOS
      : WHAT_IF_SCENARIOS.filter((w) => w.chapterId === chapterFilter);

  const handlePredict = (scenarioId: string, optionIdx: number, correctIdx: number) => {
    if (predictions[scenarioId] !== undefined) return;
    setPredictions((prev) => ({ ...prev, [scenarioId]: optionIdx }));
    if (optionIdx === correctIdx) {
      markWhatIfSolved(scenarioId);
    }
  };

  const resetPrediction = (scenarioId: string) => {
    setPredictions((prev) => {
      const next = { ...prev };
      delete next[scenarioId];
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-200 dark:border-cyan-500/25 bg-gradient-to-br from-white to-blue-50/70 dark:from-[#111A2E] dark:to-[#0D1526] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/20 dark:border-cyan-400/25 text-xs font-bold text-blue-600 dark:text-cyan-300">
            <Calculator className="w-3.5 h-3.5" />
            <span>FORMULA EXPLORER • HIỂU BẢN CHẤT CÔNG THỨC</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Khám phá Công thức & Thử thách “What If?”
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Giải mã ý nghĩa vật lý của từng ký hiệu, phân biệt đại lượng vectơ với đại lượng vô hướng và tự mình dự đoán sự biến đổi của hiện tượng khi thay đổi thông số.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-2xl p-1.5 bg-slate-200/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 self-start">
          <button
            onClick={() => setSubTab('library')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'library'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Hệ thống Công thức ({ALL_FORMULAS.length})</span>
          </button>
          <button
            onClick={() => setSubTab('whatif')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'whatif'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>
              What If? ({progress.solvedWhatIfs.length}/{WHAT_IF_SCENARIOS.length})
            </span>
          </button>
        </div>
      </div>

      {/* Chapter Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setChapterFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            chapterFilter === 'all'
              ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
              : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Tất cả 7 Chương
        </button>
        {ALL_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => setChapterFilter(ch.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              chapterFilter === ch.id
                ? 'bg-blue-600 text-white border-blue-600 dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
                : 'bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {ch.roman}: {ch.title}
          </button>
        ))}
      </div>

      {/* TAB 1: FORMULA LIBRARY */}
      {subTab === 'library' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredFormulas.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 flex flex-col justify-between space-y-4 hover:border-blue-400 dark:hover:border-cyan-400/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                    {f.lessonTitle}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{f.title}</h3>

                {/* KaTeX Formula Box */}
                <div className="rounded-xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/20 px-4 py-3 text-center overflow-x-auto">
                  <MathFormula math={f.latex} block className="text-slate-900 dark:text-cyan-200" />
                </div>

                {/* Symbol & Unit Breakdown */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Giải thích ký hiệu & Đơn vị chuẩn SI:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {f.symbols.map((sym, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <MathFormula
                            math={sym.symbolLatex}
                            className="font-bold text-blue-600 dark:text-cyan-300 shrink-0"
                          />
                          <span className="text-slate-600 dark:text-slate-300 truncate">
                            {sym.meaning}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                              sym.isVector
                                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {sym.isVector ? 'Vectơ' : 'Vô hướng'}
                          </span>
                          <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                            [{sym.unit}]
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conditions, Relationships, Real-world */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl">
                  <div>
                    <strong className="text-slate-800 dark:text-white">• Điều kiện áp dụng: </strong>
                    {f.conditions}
                  </div>
                  <div>
                    <strong className="text-slate-800 dark:text-white">• Quan hệ đại lượng: </strong>
                    {f.relationships}
                  </div>
                  <div>
                    <strong className="text-emerald-700 dark:text-emerald-400">• Thực tế: </strong>
                    {f.realWorldExample}
                  </div>
                </div>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  onClick={() => onOpenSimulation(f.simulationId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600/10 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-400 dark:hover:text-slate-950 transition-all"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Kiểm chứng trên Mô phỏng</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TAB 2: WHAT IF? PREDICTION SCENARIOS */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredWhatIfs.map((sc) => {
            const chosenIdx = predictions[sc.id];
            const isRevealed = chosenIdx !== undefined;
            const isCorrect = chosenIdx === sc.correctIndex;
            const maxBar = Math.max(sc.beforeValue, sc.afterValue, 0.01);

            return (
              <div
                key={sc.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                      {sc.chapterLabel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/15 text-amber-600 dark:text-amber-300">
                      {sc.parameterChangeText}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-start gap-2">
                    <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{sc.question}</span>
                  </h3>

                  <div className="rounded-xl bg-slate-100 dark:bg-[#0B1220] px-3 py-2 text-center">
                    <MathFormula math={sc.formulaLatex} />
                  </div>

                  {/* Prediction Choices */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {isRevealed
                        ? 'Kết quả đối chiếu dự đoán của bạn:'
                        : 'Chọn dự đoán của bạn trước khi mở kết quả mô phỏng:'}
                    </div>
                    {sc.options.map((opt, idx) => {
                      let style =
                        'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 hover:border-cyan-400 text-slate-700 dark:text-slate-200';
                      if (isRevealed) {
                        if (idx === sc.correctIndex) {
                          style =
                            'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-bold';
                        } else if (idx === chosenIdx) {
                          style =
                            'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
                        } else {
                          style =
                            'border-slate-200 dark:border-slate-800 opacity-55 text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          disabled={isRevealed}
                          onClick={() => handlePredict(sc.id, idx, sc.correctIndex)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${style}`}
                        >
                          <span>{opt}</span>
                          {isRevealed && idx === sc.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {isRevealed && idx === chosenIdx && idx !== sc.correctIndex && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Comparative Simulation Reveal */}
                  {isRevealed && (
                    <div className="rounded-xl border border-cyan-500/30 bg-slate-100/90 dark:bg-[#0B1220] p-4 space-y-3 animate-fadeIn">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-extrabold ${
                            isCorrect ? 'text-emerald-500' : 'text-amber-500'
                          }`}
                        >
                          {isCorrect
                            ? '🎉 Dự đoán chính xác!'
                            : '💡 Hãy quan sát kết quả mô phỏng so sánh:'}
                        </span>
                        <button
                          onClick={() => resetPrediction(sc.id)}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-cyan-400"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Dự đoán lại</span>
                        </button>
                      </div>

                      {/* Visual Before vs After Bars */}
                      <div className="space-y-2 text-xs font-mono">
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-500 dark:text-slate-400">{sc.beforeLabel}</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">
                              {sc.beforeValue} {sc.unit}
                            </span>
                          </div>
                          <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full transition-all duration-500"
                              style={{ width: `${(sc.beforeValue / maxBar) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-cyan-600 dark:text-cyan-300">{sc.afterLabel}</span>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">
                              {sc.afterValue} {sc.unit}
                            </span>
                          </div>
                          <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full transition-all duration-700"
                              style={{ width: `${(sc.afterValue / maxBar) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {sc.explanation}
                      </p>

                      <button
                        onClick={() => onOpenSimulation(sc.simulationId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
                      >
                        <FlaskConical className="w-3.5 h-3.5" />
                        <span>Mở trực tiếp thí nghiệm này</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
