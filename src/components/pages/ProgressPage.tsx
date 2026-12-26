import React, { useState } from 'react';
import {
  BarChart3,
  FlaskConical,
  BookOpen,
  Sparkles,
  Award,
  CheckCircle2,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { ALL_CHAPTERS, ALL_LESSONS, SIMULATION_LESSONS } from '../../data/curriculum';
import { WHAT_IF_SCENARIOS } from '../../data/whatIfScenarios';
import { SimulationId } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface ProgressPageProps {
  onSelectChapter: (chapterId: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  onSelectChapter,
  onOpenSimulation,
}) => {
  const { progress, resetAllProgress } = useLab();
  const [confirmReset, setConfirmReset] = useState(false);

  const simPct = Math.round(
    (progress.exploredSimulations.length / Math.max(1, SIMULATION_LESSONS.length)) * 100
  );
  const lessonPct = Math.round(
    (progress.completedLessons.length / Math.max(1, ALL_LESSONS.length)) * 100
  );
  const whatIfPct = Math.round(
    (progress.solvedWhatIfs.length / Math.max(1, WHAT_IF_SCENARIOS.length)) * 100
  );

  const badges = [
    {
      title: 'Nhà Thực nghiệm Khởi đầu',
      desc: 'Tương tác thực hành ít nhất 3 mô phỏng thí nghiệm',
      unlocked: progress.exploredSimulations.length >= 3,
    },
    {
      title: 'Chuyên gia Cơ học Newton',
      desc: 'Hoàn thành toàn bộ 6 mô phỏng Động lực học Chương III',
      unlocked: [
        'bai-13-22-tong-hop-luc',
        'bai-14-dinh-luat-1-newton',
        'bai-15-dinh-luat-2-newton',
        'bai-16-dinh-luat-3-newton',
        'bai-18-luc-ma-sat',
        'bai-21-moment-luc',
      ].every((id) => progress.exploredSimulations.includes(id as SimulationId)),
    },
    {
      title: 'Tư duy Dự đoán What If?',
      desc: 'Dự đoán chính xác từ 5 tình huống What If? trở lên',
      unlocked: progress.solvedWhatIfs.length >= 5,
    },
    {
      title: 'Nhà Khoa học Vật lý 10 Toàn diện',
      desc: `Trải nghiệm đủ cả ${SIMULATION_LESSONS.length} thí nghiệm mô phỏng`,
      unlocked: progress.exploredSimulations.length >= SIMULATION_LESSONS.length,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Overview Cards */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
            HỒ SƠ HỌC TẬP CÁ NHÂN (LƯU TRÊN TRÌNH DUYỆT)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Tiến độ Học tập & Thực hành Thí nghiệm
          </h1>
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-800 text-slate-500 hover:text-rose-400 hover:border-rose-400"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Đặt lại tiến độ</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-500 text-white"
            >
              Xác nhận xóa
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800"
            >
              Hủy
            </button>
          </div>
        )}
      </div>

      {/* 4 Key KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>THÍ NGHIỆM ĐÃ THỰC HÀNH</span>
            <FlaskConical className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-mono font-extrabold text-blue-600 dark:text-cyan-400">
            {progress.exploredSimulations.length}/{SIMULATION_LESSONS.length}
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-cyan-400" style={{ width: `${simPct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>BÀI HỌC HOÀN THÀNH</span>
            <BookOpen className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
            {progress.completedLessons.length}/{ALL_LESSONS.length}
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-400" style={{ width: `${lessonPct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>DỰ ĐOÁN WHAT IF? ĐÚNG</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-mono font-extrabold text-amber-500">
            {progress.solvedWhatIfs.length}/{WHAT_IF_SCENARIOS.length}
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-amber-400" style={{ width: `${whatIfPct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>CÂU HỎI ĐÃ GIẢI</span>
            <BarChart3 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-3xl font-mono font-extrabold text-slate-900 dark:text-white">
            {progress.answeredQuestions.length}
          </div>
          <div className="text-xs text-slate-500">
            Đã lưu {Object.keys(progress.quizScores).length} bài kiểm tra chương
          </div>
        </div>
      </div>

      {/* Chapter-by-Chapter Breakdown + Simulation Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            Chi tiết tiến độ 7 Chương học
          </h2>
          <div className="space-y-3">
            {ALL_CHAPTERS.map((ch) => {
              const sims = ch.lessons.filter((l) => l.hasSimulation && l.simulationId);
              const done = sims.filter((l) =>
                progress.exploredSimulations.includes(l.simulationId!)
              ).length;
              const pct = Math.round((done / Math.max(1, sims.length)) * 100);
              const quizRec = progress.quizScores[ch.id];

              return (
                <div
                  key={ch.id}
                  className="p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectChapter(ch.id)}
                      className="text-left text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-400 inline-flex items-center gap-1.5"
                    >
                      <span>
                        {ch.roman}: {ch.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="text-cyan-500">
                        Lab: {done}/{sims.length}
                      </span>
                      {quizRec && (
                        <span className="text-emerald-500 font-bold">
                          Điểm Quiz: {quizRec.bestScore}/{quizRec.total}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scientific Badges & Unexplored Labs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Huy hiệu Nhà khoa học</span>
            </h2>
            <div className="space-y-2.5">
              {badges.map((b) => (
                <div
                  key={b.title}
                  className={`p-3 rounded-xl border flex items-start gap-3 ${
                    b.unlocked
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-slate-200 dark:border-slate-800 opacity-55'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      b.unlocked ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Danh mục {SIMULATION_LESSONS.length} Thí nghiệm (Chạm để mở nhanh)
            </h3>
            <div className="grid grid-cols-1 gap-1.5 max-h-56 overflow-y-auto pr-1">
              {SIMULATION_LESSONS.map((l) => {
                const done =
                  l.simulationId && progress.exploredSimulations.includes(l.simulationId);
                return (
                  <button
                    key={l.id}
                    onClick={() => l.simulationId && onOpenSimulation(l.simulationId)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs bg-slate-50 dark:bg-slate-900/70 hover:bg-blue-50 dark:hover:bg-cyan-500/10 transition-colors"
                  >
                    <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                      <strong className="font-mono text-cyan-500 mr-1.5">{l.code}:</strong>
                      {l.title}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                        done
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {done ? 'Đã làm' : 'Mở Lab'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
