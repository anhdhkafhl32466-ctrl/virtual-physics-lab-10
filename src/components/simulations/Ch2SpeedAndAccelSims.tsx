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

// BÀI 6: THỰC HÀNH ĐO TỐC ĐỘ CỦA VẬT CHUYỂN ĐỘNG
export const SimBai6DoTocDo: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [gateDist, setGateDist] = useState(0.6); // s between Gate E and Gate F (m)
  const [plateWidth, setPlateWidth] = useState(0.04); // Δs (m)
  const [v0, setV0] = useState(0.5); // m/s at x = 0
  const [trackAccel, setTrackAccel] = useState(0.3); // m/s² (0 = uniform, >0 = tilted track)

  const gate1Pos = 0.2; // m
  const gate2Pos = gate1Pos + gateDist;
  const totalTrack = 1.2; // m

  // Time to reach end of track: x(t) = v0*t + 0.5*a*t^2 = totalTrack
  const maxTime = useMemo(() => {
    if (trackAccel <= 0.001) return totalTrack / Math.max(0.1, v0);
    return (-v0 + Math.sqrt(v0 * v0 + 2 * trackAccel * totalTrack)) / trackAccel;
  }, [v0, trackAccel]);

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-6-do-toc-do'),
  });

  const solveTimeAtPos = (pos: number) => {
    if (trackAccel <= 0.001) return pos / Math.max(0.05, v0);
    return (-v0 + Math.sqrt(v0 * v0 + 2 * trackAccel * pos)) / trackAccel;
  };

  const t1 = solveTimeAtPos(gate1Pos);
  const t1Exit = solveTimeAtPos(gate1Pos + plateWidth);
  const t2 = solveTimeAtPos(gate2Pos);
  const t2Exit = solveTimeAtPos(gate2Pos + plateWidth);

  const dt1 = t1Exit - t1;
  const dt2 = t2Exit - t2;
  const tBetween = t2 - t1;

  const vAvg = gateDist / Math.max(1e-5, tBetween);
  const vInst1 = plateWidth / Math.max(1e-5, dt1);
  const vInst2 = plateWidth / Math.max(1e-5, dt2);

  const currentX = v0 * clock.time + 0.5 * trackAccel * clock.time * clock.time;
  const currentV = v0 + trackAccel * clock.time;

  const chartSeries = useMemo(() => {
    const ptsX = [];
    const ptsV = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * maxTime;
      ptsX.push({ x: t, y: v0 * t + 0.5 * trackAccel * t * t });
      ptsV.push({ x: t, y: v0 + trackAccel * t });
    }
    return { ptsX, ptsV };
  }, [maxTime, v0, trackAccel]);

  const mapTrackPx = (xMeters: number) => 52 + (xMeters / totalTrack) * 495;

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

      {/* Optical Gate Lab SVG */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 225" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="225" fill="#0B1220" />

          {/* Digital Timer Readout Box */}
          <g transform="translate(24, 14)">
            <rect x="0" y="0" width="632" height="54" rx="10" fill="#111C33" stroke="#1E3A8A" />
            <text x="16" y="21" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              ĐỒNG HỒ ĐO THỜI GIAN HIỆN SỐ (MODE A↔B & CỔNG E, F)
            </text>
            <text x="16" y="42" fill="#22D3EE" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
              t_EF = {clock.time >= t2 ? tBetween.toFixed(3) : Math.max(0, clock.time - t1).toFixed(3)} s
            </text>
            <text x="215" y="42" fill="#10B981" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
              Δt₁ (Cổng E) = {clock.time >= t1Exit ? dt1.toFixed(4) : '---'} s
            </text>
            <text x="435" y="42" fill="#F59E0B" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
              Δt₂ (Cổng F) = {clock.time >= t2Exit ? dt2.toFixed(4) : '---'} s
            </text>
          </g>

          {/* Track Rail */}
          <rect x="45" y="162" width="590" height="14" rx="4" fill="#334155" />
          {Array.from({ length: 13 }).map((_, i) => {
            const xm = i * 0.1;
            const px = mapTrackPx(xm);
            return (
              <g key={i}>
                <line x1={px} y1={162} x2={px} y2={170} stroke="#CBD5E1" strokeWidth="1.2" />
                {clock.toggles.showAnnotations && (
                  <text x={px} y={190} fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                    {xm.toFixed(1)}m
                  </text>
                )}
              </g>
            );
          })}

          {/* Trajectory trail */}
          {clock.toggles.showTrajectory && (
            <line
              x1={mapTrackPx(0)}
              y1={142}
              x2={mapTrackPx(Math.min(totalTrack, currentX))}
              y2={142}
              stroke="#22D3EE"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
          )}

          {/* Optical Gate 1 (E) */}
          <g transform={`translate(${mapTrackPx(gate1Pos)}, 95)`}>
            <rect x="-5" y="0" width="10" height="67" rx="3" fill="#1E293B" stroke="#10B981" strokeWidth="1.6" />
            <circle
              cx="0"
              cy="28"
              r="4"
              fill={clock.time >= t1 && clock.time <= t1Exit ? '#EF4444' : '#10B981'}
            />
            <text x="0" y="-8" fill="#10B981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              Cổng E
            </text>
          </g>

          {/* Optical Gate 2 (F) */}
          <g transform={`translate(${mapTrackPx(gate2Pos)}, 95)`}>
            <rect x="-5" y="0" width="10" height="67" rx="3" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.6" />
            <circle
              cx="0"
              cy="28"
              r="4"
              fill={clock.time >= t2 && clock.time <= t2Exit ? '#EF4444' : '#F59E0B'}
            />
            <text x="0" y="-8" fill="#F59E0B" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              Cổng F
            </text>
          </g>

          {/* Distance annotation s between E and F */}
          {clock.toggles.showAnnotations && (
            <g>
              <line
                x1={mapTrackPx(gate1Pos)}
                y1={208}
                x2={mapTrackPx(gate2Pos)}
                y2={208}
                stroke="#22D3EE"
                strokeWidth="1.8"
              />
              <text
                x={(mapTrackPx(gate1Pos) + mapTrackPx(gate2Pos)) / 2}
                y={220}
                fill="#22D3EE"
                fontSize="11"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
              >
                s = {gateDist.toFixed(2)} m
              </text>
            </g>
          )}

          {/* Moving Cart + Light-blocker flag Δs */}
          <g transform={`translate(${mapTrackPx(Math.min(totalTrack, currentX))}, 130)`}>
            <rect x="-26" y="6" width="52" height="20" rx="5" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
            {/* Light blocker plate */}
            <rect
              x={-Math.max(8, plateWidth * 450)}
              y="-12"
              width={Math.max(8, plateWidth * 450)}
              height="18"
              fill="#22D3EE"
            />
            <circle cx="-15" cy="28" r="4.5" fill="#E2E8F0" />
            <circle cx="15" cy="28" r="4.5" fill="#E2E8F0" />

            {clock.toggles.showVectors && (
              <VectorArrowSvg
                x1={26}
                y1={14}
                x2={26 + Math.min(95, currentV * 48)}
                y2={14}
                color="#10B981"
                label={`v=${currentV.toFixed(2)}m/s`}
              />
            )}
          </g>
        </svg>
      </div>

      {/* Controls & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
          <ParameterSlider
            label="Khoảng cách giữa 2 cổng quang"
            symbol="s"
            value={gateDist}
            min={0.25}
            max={0.85}
            step={0.05}
            unit="m"
            onChange={(v) => {
              markSimulationExplored('bai-6-do-toc-do');
              setGateDist(v);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Bề rộng tấm chắn sáng"
            symbol="Δs"
            value={plateWidth}
            min={0.01}
            max={0.08}
            step={0.01}
            unit="m"
            onChange={(v) => {
              markSimulationExplored('bai-6-do-toc-do');
              setPlateWidth(v);
            }}
          />
          <ParameterSlider
            label="Vận tốc ban đầu của xe"
            symbol="v₀"
            value={v0}
            min={0.2}
            max={1.5}
            step={0.1}
            unit="m/s"
            onChange={(v) => {
              markSimulationExplored('bai-6-do-toc-do');
              setV0(v);
              clock.reset();
            }}
          />
          <ParameterSlider
            label="Độ nghiêng tạo gia tốc máng"
            symbol="a"
            value={trackAccel}
            min={0}
            max={1.2}
            step={0.1}
            unit="m/s²"
            onChange={(v) => {
              markSimulationExplored('bai-6-do-toc-do');
              setTrackAccel(v);
              clock.reset();
            }}
          />
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Tốc độ trung bình v_tb = s/t</div>
              <div className="text-base font-mono font-bold text-blue-600 dark:text-cyan-400">
                {vAvg.toFixed(3)} m/s
              </div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Tức thời cổng E (Δs/Δt₁)</div>
              <div className="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {vInst1.toFixed(3)} m/s
              </div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Tức thời cổng F (Δs/Δt₂)</div>
              <div className="text-base font-mono font-bold text-amber-600 dark:text-amber-400">
                {vInst2.toFixed(3)} m/s
              </div>
            </div>
          </div>

          {clock.toggles.showGraph && (
            <ScientificChart
              title="Đồ thị Quãng đường x(t) và Tốc độ tức thời v(t)"
              xLabel="t (s)"
              yLabel="x (m), v (m/s)"
              xMax={maxTime}
              yMax={Math.max(1.5, currentV + 0.5, v0 + trackAccel * maxTime)}
              series={[
                { label: 'x(t) [m]', color: '#22D3EE', data: chartSeries.ptsX },
                { label: 'v(t) [m/s]', color: '#10B981', data: chartSeries.ptsV },
              ]}
              currentX={clock.time}
            />
          )}
        </div>
      </div>

      <LiveExplanationBanner
        text={
          trackAccel === 0
            ? `Khi máng nằm ngang (a = 0), xe chuyển động thẳng đều nên tốc độ trung bình (${vAvg.toFixed(
                2
              )} m/s) bằng đúng tốc độ tức thời tại cả hai cổng E và F.`
            : `Khi máng nghiêng nhẹ (a = ${trackAccel.toFixed(
                1
              )} m/s²), xe tăng tốc nên tốc độ tức thời tại cổng F (${vInst2.toFixed(
                2
              )} m/s) lớn hơn cổng E (${vInst1.toFixed(2)} m/s), còn v_tb = ${vAvg.toFixed(
                2
              )} m/s nằm ở khoảng giữa.`
        }
        assumption="Bỏ qua độ trễ điện tử của cảm biến quang điện; tấm chắn Δs hẹp để xấp xỉ tốc độ tức thời."
      />
    </div>
  );
};

// BÀI 9: CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU
export const SimBai9BienDoiDeu: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [v0, setV0] = useState(1.0); // m/s
  const [accel, setAccel] = useState(1.5); // m/s² (-2 to +4)
  const maxTime = 4.0;

  const clock = useSimClock({
    maxTime,
    onExplore: () => markSimulationExplored('bai-9-bien-doi-deu'),
  });

  const t = clock.time;
  const v = v0 + accel * t;
  const d = v0 * t + 0.5 * accel * t * t;
  const lhsIndep = v * v - v0 * v0;
  const rhsIndep = 2 * accel * d;

  const { vSeries, dSeries, yMinV, yMaxV, yMinD, yMaxD } = useMemo(() => {
    const vs = [];
    const ds = [];
    let minV = 0,
      maxV = 2,
      minD = 0,
      maxD = 5;
    for (let i = 0; i <= 50; i++) {
      const ti = (i / 50) * maxTime;
      const vi = v0 + accel * ti;
      const di = v0 * ti + 0.5 * accel * ti * ti;
      vs.push({ x: ti, y: vi });
      ds.push({ x: ti, y: di });
      minV = Math.min(minV, vi);
      maxV = Math.max(maxV, vi);
      minD = Math.min(minD, di);
      maxD = Math.max(maxD, di);
    }
    return {
      vSeries: vs,
      dSeries: ds,
      yMinV: Math.floor(minV - 0.5),
      yMaxV: Math.ceil(maxV + 0.5),
      yMinD: Math.floor(minD - 1),
      yMaxD: Math.ceil(maxD + 1),
    };
  }, [v0, accel]);

  // Scale d (-12m to +45m) onto 680px canvas
  const spanMin = Math.min(-4, yMinD);
  const spanMax = Math.max(20, yMaxD);
  const mapX = (pos: number) => 70 + ((pos - spanMin) / (spanMax - spanMin)) * 540;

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

      {/* Inclined / Straight Track Visual */}
      <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
        <svg viewBox="0 0 680 195" className="w-full h-auto">
          <rect x="0" y="0" width="680" height="195" fill="#0B1220" />
          <text x="22" y="24" fill="#94A3B8" fontSize="11.5" fontFamily="JetBrains Mono">
            TRỤC CHUYỂN ĐỘNG Ox • {accel * v >= 0 ? 'NHANH DẦN ĐỀU (a·v ≥ 0)' : 'CHẬM DẦN ĐỀU (a·v < 0)'}
          </text>

          {/* Coordinate axis */}
          <line x1="40" y1="138" x2="640" y2="138" stroke="#475569" strokeWidth="3" />
          <polygon points="645,138 636,133 636,143" fill="#475569" />
          <text x="646" y="156" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
            Ox
          </text>

          {/* Origin marker x = 0 */}
          <line x1={mapX(0)} y1="126" x2={mapX(0)} y2="150" stroke="#22D3EE" strokeWidth="2" />
          <text x={mapX(0)} y="166" fill="#22D3EE" fontSize="10.5" textAnchor="middle" fontFamily="JetBrains Mono">
            O (0 m)
          </text>

          {/* Stroboscopic equal-time markers every 0.5s */}
          {clock.toggles.showTrajectory &&
            [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0]
              .filter((ts) => ts <= t + 0.01)
              .map((ts) => {
                const ds = v0 * ts + 0.5 * accel * ts * ts;
                return (
                  <g key={ts}>
                    <circle cx={mapX(ds)} cy={138} r="3.5" fill="#F59E0B" />
                    {clock.toggles.showAnnotations && (
                      <text
                        x={mapX(ds)}
                        y={182}
                        fill="#F59E0B"
                        fontSize="8.5"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono"
                      >
                        {ts}s
                      </text>
                    )}
                  </g>
                );
              })}

          {/* Moving Cart */}
          <g transform={`translate(${mapX(d)}, 104)`}>
            <rect x="-24" y="4" width="48" height="22" rx="6" fill="#2563EB" stroke="#22D3EE" strokeWidth="1.6" />
            <circle cx="-13" cy="29" r="4.5" fill="#E2E8F0" />
            <circle cx="13" cy="29" r="4.5" fill="#E2E8F0" />

            {clock.toggles.showVectors && (
              <>
                <VectorArrowSvg
                  x1={0}
                  y1={0}
                  x2={v * 14}
                  y2={0}
                  color="#10B981"
                  label={`v⃗ (${v.toFixed(1)} m/s)`}
                  labelOffset={{ dx: 0, dy: -8 }}
                />
                <VectorArrowSvg
                  x1={0}
                  y1={-24}
                  x2={accel * 22}
                  y2={-24}
                  color="#F43F5E"
                  label={`a⃗ (${accel.toFixed(1)} m/s²)`}
                  labelOffset={{ dx: 0, dy: -8 }}
                />
              </>
            )}
          </g>
        </svg>
      </div>

      {/* Sliders + Dual Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-4">
          <ParameterSlider
            label="Vận tốc ban đầu"
            symbol="v₀"
            value={v0}
            min={-3}
            max={6}
            step={0.5}
            unit="m/s"
            onChange={(val) => {
              markSimulationExplored('bai-9-bien-doi-deu');
              setV0(val);
            }}
          />
          <ParameterSlider
            label="Gia tốc chuyển động"
            symbol="a"
            value={accel}
            min={-2.5}
            max={3.5}
            step={0.25}
            unit="m/s²"
            onChange={(val) => {
              markSimulationExplored('bai-9-bien-doi-deu');
              setAccel(val);
            }}
          />

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Vận tốc v = v₀ + at</div>
              <div className="font-bold text-emerald-500">{v.toFixed(2)} m/s</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Độ dịch chuyển d</div>
              <div className="font-bold text-cyan-400">{d.toFixed(2)} m</div>
            </div>
            <div className="col-span-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Kiểm chứng v² − v₀² = 2ad</div>
              <div className="font-bold text-amber-500">
                {lhsIndep.toFixed(2)} = {rhsIndep.toFixed(2)} (m²/s²)
              </div>
            </div>
          </div>
        </div>

        {clock.toggles.showGraph && (
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3">
            <ScientificChart
              title="Đồ thị Vận tốc – Thời gian v(t)"
              xLabel="t (s)"
              yLabel="v (m/s)"
              xMax={maxTime}
              yMin={yMinV}
              yMax={yMaxV}
              series={[{ label: 'v(t)', color: '#10B981', data: vSeries }]}
              currentX={t}
            />
            <ScientificChart
              title="Đồ thị Độ dịch chuyển – Thời gian d(t)"
              xLabel="t (s)"
              yLabel="d (m)"
              xMax={maxTime}
              yMin={yMinD}
              yMax={yMaxD}
              series={[{ label: 'd(t)', color: '#22D3EE', data: dSeries }]}
              currentX={t}
            />
          </div>
        )}
      </div>

      <LiveExplanationBanner
        text={`Tại t = ${t.toFixed(2)} s, xe có v = ${v.toFixed(2)} m/s và d = ${d.toFixed(
          2
        )} m. ${
          accel === 0
            ? 'Vì a = 0 nên xe chuyển động thẳng đều, đồ thị d(t) là đường thẳng.'
            : accel * v >= 0
            ? 'Vectơ a⃗ cùng chiều v⃗ nên xe chuyển động nhanh dần đều; khoảng cách giữa các chấm thời gian giãn rộng dần.'
            : 'Vectơ a⃗ ngược chiều v⃗ nên xe đang chuyển động chậm dần đều.'
        }`}
        assumption="Chuyển động thẳng dọc trục Ox với gia tốc a không đổi theo thời gian."
      />
    </div>
  );
};
