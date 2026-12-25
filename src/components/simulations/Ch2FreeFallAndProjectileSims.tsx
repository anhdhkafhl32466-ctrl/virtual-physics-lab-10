import React, { useState, useMemo } from 'react';
import { Wind, Sparkles, Plus } from 'lucide-react';
import {
  SimulationControls,
  ParameterSlider,
  LiveExplanationBanner,
} from '../common/SimulationControls';
import { VectorArrowSvg } from '../common/VectorArrowSvg';
import { ScientificChart } from '../common/ScientificChart';
import { useSimClock } from '../../hooks/useSimClock';
import { useLab } from '../../hooks/useProgress';

// BÀI 10: SỰ RƠI TỰ DO (ỐNG NEWTON)
export const SimBai10RoiTuDo: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [isVacuum, setIsVacuum] = useState<boolean>(true);
  const [tubeHeight, setTubeHeight] = useState<number>(2.0); // m
  const [g, setG] = useState<number>(9.8); // m/s²

  // Vacuum drop time: t = sqrt(2H / g)
  const tBallEnd = Math.sqrt((2 * tubeHeight) / g);

  // In air, feather reaches terminal velocity quickly: y(t) = vt*t - (vt^2/g)*(1 - exp(-g*t/vt))
  const vTermFeather = 0.85; // m/s in air
  const featherFallAt = (t: number) => {
    if (isVacuum) return Math.min(tubeHeight, 0.5 * g * t * t);
    const y =
      vTermFeather * t -
      ((vTermFeather * vTermFeather) / g) * (1 - Math.exp((-g * t) / vTermFeather));
    return Math.min(tubeHeight, y);
  };
  const featherVelAt = (t: number) => {
    if (isVacuum) return t <= tBallEnd ? g * t : 0;
    const y = featherFallAt(t);
    if (y >= tubeHeight - 1e-4) return 0;
    return vTermFeather * (1 - Math.exp((-g * t) / vTermFeather));
  };

  const maxTime = useMemo(() => {
    if (isVacuum) return Number((tBallEnd + 0.05).toFixed(2));
    return Number((tubeHeight / vTermFeather + 0.3).toFixed(2));
  }, [isVacuum, tBallEnd, tubeHeight]);

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-10-roi-tu-do'),
  });

  const yBall = Math.min(tubeHeight, 0.5 * g * clock.time * clock.time);
  const vBall = clock.time <= tBallEnd ? g * clock.time : g * tBallEnd;
  const yFeather = featherFallAt(clock.time);
  const vFeather = featherVelAt(clock.time);

  const chartData = useMemo(() => {
    const ballPts = [];
    const featherPts = [];
    for (let i = 0; i <= 45; i++) {
      const ti = (i / 45) * maxTime;
      ballPts.push({ x: ti, y: Math.min(tubeHeight, 0.5 * g * ti * ti) });
      const yf = isVacuum
        ? Math.min(tubeHeight, 0.5 * g * ti * ti)
        : Math.min(
            tubeHeight,
            vTermFeather * ti -
              ((vTermFeather * vTermFeather) / g) * (1 - Math.exp((-g * ti) / vTermFeather))
          );
      featherPts.push({ x: ti, y: yf });
    }
    return { ballPts, featherPts };
  }, [maxTime, tubeHeight, g, isVacuum]);

  const mapY = (dropM: number) => 38 + (dropM / tubeHeight) * 200;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => {
              markSimulationExplored('bai-10-roi-tu-do');
              setIsVacuum(false);
              clock.reset();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              !isVacuum
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Chế độ 1: Có không khí</span>
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-10-roi-tu-do');
              setIsVacuum(true);
              clock.reset();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              isVacuum
                ? 'bg-cyan-400 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chế độ 2: Hút chân không</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          {[
            { label: 'Trái Đất (9,8)', val: 9.8 },
            { label: 'Sao Hỏa (3,7)', val: 3.7 },
            { label: 'Mặt Trăng (1,6)', val: 1.6 },
          ].map((p) => (
            <button
              key={p.label}
              onClick={() => {
                setG(p.val);
                clock.reset();
              }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border ${
                Math.abs(g - p.val) < 0.05
                  ? 'border-cyan-400 bg-cyan-500/15 text-blue-700 dark:text-cyan-300 font-bold'
                  : 'border-slate-300 dark:border-slate-700 text-slate-500'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Newton Glass Tube SVG */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          <svg viewBox="0 0 380 280" className="w-full h-auto">
            <rect x="0" y="0" width="380" height="280" fill="#0B1220" />

            {/* Glass Tube Cylinder */}
            <rect
              x="115"
              y="22"
              width="145"
              height="232"
              rx="18"
              fill={isVacuum ? 'rgba(15,23,42,0.7)' : 'rgba(56,189,248,0.10)'}
              stroke={isVacuum ? '#22D3EE' : '#F59E0B'}
              strokeWidth="2.2"
            />

            {/* Air particles when in air mode */}
            {!isVacuum &&
              Array.from({ length: 24 }).map((_, i) => (
                <circle
                  key={i}
                  cx={130 + ((i * 37) % 115)}
                  cy={40 + ((i * 53) % 195)}
                  r="1.6"
                  fill="rgba(148,163,184,0.45)"
                />
              ))}

            {/* Depth ruler ticks */}
            {clock.toggles.showAnnotations &&
              [0, 0.25, 0.5, 0.75, 1].map((f) => {
                const py = 38 + f * 200;
                return (
                  <g key={f}>
                    <line x1="98" y1={py} x2="115" y2={py} stroke="#64748B" strokeWidth="1.3" />
                    <text
                      x="92"
                      y={py + 3.5}
                      fill="#94A3B8"
                      fontSize="10"
                      textAnchor="end"
                      fontFamily="JetBrains Mono"
                    >
                      {(f * tubeHeight).toFixed(2)}m
                    </text>
                  </g>
                );
              })}

            {/* Horizontal sync comparison line */}
            {clock.toggles.showTrajectory && (
              <line
                x1="155"
                y1={mapY(yBall)}
                x2="220"
                y2={mapY(yFeather)}
                stroke={isVacuum ? '#10B981' : '#F59E0B'}
                strokeWidth="1.4"
                strokeDasharray="4,3"
              />
            )}

            {/* Lead Ball */}
            <g transform={`translate(155, ${mapY(yBall)})`}>
              <circle cx="0" cy="0" r="10" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1.8" />
              {clock.toggles.showVectors && yBall < tubeHeight && (
                <VectorArrowSvg x1={0} y1={10} x2={0} y2={34} color="#F43F5E" label="P⃗" />
              )}
            </g>

            {/* Feather */}
            <g
              transform={`translate(${
                220 + (!isVacuum && yFeather < tubeHeight ? Math.sin(clock.time * 5) * 6 : 0)
              }, ${mapY(yFeather)})`}
            >
              <path
                d="M 0 -11 C 9 -4 9 6 0 12 C -8 6 -8 -4 0 -11 Z"
                fill="#F8FAFC"
                stroke="#22D3EE"
                strokeWidth="1.2"
              />
              <line x1="0" y1="-12" x2="0" y2="14" stroke="#94A3B8" strokeWidth="1.2" />
              {clock.toggles.showVectors && !isVacuum && yFeather < tubeHeight && (
                <VectorArrowSvg x1={0} y1={-12} x2={0} y2={-34} color="#F59E0B" label="F⃗_cản" />
              )}
            </g>

            {/* Vacuum Gauge Badge */}
            <g transform="translate(275, 40)">
              <rect x="0" y="0" width="92" height="54" rx="8" fill="#111C33" stroke="#334155" />
              <text x="46" y="19" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                ÁP SUẤT ỐNG
              </text>
              <text
                x="46"
                y="40"
                fill={isVacuum ? '#22D3EE' : '#F59E0B'}
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
              >
                {isVacuum ? '0.00 Pa' : '101.3 kPa'}
              </text>
            </g>
          </svg>
        </div>

        {/* Sliders, Telemetry & Graph */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
            <ParameterSlider
              label="Chiều cao ống Newton"
              symbol="H"
              value={tubeHeight}
              min={1.0}
              max={5.0}
              step={0.5}
              unit="m"
              onChange={(val) => {
                markSimulationExplored('bai-10-roi-tu-do');
                setTubeHeight(val);
                clock.reset();
              }}
            />
            <ParameterSlider
              label="Gia tốc rơi tự do"
              symbol="g"
              value={g}
              min={1.6}
              max={12.0}
              step={0.1}
              unit="m/s²"
              onChange={(val) => {
                markSimulationExplored('bai-10-roi-tu-do');
                setG(val);
                clock.reset();
              }}
            />

            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Viên bi chì (h₁ | v₁)</div>
                <div className="font-bold text-blue-500">
                  {yBall.toFixed(2)} m | {vBall.toFixed(2)} m/s
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Lông chim (h₂ | v₂)</div>
                <div className="font-bold text-cyan-400">
                  {yFeather.toFixed(2)} m | {vFeather.toFixed(2)} m/s
                </div>
              </div>
            </div>
          </div>

          {clock.toggles.showGraph && (
            <ScientificChart
              title="Đồ thị Quãng đường rơi h(t) của Bi chì & Lông chim"
              xLabel="t (s)"
              yLabel="h (m)"
              xMax={maxTime}
              yMax={tubeHeight}
              series={[
                { label: 'Viên bi chì', color: '#3B82F6', data: chartData.ballPts },
                { label: 'Lông chim', color: '#22D3EE', data: chartData.featherPts },
              ]}
              currentX={clock.time}
              height={160}
            />
          )}
        </div>
      </div>

      <LiveExplanationBanner
        text={
          isVacuum
            ? `Trong chân không, cả viên bi chì và lông chim đều rơi tự do với cùng gia tốc g = ${g.toFixed(
                1
              )} m/s² và chạm đáy đồng thời sau t = ${tBallEnd.toFixed(3)} s!`
            : `Khi có không khí, lực cản tác dụng mạnh lên lông chim làm nó sớm đạt tốc độ giới hạn nhỏ (~${vTermFeather} m/s), rơi chạm đáy muộn hơn viên bi chì rất nhiều.`
        }
        assumption={
          isVacuum
            ? 'Ống đã hút chân không hoàn toàn (p ≈ 0 Pa), chỉ còn trọng lực tác dụng.'
            : 'Có lực cản không khí tỉ lệ với vận tốc cản trở chuyển động của chiếc lông chim nhẹ.'
        }
      />
    </div>
  );
};

// BÀI 11: THỰC HÀNH ĐO GIA TỐC RƠI TỰ DO
export const SimBai11DoGiaTocRoi: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [dropDist, setDropDist] = useState<number>(0.6); // s (0.20 m to 1.00 m)
  const trueG = 9.81;
  const exactT = Math.sqrt((2 * dropDist) / trueG);
  const maxTime = Number((exactT + 0.08).toFixed(3));

  const [recordedLog, setRecordedLog] = useState<{ s: number; t: number; gCalc: number }[]>([
    { s: 0.3, t: 0.247, gCalc: 9.83 },
    { s: 0.5, t: 0.319, gCalc: 9.83 },
    { s: 0.8, t: 0.404, gCalc: 9.8 },
  ]);

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-11-do-gia-toc-roi'),
  });

  const currentS = Math.min(1.05, 0.5 * trueG * clock.time * clock.time);
  const measuredTime = clock.time >= exactT ? exactT : clock.time;
  const calculatedG =
    measuredTime > 0.01 ? (2 * Math.min(dropDist, currentS)) / (measuredTime * measuredTime) : 0;

  const saveDataPoint = () => {
    markSimulationExplored('bai-11-do-gia-toc-roi');
    const tRounded = Number(exactT.toFixed(3));
    const gVal = Number(((2 * dropDist) / (tRounded * tRounded)).toFixed(2));
    setRecordedLog((prev) => [...prev.slice(-5), { s: dropDist, t: tRounded, gCalc: gVal }]);
  };

  const chartPts = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 35; i++) {
      const ti = (i / 35) * maxTime;
      pts.push({ x: ti, y: Math.min(1.05, 0.5 * trueG * ti * ti) });
    }
    return pts;
  }, [maxTime]);

  const mapStandY = (sMeters: number) => 48 + (sMeters / 1.05) * 200;

  return (
    <div className="space-y-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Stand + Electromagnet + Photogate */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          <svg viewBox="0 0 380 280" className="w-full h-auto">
            <rect x="0" y="0" width="380" height="280" fill="#0B1220" />
            {/* Base and vertical rod */}
            <rect x="55" y="254" width="140" height="12" rx="4" fill="#475569" />
            <rect x="92" y="20" width="10" height="236" fill="#64748B" />

            {/* Electromagnet at top */}
            <rect x="92" y="22" width="76" height="18" rx="4" fill="#1E3A8A" stroke="#3B82F6" />
            <text x="135" y="16" fill="#93C5FD" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
              NAM CHÂM ĐIỆN
            </text>

            {/* Scale ticks 0.0 to 1.0 m */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((sm) => {
              const py = mapStandY(sm);
              return (
                <g key={sm}>
                  <line x1="84" y1={py} x2="92" y2={py} stroke="#CBD5E1" />
                  {clock.toggles.showAnnotations && (
                    <text
                      x="78"
                      y={py + 3}
                      fill="#94A3B8"
                      fontSize="9.5"
                      textAnchor="end"
                      fontFamily="JetBrains Mono"
                    >
                      {sm.toFixed(1)}m
                    </text>
                  )}
                </g>
              );
            })}

            {/* Photogate at dropDist */}
            <g transform={`translate(102, ${mapStandY(dropDist)})`}>
              <rect x="0" y="-4" width="72" height="8" rx="3" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.5" />
              <circle
                cx="52"
                cy="0"
                r="4"
                fill={Math.abs(currentS - dropDist) < 0.025 ? '#EF4444' : '#10B981'}
              />
              <text x="80" y="4" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
                Cổng quang (s={dropDist.toFixed(2)}m)
              </text>
            </g>

            {/* Falling Steel Cylinder */}
            <g transform={`translate(154, ${mapStandY(currentS)})`}>
              <rect x="-7" y="-12" width="14" height="22" rx="3" fill="#E2E8F0" stroke="#38BDF8" strokeWidth="1.4" />
              {clock.toggles.showVectors && currentS < 1.02 && (
                <VectorArrowSvg x1={0} y1={12} x2={0} y2={38} color="#10B981" label="v⃗" />
              )}
            </g>

            {/* Digital Millisecond Timer */}
            <g transform="translate(232, 36)">
              <rect x="0" y="0" width="132" height="86" rx="10" fill="#111C33" stroke="#22D3EE" />
              <text x="66" y="20" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                TIMER (ms)
              </text>
              <text
                x="66"
                y="48"
                fill="#22D3EE"
                fontSize="20"
                fontWeight="800"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
              >
                {measuredTime.toFixed(3)} s
              </text>
              <text x="66" y="72" fill="#10B981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                g = {calculatedG.toFixed(2)} m/s²
              </text>
            </g>
          </svg>
        </div>

        {/* Controls, Log Table & Chart */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
            <ParameterSlider
              label="Vị trí cổng quang điện (Quãng đường s)"
              symbol="s"
              value={dropDist}
              min={0.2}
              max={1.0}
              step={0.05}
              unit="m"
              onChange={(val) => {
                markSimulationExplored('bai-11-do-gia-toc-roi');
                setDropDist(val);
                clock.reset();
              }}
            />

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
                g = 2s/t² = <strong>{((2 * dropDist) / (exactT * exactT)).toFixed(2)} m/s²</strong>
              </span>
              <button
                onClick={saveDataPoint}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ghi vào bảng đo</span>
              </button>
            </div>

            <div className="overflow-x-auto max-h-28 border border-slate-200 dark:border-slate-800 rounded-lg">
              <table className="w-full text-[11px] font-mono text-left">
                <thead className="bg-slate-100 dark:bg-slate-900">
                  <tr>
                    <th className="py-1 px-2.5">s (m)</th>
                    <th className="py-1 px-2.5">t (s)</th>
                    <th className="py-1 px-2.5">g = 2s/t² (m/s²)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {recordedLog.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-1 px-2.5">{row.s.toFixed(2)}</td>
                      <td className="py-1 px-2.5 text-cyan-400">{row.t.toFixed(3)}</td>
                      <td className="py-1 px-2.5 text-emerald-400 font-bold">{row.gCalc.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {clock.toggles.showGraph && (
            <ScientificChart
              title="Đồ thị Quãng đường rơi s(t) = ½gt²"
              xLabel="t (s)"
              yLabel="s (m)"
              xMax={maxTime}
              yMax={1.1}
              series={[{ label: 's(t)', color: '#22D3EE', data: chartPts }]}
              currentX={clock.time}
              height={145}
            />
          )}
        </div>
      </div>

      <LiveExplanationBanner
        text={`Với quãng đường đặt cổng quang s = ${dropDist.toFixed(
          2
        )} m, đồng hồ chốt thời gian rơi t = ${exactT.toFixed(
          3
        )} s, suy ra gia tốc rơi tự do g = 2s / t² ≈ 9,81 m/s² không đổi ở mọi độ cao khảo sát.`}
        assumption="Nam châm điện ngắt tức thời (v₀ = 0); lực cản không khí lên trụ thép đặc nhỏ không đáng kể."
      />
    </div>
  );
};

// BÀI 12: CHUYỂN ĐỘNG NÉM (NÉM NGANG & RƠI TỰ DO ĐỒNG THỜI)
export const SimBai12ChuyenDongNem: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [v0, setV0] = useState<number>(12); // m/s
  const [heightH, setHeightH] = useState<number>(20); // m
  const [showHorizontalProj, setShowHorizontalProj] = useState<boolean>(true);
  const [showVerticalProj, setShowVerticalProj] = useState<boolean>(true);

  const g = 9.8;
  const flightTime = Math.sqrt((2 * heightH) / g);
  const rangeL = v0 * flightTime;

  const clock = useSimClock({
    maxTime: flightTime,
    onExplore: () => markSimulationExplored('bai-12-chuyen-dong-nem'),
  });

  const t = Math.min(clock.time, flightTime);
  const xHoriz = v0 * t;
  const yDrop = 0.5 * g * t * t;
  const vy = g * t;
  const vTotal = Math.hypot(v0, vy);

  // Coordinate mapping: max H = 45m, max X = 75m
  const maxPlotX = Math.max(35, rangeL * 1.15);
  const maxPlotY = Math.max(25, heightH * 1.15);
  const mapX = (xm: number) => 85 + (xm / maxPlotX) * 540;
  const mapY = (dropM: number) => 45 + ((dropM + (maxPlotY - heightH)) / maxPlotY) * 195;
  const topPlatformY = mapY(0);
  const groundY = mapY(heightH);

  const trajectoryPath = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const ti = (i / 40) * t;
      pts.push(`${mapX(v0 * ti).toFixed(1)},${mapY(0.5 * g * ti * ti).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [t, v0, heightH, maxPlotX, maxPlotY]);

  const chartSeries = useMemo(() => {
    const px = [];
    const py = [];
    for (let i = 0; i <= 40; i++) {
      const ti = (i / 40) * flightTime;
      px.push({ x: ti, y: v0 * ti });
      py.push({ x: ti, y: heightH - 0.5 * g * ti * ti });
    }
    return { px, py };
  }, [flightTime, v0, heightH]);

  return (
    <div className="space-y-4">
      <SimulationControls
        isPlaying={clock.isPlaying}
        onPlayPause={clock.togglePlay}
        onReset={clock.reset}
        onStep={clock.step}
        currentTime={clock.time}
        maxTime={flightTime}
        onSeek={clock.seek}
        speed={clock.speed}
        onSpeedChange={clock.setSpeed}
        toggles={clock.toggles}
        onToggleChange={clock.handleToggle}
      />

      {/* Dedicated Component Motion Toggles required by prompt */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowHorizontalProj((p) => !p)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
            showHorizontalProj
              ? 'bg-cyan-500/15 border-cyan-400 text-blue-700 dark:text-cyan-300'
              : 'border-slate-300 dark:border-slate-700 text-slate-400'
          }`}
        >
          {showHorizontalProj ? '✓ ' : ''}Đường biểu diễn phương ngang Ox (x = v₀·t)
        </button>
        <button
          onClick={() => setShowVerticalProj((p) => !p)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
            showVerticalProj
              ? 'bg-rose-500/15 border-rose-400 text-rose-600 dark:text-rose-300'
              : 'border-slate-300 dark:border-slate-700 text-slate-400'
          }`}
        >
          {showVerticalProj ? '✓ ' : ''}Đường biểu diễn phương thẳng đứng Oy (y = ½gt²)
        </button>
      </div>

      {/* Dual Ball Launch Arena */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 270" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="270" fill="#0B1220" />

          {/* Ground */}
          <line x1="35" y1={groundY} x2="655" y2={groundY} stroke="#475569" strokeWidth="2.5" />
          {/* Tower */}
          <rect
            x="56"
            y={topPlatformY}
            width="28"
            height={Math.max(4, groundY - topPlatformY)}
            fill="#1E293B"
            stroke="#334155"
          />

          {/* Horizontal Component Reference Rail at top */}
          {showHorizontalProj && (
            <g>
              <line
                x1={mapX(0)}
                y1={topPlatformY - 16}
                x2={mapX(rangeL)}
                y2={topPlatformY - 16}
                stroke="#22D3EE"
                strokeWidth="1.2"
                strokeDasharray="3,3"
              />
              <circle cx={mapX(xHoriz)} cy={topPlatformY - 16} r="4.5" fill="#22D3EE" opacity="0.85" />
              <line
                x1={mapX(xHoriz)}
                y1={topPlatformY - 16}
                x2={mapX(xHoriz)}
                y2={mapY(yDrop)}
                stroke="rgba(34,211,238,0.35)"
                strokeDasharray="3,3"
              />
            </g>
          )}

          {/* Vertical Component Sync Line proving equal altitude at all t */}
          {showVerticalProj && (
            <line
              x1="52"
              y1={mapY(yDrop)}
              x2={mapX(xHoriz)}
              y2={mapY(yDrop)}
              stroke="#F43F5E"
              strokeWidth="1.5"
              strokeDasharray="5,4"
            />
          )}

          {/* Full Ghost Parabola & Live Trajectory */}
          {clock.toggles.showTrajectory && (
            <polyline
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.5"
              points={trajectoryPath}
            />
          )}

          {/* Ball A: Free Fall */}
          <g transform={`translate(52, ${mapY(yDrop)})`}>
            <circle cx="0" cy="0" r="8" fill="#F43F5E" stroke="#FFE4E6" strokeWidth="1.5" />
            {clock.toggles.showAnnotations && (
              <text x="-14" y="4" fill="#FDA4AF" fontSize="10" textAnchor="end" fontFamily="JetBrains Mono">
                Bi A
              </text>
            )}
          </g>

          {/* Ball B: Horizontal Projectile */}
          <g transform={`translate(${mapX(xHoriz)}, ${mapY(yDrop)})`}>
            <circle cx="0" cy="0" r="8.5" fill="#22D3EE" stroke="#ECFEFF" strokeWidth="1.5" />
            {clock.toggles.showVectors && (
              <>
                <VectorArrowSvg
                  x1={0}
                  y1={0}
                  x2={v0 * 2.2}
                  y2={0}
                  color="#22D3EE"
                  label="v⃗_x"
                  labelOffset={{ dx: 8, dy: -6 }}
                />
                <VectorArrowSvg
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={vy * 1.6}
                  color="#F43F5E"
                  label="v⃗_y"
                  labelOffset={{ dx: -16, dy: 4 }}
                />
                <VectorArrowSvg
                  x1={0}
                  y1={0}
                  x2={v0 * 2.2}
                  y2={vy * 1.6}
                  color="#10B981"
                  label="v⃗"
                  labelOffset={{ dx: 12, dy: 10 }}
                />
              </>
            )}
          </g>

          {/* Range L marker */}
          {clock.toggles.showAnnotations && (
            <g>
              <line x1={mapX(0)} y1={groundY + 14} x2={mapX(rangeL)} y2={groundY + 14} stroke="#10B981" strokeWidth="1.8" />
              <text
                x={(mapX(0) + mapX(rangeL)) / 2}
                y={groundY + 26}
                fill="#10B981"
                fontSize="11"
                fontWeight="700"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
              >
                Tầm xa L = {rangeL.toFixed(2)} m (t_rơi = {flightTime.toFixed(2)} s)
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Controls & Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          <ParameterSlider
            label="Vận tốc ném ngang"
            symbol="v₀"
            value={v0}
            min={2}
            max={25}
            step={1}
            unit="m/s"
            onChange={(val) => {
              markSimulationExplored('bai-12-chuyen-dong-nem');
              setV0(val);
            }}
          />
          <ParameterSlider
            label="Độ cao vị trí thả / ném"
            symbol="h"
            value={heightH}
            min={5}
            max={45}
            step={1}
            unit="m"
            onChange={(val) => {
              markSimulationExplored('bai-12-chuyen-dong-nem');
              setHeightH(val);
              clock.reset();
            }}
          />

          <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Thời gian rơi</div>
              <div className="font-bold text-rose-400">{flightTime.toFixed(2)} s</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Tầm xa L</div>
              <div className="font-bold text-cyan-400">{rangeL.toFixed(2)} m</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Tốc độ v(t)</div>
              <div className="font-bold text-emerald-400">{vTotal.toFixed(2)} m/s</div>
            </div>
          </div>
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-7">
            <ScientificChart
              title="Đồ thị Tọa độ ngang x(t) và Độ cao còn lại h − y(t)"
              xLabel="t (s)"
              yLabel="Tọa độ (m)"
              xMax={flightTime}
              yMax={Math.max(heightH, rangeL, 10)}
              series={[
                { label: 'x(t) = v₀t', color: '#22D3EE', data: chartSeries.px },
                { label: 'Độ cao (m)', color: '#F43F5E', data: chartSeries.py },
              ]}
              currentX={t}
            />
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={`Dù ném ngang với v₀ = ${v0} m/s, đường gióng đỏ đứt nét cho thấy Bi A (rơi tự do) và Bi B (ném ngang) luôn có cùng độ cao ở mọi thời điểm và chạm đất cùng lúc sau t = √(2h/g) = ${flightTime.toFixed(
          2
        )} s, đạt tầm xa L = ${rangeL.toFixed(2)} m.`}
        assumption="Bỏ qua sức cản không khí; lấy g = 9,8 m/s² không đổi."
      />
    </div>
  );
};
