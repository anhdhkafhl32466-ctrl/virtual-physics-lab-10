import React from 'react';

export interface ChartSeries {
  label: string;
  color: string;
  data: { x: number; y: number }[];
}

interface ScientificChartProps {
  title: string;
  xLabel: string;
  yLabel: string;
  xMax: number;
  yMin?: number;
  yMax: number;
  series: ChartSeries[];
  currentX?: number;
  height?: number;
}

export const ScientificChart: React.FC<ScientificChartProps> = ({
  title,
  xLabel,
  yLabel,
  xMax,
  yMin = 0,
  yMax,
  series,
  currentX,
  height = 175,
}) => {
  const W = 420;
  const H = height;
  const padL = 46;
  const padR = 22;
  const padT = 22;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const safeXMax = Math.max(0.001, xMax);
  const safeSpanY = Math.max(0.001, yMax - yMin);

  const mapX = (x: number) => padL + (Math.max(0, Math.min(safeXMax, x)) / safeXMax) * plotW;
  const mapY = (y: number) =>
    padT + plotH - ((Math.max(yMin, Math.min(yMax, y)) - yMin) / safeSpanY) * plotH;

  const zeroY = yMin <= 0 && yMax >= 0 ? mapY(0) : null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1628] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{title}</span>
        <div className="flex items-center gap-3">
          {series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const val = yMin + f * safeSpanY;
          const py = padT + plotH * (1 - f);
          return (
            <g key={f}>
              <line
                x1={padL}
                y1={py}
                x2={W - padR}
                y2={py}
                stroke="rgba(148,163,184,0.16)"
                strokeWidth="1"
              />
              <text
                x={padL - 6}
                y={py + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fill="#94A3B8"
                fontFamily="JetBrains Mono, monospace"
              >
                {Math.abs(val) >= 100 ? val.toFixed(0) : val.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Zero axis if negative values exist */}
        {zeroY !== null && (
          <line
            x1={padL}
            y1={zeroY}
            x2={W - padR}
            y2={zeroY}
            stroke="rgba(148,163,184,0.45)"
            strokeWidth="1.2"
            strokeDasharray="3,3"
          />
        )}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748B" strokeWidth="1.3" />
        <line
          x1={padL}
          y1={padT + plotH}
          x2={W - padR}
          y2={padT + plotH}
          stroke="#64748B"
          strokeWidth="1.3"
        />

        {/* X ticks */}
        {[0, 0.5, 1].map((f) => {
          const vx = f * safeXMax;
          const px = padL + f * plotW;
          return (
            <text
              key={f}
              x={px}
              y={H - 18}
              textAnchor="middle"
              fontSize="9.5"
              fill="#94A3B8"
              fontFamily="JetBrains Mono, monospace"
            >
              {vx.toFixed(2)}
            </text>
          );
        })}

        <text x={padL + 4} y={13} fontSize="9.5" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
          {yLabel}
        </text>
        <text
          x={padL + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          fontSize="9.5"
          fill="#94A3B8"
          fontFamily="JetBrains Mono, monospace"
        >
          {xLabel}
        </text>

        {/* Series polylines */}
        {series.map((s) => {
          if (s.data.length === 0) return null;
          const pts = s.data.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`).join(' ');
          return (
            <polyline
              key={s.label}
              fill="none"
              stroke={s.color}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={pts}
            />
          );
        })}

        {/* Current X vertical cursor & dots */}
        {currentX !== undefined && (
          <g>
            <line
              x1={mapX(currentX)}
              y1={padT}
              x2={mapX(currentX)}
              y2={padT + plotH}
              stroke="#22D3EE"
              strokeWidth="1.2"
              strokeDasharray="3,3"
            />
            {series.map((s) => {
              if (s.data.length === 0) return null;
              // Find closest point <= currentX
              let closest = s.data[0];
              for (const pt of s.data) {
                if (pt.x <= currentX + 1e-4) closest = pt;
              }
              return (
                <circle
                  key={`dot-${s.label}`}
                  cx={mapX(closest.x)}
                  cy={mapY(closest.y)}
                  r="4"
                  fill={s.color}
                  stroke="#0B1220"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};
