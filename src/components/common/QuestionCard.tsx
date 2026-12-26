import React, { useState } from 'react';
import { CheckCircle2, XCircle, FlaskConical, HelpCircle } from 'lucide-react';
import { QuizQuestion, SimulationId } from '../../types/physics';
import { MathFormula } from './MathFormula';
import { useLab } from '../../hooks/useProgress';

const PhenomenonVisualSvg: React.FC<{ visualType: QuizQuestion['visualType'] }> = ({
  visualType,
}) => {
  if (!visualType) return null;

  switch (visualType) {
    case 'ruler-reading':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <rect x="36" y="26" width="192" height="22" rx="4" fill="#2563EB" stroke="#22D3EE" strokeWidth="1.5" />
          <line x1="228" y1="20" x2="228" y2="74" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="3,3" />
          <rect x="26" y="64" width="268" height="36" rx="4" fill="#1E293B" stroke="#475569" />
          {Array.from({ length: 21 }).map((_, i) => {
            const x = 36 + i * 12;
            const major = i % 5 === 0;
            return (
              <g key={i}>
                <line x1={x} y1={64} x2={x} y2={major ? 80 : 73} stroke={major ? '#22D3EE' : '#94A3B8'} strokeWidth={major ? 1.5 : 1} />
                {major && (
                  <text x={x} y={93} fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">
                    {48 + i}
                  </text>
                )}
              </g>
            );
          })}
          <text x="132" y="41" fill="#FFF" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
            ĐCNN = 1 mm (Vạch đầu tại 48 mm)
          </text>
        </svg>
      );
    case 'vt-graph-accel':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <line x1="58" y1="96" x2="275" y2="96" stroke="#64748B" strokeWidth="1.5" />
          <line x1="58" y1="96" x2="58" y2="16" stroke="#64748B" strokeWidth="1.5" />
          <line x1="58" y1="80" x2="238" y2="24" stroke="#10B981" strokeWidth="2.6" />
          <circle cx="58" cy="80" r="4" fill="#22D3EE" />
          <circle cx="238" cy="24" r="4" fill="#F59E0B" />
          <line x1="238" y1="24" x2="238" y2="96" stroke="#475569" strokeDasharray="3,3" />
          <line x1="58" y1="24" x2="238" y2="24" stroke="#475569" strokeDasharray="3,3" />
          <text x="48" y="83" fill="#22D3EE" fontSize="9.5" textAnchor="end" fontFamily="JetBrains Mono">2</text>
          <text x="48" y="28" fill="#F59E0B" fontSize="9.5" textAnchor="end" fontFamily="JetBrains Mono">10</text>
          <text x="58" y="110" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">0</text>
          <text x="238" y="110" fill="#F59E0B" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">4 s</text>
          <text x="95" y="16" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">v (m/s)</text>
        </svg>
      );
    case 'lever-moment':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <polygon points="152,98 168,98 160,52" fill="#475569" />
          <rect x="44" y="46" width="232" height="7" rx="3" fill="#1E293B" stroke="#22D3EE" strokeWidth="1.4" />
          <circle cx="160" cy="49.5" r="4.5" fill="#10B981" />
          <line x1="82" y1="53" x2="82" y2="75" stroke="#E2E8F0" />
          <rect x="66" y="75" width="32" height="20" rx="4" fill="#2563EB" />
          <text x="82" y="88" fill="#FFF" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">8 N</text>
          <text x="121" y="40" fill="#60A5FA" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">d₁=0,3m</text>
          <line x1="254" y1="53" x2="254" y2="75" stroke="#E2E8F0" />
          <rect x="238" y="75" width="32" height="20" rx="4" fill="#F59E0B" />
          <text x="254" y="88" fill="#0F172A" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">F₂=?</text>
          <text x="207" y="40" fill="#FBBF24" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">d₂=0,4m</text>
        </svg>
      );
    case 'cart-collision':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <line x1="20" y1="94" x2="300" y2="94" stroke="#475569" strokeWidth="2.5" />
          <rect x="92" y="62" width="54" height="24" rx="4" fill="#2563EB" stroke="#93C5FD" />
          <rect x="147" y="62" width="54" height="24" rx="4" fill="#F59E0B" stroke="#FDE68A" />
          <circle cx="146.5" cy="74" r="4.5" fill="#EF4444" />
          <circle cx="106" cy="90" r="4" fill="#E2E8F0" />
          <circle cx="132" cy="90" r="4" fill="#E2E8F0" />
          <circle cx="162" cy="90" r="4" fill="#E2E8F0" />
          <circle cx="188" cy="90" r="4" fill="#E2E8F0" />
          <line x1="146" y1="42" x2="232" y2="42" stroke="#10B981" strokeWidth="2.5" />
          <polygon points="237,42 229,38 229,46" fill="#10B981" />
          <text x="186" y="33" fill="#10B981" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
            Khóa dính nhau • v⃗&apos; chung
          </text>
        </svg>
      );
    case 'newton-tube':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <rect x="105" y="10" width="110" height="100" rx="12" fill="rgba(15,23,42,0.8)" stroke="#22D3EE" strokeWidth="1.8" />
          <line x1="125" y1="68" x2="195" y2="68" stroke="#10B981" strokeDasharray="4,3" />
          <circle cx="140" cy="68" r="8" fill="#3B82F6" />
          <path d="M 182 58 C 190 64 190 72 182 78 C 175 72 175 64 182 58 Z" fill="#F8FAFC" stroke="#22D3EE" />
          <text x="230" y="65" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
            h₁ = h₂
          </text>
        </svg>
      );
    case 'projectile-dual':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <line x1="25" y1="102" x2="295" y2="102" stroke="#475569" strokeWidth="2" />
          <line x1="55" y1="24" x2="55" y2="102" stroke="#F43F5E" strokeDasharray="3,3" />
          <path d="M 55 24 Q 155 24 245 102" fill="none" stroke="#22D3EE" strokeWidth="2" strokeDasharray="4,3" />
          <circle cx="55" cy="24" r="5.5" fill="#F43F5E" />
          <circle cx="155" cy="46" r="5.5" fill="#22D3EE" />
          <text x="75" y="20" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono">
            v₀ = 10 m/s, h = 19,6 m
          </text>
        </svg>
      );
    case 'force-parallelogram':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <line x1="95" y1="92" x2="185" y2="92" stroke="#3B82F6" strokeWidth="2.5" />
          <line x1="95" y1="92" x2="95" y2="26" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="95" y1="26" x2="185" y2="26" stroke="#64748B" strokeDasharray="4,3" />
          <line x1="185" y1="92" x2="185" y2="26" stroke="#64748B" strokeDasharray="4,3" />
          <line x1="95" y1="92" x2="185" y2="26" stroke="#10B981" strokeWidth="2.8" />
          <text x="140" y="108" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono">F₂ = 4 N</text>
          <text x="42" y="62" fill="#FBBF24" fontSize="10" fontFamily="JetBrains Mono">F₁ = 3 N</text>
          <text x="150" y="55" fill="#10B981" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">F⃗ = ?</text>
        </svg>
      );
    case 'pendulum-energy':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <path d="M 75 38 Q 140 112 205 38" fill="none" stroke="#334155" strokeDasharray="4,3" />
          <line x1="140" y1="12" x2="140" y2="86" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="140" cy="86" r="8.5" fill="#22D3EE" />
          <line x1="140" y1="86" x2="182" y2="86" stroke="#10B981" strokeWidth="2.4" />
          <text x="140" y="108" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
            Vị trí thấp nhất O (h = 0)
          </text>
        </svg>
      );
    case 'circular-vectors':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <circle cx="150" cy="62" r="42" fill="none" stroke="#2563EB" strokeDasharray="4,3" strokeWidth="1.8" />
          <circle cx="150" cy="62" r="3.5" fill="#E2E8F0" />
          <text x="136" y="66" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">O</text>
          <circle cx="192" cy="62" r="6.5" fill="#22D3EE" />
          <line x1="192" y1="62" x2="160" y2="62" stroke="#F43F5E" strokeWidth="2.5" />
          <polygon points="156,62 163,58 163,66" fill="#F43F5E" />
          <line x1="192" y1="62" x2="192" y2="22" stroke="#10B981" strokeWidth="2.5" />
          <polygon points="192,17 188,24 196,24" fill="#10B981" />
        </svg>
      );
    case 'hooke-spring':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <line x1="65" y1="98" x2="260" y2="98" stroke="#64748B" strokeWidth="1.5" />
          <line x1="65" y1="98" x2="65" y2="18" stroke="#64748B" strokeWidth="1.5" />
          <line x1="65" y1="98" x2="215" y2="32" stroke="#10B981" strokeWidth="2.5" />
          <circle cx="178" cy="48" r="4.5" fill="#22D3EE" />
          <text x="184" y="45" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono">
            (|Δl|=0,05m ; F=4N)
          </text>
        </svg>
      );
    case 'fluid-pressure':
      return (
        <svg viewBox="0 0 320 120" className="w-full max-w-sm h-28 mx-auto rounded-xl bg-[#0B1220] border border-cyan-500/25">
          <rect x="75" y="16" width="75" height="90" fill="rgba(34,211,238,0.25)" stroke="#64748B" strokeWidth="2" />
          <path d="M 150 40 Q 170 44 182 106" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <path d="M 150 65 Q 186 70 212 106" fill="none" stroke="#22D3EE" strokeWidth="2.2" />
          <path d="M 150 90 Q 210 92 252 106" fill="none" stroke="#10B981" strokeWidth="2.5" />
          <text x="62" y="43" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">h₁</text>
          <text x="62" y="68" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">h₂</text>
          <text x="62" y="93" fill="#10B981" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">h₃</text>
        </svg>
      );
  }
};

interface QuestionCardProps {
  question: QuizQuestion;
  index?: number;
  onOpenSimulation: (simId: SimulationId) => void;
  onResult?: (questionId: string, isCorrect: boolean) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  onOpenSimulation,
  onResult,
}) => {
  const { markQuestionAnswered } = useLab();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  const isChoiceQuestion = Array.isArray(question.options) && question.options.length > 0;

  const submitChoice = (optIdx: number) => {
    if (submitted) return;
    const ok = optIdx === question.correctOptionIndex;
    setSelectedOption(optIdx);
    setIsCorrect(ok);
    setSubmitted(true);
    markQuestionAnswered(question.id);
    onResult?.(question.id, ok);
  };

  const submitNumeric = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || !numericInput.trim()) return;
    const parsed = parseFloat(numericInput.replace(',', '.'));
    if (Number.isNaN(parsed)) return;
    const tol = question.numericTolerance ?? 0.05;
    const ok = Math.abs(parsed - (question.correctNumeric ?? 0)) <= tol;
    setIsCorrect(ok);
    setSubmitted(true);
    markQuestionAnswered(question.id);
    onResult?.(question.id, ok);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/10 dark:bg-cyan-400/10 text-blue-600 dark:text-cyan-300 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>
              {index !== undefined ? `Câu ${index + 1} • ` : ''}
              {question.typeLabel}
            </span>
          </span>
          {question.lessonLabel && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold">
              {question.lessonLabel}
            </span>
          )}
        </div>
        {submitted && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-extrabold ${
              isCorrect ? 'text-emerald-500' : 'text-rose-500'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Chính xác!
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4" /> Chưa chính xác
              </>
            )}
          </span>
        )}
      </div>

      <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
        {question.question}
      </p>

      {question.visualType && <PhenomenonVisualSvg visualType={question.visualType} />}

      {isChoiceQuestion ? (
        <div className="grid grid-cols-1 gap-2">
          {question.options!.map((opt, idx) => {
            let cls =
              'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 hover:border-cyan-400 text-slate-800 dark:text-slate-200';
            if (submitted) {
              if (idx === question.correctOptionIndex) {
                cls =
                  'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-bold';
              } else if (idx === selectedOption) {
                cls = 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
              } else {
                cls = 'border-slate-200 dark:border-slate-800 opacity-55 text-slate-500';
              }
            }
            return (
              <button
                key={idx}
                disabled={submitted}
                onClick={() => submitChoice(idx)}
                className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${cls}`}
              >
                <span>
                  <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                  {opt}
                </span>
                {submitted && idx === question.correctOptionIndex && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                )}
                {submitted && idx === selectedOption && idx !== question.correctOptionIndex && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={submitNumeric} className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <input
              type="text"
              inputMode="decimal"
              disabled={submitted}
              value={numericInput}
              onChange={(e) => setNumericInput(e.target.value)}
              placeholder="Nhập kết quả số (vd: 9,8)..."
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-cyan-400 w-56"
            />
            {question.numericUnit && (
              <span className="ml-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                {question.numericUnit}
              </span>
            )}
          </div>
          {!submitted && (
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950 hover:opacity-95"
            >
              Kiểm tra đáp án
            </button>
          )}
          {submitted && (
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              Đáp án chuẩn: {question.correctNumeric} {question.numericUnit}
            </span>
          )}
        </form>
      )}

      {/* Explanation & Related Formula & Jump to Simulation */}
      {submitted && (
        <div className="rounded-xl border border-cyan-500/25 bg-slate-100/90 dark:bg-[#0B1220] p-4 space-y-2.5">
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            <strong className="text-blue-600 dark:text-cyan-400">Giải thích bản chất: </strong>
            {question.explanation}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-500 mr-2">Công thức liên quan:</span>
              <MathFormula math={question.relatedFormulaLatex} />
            </div>
            <button
              onClick={() => onOpenSimulation(question.simulationId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Xem lại mô phỏng tương ứng</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
