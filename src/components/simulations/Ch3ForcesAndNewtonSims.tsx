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

// BÀI 13 & BÀI 22: TỔNG HỢP VÀ PHÂN TÍCH LỰC (ĐỒNG QUY & SONG SONG CÙNG CHIỀU)
export const SimBai13Va22TongHopLuc: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [mode, setMode] = useState<'concurrent' | 'parallel'>('concurrent');
  const [f1, setF1] = useState<number>(6.0); // N
  const [f2, setF2] = useState<number>(8.0); // N
  const [alphaDeg, setAlphaDeg] = useState<number>(60); // degrees between F1 and F2
  const [totalSpanD, setTotalSpanD] = useState<number>(0.6); // d = d1 + d2 (m)
  const [showVectors, setShowVectors] = useState<boolean>(true);

  const alphaRad = (alphaDeg * Math.PI) / 180;
  const fResultantConcurrent = Math.sqrt(f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(alphaRad));

  // Place F1 along +x axis (0 deg) and F2 at -alphaRad in SVG coordinates (upwards)
  const scalePx = 11;
  const ox = 200;
  const oy = 175;
  const f1x = ox + f1 * scalePx;
  const f1y = oy;
  const f2x = ox + f2 * scalePx * Math.cos(-alphaRad);
  const f2y = oy + f2 * scalePx * Math.sin(-alphaRad);
  const frx = f1x + (f2x - ox);
  const fry = f1y + (f2y - oy);

  // Parallel same-direction forces: F = F1 + F2, F1/F2 = d2/d1 => d1 = d * F2 / (F1 + F2)
  const fParallel = f1 + f2;
  const d1 = (totalSpanD * f2) / Math.max(0.01, fParallel);
  const d2 = totalSpanD - d1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => {
              markSimulationExplored('bai-13-22-tong-hop-luc');
              setMode('concurrent');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'concurrent'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Bài 13: Hai lực đồng quy (Hình bình hành)
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-13-22-tong-hop-luc');
              setMode('parallel');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'parallel'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Bài 22: Hai lực song song cùng chiều
          </button>
        </div>

        <button
          onClick={() => setShowVectors((v) => !v)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-cyan-500/40 text-blue-600 dark:text-cyan-300"
        >
          {showVectors ? '✓ Đang hiện đường dựng hình & vectơ' : 'Hiện đường dựng hình'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          {mode === 'concurrent' ? (
            <svg viewBox="0 0 560 280" className="w-full h-auto">
              <rect x="0" y="0" width="560" height="280" fill="#0B1220" />
              {/* Protractor Magnetic Board */}
              <circle
                cx={ox}
                cy={oy}
                r="118"
                fill="rgba(30,41,59,0.4)"
                stroke="rgba(34,211,238,0.22)"
                strokeDasharray="4,4"
              />
              {/* Parallelogram construction lines */}
              {showVectors && (
                <>
                  <line
                    x1={f1x}
                    y1={f1y}
                    x2={frx}
                    y2={fry}
                    stroke="#94A3B8"
                    strokeWidth="1.4"
                    strokeDasharray="5,4"
                  />
                  <line
                    x1={f2x}
                    y1={f2y}
                    x2={frx}
                    y2={fry}
                    stroke="#94A3B8"
                    strokeWidth="1.4"
                    strokeDasharray="5,4"
                  />
                </>
              )}

              {/* Angle arc */}
              <text x={ox + 28} y={oy - 8} fill="#F59E0B" fontSize="11" fontFamily="JetBrains Mono">
                α = {alphaDeg}°
              </text>

              {/* Anchor spring on left */}
              <line x1="40" y1={oy} x2={ox} y2={oy} stroke="#64748B" strokeWidth="3" strokeDasharray="3,2" />
              <circle cx={ox} cy={oy} r="6.5" fill="#E2E8F0" stroke="#22D3EE" strokeWidth="2" />

              {/* Vectors F1, F2, and Resultant F */}
              <VectorArrowSvg
                x1={ox}
                y1={oy}
                x2={f1x}
                y2={f1y}
                color="#3B82F6"
                label={`F⃗₁ = ${f1.toFixed(1)} N`}
                labelOffset={{ dx: 0, dy: 18 }}
              />
              <VectorArrowSvg
                x1={ox}
                y1={oy}
                x2={f2x}
                y2={f2y}
                color="#F59E0B"
                label={`F⃗₂ = ${f2.toFixed(1)} N`}
                labelOffset={{ dx: -10, dy: -10 }}
              />
              <VectorArrowSvg
                x1={ox}
                y1={oy}
                x2={frx}
                y2={fry}
                color="#10B981"
                strokeWidth={3.4}
                label={`F⃗ = ${fResultantConcurrent.toFixed(2)} N`}
                labelOffset={{ dx: 18, dy: -10 }}
              />
            </svg>
          ) : (
            <svg viewBox="0 0 560 280" className="w-full h-auto">
              <rect x="0" y="0" width="560" height="280" fill="#0B1220" />
              {/* Beam from x=100 (A) to x=460 (B) */}
              {(() => {
                const xA = 110;
                const xB = 450;
                const beamPx = xB - xA;
                const xO = xA + (d1 / Math.max(0.01, totalSpanD)) * beamPx;
                return (
                  <g>
                    {/* Support dynamometer at O */}
                    <line x1={xO} y1="26" x2={xO} y2="108" stroke="#10B981" strokeWidth="2.5" />
                    <rect x={xO - 38} y="16" width="76" height="24" rx="6" fill="#064E3B" stroke="#10B981" />
                    <text x={xO} y="32" fill="#A7F3D0" fontSize="10.5" textAnchor="middle" fontFamily="JetBrains Mono">
                      F = {fParallel.toFixed(1)} N
                    </text>

                    {/* Light horizontal rod */}
                    <rect x={xA} y="108" width={beamPx} height="10" rx="4" fill="#CBD5E1" />
                    <circle cx={xO} cy="113" r="5" fill="#10B981" />

                    {/* Distance annotations d1 and d2 */}
                    <line x1={xA} y1="88" x2={xO} y2="88" stroke="#3B82F6" strokeWidth="1.6" />
                    <text
                      x={(xA + xO) / 2}
                      y="81"
                      fill="#60A5FA"
                      fontSize="10.5"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono"
                    >
                      d₁ = {d1.toFixed(3)} m
                    </text>
                    <line x1={xO} y1="88" x2={xB} y2="88" stroke="#F59E0B" strokeWidth="1.6" />
                    <text
                      x={(xO + xB) / 2}
                      y="81"
                      fill="#FBBF24"
                      fontSize="10.5"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono"
                    >
                      d₂ = {d2.toFixed(3)} m
                    </text>

                    {/* Parallel downward forces F1, F2 and resultant F */}
                    <VectorArrowSvg
                      x1={xA}
                      y1={118}
                      x2={xA}
                      y2={118 + f1 * 9}
                      color="#3B82F6"
                      label={`F⃗₁ (${f1.toFixed(1)}N)`}
                      labelOffset={{ dx: 0, dy: 16 }}
                    />
                    <VectorArrowSvg
                      x1={xB}
                      y1={118}
                      x2={xB}
                      y2={118 + f2 * 9}
                      color="#F59E0B"
                      label={`F⃗₂ (${f2.toFixed(1)}N)`}
                      labelOffset={{ dx: 0, dy: 16 }}
                    />
                    <VectorArrowSvg
                      x1={xO}
                      y1={118}
                      x2={xO}
                      y2={118 + fParallel * 7.5}
                      color="#10B981"
                      strokeWidth={3.2}
                      dashed
                      label={`Hợp lực F⃗ = ${fParallel.toFixed(1)} N`}
                      labelOffset={{ dx: 0, dy: 18 }}
                    />
                  </g>
                );
              })()}
            </svg>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          <ParameterSlider
            label="Độ lớn lực thành phần 1"
            symbol="F₁"
            value={f1}
            min={1}
            max={12}
            step={0.5}
            unit="N"
            onChange={(v) => {
              markSimulationExplored('bai-13-22-tong-hop-luc');
              setF1(v);
            }}
          />
          <ParameterSlider
            label="Độ lớn lực thành phần 2"
            symbol="F₂"
            value={f2}
            min={1}
            max={12}
            step={0.5}
            unit="N"
            onChange={(v) => {
              markSimulationExplored('bai-13-22-tong-hop-luc');
              setF2(v);
            }}
          />

          {mode === 'concurrent' ? (
            <ParameterSlider
              label="Góc hợp bởi hai lực đồng quy"
              symbol="α"
              value={alphaDeg}
              min={0}
              max={180}
              step={5}
              unit="°"
              onChange={(v) => {
                markSimulationExplored('bai-13-22-tong-hop-luc');
                setAlphaDeg(v);
              }}
            />
          ) : (
            <ParameterSlider
              label="Khoảng cách giữa hai giá lực"
              symbol="d₁ + d₂"
              value={totalSpanD}
              min={0.2}
              max={1.2}
              step={0.1}
              unit="m"
              onChange={(v) => {
                markSimulationExplored('bai-13-22-tong-hop-luc');
                setTotalSpanD(v);
              }}
            />
          )}

          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 font-mono text-xs space-y-1.5">
            {mode === 'concurrent' ? (
              <>
                <div className="text-slate-500">Độ lớn hợp lực đồng quy:</div>
                <div className="text-base font-bold text-emerald-500">
                  F = √(F₁² + F₂² + 2F₁F₂cosα) = {fResultantConcurrent.toFixed(2)} N
                </div>
                <div className="text-[11px] text-slate-400">
                  Giới hạn: |F₁−F₂| = {Math.abs(f1 - f2).toFixed(1)} N ≤ F ≤ {(f1 + f2).toFixed(1)} N
                </div>
              </>
            ) : (
              <>
                <div className="text-slate-500">Hợp lực song song cùng chiều:</div>
                <div className="text-base font-bold text-emerald-500">
                  F = F₁ + F₂ = {fParallel.toFixed(2)} N
                </div>
                <div className="text-[11px] text-cyan-400">
                  F₁/F₂ = {(f1 / f2).toFixed(2)} = d₂/d₁ ({d2.toFixed(3)}/{d1.toFixed(3)})
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <LiveExplanationBanner
        text={
          mode === 'concurrent'
            ? `Khi góc α = ${alphaDeg}°, hai lực F₁ = ${f1} N và F₂ = ${f2} N tạo thành hình bình hành có đường chéo hợp lực F = ${fResultantConcurrent.toFixed(
                2
              )} N. Tăng góc α làm độ lớn hợp lực giảm dần.`
            : `Hai lực song song cùng chiều có hợp lực F = ${fParallel.toFixed(
                1
              )} N đặt tại điểm chia trong cách F₁ đoạn d₁ = ${d1.toFixed(
                3
              )} m và cách F₂ đoạn d₂ = ${d2.toFixed(3)} m (luôn nằm gần lực lớn hơn).`
        }
        assumption="Các lực đồng phẳng; bỏ qua khối lượng vòng nhẫn và trọng lượng riêng của thanh treo."
      />
    </div>
  );
};

// BÀI 14: ĐỊNH LUẬT 1 NEWTON (THÍ NGHIỆM MÁNG NGHIÊNG GALILEI)
export const SimBai14DinhLuat1Newton: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [rightAngleDeg, setRightAngleDeg] = useState<number>(0); // 0° to 40°
  const [hasFriction, setHasFriction] = useState<boolean>(false);
  const maxTime = 5.0;

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-14-dinh-luat-1-newton'),
  });

  // Phase 1 (0 -> 1.2s): ball rolls down left ramp from H=0.45m reaching v_bottom = 3.0 m/s
  // Phase 2 (1.2s -> 2.0s): rolls across flat center section
  // Phase 3 (2.0s -> 5.0s): climbs right ramp at angle rightAngleDeg (decel = g*sin(theta) + mu*g)
  const vBottom = 3.0;
  const g = 9.8;
  const mu = hasFriction ? 0.12 : 0;

  const ballState = useMemo(() => {
    const t = clock.time;
    if (t <= 1.2) {
      const frac = (t / 1.2) * (t / 1.2);
      const x = 45 + frac * 115;
      const y = 58 + frac * 112;
      return { x, y, v: (t / 1.2) * vBottom, phase: 'Xuống máng nghiêng 1 (tăng tốc)' };
    }
    const tFlat = t - 1.2;
    const decelFlat = mu * g;
    if (t <= 2.0) {
      const vNow = Math.max(0, vBottom - decelFlat * tFlat);
      const x = 160 + (tFlat / 0.8) * 100;
      return { x, y: 170, v: vNow, phase: 'Đoạn ngang (F⃗_hl ≈ 0⃗)' };
    }
    const vEntry = Math.max(0, vBottom - decelFlat * 0.8);
    const tRight = t - 2.0;
    const rad = (rightAngleDeg * Math.PI) / 180;
    const decelRight = g * Math.sin(rad) + mu * g * Math.cos(rad);
    let distAlong = 0;
    let vNow = vEntry;
    if (decelRight < 1e-4) {
      distAlong = vEntry * tRight;
    } else {
      const tStop = vEntry / decelRight;
      const tEff = Math.min(tRight, tStop);
      distAlong = vEntry * tEff - 0.5 * decelRight * tEff * tEff;
      vNow = tRight >= tStop ? 0 : vEntry - decelRight * tRight;
    }
    const pxDist = Math.min(370, distAlong * 52);
    const x = 260 + pxDist * Math.cos(rad);
    const y = 170 - pxDist * Math.sin(rad);
    return {
      x,
      y,
      v: vNow,
      phase:
        rightAngleDeg === 0 && !hasFriction
          ? 'Máng ngang không ma sát: F⃗_hl = 0⃗ ⇒ v⃗ = const mãi mãi!'
          : 'Leo máng nghiêng 2',
    };
  }, [clock.time, rightAngleDeg, hasFriction]);

  const radRight = (rightAngleDeg * Math.PI) / 180;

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

          {/* Initial release height line H */}
          {clock.toggles.showAnnotations && (
            <>
              <line x1="35" y1="58" x2="645" y2="58" stroke="#10B981" strokeDasharray="5,5" strokeWidth="1.2" />
              <text x="640" y="50" fill="#10B981" fontSize="10" textAnchor="end" fontFamily="JetBrains Mono">
                Mức độ cao thả ban đầu H
              </text>
            </>
          )}

          {/* Left Ramp + Flat + Adjustable Right Ramp */}
          <polyline
            points={`45,66 160,178 260,178 ${260 + 370 * Math.cos(radRight)},${
              178 - 370 * Math.sin(radRight)
            }`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Ghost horizontal rail when angle > 0 */}
          {rightAngleDeg > 0 && (
            <line x1="260" y1="178" x2="635" y2="178" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
          )}

          {/* Rolling Sphere */}
          <g transform={`translate(${ballState.x}, ${ballState.y})`}>
            <circle cx="0" cy="0" r="9" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
            {clock.toggles.showVectors && ballState.v > 0.05 && (
              <VectorArrowSvg
                x1={0}
                y1={-12}
                x2={ballState.v * 18}
                y2={-12}
                color="#22D3EE"
                label={`v=${ballState.v.toFixed(2)}m/s`}
              />
            )}
          </g>

          <text x="24" y="28" fill="#E2E8F0" fontSize="11.5" fontFamily="JetBrains Mono">
            Trạng thái: {ballState.phase} (Góc máng 2: {rightAngleDeg}°)
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <ParameterSlider
            label="Góc nghiêng máng thứ hai"
            symbol="θ₂"
            value={rightAngleDeg}
            min={0}
            max={40}
            step={5}
            unit="°"
            onChange={(val) => {
              markSimulationExplored('bai-14-dinh-luat-1-newton');
              setRightAngleDeg(val);
              clock.reset();
            }}
          />
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
              Mô hình bề mặt máng:
            </span>
            <button
              onClick={() => {
                setHasFriction((f) => !f);
                clock.reset();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                !hasFriction
                  ? 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300'
                  : 'bg-amber-500/15 border-amber-500 text-amber-600 dark:text-amber-300'
              }`}
            >
              {!hasFriction ? 'Lý tưởng (Không ma sát)' : 'Thực tế (Có ma sát cản)'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 flex flex-col justify-center space-y-2 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-slate-500">Vận tốc tức thời v:</span>
            <span className="font-bold text-cyan-400">{ballState.v.toFixed(2)} m/s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Hợp lực trên máng 2:</span>
            <span className="font-bold text-emerald-400">
              {rightAngleDeg === 0 && !hasFriction ? 'F⃗_hl = 0⃗ (Cân bằng)' : 'F⃗_hl ≠ 0⃗ (Cản lại)'}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans pt-1">
            Hãy kéo góc nghiêng θ₂ giảm dần từ 35° về 0° ở chế độ không ma sát để tái hiện lập luận lịch sử của Galilei!
          </div>
        </div>
      </div>

      <LiveExplanationBanner
        text={
          rightAngleDeg === 0 && !hasFriction
            ? 'Khi góc nghiêng máng 2 giảm về 0° và không có ma sát, trọng lực cân bằng hoàn toàn với phản lực (F⃗_hl = 0⃗), viên bi giữ nguyên vận tốc v⃗ = 3,00 m/s chuyển động thẳng đều mãi mãi!'
            : `Ở góc nghiêng θ₂ = ${rightAngleDeg}°, thành phần trọng lực dọc máng (và ma sát nếu bật) tạo F⃗_hl ngược chiều chuyển động làm viên bi chậm dần.`
        }
        assumption="Chế độ lý tưởng Galilei bỏ qua lực ma sát lăn và sức cản không khí."
      />
    </div>
  );
};

// BÀI 15: ĐỊNH LUẬT 2 NEWTON
export const SimBai15DinhLuat2Newton: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [studyMode, setStudyMode] = useState<'varyF' | 'varyM'>('varyF');
  const [forceF, setForceF] = useState<number>(3.0); // N
  const [massM, setMassM] = useState<number>(1.5); // kg
  const maxTime = 2.5;

  const accel = forceF / massM;

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-15-dinh-luat-2-newton'),
  });

  const v = accel * clock.time;
  const x = 0.5 * accel * clock.time * clock.time;

  const chartSeries = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 35; i++) {
      const ti = (i / 35) * maxTime;
      pts.push({ x: ti, y: accel * ti });
    }
    return pts;
  }, [accel]);

  const cartPx = 70 + Math.min(430, (x / 12) * 430);

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
        <button
          onClick={() => setStudyMode('varyF')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            studyMode === 'varyF'
              ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Khảo sát 1: Giữ khối lượng m, thay đổi lực F
        </button>
        <button
          onClick={() => setStudyMode('varyM')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            studyMode === 'varyM'
              ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Khảo sát 2: Giữ lực F, thay đổi khối lượng m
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

      {/* Cart + Pulley Lab SVG */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 215" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="215" fill="#0B1220" />
          {/* Table & Pulley */}
          <rect x="36" y="138" width="525" height="14" rx="3" fill="#334155" />
          <circle cx="572" cy="132" r="14" fill="#1E293B" stroke="#22D3EE" strokeWidth="2" />

          {/* String over pulley */}
          <line x1={cartPx + 30} y1="118" x2="572" y2="118" stroke="#E2E8F0" strokeWidth="1.6" />
          <line
            x1="586"
            y1="132"
            x2="586"
            y2={148 + Math.min(45, (x / 12) * 45)}
            stroke="#E2E8F0"
            strokeWidth="1.6"
          />

          {/* Hanging weight generating pulling force F */}
          <rect
            x="574"
            y={148 + Math.min(45, (x / 12) * 45)}
            width="24"
            height="26"
            rx="4"
            fill="#10B981"
          />

          {/* Moving Cart of mass m */}
          <g transform={`translate(${cartPx}, 102)`}>
            <rect
              x="-30"
              y="0"
              width="60"
              height={26 + Math.min(10, massM * 2)}
              rx="6"
              fill="#2563EB"
              stroke="#60A5FA"
              strokeWidth="1.6"
            />
            <text x="0" y="17" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              m={massM.toFixed(1)}kg
            </text>
            <circle cx="-16" cy="32" r="5" fill="#E2E8F0" />
            <circle cx="16" cy="32" r="5" fill="#E2E8F0" />

            {clock.toggles.showVectors && (
              <>
                <VectorArrowSvg
                  x1={32}
                  y1={12}
                  x2={32 + forceF * 14}
                  y2={12}
                  color="#10B981"
                  label={`F⃗ = ${forceF.toFixed(1)} N`}
                />
                <VectorArrowSvg
                  x1={0}
                  y1={-14}
                  x2={accel * 18}
                  y2={-14}
                  color="#22D3EE"
                  label={`a⃗ = ${accel.toFixed(2)} m/s²`}
                />
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          <ParameterSlider
            label="Độ lớn hợp lực kéo"
            symbol="F"
            value={forceF}
            min={0.5}
            max={8.0}
            step={0.5}
            unit="N"
            disabled={studyMode === 'varyM' && false}
            onChange={(val) => {
              markSimulationExplored('bai-15-dinh-luat-2-newton');
              setForceF(val);
            }}
          />
          <ParameterSlider
            label="Khối lượng xe lăn"
            symbol="m"
            value={massM}
            min={0.5}
            max={5.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-15-dinh-luat-2-newton');
              setMassM(val);
            }}
          />

          <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Gia tốc a = F/m</div>
              <div className="font-bold text-cyan-400">{accel.toFixed(2)} m/s²</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Vận tốc v(t)</div>
              <div className="font-bold text-emerald-400">{v.toFixed(2)} m/s</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Quãng đường x</div>
              <div className="font-bold text-amber-400">{x.toFixed(2)} m</div>
            </div>
          </div>
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-7">
            <ScientificChart
              title="Đồ thị Vận tốc v(t) = a·t (Độ dốc chính là gia tốc a)"
              xLabel="t (s)"
              yLabel="v (m/s)"
              xMax={maxTime}
              yMax={Math.max(5, accel * maxTime + 1)}
              series={[{ label: `v(t) với a=${accel.toFixed(2)}m/s²`, color: '#22D3EE', data: chartSeries }]}
              currentX={clock.time}
            />
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={`Với lực kéo F = ${forceF.toFixed(1)} N và khối lượng m = ${massM.toFixed(
          1
        )} kg, xe thu được gia tốc a = F/m = ${accel.toFixed(
          2
        )} m/s² luôn cùng chiều với F⃗. ${
          studyMode === 'varyF'
            ? 'Đang ở chế độ khảo sát a tỉ lệ thuận với F.'
            : 'Đang ở chế độ khảo sát a tỉ lệ nghịch với m.'
        }`}
        assumption="Đệm khí nằm ngang bỏ qua ma sát trượt; dây nối nhẹ không dãn."
      />
    </div>
  );
};

// BÀI 16: ĐỊNH LUẬT 3 NEWTON
export const SimBai16DinhLuat3Newton: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [massA, setMassA] = useState<number>(1.0); // kg
  const [massB, setMassB] = useState<number>(2.5); // kg
  const [springForcePeak, setSpringForcePeak] = useState<number>(6.0); // N
  const maxTime = 2.4;

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-16-dinh-luat-3-newton'),
  });

  // Spring pushes during first 0.5s with constant average interaction force F, then carts coast
  const pushDuration = 0.5;
  const isInteracting = clock.time <= pushDuration;
  const currentForce = isInteracting ? springForcePeak : 0;

  const aA = springForcePeak / massA;
  const aB = springForcePeak / massB;

  const tPush = Math.min(clock.time, pushDuration);
  const tCoast = Math.max(0, clock.time - pushDuration);

  const distA = 0.5 * aA * tPush * tPush + aA * pushDuration * tCoast;
  const distB = 0.5 * aB * tPush * tPush + aB * pushDuration * tCoast;
  const vA = aA * tPush;
  const vB = aB * tPush;

  const centerPx = 340;
  const xAPx = Math.max(60, centerPx - 44 - distA * 38);
  const xBPx = Math.min(620, centerPx + 44 + distB * 38);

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
        <svg viewBox="0 0 680 205" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="205" fill="#0B1220" />
          <line x1="30" y1="154" x2="650" y2="154" stroke="#475569" strokeWidth="3" />
          <line x1={centerPx} y1="40" x2={centerPx} y2="165" stroke="#334155" strokeDasharray="4,4" />

          {/* Spring between carts during push */}
          {isInteracting && (
            <polyline
              points={`${xAPx + 32},130 ${(xAPx + xBPx) / 2 - 12},122 ${(xAPx + xBPx) / 2},138 ${
                (xAPx + xBPx) / 2 + 12
              },122 ${xBPx - 32},130`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
            />
          )}

          {/* Cart A (pushed left by F_BA) */}
          <g transform={`translate(${xAPx}, 115)`}>
            <rect x="-32" y="0" width="64" height="28" rx="6" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.6" />
            <text x="0" y="18" fill="#FFF" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              A ({massA}kg)
            </text>
            <circle cx="-16" cy="33" r="5" fill="#E2E8F0" />
            <circle cx="16" cy="33" r="5" fill="#E2E8F0" />
            {clock.toggles.showVectors && (
              <VectorArrowSvg
                x1={-32}
                y1={14}
                x2={-32 - springForcePeak * 10}
                y2={14}
                color="#F43F5E"
                label={`F⃗_BA = −${springForcePeak.toFixed(1)}N`}
                labelOffset={{ dx: -12, dy: -10 }}
              />
            )}
          </g>

          {/* Cart B (pushed right by F_AB) */}
          <g transform={`translate(${xBPx}, 115)`}>
            <rect x="-32" y="0" width="64" height="28" rx="6" fill="#0891B2" stroke="#22D3EE" strokeWidth="1.6" />
            <text x="0" y="18" fill="#FFF" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              B ({massB}kg)
            </text>
            <circle cx="-16" cy="33" r="5" fill="#E2E8F0" />
            <circle cx="16" cy="33" r="5" fill="#E2E8F0" />
            {clock.toggles.showVectors && (
              <VectorArrowSvg
                x1={32}
                y1={14}
                x2={32 + springForcePeak * 10}
                y2={14}
                color="#10B981"
                label={`F⃗_AB = +${springForcePeak.toFixed(1)}N`}
                labelOffset={{ dx: 12, dy: -10 }}
              />
            )}
          </g>

          <text x="340" y="28" fill="#22D3EE" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
            |F⃗_AB| = |F⃗_BA| = {currentForce > 0 ? springForcePeak.toFixed(1) : `${springForcePeak.toFixed(1)} (đã rời lò xo)`} N
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
          <ParameterSlider
            label="Khối lượng xe A"
            symbol="m_A"
            value={massA}
            min={0.5}
            max={4.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-16-dinh-luat-3-newton');
              setMassA(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Khối lượng xe B"
            symbol="m_B"
            value={massB}
            min={0.5}
            max={4.0}
            step={0.5}
            unit="kg"
            onChange={(val) => {
              markSimulationExplored('bai-16-dinh-luat-3-newton');
              setMassB(val);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Độ lớn lực đẩy lò xo tương tác"
            symbol="F"
            value={springForcePeak}
            min={2.0}
            max={10.0}
            step={1.0}
            unit="N"
            onChange={(val) => {
              markSimulationExplored('bai-16-dinh-luat-3-newton');
              setSpringForcePeak(val);
              clock.reset();
            }}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 grid grid-cols-2 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900">
            <div className="text-[10px] text-slate-500">Lực xe B đẩy xe A</div>
            <div className="text-sm font-bold text-rose-400">|F⃗_BA| = {springForcePeak.toFixed(1)} N</div>
            <div className="text-[11px] text-slate-400 mt-1">Tốc độ v_A = {vA.toFixed(2)} m/s</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900">
            <div className="text-[10px] text-slate-500">Lực xe A đẩy xe B</div>
            <div className="text-sm font-bold text-emerald-400">|F⃗_AB| = {springForcePeak.toFixed(1)} N</div>
            <div className="text-[11px] text-slate-400 mt-1">Tốc độ v_B = {vB.toFixed(2)} m/s</div>
          </div>
          <div className="col-span-2 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-slate-700 dark:text-cyan-200 font-sans text-xs">
            <strong>Điểm mấu chốt:</strong> Hai vectơ F⃗_AB và F⃗_BA luôn có cùng độ lớn {springForcePeak.toFixed(1)} N và ngược chiều nhau dù m_A = {massA} kg và m_B = {massB} kg khác nhau!
          </div>
        </div>
      </div>

      <LiveExplanationBanner
        text={`Khi lò xo bung ra, F⃗_AB = −F⃗_BA (cùng độ lớn ${springForcePeak.toFixed(
          1
        )} N). Tuy nhiên xe có khối lượng nhỏ hơn thu được gia tốc lớn hơn (a_A = ${aA.toFixed(
          2
        )} m/s² so với a_B = ${aB.toFixed(2)} m/s²) nên bật ra nhanh hơn.`}
        assumption="Bỏ qua ma sát lăn trên máng ngang và khối lượng riêng của lò xo."
      />
    </div>
  );
};
