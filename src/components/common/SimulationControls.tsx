import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Compass,
  Route,
  Tag,
  LineChart,
  Info,
  Sparkles,
} from 'lucide-react';
import { SimulationDisplayToggles } from '../../types/physics';

interface SimulationControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onStep?: () => void;
  currentTime: number;
  maxTime: number;
  onSeek?: (t: number) => void;
  speed?: number;
  onSpeedChange?: (speed: number) => void;
  toggles: SimulationDisplayToggles;
  onToggleChange: (key: keyof SimulationDisplayToggles) => void;
  disableTimeline?: boolean;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  isPlaying,
  onPlayPause,
  onReset,
  onStep,
  currentTime,
  maxTime,
  onSeek,
  speed = 1,
  onSpeedChange,
  toggles,
  onToggleChange,
  disableTimeline = false,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/20 bg-slate-100/90 dark:bg-[#0E1729]/95 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Playback Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPlayPause}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm whitespace-nowrap ${
              isPlaying
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white dark:text-slate-950'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Chạy thí nghiệm</span>
              </>
            )}
          </button>

          {onStep && (
            <button
              onClick={onStep}
              title="Tiến từng bước thời gian (+Δt)"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:border-cyan-400 transition-colors"
            >
              <StepForward className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              <span>Bước</span>
            </button>
          )}

          <button
            onClick={onReset}
            title="Đặt lại thí nghiệm"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:border-rose-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại</span>
          </button>

          {onSpeedChange && (
            <div className="hidden sm:flex items-center gap-1 ml-1 bg-white dark:bg-slate-900 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700/80">
              {[0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  onClick={() => onSpeedChange(s)}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                    speed === s
                      ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Display Toggles */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: 'showVectors', label: 'Vectơ', icon: Compass },
              { key: 'showTrajectory', label: 'Quỹ đạo', icon: Route },
              { key: 'showAnnotations', label: 'Chú thích', icon: Tag },
              { key: 'showGraph', label: 'Đồ thị', icon: LineChart },
            ] as const
          ).map(({ key, label, icon: Icon }) => {
            const active = toggles[key];
            return (
              <button
                key={key}
                onClick={() => onToggleChange(key)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-cyan-500/15 border-blue-500/50 dark:border-cyan-400/60 text-blue-700 dark:text-cyan-300'
                    : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline Scrubber */}
      {!disableTimeline && (
        <div className="flex items-center gap-3 pt-1">
          <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Timeline
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0.01, maxTime)}
            step={0.01}
            value={Math.min(currentTime, maxTime)}
            onChange={(e) => onSeek && onSeek(parseFloat(e.target.value))}
            className="w-full lab-slider"
          />
          <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 min-w-[92px] text-right">
            t = {currentTime.toFixed(2)} / {maxTime.toFixed(2)} s
          </span>
        </div>
      )}
    </div>
  );
};

interface ParameterSliderProps {
  label: string;
  symbol?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  accent?: 'cyan' | 'blue' | 'emerald' | 'amber' | 'rose';
  disabled?: boolean;
}

export const ParameterSlider: React.FC<ParameterSliderProps> = ({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {label}{' '}
          {symbol && (
            <span className="font-mono font-bold text-blue-600 dark:text-cyan-400">
              ({symbol})
            </span>
          )}
        </span>
        <span className="font-mono font-bold text-slate-900 dark:text-white bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 rounded-md">
          {Number.isInteger(step) ? value : value.toFixed(step < 0.1 ? 2 : 1)} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full lab-slider disabled:opacity-50"
      />
      <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
};

export const LiveExplanationBanner: React.FC<{
  text: string;
  assumption?: string;
}> = ({ text, assumption }) => (
  <div className="rounded-xl border border-blue-500/25 dark:border-cyan-400/25 bg-blue-50/80 dark:bg-cyan-950/25 p-3.5 space-y-1.5">
    <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
      <Sparkles className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-bold text-blue-700 dark:text-cyan-300">Giải thích tức thời: </span>
        {text}
      </div>
    </div>
    {assumption && (
      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pl-6">
        <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span>
          <strong>Giả thiết mô hình:</strong> {assumption}
        </span>
      </div>
    )}
  </div>
);
