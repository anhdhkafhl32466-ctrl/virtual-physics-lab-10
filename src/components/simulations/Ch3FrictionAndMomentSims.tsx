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

// BÀI 18: LỰC MA SÁT
export const SimBai18LucMaSat: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [pullForce, setPullForce] = useState<number>(8.0); // F_k (N)
  const [mass, setMass] = useState<number>(2.5); // kg -> N = m*g
  const [muKinetic, setMuKinetic] = useState<number>(0.25); // μ_t
  const g = 9.8;
  const maxTime = 3.0;

  const normalN = mass * g;
  const fKinetic = muKinetic * normalN; // F_mst = μ_t * N
  const fStaticMax = 1.2 * fKinetic; // Ngưỡng ma sát nghỉ cực đại trước khi trượt

  const isSliding = pullForce > fStaticMax;
  const frictionForce = isSliding ? fKinetic : pullForce;
  const netForce = isSliding ? pullForce - fKinetic : 0;
  const accel = netForce / mass;

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-18-luc-ma-sat'),
  });

  const v = accel * clock.time;
  const x = 0.5 * accel * clock.time * clock.time;
  const blockPx = 180 + Math.min(340, x * 45);

  // Characteristic curve F_ms vs F_kéo
  const frictionCurve = useMemo(() => {
    const pts = [];
    const maxPullPlot = Math.max(25, fStaticMax * 2);
    for (let i = 0; i <= 50; i++) {
      const fk = (i / 50) * maxPullPlot;
      const fms = fk <= fStaticMax ? fk : fKinetic;
      pts.push({ x: fk, y: fms });
    }
    return { pts, maxPullPlot };
  }, [fStaticMax, fKinetic]);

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

      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 215" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="215" fill="#0B1220" />

          {/* Status badge */}
          <rect
            x="22"
            y="16"
            width="285"
            height="30"
            rx="8"
            fill={isSliding ? 'rgba(16,185,129,0.16)' : 'rgba(245,158,11,0.16)'}
            stroke={isSliding ? '#10B981' : '#F59E0B'}
          />
          <text
            x="36"
            y="35"
            fill={isSliding ? '#34D399' : '#FBBF24'}
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono"
          >
            {isSliding ? 'GIAI ĐOẠN TRƯỢT (F_mst = μ_t·N)' : 'GIAI ĐOẠN ĐỨNG YÊN (Ma sát nghỉ)'}
          </text>

          {/* Rough Horizontal Surface */}
          <rect x="35" y="156" width="610" height="14" rx="3" fill="#334155" />
          {Array.from({ length: 38 }).map((_, i) => (
            <line
              key={i}
              x1={42 + i * 16}
              y1={156}
              x2={36 + i * 16}
              y2={166}
              stroke="#64748B"
              strokeWidth="1.2"
            />
          ))}

          {/* Wooden Block */}
          <g transform={`translate(${blockPx}, 116)`}>
            <rect x="-42" y="0" width="84" height="40" rx="6" fill="#B45309" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="0" y="24" fill="#FEF3C7" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              m = {mass.toFixed(1)} kg
            </text>

            {clock.toggles.showVectors && (
              <>
                {/* Pulling force F_k */}
                <VectorArrowSvg
                  x1={42}
                  y1={20}
                  x2={42 + pullForce * 6.5}
                  y2={20}
                  color="#10B981"
                  label={`F⃗_kéo = ${pullForce.toFixed(1)} N`}
                />
                {/* Friction force F_ms at contact surface */}
                <VectorArrowSvg
                  x1={-42}
                  y1={36}
                  x2={-42 - frictionForce * 6.5}
                  y2={36}
                  color="#F43F5E"
                  label={`${isSliding ? 'F⃗_mst' : 'F⃗_msn'} = ${frictionForce.toFixed(2)} N`}
                  labelOffset={{ dx: -14, dy: -10 }}
                />
                {/* Normal N and Gravity P */}
                <VectorArrowSvg x1={0} y1={0} x2={0} y2={-38} color="#22D3EE" label={`N⃗=${normalN.toFixed(1)}N`} />
                <VectorArrowSvg
                  x1={0}
                  y1={40}
                  x2={0}
                  y2={78}
                  color="#94A3B8"
                  label="P⃗"
                  labelOffset={{ dx: 14, dy: 4 }}
                />
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          <ParameterSlider
            label="Lực kéo ngang của lực kế"
            symbol="F_kéo"
            value={pullForce}
            min={0}
            max={25}
            step={0.5}
            unit="N"
            onChange={(val) => {
              markSimulationExplored('bai-18-luc-ma-sat');
              setPullForce(val);
            }}
          />
          <ParameterSlider
            label="Hệ số ma sát trượt"
            symbol="μ_t"
            value={muKinetic}
            min={0.05}
            max={0.6}
            step={0.05}
            unit=""
            onChange={(val) => {
              markSimulationExplored('bai-18-luc-ma-sat');
              setMuKinetic(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Khối lượng khối gỗ"
            symbol="m"
            value={mass}
            min={1.0}
            max={5.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-18-luc-ma-sat');
              setMass(val);
              clock.reset();
            }}
          />

          <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Ma sát trượt μ_t·N</div>
              <div className="font-bold text-rose-400">{fKinetic.toFixed(2)} N</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Gia tốc khối gỗ a</div>
              <div className="font-bold text-cyan-400">
                {accel.toFixed(2)} m/s² (v={v.toFixed(1)}m/s)
              </div>
            </div>
          </div>
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-7">
            <ScientificChart
              title="Đường đặc trưng Lực ma sát F_ms theo Lực kéo F_kéo"
              xLabel="F_kéo (N)"
              yLabel="F_ms (N)"
              xMax={frictionCurve.maxPullPlot}
              yMax={Math.ceil(fStaticMax + 3)}
              series={[{ label: 'F_ms (Nghỉ → Trượt)', color: '#F43F5E', data: frictionCurve.pts }]}
              currentX={pullForce}
            />
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={
          !isSliding
            ? `Vì F_kéo = ${pullForce.toFixed(1)} N chưa vượt qua ngưỡng ma sát nghỉ cực đại (${fStaticMax.toFixed(
                2
              )} N), khối gỗ đứng yên và lực ma sát nghỉ tự điều chỉnh bằng đúng ${frictionForce.toFixed(1)} N.`
            : `F_kéo = ${pullForce.toFixed(1)} N đã thắng ma sát nghỉ cực đại! Khối gỗ trượt với lực ma sát trượt không đổi F_mst = μ_t·N = ${fKinetic.toFixed(
                2
              )} N và gia tốc a = ${accel.toFixed(2)} m/s².`
        }
        assumption="Mặt bàn phẳng ngang (N = P = m·g), lực kéo có phương nằm ngang."
      />
    </div>
  );
};

// BÀI 21: MOMENT LỰC. CÂN BẰNG CỦA VẬT RẮN
export const SimBai21MomentLuc: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [fLeft, setFLeft] = useState<number>(6.0); // N
  const [dLeft, setDLeft] = useState<number>(0.2); // m
  const [fRight, setFRight] = useState<number>(4.0); // N
  const [dRight, setDRight] = useState<number>(0.3); // m
  const [showVectors, setShowVectors] = useState<boolean>(true);

  const mCounterClockwise = fLeft * dLeft; // N·m
  const mClockwise = fRight * dRight; // N·m
  const netMoment = mClockwise - mCounterClockwise;
  const isBalanced = Math.abs(netMoment) < 0.02;

  // Tilt angle proportional to net moment, clamped to ±22° (mechanical stops)
  const tiltDeg = isBalanced ? 0 : Math.max(-22, Math.min(22, netMoment * 18));

  const pivotX = 340;
  const pivotY = 105;
  const pxPerMeter = 480; // 0.5m = 240px

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border ${
            isBalanced
              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300'
              : 'bg-amber-500/15 border-amber-500 text-amber-600 dark:text-amber-300'
          }`}
        >
          {isBalanced
            ? '✓ TRẠNG THÁI CÂN BẰNG: ΣM_ngược chiều = ΣM_cùng chiều'
            : netMoment > 0
            ? '↻ Đang quay CÙNG chiều kim đồng hồ (M_phải > M_trái)'
            : '↺ Đang quay NGƯỢC chiều kim đồng hồ (M_trái > M_phải)'}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVectors((v) => !v)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-cyan-500/40 text-blue-600 dark:text-cyan-300"
          >
            {showVectors ? '✓ Vectơ lực & Moment' : 'Hiện vectơ'}
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-21-moment-luc');
              const targetD = Number((mCounterClockwise / fRight).toFixed(2));
              if (targetD >= 0.05 && targetD <= 0.5) setDRight(targetD);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
          >
            Tự động đặt vị trí cân bằng mẫu
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 240" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="240" fill="#0B1220" />

          {/* Stand & Fixed Pivot O */}
          <rect x="290" y="216" width="100" height="12" rx="4" fill="#475569" />
          <polygon points="330,216 350,216 344,105 336,105" fill="#334155" />

          {/* Rotating Lever Arm */}
          <g transform={`translate(${pivotX}, ${pivotY}) rotate(${tiltDeg})`}>
            <rect x="-255" y="-6" width="510" height="12" rx="5" fill="#1E293B" stroke="#22D3EE" strokeWidth="1.6" />
            {/* Graduation ticks every 0.1m */}
            {[-0.5, -0.4, -0.3, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4, 0.5].map((dm) => (
              <g key={dm}>
                <circle cx={dm * pxPerMeter} cy="0" r="2.2" fill="#94A3B8" />
                <text
                  x={dm * pxPerMeter}
                  y="-11"
                  fill="#94A3B8"
                  fontSize="8.5"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono"
                >
                  {Math.abs(dm).toFixed(1)}
                </text>
              </g>
            ))}

            {/* Left Hanging Weight */}
            <g transform={`translate(${-dLeft * pxPerMeter}, 0) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="0" y2="34" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="-18" y="34" width="36" height="26" rx="5" fill="#2563EB" stroke="#93C5FD" />
              <text x="0" y="51" fill="#FFF" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                {fLeft.toFixed(1)}N
              </text>
              {showVectors && (
                <VectorArrowSvg
                  x1={0}
                  y1={60}
                  x2={0}
                  y2={60 + fLeft * 4.5}
                  color="#3B82F6"
                  label={`M₁=${mCounterClockwise.toFixed(2)}N·m`}
                  labelOffset={{ dx: 0, dy: 14 }}
                />
              )}
            </g>

            {/* Right Hanging Weight */}
            <g transform={`translate(${dRight * pxPerMeter}, 0) rotate(${-tiltDeg})`}>
              <line x1="0" y1="0" x2="0" y2="34" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="-18" y="34" width="36" height="26" rx="5" fill="#F59E0B" stroke="#FDE68A" />
              <text x="0" y="51" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                {fRight.toFixed(1)}N
              </text>
              {showVectors && (
                <VectorArrowSvg
                  x1={0}
                  y1={60}
                  x2={0}
                  y2={60 + fRight * 4.5}
                  color="#F59E0B"
                  label={`M₂=${mClockwise.toFixed(2)}N·m`}
                  labelOffset={{ dx: 0, dy: 14 }}
                />
              )}
            </g>
          </g>

          {/* Pivot Pin O */}
          <circle cx={pivotX} cy={pivotY} r="7" fill="#10B981" stroke="#0B1220" strokeWidth="2" />
          <text x={pivotX} y={pivotY - 18} fill="#10B981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
            Trục O
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <div className="text-xs font-bold text-blue-600 dark:text-blue-400">
            Phía bên trái (Gây quay ngược chiều kim đồng hồ)
          </div>
          <ParameterSlider
            label="Trọng lượng quả nặng trái"
            symbol="F₁"
            value={fLeft}
            min={1}
            max={12}
            step={0.5}
            unit="N"
            onChange={(v) => {
              markSimulationExplored('bai-21-moment-luc');
              setFLeft(v);
            }}
          />
          <ParameterSlider
            label="Cánh tay đòn bên trái"
            symbol="d₁"
            value={dLeft}
            min={0.05}
            max={0.5}
            step={0.05}
            unit="m"
            onChange={(v) => {
              markSimulationExplored('bai-21-moment-luc');
              setDLeft(v);
            }}
          />
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-xs font-mono font-bold text-blue-600 dark:text-blue-300">
            M_ngược chiều = F₁ · d₁ = {mCounterClockwise.toFixed(2)} N·m
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
            Phía bên phải (Gây quay cùng chiều kim đồng hồ)
          </div>
          <ParameterSlider
            label="Trọng lượng quả nặng phải"
            symbol="F₂"
            value={fRight}
            min={1}
            max={12}
            step={0.5}
            unit="N"
            onChange={(v) => {
              markSimulationExplored('bai-21-moment-luc');
              setFRight(v);
            }}
          />
          <ParameterSlider
            label="Cánh tay đòn bên phải"
            symbol="d₂"
            value={dRight}
            min={0.05}
            max={0.5}
            step={0.05}
            unit="m"
            onChange={(v) => {
              markSimulationExplored('bai-21-moment-luc');
              setDRight(v);
            }}
          />
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-xs font-mono font-bold text-amber-600 dark:text-amber-300">
            M_cùng chiều = F₂ · d₂ = {mClockwise.toFixed(2)} N·m
          </div>
        </div>
      </div>

      <LiveExplanationBanner
        text={
          isBalanced
            ? `Thanh cân bằng nằm ngang vì M_ngược chiều (${mCounterClockwise.toFixed(
                2
              )} N·m) bằng đúng M_cùng chiều (${mClockwise.toFixed(2)} N·m).`
            : `Moment hai phía đang lệch nhau |ΔM| = ${Math.abs(netMoment).toFixed(
                2
              )} N·m khiến thanh quay nghiêng về phía có moment lớn hơn.`
        }
        assumption="Thanh thước cứng nhẹ đồng chất có trọng tâm trùng đúng trục quay cố định O."
      />
    </div>
  );
};
