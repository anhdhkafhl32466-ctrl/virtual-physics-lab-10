import React, { useState, useMemo } from 'react';
import { Compass, ArrowLeftRight } from 'lucide-react';
import {
  SimulationControls,
  ParameterSlider,
  LiveExplanationBanner,
} from '../common/SimulationControls';
import { VectorArrowSvg } from '../common/VectorArrowSvg';
import { ScientificChart } from '../common/ScientificChart';
import { useSimClock } from '../../hooks/useSimClock';
import { useLab } from '../../hooks/useProgress';

export const SimBai4QuangDuongDoDichChuyen: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [mode, setMode] = useState<'1d' | '2d'>('1d');

  // 1D parameters: Start at O (x=0) -> go to xA -> go to xB at constant speed v
  const [xTurnA, setXTurnA] = useState<number>(80); // m (10..90)
  const [xEndB, setXEndB] = useState<number>(20); // m (-40..90)
  const [speed1D, setSpeed1D] = useState<number>(20); // m/s

  // 2D parameters: Start at O(0,0) -> Leg 1 dx (East+/West-) -> Leg 2 dy (North+/South-)
  const [dx2D, setDx2D] = useState<number>(40); // m (-50..50)
  const [dy2D, setDy2D] = useState<number>(30); // m (-40..40)
  const speed2D = 15; // m/s

  const leg1Dist1D = Math.abs(xTurnA);
  const leg2Dist1D = Math.abs(xEndB - xTurnA);
  const totalDist1D = leg1Dist1D + leg2Dist1D;

  const leg1Dist2D = Math.abs(dx2D);
  const leg2Dist2D = Math.abs(dy2D);
  const totalDist2D = leg1Dist2D + leg2Dist2D;

  const maxTime = useMemo(() => {
    const dist = mode === '1d' ? totalDist1D : totalDist2D;
    const spd = mode === '1d' ? speed1D : speed2D;
    return Math.max(0.5, Number((dist / Math.max(1, spd)).toFixed(2)));
  }, [mode, totalDist1D, totalDist2D, speed1D]);

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-4-quang-duong-do-dich-chuyen'),
  });

  // Compute current 1D state at clock.time
  const state1D = useMemo(() => {
    const traveled = Math.min(totalDist1D, clock.time * speed1D);
    let curX = 0;
    let inLeg2 = false;
    if (traveled <= leg1Dist1D) {
      curX = Math.sign(xTurnA) * traveled;
    } else {
      inLeg2 = true;
      const rem = traveled - leg1Dist1D;
      curX = xTurnA + Math.sign(xEndB - xTurnA) * rem;
    }
    return {
      s: traveled,
      d: curX, // algebraic displacement d = x - 0
      inLeg2,
    };
  }, [clock.time, speed1D, totalDist1D, leg1Dist1D, xTurnA, xEndB]);

  // Compute current 2D state at clock.time
  const state2D = useMemo(() => {
    const traveled = Math.min(totalDist2D, clock.time * speed2D);
    let curX = 0;
    let curY = 0;
    if (traveled <= leg1Dist2D) {
      curX = Math.sign(dx2D) * traveled;
      curY = 0;
    } else {
      curX = dx2D;
      const rem = traveled - leg1Dist2D;
      curY = Math.sign(dy2D) * rem;
    }
    const dMag = Math.hypot(curX, curY);
    const angleDeg = dMag > 0.1 ? (Math.atan2(curY, curX) * 180) / Math.PI : 0;

    let compassDir = 'Tại gốc xuất phát O';
    if (dMag > 0.1) {
      const ew = curX > 0.1 ? 'Đông' : curX < -0.1 ? 'Tây' : '';
      const ns = curY > 0.1 ? 'Bắc' : curY < -0.1 ? 'Nam' : '';
      if (ew && ns) {
        const acute = (Math.atan2(Math.abs(curY), Math.abs(curX)) * 180) / Math.PI;
        compassDir = `${ew} – ${ns} (lệch ${acute.toFixed(1)}° so với hướng ${ew})`;
      } else {
        compassDir = `Hướng ${ew || ns}`;
      }
    }
    return { curX, curY, s: traveled, dMag, angleDeg, compassDir };
  }, [clock.time, totalDist2D, leg1Dist2D, dx2D, dy2D]);

  // Chart series for 1D: s(t) vs d(t)
  const chart1D = useMemo(() => {
    const sPts = [];
    const dPts = [];
    let minY = 0;
    let maxY = Math.max(20, totalDist1D);
    for (let i = 0; i <= 50; i++) {
      const ti = (i / 50) * maxTime;
      const tr = Math.min(totalDist1D, ti * speed1D);
      const xi =
        tr <= leg1Dist1D
          ? Math.sign(xTurnA) * tr
          : xTurnA + Math.sign(xEndB - xTurnA) * (tr - leg1Dist1D);
      sPts.push({ x: ti, y: tr });
      dPts.push({ x: ti, y: xi });
      minY = Math.min(minY, xi);
      maxY = Math.max(maxY, tr, xi);
    }
    return { sPts, dPts, minY: Math.floor(minY - 5), maxY: Math.ceil(maxY + 10) };
  }, [maxTime, totalDist1D, speed1D, leg1Dist1D, xTurnA, xEndB]);

  // Chart series for 2D: s(t) vs |d(t)|
  const chart2D = useMemo(() => {
    const sPts = [];
    const dPts = [];
    for (let i = 0; i <= 50; i++) {
      const ti = (i / 50) * maxTime;
      const tr = Math.min(totalDist2D, ti * speed2D);
      const xi = tr <= leg1Dist2D ? Math.sign(dx2D) * tr : dx2D;
      const yi = tr <= leg1Dist2D ? 0 : Math.sign(dy2D) * (tr - leg1Dist2D);
      sPts.push({ x: ti, y: tr });
      dPts.push({ x: ti, y: Math.hypot(xi, yi) });
    }
    return { sPts, dPts, maxY: Math.max(20, totalDist2D + 10) };
  }, [maxTime, totalDist2D, leg1Dist2D, dx2D, dy2D]);

  // 1D SVG coordinate mapper (-40m .. +100m -> 55..625 px)
  const map1DX = (xm: number) => 55 + ((xm + 40) / 140) * 570;

  // 2D SVG coordinate mapper (-60..+60 -> center 280, 138)
  const cx2D = 265;
  const cy2D = 140;
  const scale2D = 2.45;
  const map2DX = (xm: number) => cx2D + xm * scale2D;
  const map2DY = (ym: number) => cy2D - ym * scale2D;

  const applyPreset1D = (xa: number, xb: number) => {
    markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
    setXTurnA(xa);
    setXEndB(xb);
    clock.setTime(0);
    clock.setIsPlaying(true);
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => {
              markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
              setMode('1d');
              clock.reset();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === '1d'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Chế độ 1: Đổi chiều trên trục thẳng Ox</span>
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
              setMode('2d');
              clock.reset();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === '2d'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Chế độ 2: Bản đồ 2 chiều (Đông – Tây – Nam – Bắc)</span>
          </button>
        </div>

        {/* 1D Quick Pedagogical Presets */}
        {mode === '1d' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => applyPreset1D(70, 70)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-300 dark:border-slate-700 hover:border-cyan-400 text-slate-700 dark:text-slate-300"
            >
              1 chiều (s = |d|)
            </button>
            <button
              onClick={() => applyPreset1D(80, 20)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-300 dark:border-slate-700 hover:border-cyan-400 text-slate-700 dark:text-slate-300"
            >
              Quay lại (s &gt; d)
            </button>
            <button
              onClick={() => applyPreset1D(60, 0)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-300 dark:border-slate-700 hover:border-emerald-400 text-emerald-600 dark:text-emerald-300"
            >
              Về vạch đầu (d = 0)
            </button>
            <button
              onClick={() => applyPreset1D(40, -30)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-300 dark:border-slate-700 hover:border-rose-400 text-rose-600 dark:text-rose-300"
            >
              Lùi âm (d &lt; 0)
            </button>
          </div>
        )}
      </div>

      <SimulationControls
        isPlaying={clock.isPlaying}
        onPlayPause={clock.togglePlay}
        onReset={clock.reset}
        onStep={clock.step}
        currentTime={clock.time}
        maxTime={maxTime}
        onSeek={clock.seek}
        speed={clock.speed}
        onSpeedChange={clock.setSpeed}
        toggles={clock.toggles}
        onToggleChange={clock.handleToggle}
      />

      {/* VISUAL CANVAS */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        {mode === '1d' ? (
          <svg viewBox="0 0 680 235" className="w-full h-auto">
            <rect x="0" y="0" width="680" height="235" fill="#0B1220" />

            {/* Live Top Comparison HUD */}
            <g transform="translate(22, 12)">
              <rect x="0" y="0" width="636" height="44" rx="10" fill="#111C33" stroke="#1E3A8A" />
              <text x="18" y="27" fill="#F59E0B" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono">
                Quãng đường s = {state1D.s.toFixed(1)} m (Vô hướng ≥ 0)
              </text>
              <text
                x="335"
                y="27"
                fill={state1D.d >= 0 ? '#10B981' : '#F43F5E'}
                fontSize="12.5"
                fontWeight="800"
                fontFamily="JetBrains Mono"
              >
                Độ dịch chuyển d = {state1D.d >= 0 ? '+' : ''}
                {state1D.d.toFixed(1)} m (Vectơ có dấu)
              </text>
            </g>

            {/* Coordinate Axis Ox */}
            <line x1="35" y1="165" x2="645" y2="165" stroke="#475569" strokeWidth="3" />
            <polygon points="652,165 642,160 642,170" fill="#64748B" />
            <text x="646" y="184" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
              +Ox (m)
            </text>

            {/* Graduation ticks every 20m from -40 to +100 */}
            {[-40, -20, 0, 20, 40, 60, 80, 100].map((xm) => {
              const px = map1DX(xm);
              const isOrigin = xm === 0;
              return (
                <g key={xm}>
                  <line
                    x1={px}
                    y1={isOrigin ? 150 : 158}
                    x2={px}
                    y2={isOrigin ? 176 : 172}
                    stroke={isOrigin ? '#22D3EE' : '#94A3B8'}
                    strokeWidth={isOrigin ? 2.4 : 1.3}
                  />
                  <text
                    x={px}
                    y={192}
                    fill={isOrigin ? '#22D3EE' : '#94A3B8'}
                    fontSize={isOrigin ? '11' : '10'}
                    fontWeight={isOrigin ? '800' : '500'}
                    textAnchor="middle"
                    fontFamily="JetBrains Mono"
                  >
                    {isOrigin ? 'O (0)' : xm}
                  </text>
                </g>
              );
            })}

            {/* Markers for Turning Point A and Target Point B */}
            {clock.toggles.showAnnotations && (
              <>
                <circle cx={map1DX(xTurnA)} cy={165} r="4.5" fill="#F59E0B" />
                <text
                  x={map1DX(xTurnA)}
                  y={212}
                  fill="#F59E0B"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono"
                >
                  A ({xTurnA}m)
                </text>
                {xEndB !== xTurnA && (
                  <>
                    <circle cx={map1DX(xEndB)} cy={165} r="4.5" fill="#38BDF8" />
                    <text
                      x={map1DX(xEndB)}
                      y={224}
                      fill="#38BDF8"
                      fontSize="10"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono"
                    >
                      B ({xEndB}m)
                    </text>
                  </>
                )}
              </>
            )}

            {/* Folded Trajectory Path (shows total path length s!) */}
            {clock.toggles.showTrajectory && state1D.s > 0.2 && (
              <g>
                {/* Leg 1 trace O -> A (or O -> curX) */}
                <line
                  x1={map1DX(0)}
                  y1={82}
                  x2={map1DX(state1D.inLeg2 ? xTurnA : state1D.d)}
                  y2={82}
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeDasharray="6,3"
                />
                {/* Hairpin turn & Leg 2 trace A -> curX */}
                {state1D.inLeg2 && Math.abs(state1D.d - xTurnA) > 0.2 && (
                  <>
                    <path
                      d={`M ${map1DX(xTurnA)} 82 C ${map1DX(xTurnA) + 12} 82 ${
                        map1DX(xTurnA) + 12
                      } 98 ${map1DX(xTurnA)} 98`}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="2.5"
                    />
                    <line
                      x1={map1DX(xTurnA)}
                      y1={98}
                      x2={map1DX(state1D.d)}
                      y2={98}
                      stroke="#38BDF8"
                      strokeWidth="3"
                      strokeDasharray="6,3"
                    />
                  </>
                )}
                <text
                  x={map1DX(0) + 6}
                  y={73}
                  fill="#FBBF24"
                  fontSize="10"
                  fontFamily="JetBrains Mono"
                >
                  Vết đường đi thực tế (s = {state1D.s.toFixed(1)} m)
                </text>
              </g>
            )}

            {/* Displacement Vector d from Origin O(0) directly to Current Position curX */}
            {clock.toggles.showVectors &&
              (Math.abs(state1D.d) >= 1.5 ? (
                <VectorArrowSvg
                  x1={map1DX(0)}
                  y1={122}
                  x2={map1DX(state1D.d)}
                  y2={122}
                  color={state1D.d >= 0 ? '#10B981' : '#F43F5E'}
                  strokeWidth={3.4}
                  label={`d⃗ = ${state1D.d >= 0 ? '+' : ''}${state1D.d.toFixed(1)} m`}
                  labelOffset={{ dx: 0, dy: -9 }}
                />
              ) : (
                <text
                  x={map1DX(0)}
                  y={116}
                  fill="#10B981"
                  fontSize="11"
                  fontWeight="700"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono"
                >
                  d⃗ = 0⃗
                </text>
              ))}

            {/* Moving Rover Vehicle */}
            <g transform={`translate(${map1DX(state1D.d)}, 138)`}>
              <rect x="-18" y="0" width="36" height="18" rx="5" fill="#2563EB" stroke="#22D3EE" strokeWidth="1.6" />
              <circle cx="-10" cy="22" r="4" fill="#E2E8F0" />
              <circle cx="10" cy="22" r="4" fill="#E2E8F0" />
            </g>
          </svg>
        ) : (
          /* MODE 2: 2D COMPASS NAVIGATION MAP */
          <svg viewBox="0 0 680 265" className="w-full h-auto">
            <rect x="0" y="0" width="680" height="265" fill="#0B1220" />

            {/* 2D Grid around (cx2D, cy2D) */}
            {[-40, -20, 0, 20, 40].map((v) => (
              <g key={`gy-${v}`}>
                <line
                  x1={map2DX(-60)}
                  y1={map2DY(v)}
                  x2={map2DX(60)}
                  y2={map2DY(v)}
                  stroke={v === 0 ? '#475569' : 'rgba(148,163,184,0.13)'}
                  strokeWidth={v === 0 ? 1.8 : 1}
                />
              </g>
            ))}
            {[-60, -40, -20, 0, 20, 40, 60].map((v) => (
              <g key={`gx-${v}`}>
                <line
                  x1={map2DX(v)}
                  y1={map2DY(-45)}
                  x2={map2DX(v)}
                  y2={map2DY(45)}
                  stroke={v === 0 ? '#475569' : 'rgba(148,163,184,0.13)'}
                  strokeWidth={v === 0 ? 1.8 : 1}
                />
              </g>
            ))}

            {/* Compass Labels */}
            <text x={cx2D} y={18} fill="#22D3EE" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              BẮC (+y)
            </text>
            <text x={cx2D} y={257} fill="#94A3B8" fontSize="10.5" textAnchor="middle" fontFamily="JetBrains Mono">
              NAM (−y)
            </text>
            <text x={map2DX(60) + 10} y={cy2D + 4} fill="#22D3EE" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
              ĐÔNG (+x)
            </text>
            <text x={map2DX(-60) - 8} y={cy2D + 4} fill="#94A3B8" fontSize="10.5" textAnchor="end" fontFamily="JetBrains Mono">
              TÂY
            </text>

            {/* Walked L-shaped Path (Quãng đường s) */}
            {clock.toggles.showTrajectory && (
              <>
                <line
                  x1={cx2D}
                  y1={cy2D}
                  x2={map2DX(state2D.curX)}
                  y2={cy2D}
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeDasharray="5,3"
                />
                {Math.abs(state2D.curY) > 0.2 && (
                  <line
                    x1={map2DX(dx2D)}
                    y1={cy2D}
                    x2={map2DX(dx2D)}
                    y2={map2DY(state2D.curY)}
                    stroke="#38BDF8"
                    strokeWidth="3"
                    strokeDasharray="5,3"
                  />
                )}
              </>
            )}

            {/* Direct Resultant Displacement Vector d = d1 + d2 */}
            {clock.toggles.showVectors && state2D.dMag > 1.5 && (
              <VectorArrowSvg
                x1={cx2D}
                y1={cy2D}
                x2={map2DX(state2D.curX)}
                y2={map2DY(state2D.curY)}
                color="#10B981"
                strokeWidth={3.3}
                label={`|d⃗| = ${state2D.dMag.toFixed(1)} m`}
                labelOffset={{ dx: 0, dy: -10 }}
              />
            )}

            {/* Origin O and Moving Point M */}
            <circle cx={cx2D} cy={cy2D} r="5" fill="#E2E8F0" stroke="#22D3EE" strokeWidth="2" />
            <circle
              cx={map2DX(state2D.curX)}
              cy={map2DY(state2D.curY)}
              r="7"
              fill="#22D3EE"
              stroke="#0B1220"
              strokeWidth="2"
            />

            {/* Right Telemetry Box on 2D Canvas */}
            <g transform="translate(476, 26)">
              <rect x="0" y="0" width="188" height="212" rx="12" fill="#111C33" stroke="#1E3A8A" />
              <text x="14" y="24" fill="#94A3B8" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
                SO SÁNH TRỰC QUAN 2 CHIỀU
              </text>
              <text x="14" y="52" fill="#FBBF24" fontSize="11" fontFamily="JetBrains Mono">
                Chặng 1 (Đ-T): {Math.abs(dx2D)} m
              </text>
              <text x="14" y="72" fill="#38BDF8" fontSize="11" fontFamily="JetBrains Mono">
                Chặng 2 (B-N): {Math.abs(dy2D)} m
              </text>
              <line x1="14" y1="86" x2="174" y2="86" stroke="#334155" />
              <text x="14" y="110" fill="#F59E0B" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                Quãng đường s:
              </text>
              <text x="14" y="130" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono">
                {state2D.s.toFixed(1)} m
              </text>
              <text x="14" y="158" fill="#10B981" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                Độ lớn |d⃗| = √(x²+y²):
              </text>
              <text x="14" y="178" fill="#34D399" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono">
                {state2D.dMag.toFixed(1)} m
              </text>
              <text x="14" y="198" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                Luôn có: s ≥ |d⃗|
              </text>
            </g>
          </svg>
        )}
      </div>

      {/* PARAMETER SLIDERS & REAL-TIME GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          {mode === '1d' ? (
            <>
              <ParameterSlider
                label="Tọa độ điểm quay đầu A"
                symbol="x_A"
                value={xTurnA}
                min={10}
                max={90}
                step={5}
                unit="m"
                onChange={(v) => {
                  markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
                  setXTurnA(v);
                  clock.reset();
                }}
              />
              <ParameterSlider
                label="Tọa độ điểm đích B (sau khi quay lại)"
                symbol="x_B"
                value={xEndB}
                min={-40}
                max={90}
                step={5}
                unit="m"
                onChange={(v) => {
                  markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
                  setXEndB(v);
                  clock.reset();
                }}
              />
              <ParameterSlider
                label="Tốc độ di chuyển của xe"
                symbol="v"
                value={speed1D}
                min={10}
                max={30}
                step={5}
                unit="m/s"
                onChange={(v) => {
                  setSpeed1D(v);
                  clock.reset();
                }}
              />

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <div className="text-[10px] text-amber-600 dark:text-amber-300">
                    Tổng quãng đường s
                  </div>
                  <div className="text-sm font-extrabold text-amber-600 dark:text-amber-300">
                    {totalDist1D.toFixed(1)} m
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-300">
                    Độ dịch chuyển cuối d
                  </div>
                  <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-300">
                    {xEndB >= 0 ? '+' : ''}
                    {xEndB.toFixed(1)} m
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <ParameterSlider
                label="Chặng 1: Đông (+) / Tây (−)"
                symbol="Δx"
                value={dx2D}
                min={-50}
                max={50}
                step={5}
                unit="m"
                onChange={(v) => {
                  markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
                  setDx2D(v);
                  clock.reset();
                }}
              />
              <ParameterSlider
                label="Chặng 2: Bắc (+) / Nam (−)"
                symbol="Δy"
                value={dy2D}
                min={-40}
                max={40}
                step={5}
                unit="m"
                onChange={(v) => {
                  markSimulationExplored('bai-4-quang-duong-do-dich-chuyen');
                  setDy2D(v);
                  clock.reset();
                }}
              />

              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 space-y-1 text-xs">
                <div className="text-slate-500 dark:text-slate-400">Hướng của vectơ d⃗ hiện tại:</div>
                <div className="font-bold text-blue-600 dark:text-cyan-300">
                  {state2D.compassDir}
                </div>
              </div>
            </>
          )}
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-7">
            {mode === '1d' ? (
              <ScientificChart
                title="Đồ thị so sánh Quãng đường s(t) luôn tăng và Độ dịch chuyển d(t)"
                xLabel="Thời gian t (s)"
                yLabel="Mét (m)"
                xMax={maxTime}
                yMin={chart1D.minY}
                yMax={chart1D.maxY}
                series={[
                  { label: 'Quãng đường s(t)', color: '#F59E0B', data: chart1D.sPts },
                  { label: 'Độ dịch chuyển d(t)', color: '#10B981', data: chart1D.dPts },
                ]}
                currentX={clock.time}
              />
            ) : (
              <ScientificChart
                title="Đồ thị Quãng đường s(t) và Độ lớn độ dịch chuyển |d⃗(t)|"
                xLabel="Thời gian t (s)"
                yLabel="Mét (m)"
                xMax={maxTime}
                yMax={chart2D.maxY}
                series={[
                  { label: 'Quãng đường s(t)', color: '#F59E0B', data: chart2D.sPts },
                  { label: 'Độ lớn |d⃗(t)|', color: '#10B981', data: chart2D.dPts },
                ]}
                currentX={clock.time}
              />
            )}
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={
          mode === '1d'
            ? xEndB === xTurnA
              ? `Xe chỉ đi thẳng theo một chiều dương từ O tới ${xTurnA} m và không quay đầu nên quãng đường s (${totalDist1D} m) bằng đúng độ lớn độ dịch chuyển |d⃗| (${Math.abs(
                  xEndB
                )} m).`
              : xEndB === 0
              ? `Xe đi tới vạch ${xTurnA} m rồi quay về đúng gốc xuất phát O(0): đồng hồ công-tơ-mét ghi quãng đường s = ${totalDist1D} m, nhưng độ dịch chuyển d⃗ = 0⃗!`
              : `Xe đi tới A (${xTurnA} m) rồi đổi chiều về B (${xEndB} m): tổng quãng đường đã đi là s = ${leg1Dist1D} + ${leg2Dist1D} = ${totalDist1D} m, trong khi độ dịch chuyển nối thẳng từ O đến B là d = ${
                  xEndB >= 0 ? '+' : ''
                }${xEndB} m.`
            : `Đi ${Math.abs(dx2D)} m theo phương Đông-Tây rồi rẽ vuông góc đi ${Math.abs(
                dy2D
              )} m theo phương Bắc-Nam: tổng quãng đường là s = ${totalDist2D.toFixed(
                1
              )} m, còn độ dịch chuyển là đường chéo tam giác vuông |d⃗| = √(${Math.abs(
                dx2D
              )}² + ${Math.abs(dy2D)}²) = ${Math.hypot(dx2D, dy2D).toFixed(1)} m (${
                state2D.compassDir
              }).`
        }
        assumption="[Nội dung mô phỏng bổ sung cho Bài 4] Xét vật như một chất điểm chuyển động với tốc độ không đổi trên từng chặng."
      />
    </div>
  );
};
