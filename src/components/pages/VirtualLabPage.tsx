import React, { useState, useMemo } from 'react';
import { FlaskConical, Search, Maximize2, BookOpen, CheckCircle2 } from 'lucide-react';
import { ALL_CHAPTERS, SIMULATION_LESSONS } from '../../data/curriculum';
import { SimulationId } from '../../types/physics';
import { SimulationRenderer } from '../simulations/SimulationRenderer';
import { MathFormula } from '../common/MathFormula';
import { useLab } from '../../hooks/useProgress';

interface VirtualLabPageProps {
  activeSimId: SimulationId;
  onSelectSim: (simId: SimulationId) => void;
  onGoToLesson: (chapterId: string, lessonId: string) => void;
}

export const VirtualLabPage: React.FC<VirtualLabPageProps> = ({
  activeSimId,
  onSelectSim,
  onGoToLesson,
}) => {
  const { progress } = useLab();
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const filteredLabs = useMemo(() => {
    return SIMULATION_LESSONS.filter((lesson) => {
      const matchChapter = chapterFilter === 'all' || lesson.chapterId === chapterFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.code.toLowerCase().includes(q) ||
        (lesson.generalExperimentDocx ?? '').toLowerCase().includes(q);
      return matchChapter && matchQuery;
    });
  }, [chapterFilter, searchQuery]);

  const currentLabLesson =
    SIMULATION_LESSONS.find((l) => l.simulationId === activeSimId) ?? SIMULATION_LESSONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Workbench Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
            PHÒNG THÍ NGHIỆM ẢO VẬT LÝ 10 • {SIMULATION_LESSONS.length} MÔ PHỎNG TƯƠNG TÁC
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {currentLabLesson.code}: {currentLabLesson.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onGoToLesson(currentLabLesson.chapterId, currentLabLesson.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-200 hover:border-cyan-400"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Mở lý thuyết bài học</span>
          </button>
          <button
            onClick={() => setPresentationMode((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              presentationMode
                ? 'bg-cyan-400 text-slate-950'
                : 'bg-blue-600 text-white dark:bg-slate-800 dark:text-cyan-300'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{presentationMode ? 'Thu gọn danh sách' : 'Chế độ trình chiếu bài giảng'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Directory (hidden in teacher full-width presentation mode) */}
        {!presentationMode && (
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm thí nghiệm (vd: Newton, rơi tự do, lò xo)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setChapterFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  chapterFilter === 'all'
                    ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-500'
                }`}
              >
                Tất cả ({SIMULATION_LESSONS.length})
              </button>
              {ALL_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => setChapterFilter(ch.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    chapterFilter === ch.id
                      ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-500'
                  }`}
                >
                  {ch.roman}
                </button>
              ))}
            </div>

            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
              {filteredLabs.map((lab) => {
                const active = lab.simulationId === currentLabLesson.simulationId;
                const explored =
                  lab.simulationId &&
                  progress.exploredSimulations.includes(lab.simulationId);
                return (
                  <button
                    key={lab.id}
                    onClick={() => lab.simulationId && onSelectSim(lab.simulationId)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                      active
                        ? 'border-blue-500 dark:border-cyan-400 bg-blue-50/90 dark:bg-cyan-500/15'
                        : 'border-slate-200/60 dark:border-slate-800/80 hover:border-cyan-400/40'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-400">
                        {lab.code}
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {lab.title}
                      </div>
                    </div>
                    {explored ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <FlaskConical className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Active Simulation Stage */}
        <div className={presentationMode ? 'lg:col-span-12 space-y-4' : 'lg:col-span-8 space-y-4'}>
          <div className="rounded-2xl border border-blue-500/30 dark:border-cyan-400/30 bg-white dark:bg-[#111A2E] p-5 shadow-cyan-glow space-y-4">
            {currentLabLesson.simulationId && (
              <SimulationRenderer simulationId={currentLabLesson.simulationId} />
            )}
          </div>

          {/* Quick Formula Reference Bar under Workbench */}
          {currentLabLesson.formulas.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Công thức chuẩn của thí nghiệm:
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {currentLabLesson.formulas.map((f) => (
                  <div
                    key={f.id}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800"
                  >
                    <MathFormula math={f.latex} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
