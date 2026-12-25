import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Ruler, Timer, RotateCcw } from 'lucide-react';
import { ParameterSlider, LiveExplanationBanner } from '../common/SimulationControls';
import { useLab } from '../../hooks/useProgress';

export const Ch1MeasurementSim: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [mode, setMode] = useState<'length' | 'time'>('length');
  const [trueLength, setTrueLength] = useState<number>(84.0); // mm
  const [rulerResolution, setRulerResolution] = useState<number>(1.0); // mm (ΔA_dc = resolution / 2 or resolution)
  const [trueTime, setTrueTime] = useState<number>(1.65); // s
  const [scatterLevel, setScatterLevel] = useState<number>(0.6); // độ phân tán ngẫu nhiên khi thao tác

  const [lengthTrials, setLengthTrials] = useState<number[]>([84.0, 83.5, 84.5, 84.0, 83.8]);
  const [timeTrials, setTimeTrials] = useState<number[]>([1.64, 1.67, 1.65, 1.63, 1.66]);

  const trials = mode === 'length' ? lengthTrials : timeTrials;
  const unit = mode === 'length' ? 'mm' : 's';
  const deltaDc = mode === 'length' ? rulerResolution * 0.5 : 0.01;

  const stats = useMemo(() => {
    const n = trials.length;
    if (n === 0) {
      return { mean: 0, deviations: [], meanDev: 0, absErr: deltaDc, relErr: 0 };
    }
    const mean = trials.reduce((acc, v) => acc + v, 0) / n;
    const deviations = trials.map((v) => Math.abs(mean - v));
    const meanDev = deviations.reduce((acc, d) => acc + d, 0) / n;
    const absErr = meanDev + deltaDc;
    const relErr = mean > 0 ? (absErr / mean) * 100 : 0;
    return { mean, deviations, meanDev, absErr, relErr };
  }, [trials, deltaDc]);

  const performMeasurement = () => {
    markSimulationExplored('bai-3-sai-so');
    // Deterministic-feeling physical ergonomic jitter derived from trial index & scatter
    const idx = trials.length + 1;
    const pseudoWave = Math.sin(idx * 2.37) * 0.65 + Math.cos(idx * 1.13) * 0.35;
    if (mode === 'length') {
      const measured = Number((trueLength + pseudoWave * scatterLevel).toFixed(1));
      setLengthTrials((prev) => [...prev.slice(-7), measured]);
    } else {
      const measured = Number((trueTime + pseudoWave * (scatterLevel * 0.04)).toFixed(2));
      setTimeTrials((prev) => [...prev.slice(-7), measured]);
    }
  };

  const resetTrials = () => {
    if (mode === 'length') {
      setLengthTrials([
        Number((trueLength - 0.3).toFixed(1)),
        Number((trueLength + 0.4).toFixed(1)),
        Number(trueLength.toFixed(1)),
      ]);
    } else {
      setTimeTrials([
        Number((trueTime - 0.02).toFixed(2)),
        Number((trueTime + 0.01).toFixed(2)),
        Number(trueTime.toFixed(2)),
      ]);
    }
  };

  const removeTrial = (index: number) => {
    if (trials.length <= 1) return;
    if (mode === 'length') {
      setLengthTrials((prev) => prev.filter((_, i) => i !== index));
    } else {
      setTimeTrials((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const latestVal = trials[trials.length - 1] ?? (mode === 'length' ? trueLength : trueTime);

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => setMode('length')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'length'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Đo chiều dài bằng thước</span>
          </button>
          <button
            onClick={() => setMode('time')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'time'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Đo thời gian bằng đồng hồ bấm giờ</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={performMeasurement}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-white dark:text-slate-950 shadow-sm hover:opacity-95"
          >
            <Plus className="w-4 h-4" />
            <span>Thực hiện lần đo thứ {trials.length + 1}</span>
          </button>
          <button
            onClick={resetTrials}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại mẫu</span>
          </button>
        </div>
      </div>

      {/* Visual Apparatus Canvas */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4 overflow-hidden">
        {mode === 'length' ? (
          <svg viewBox="0 0 680 210" className="w-full h-auto">
            {/* Lab bench background */}
            <rect x="0" y="0" width="680" height="210" fill="#0B1220" />
            <text x="24" y="26" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono">
              THƯỚC ĐO MILIMÉT (ĐCNN = {rulerResolution} mm → ΔA_dc = {deltaDc.toFixed(2)} mm)
            </text>

            {/* Metal cylinder being measured */}
            <rect
              x="50"
              y="56"
              width={latestVal * 4.5}
              height="34"
              rx="5"
              fill="url(#metalBar)"
              stroke="#22D3EE"
              strokeWidth="1.8"
            />
            <defs>
              <linearGradient id="metalBar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E40AF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <text
              x={50 + (latestVal * 4.5) / 2}
              y="77"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
              textAnchor="middle"
              fontFamily="JetBrains Mono"
            >
              Thanh kim loại • Lần đo #{trials.length}: {latestVal.toFixed(1)} mm
            </text>

            {/* Guide lines */}
            <line x1="50" y1="45" x2="50" y2="112" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4,3" />
            <line
              x1={50 + latestVal * 4.5}
              y1="45"
              x2={50 + latestVal * 4.5}
              y2="118"
              stroke="#F59E0B"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />

            {/* Ruler body */}
            <rect x="35" y="112" width="610" height="54" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
            {Array.from({ length: 131 }).map((_, mm) => {
              const x = 50 + mm * 4.5;
              const isCm = mm % 10 === 0;
              const isHalf = mm % 5 === 0;
              return (
                <g key={mm}>
                  <line
                    x1={x}
                    y1={112}
                    x2={x}
                    y2={isCm ? 136 : isHalf ? 128 : 121}
                    stroke={isCm ? '#22D3EE' : '#94A3B8'}
                    strokeWidth={isCm ? 1.6 : 0.9}
                  />
                  {isCm && (
                    <text
                      x={x}
                      y={152}
                      fill="#E2E8F0"
                      fontSize="10.5"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono"
                    >
                      {mm}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Uncertainty band visualization */}
            <g transform="translate(50, 182)">
              <line
                x1={(stats.mean - stats.absErr) * 4.5}
                y1="0"
                x2={(stats.mean + stats.absErr) * 4.5}
                y2="0"
                stroke="#10B981"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.45"
              />
              <circle cx={stats.mean * 4.5} cy="0" r="4.5" fill="#22D3EE" />
              <text
                x={stats.mean * 4.5}
                y="18"
                fill="#22D3EE"
                fontSize="11"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
              >
                Ā = {stats.mean.toFixed(2)} ± {stats.absErr.toFixed(2)} mm
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 680 210" className="w-full h-auto">
            <rect x="0" y="0" width="680" height="210" fill="#0B1220" />
            <text x="24" y="26" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono">
              ĐỒNG HỒ BẤM GIỜ HIỆN SỐ (Độ chia 0,01 s → Δt_dc = 0,01 s)
            </text>

            {/* Digital Stopwatch Display */}
            <rect x="44" y="48" width="230" height="118" rx="16" fill="#111C33" stroke="#22D3EE" strokeWidth="2" />
            <text x="159" y="74" fill="#94A3B8" fontSize="11" textAnchor="middle" fontFamily="JetBrains Mono">
              STOPWATCH • LẦN ĐO #{trials.length}
            </text>
            <text
              x="159"
              y="122"
              fill="#22D3EE"
              fontSize="36"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="JetBrains Mono"
            >
              {latestVal.toFixed(2)} s
            </text>
            <text x="159" y="149" fill="#10B981" fontSize="11" textAnchor="middle" fontFamily="JetBrains Mono">
              t̄ = {stats.mean.toFixed(3)} ± {stats.absErr.toFixed(3)} s
            </text>

            {/* Scatter distribution plot of trials */}
            <g transform="translate(320, 52)">
              <rect x="0" y="0" width="325" height="114" rx="12" fill="#111A2E" stroke="#334155" />
              <text x="14" y="22" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono">
                Phân bố các lần đo quanh giá trị trung bình t̄
              </text>
              <line x1="25" y1="68" x2="300" y2="68" stroke="#475569" strokeWidth="1.5" />
              {/* Mean marker */}
              <line x1="162" y1="38" x2="162" y2="96" stroke="#22D3EE" strokeWidth="2" strokeDasharray="3,3" />
              {trials.map((val, idx) => {
                const offsetPx = Math.max(-125, Math.min(125, (val - stats.mean) * 650));
                return (
                  <circle
                    key={idx}
                    cx={162 + offsetPx}
                    cy={68}
                    r="5.5"
                    fill="#F59E0B"
                    stroke="#0B1220"
                    strokeWidth="1.5"
                  />
                );
              })}
              <text x="162" y="106" fill="#22D3EE" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
                t̄ = {stats.mean.toFixed(3)} s
              </text>
            </g>
          </svg>
        )}
      </div>

      {/* Parameter Sliders + Real-time Calculation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
            Thông số dụng cụ & Vật đo
          </h4>

          {mode === 'length' ? (
            <>
              <ParameterSlider
                label="Chiều dài thực của vật"
                symbol="L₀"
                value={trueLength}
                min={30}
                max={120}
                step={1}
                unit="mm"
                onChange={(v) => {
                  markSimulationExplored('bai-3-sai-so');
                  setTrueLength(v);
                }}
              />
              <ParameterSlider
                label="Độ chia nhỏ nhất thước"
                symbol="ĐCNN"
                value={rulerResolution}
                min={0.2}
                max={2.0}
                step={0.2}
                unit="mm"
                onChange={(v) => {
                  markSimulationExplored('bai-3-sai-so');
                  setRulerResolution(v);
                }}
              />
            </>
          ) : (
            <ParameterSlider
              label="Thời gian chuẩn của hiện tượng"
              symbol="t₀"
              value={trueTime}
              min={0.8}
              max={3.5}
              step={0.05}
              unit="s"
              onChange={(v) => {
                markSimulationExplored('bai-3-sai-so');
                setTrueTime(v);
              }}
            />
          )}

          <ParameterSlider
            label="Biên độ dao động thao tác ngẫu nhiên"
            symbol="σ"
            value={scatterLevel}
            min={0.1}
            max={2.0}
            step={0.1}
            unit="mức"
            onChange={(v) => {
              markSimulationExplored('bai-3-sai-so');
              setScatterLevel(v);
            }}
          />
        </div>

        {/* Measurement Table & Error Results */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              Bảng xử lý sai số ({trials.length} lần đo)
            </h4>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
              δA = {stats.relErr.toFixed(2)}%
            </span>
          </div>

          <div className="overflow-x-auto max-h-44 border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-xs font-mono text-left">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 sticky top-0">
                <tr>
                  <th className="py-2 px-3">Lần đo</th>
                  <th className="py-2 px-3">Aᵢ ({unit})</th>
                  <th className="py-2 px-3">|Ā − Aᵢ| ({unit})</th>
                  <th className="py-2 px-2 text-right">Xóa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {trials.map((val, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-1.5 px-3 font-semibold">n = {i + 1}</td>
                    <td className="py-1.5 px-3 text-blue-600 dark:text-cyan-300">
                      {val.toFixed(mode === 'length' ? 1 : 2)}
                    </td>
                    <td className="py-1.5 px-3 text-amber-600 dark:text-amber-300">
                      {stats.deviations[i]?.toFixed(3)}
                    </td>
                    <td className="py-1.5 px-2 text-right">
                      <button
                        onClick={() => removeTrial(i)}
                        disabled={trials.length <= 1}
                        className="text-slate-400 hover:text-rose-400 disabled:opacity-30"
                        title="Xóa lần đo này"
                      >
                        <Trash2 className="w-3.5 h-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4 Formula Result Boxes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Giá trị trung bình Ā</div>
              <div className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                {stats.mean.toFixed(2)} {unit}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Sai số ngẫu nhiên ΔĀ</div>
              <div className="text-sm font-mono font-bold text-amber-600 dark:text-amber-400">
                {stats.meanDev.toFixed(3)} {unit}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Sai số tuyệt đối ΔA</div>
              <div className="text-sm font-mono font-bold text-blue-600 dark:text-cyan-400">
                {stats.absErr.toFixed(3)} {unit}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <div className="text-[10px] text-emerald-700 dark:text-emerald-300">Kết quả A = Ā ± ΔA</div>
              <div className="text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
                {stats.mean.toFixed(2)} ± {stats.absErr.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <LiveExplanationBanner
        text={`Qua ${trials.length} lần đo, giá trị trung bình Ā = ${stats.mean.toFixed(
          2
        )} ${unit}, sai số ngẫu nhiên ΔĀ = ${stats.meanDev.toFixed(
          3
        )} ${unit} cộng với sai số dụng cụ ΔA_dc = ${deltaDc.toFixed(
          2
        )} ${unit} cho sai số tuyệt đối ΔA = ${stats.absErr.toFixed(
          3
        )} ${unit} (sai số tỉ đối δA = ${stats.relErr.toFixed(2)}%).`}
        assumption="Sai số dụng cụ lấy bằng nửa độ chia nhỏ nhất của thước (hoặc 1 độ phân giải 0,01 s của đồng hồ hiện số)."
      />
    </div>
  );
};
