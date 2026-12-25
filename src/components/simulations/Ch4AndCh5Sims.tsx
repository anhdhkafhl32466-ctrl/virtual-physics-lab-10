import React, { useState, useMemo } from 'react';
import {
  SimulationControls,
  ParameterSlider,
  LiveExplanationBanner,
} from '../common/SimulationControls';
import { VectorArrowSvg } from '../common/VectorArrowSvg';
import { ScientificChart } from '../common/ScientificChart';
import { useSimClock } from '../../hooks/useSimClock';
import { useLab } from '../../hooks/useProgress';

// BÀI 26: CƠ NĂNG VÀ ĐỊNH LUẬT BẢO TOÀN CƠ NĂNG (CON LẮC ĐƠN)
export const SimBai26BaoToanCoNang: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [lengthL, setLengthL] = useState<number>(1.5); // m
  const [massM, setMassM] = useState<number>(1.0); // kg
  const [initialHeightH0, setInitialHeightH0] = useState<number>(0.45); // m (0.05 to L*0.85)
  const g = 9.8;

  const safeH0 = Math.min(initialHeightH0, lengthL * 0.85);
  const thetaMax = Math.acos(Math.max(-0.99, Math.min(1, 1 - safeH0 / lengthL)));
  const omega0 = Math.sqrt(g / lengthL);
  // Accurate period including moderate-angle correction T = T0 * (1 + thetaMax^2 / 16)
  const periodT = ((2 * Math.PI) / omega0) * (1 + (thetaMax * thetaMax) / 16);
  const omegaEff = (2 * Math.PI) / periodT;
  const maxTime = Number((periodT * 1.5).toFixed(2));

  const clock = useSimClock({
    maxTime,
    loop: true,
    onExplore: () => markSimulationExplored('bai-26-bao-toan-co-nang'),
  });

  // Exact energy-consistent motion: theta(t) = thetaMax * cos(omegaEff * t)
  // Height h(theta) = L * (1 - cos(theta)), Total W = m * g * h0 (strictly conserved!)
  const theta = thetaMax * Math.cos(omegaEff * clock.time);
  const currentH = Math.min(safeH0, lengthL * (1 - Math.cos(theta)));
  const totalW = massM * g * safeH0;
  const potWt = massM * g * currentH;
  const kinWd = Math.max(0, totalW - potWt);
  const speedV = Math.sqrt((2 * kinWd) / massM);
  const directionSign = -Math.sin(omegaEff * clock.time) >= 0 ? 1 : -1;

  const energyChart = useMemo(() => {
    const wdPts = [];
    const wtPts = [];
    const wPts = [];
    for (let i = 0; i <= 60; i++) {
      const ti = (i / 60) * maxTime;
      const th = thetaMax * Math.cos(omegaEff * ti);
      const hi = Math.min(safeH0, lengthL * (1 - Math.cos(th)));
      const wt = massM * g * hi;
      const wd = Math.max(0, totalW - wt);
      wdPts.push({ x: ti, y: wd });
      wtPts.push({ x: ti, y: wt });
      wPts.push({ x: ti, y: totalW });
    }
    return { wdPts, wtPts, wPts };
  }, [maxTime, thetaMax, omegaEff, safeH0, lengthL, massM, totalW]);

  const pivotX = 215;
  const pivotY = 28;
  const ropePx = 158;
  const bobX = pivotX + ropePx * Math.sin(theta);
  const bobY = pivotY + ropePx * Math.cos(theta);
  const lowestY = pivotY + ropePx;

  const pctWd = totalW > 0 ? (kinWd / totalW) * 100 : 0;
  const pctWt = totalW > 0 ? (potWt / totalW) * 100 : 0;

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
        {/* Pendulum + Live Energy Bars */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          <svg viewBox="0 0 560 250" className="w-full h-auto">
            <rect x="0" y="0" width="560" height="250" fill="#0B1220" />

            {/* Support ceiling */}
            <line x1="155" y1={pivotY} x2="275" y2={pivotY} stroke="#64748B" strokeWidth="4" strokeLinecap="round" />

            {/* Reference level h = 0 */}
            {clock.toggles.showAnnotations && (
              <>
                <line
                  x1="60"
                  y1={lowestY}
                  x2="370"
                  y2={lowestY}
                  stroke="#334155"
                  strokeDasharray="4,4"
                  strokeWidth="1.2"
                />
                <text x="64" y={lowestY + 14} fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                  Mốc thế năng h = 0
                </text>
                {/* Initial release level h0 */}
                <line
                  x1="60"
                  y1={pivotY + ropePx * Math.cos(thetaMax)}
                  x2="370"
                  y2={pivotY + ropePx * Math.cos(thetaMax)}
                  stroke="rgba(16,185,129,0.35)"
                  strokeDasharray="4,4"
                />
              </>
            )}

            {/* Circular Arc Trajectory */}
            {clock.toggles.showTrajectory && (
              <path
                d={`M ${pivotX - ropePx * Math.sin(thetaMax)} ${
                  pivotY + ropePx * Math.cos(thetaMax)
                } A ${ropePx} ${ropePx} 0 0 0 ${pivotX + ropePx * Math.sin(thetaMax)} ${
                  pivotY + ropePx * Math.cos(thetaMax)
                }`}
                fill="none"
                stroke="#22D3EE"
                strokeWidth="1.6"
                strokeDasharray="4,3"
                opacity="0.65"
              />
            )}

            {/* Pendulum String */}
            <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#E2E8F0" strokeWidth="2.2" />

            {/* Bob */}
            <circle cx={bobX} cy={bobY} r="13" fill="#2563EB" stroke="#22D3EE" strokeWidth="2.4" />

            {/* Tangential velocity vector */}
            {clock.toggles.showVectors && speedV > 0.05 && (
              <VectorArrowSvg
                x1={bobX}
                y1={bobY}
                x2={bobX + directionSign * Math.cos(theta) * speedV * 14}
                y2={bobY - directionSign * Math.sin(theta) * speedV * 14}
                color="#10B981"
                label={`v=${speedV.toFixed(2)}m/s`}
              />
            )}

            {/* Energy Bar Meter Panel on Right */}
            <g transform="translate(395, 24)">
              <rect x="0" y="0" width="148" height="202" rx="12" fill="#111C33" stroke="#1E3A8A" />
              <text x="74" y="22" fill="#E2E8F0" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                CỘT NĂNG LƯỢNG (J)
              </text>

              {/* Constant Total Energy ceiling line */}
              <line x1="16" y1="45" x2="132" y2="45" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3,2" />

              {/* Kinetic W_d bar */}
              <rect x="24" y="45" width="24" height="120" rx="4" fill="#1E293B" />
              <rect
                x="24"
                y={45 + 120 * (1 - pctWd / 100)}
                width="24"
                height={(120 * pctWd) / 100}
                rx="4"
                fill="#10B981"
              />
              <text x="36" y="180" fill="#10B981" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                W_đ
              </text>
              <text x="36" y="193" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">
                {kinWd.toFixed(2)}
              </text>

              {/* Potential W_t bar */}
              <rect x="62" y="45" width="24" height="120" rx="4" fill="#1E293B" />
              <rect
                x="62"
                y={45 + 120 * (1 - pctWt / 100)}
                width="24"
                height={(120 * pctWt) / 100}
                rx="4"
                fill="#3B82F6"
              />
              <text x="74" y="180" fill="#60A5FA" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                W_t
              </text>
              <text x="74" y="193" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">
                {potWt.toFixed(2)}
              </text>

              {/* Total W bar (strictly constant!) */}
              <rect x="100" y="45" width="24" height="120" rx="4" fill="#F59E0B" />
              <text x="112" y="180" fill="#FBBF24" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                W
              </text>
              <text x="112" y="193" fill="#FDE68A" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">
                {totalW.toFixed(2)}
              </text>
            </g>
          </svg>
        </div>

        {/* Sliders & Synchronized 3-Energy Graph */}
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
            <ParameterSlider
              label="Độ cao thả ban đầu"
              symbol="h₀"
              value={safeH0}
              min={0.1}
              max={Number((lengthL * 0.8).toFixed(2))}
              step={0.05}
              unit="m"
              onChange={(val) => {
                markSimulationExplored('bai-26-bao-toan-co-nang');
                setInitialHeightH0(val);
              }}
            />
            <ParameterSlider
              label="Khối lượng vật nặng"
              symbol="m"
              value={massM}
              min={0.5}
              max={3.0}
              step={0.5}
              unit="kg"
              onChange={(val) => {
                markSimulationExplored('bai-26-bao-toan-co-nang');
                setMassM(val);
              }}
            />
            <ParameterSlider
              label="Chiều dài dây treo"
              symbol="l"
              value={lengthL}
              min={0.8}
              max={2.2}
              step={0.2}
              unit="m"
              onChange={(val) => {
                markSimulationExplored('bai-26-bao-toan-co-nang');
                setLengthL(val);
              }}
            />
          </div>

          {clock.toggles.showGraph && (
            <ScientificChart
              title="Đồ thị chuyển hóa Động năng W_đ, Thế năng W_t và Cơ năng W"
              xLabel="t (s)"
              yLabel="Năng lượng (J)"
              xMax={maxTime}
              yMax={Math.max(1, totalW * 1.15)}
              series={[
                { label: 'W_đ', color: '#10B981', data: energyChart.wdPts },
                { label: 'W_t', color: '#3B82F6', data: energyChart.wtPts },
                { label: 'W = const', color: '#F59E0B', data: energyChart.wPts },
              ]}
              currentX={clock.time}
              height={160}
            />
          )}
        </div>
      </div>

      <LiveExplanationBanner
        text={`Tại h = ${currentH.toFixed(2)} m và tốc độ v = ${speedV.toFixed(
          2
        )} m/s: Động năng W_đ = ${kinWd.toFixed(2)} J (${pctWd.toFixed(
          0
        )}%) + Thế năng W_t = ${potWt.toFixed(2)} J (${pctWt.toFixed(
          0
        )}%) luôn bằng đúng Tổng cơ năng không đổi W = ${totalW.toFixed(2)} J!`}
        assumption="Hệ lý tưởng bỏ qua sức cản không khí và ma sát tại điểm treo; mốc thế năng h = 0 tại vị trí thấp nhất."
      />
    </div>
  );
};

// BÀI 29 & 30: ĐỊNH LUẬT BẢO TOÀN ĐỘNG LƯỢNG (VA CHẠM MỀM & VA CHẠM ĐÀN HỒI)
export const SimBai29Va30DongLuong: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [collisionType, setCollisionType] = useState<'inelastic' | 'elastic'>('elastic');
  const [m1, setM1] = useState<number>(2.0); // kg
  const [v1, setV1] = useState<number>(3.0); // m/s (+ right)
  const [m2, setM2] = useState<number>(1.0); // kg
  const [v2, setV2] = useState<number>(-1.0); // m/s (- left, or 0)

  const maxTime = 3.0;
  const x1Init = -3.0; // m from center
  const x2Init = 2.0; // m from center

  // Relative closing velocity v1 - v2
  const willCollide = v1 > v2;
  const tCollide = willCollide ? (x2Init - x1Init - 0.8) / (v1 - v2) : 999;

  // Post-collision velocities by exact conservation laws
  const { v1After, v2After } = useMemo(() => {
    if (!willCollide) return { v1After: v1, v2After: v2 };
    if (collisionType === 'inelastic') {
      const vCommon = (m1 * v1 + m2 * v2) / (m1 + m2);
      return { v1After: vCommon, v2After: vCommon };
    }
    const u1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
    const u2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
    return { v1After: u1, v2After: u2 };
  }, [willCollide, collisionType, m1, m2, v1, v2]);

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-29-30-bao-toan-dong-luong'),
  });

  const collided = willCollide && clock.time >= tCollide;
  const curV1 = collided ? v1After : v1;
  const curV2 = collided ? v2After : v2;

  const pos1 = !collided
    ? x1Init + v1 * clock.time
    : x1Init + v1 * tCollide + v1After * (clock.time - tCollide);
  const pos2 = !collided
    ? x2Init + v2 * clock.time
    : x2Init + v2 * tCollide + v2After * (clock.time - tCollide);

  const pBefore = m1 * v1 + m2 * v2;
  const pAfter = m1 * v1After + m2 * v2After;
  const curP1 = m1 * curV1;
  const curP2 = m2 * curV2;

  const mapTrackX = (xm: number) => 340 + Math.max(-290, Math.min(290, xm * 34));

  const vChart = useMemo(() => {
    const s1 = [];
    const s2 = [];
    for (let i = 0; i <= 60; i++) {
      const ti = (i / 60) * maxTime;
      const post = willCollide && ti >= tCollide;
      s1.push({ x: ti, y: post ? v1After : v1 });
      s2.push({ x: ti, y: post ? v2After : v2 });
    }
    return { s1, s2 };
  }, [willCollide, tCollide, v1, v2, v1After, v2After]);

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
        <button
          onClick={() => {
            markSimulationExplored('bai-29-30-bao-toan-dong-luong');
            setCollisionType('elastic');
            clock.reset();
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            collisionType === 'elastic'
              ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Chế độ 1: Va chạm đàn hồi (Bật tách nhau)
        </button>
        <button
          onClick={() => {
            markSimulationExplored('bai-29-30-bao-toan-dong-luong');
            setCollisionType('inelastic');
            clock.reset();
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            collisionType === 'inelastic'
              ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Chế độ 2: Va chạm mềm (Dính vào nhau)
        </button>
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

      {/* Air Track Collision SVG */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 215" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="215" fill="#0B1220" />

          {/* Total momentum HUD */}
          <g transform="translate(20, 14)">
            <rect x="0" y="0" width="640" height="44" rx="10" fill="#111C33" stroke="#1E3A8A" />
            <text x="16" y="27" fill="#22D3EE" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
              Σp_trước = {pBefore >= 0 ? '+' : ''}
              {pBefore.toFixed(2)} kg·m/s
            </text>
            <text x="255" y="27" fill="#10B981" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
              Σp_sau = {pAfter >= 0 ? '+' : ''}
              {pAfter.toFixed(2)} kg·m/s
            </text>
            <text x="475" y="27" fill="#FBBF24" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
              {collided ? '✓ ĐÃ VA CHẠM (BẢO TOÀN!)' : willCollide ? `Va chạm tại t=${tCollide.toFixed(2)}s` : 'Không bắt kịp nhau'}
            </text>
          </g>

          {/* Horizontal Air Track */}
          <line x1="35" y1="162" x2="645" y2="162" stroke="#475569" strokeWidth="4" />
          <polygon points="650,162 641,157 641,167" fill="#64748B" />
          <text x="640" y="180" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">
            +Ox
          </text>

          {/* Cart 1 */}
          <g transform={`translate(${mapTrackX(pos1)}, 122)`}>
            <rect x="-28" y="0" width="56" height="28" rx="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.6" />
            <text x="0" y="18" fill="#FFF" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              m₁={m1}kg
            </text>
            <circle cx="-15" cy="34" r="5" fill="#E2E8F0" />
            <circle cx="15" cy="34" r="5" fill="#E2E8F0" />

            {clock.toggles.showVectors && Math.abs(curP1) > 0.05 && (
              <VectorArrowSvg
                x1={0}
                y1={-12}
                x2={curP1 * 11}
                y2={-12}
                color="#38BDF8"
                label={`p⃗₁=${curP1.toFixed(1)}`}
              />
            )}
          </g>

          {/* Cart 2 */}
          <g transform={`translate(${mapTrackX(pos2)}, 122)`}>
            <rect x="-28" y="0" width="56" height="28" rx="6" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.6" />
            <text x="0" y="18" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              m₂={m2}kg
            </text>
            <circle cx="-15" cy="34" r="5" fill="#E2E8F0" />
            <circle cx="15" cy="34" r="5" fill="#E2E8F0" />

            {clock.toggles.showVectors && Math.abs(curP2) > 0.05 && (
              <VectorArrowSvg
                x1={0}
                y1={-28}
                x2={curP2 * 11}
                y2={-28}
                color="#FBBF24"
                label={`p⃗₂=${curP2.toFixed(1)}`}
              />
            )}
          </g>
        </svg>
      </div>

      {/* Parameter Sliders + Velocity Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <ParameterSlider
            label="Khối lượng xe 1"
            symbol="m₁"
            value={m1}
            min={0.5}
            max={5.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-29-30-bao-toan-dong-luong');
              setM1(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Vận tốc đầu xe 1"
            symbol="v₁"
            value={v1}
            min={0.5}
            max={6.0}
            step={0.5}
            unit="m/s"
            onChange={(val) => {
              markSimulationExplored('bai-29-30-bao-toan-dong-luong');
              setV1(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Khối lượng xe 2"
            symbol="m₂"
            value={m2}
            min={0.5}
            max={5.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-29-30-bao-toan-dong-luong');
              setM2(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Vận tốc đầu xe 2"
            symbol="v₂"
            value={v2}
            min={-5.0}
            max={2.0}
            step={0.5}
            unit="m/s"
            onChange={(val) => {
              markSimulationExplored('bai-29-30-bao-toan-dong-luong');
              setV2(val);
              clock.reset();
            }}
          />

          <div className="sm:col-span-2 grid grid-cols-2 gap-2 text-xs font-mono pt-1">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Vận tốc sau va chạm v'₁</div>
              <div className="font-bold text-blue-500">{v1After.toFixed(2)} m/s</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Vận tốc sau va chạm v'₂</div>
              <div className="font-bold text-amber-500">{v2After.toFixed(2)} m/s</div>
            </div>
          </div>
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-6">
            <ScientificChart
              title="Đồ thị Vận tốc hai xe trước và sau va chạm"
              xLabel="t (s)"
              yLabel="v (m/s)"
              xMax={maxTime}
              yMin={Math.min(-6, v2, v1After) - 0.5}
              yMax={Math.max(6, v1, v2After) + 0.5}
              series={[
                { label: 'Xe 1 v₁(t)', color: '#3B82F6', data: vChart.s1 },
                { label: 'Xe 2 v₂(t)', color: '#F59E0B', data: vChart.s2 },
              ]}
              currentX={clock.time}
            />
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={`Trước va chạm: p₁ + p₂ = ${(m1 * v1).toFixed(2)} + (${(m2 * v2).toFixed(
          2
        )}) = ${pBefore.toFixed(2)} kg·m/s. Sau ${
          collisionType === 'inelastic' ? 'va chạm mềm (hai xe dính nhau)' : 'va chạm đàn hồi'
        }: v'₁ = ${v1After.toFixed(2)} m/s, v'₂ = ${v2After.toFixed(
          2
        )} m/s và tổng động lượng vẫn bằng đúng ${pAfter.toFixed(2)} kg·m/s!`}
        assumption="Hệ hai xe trên đệm khí ngang là hệ kín theo phương ngang (bỏ qua ma sát)."
      />
    </div>
  );
};
