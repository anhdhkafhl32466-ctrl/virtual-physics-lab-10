import React, { useState, useMemo } from 'react';
import { Plus, Minus } from 'lucide-react';
import {
  SimulationControls,
  ParameterSlider,
  LiveExplanationBanner,
} from '../common/SimulationControls';
import { VectorArrowSvg } from '../common/VectorArrowSvg';
import { ScientificChart } from '../common/ScientificChart';
import { useSimClock } from '../../hooks/useSimClock';
import { useLab } from '../../hooks/useProgress';

// BÀI 32: LỰC HƯỚNG TÂM VÀ GIA TỐC HƯỚNG TÂM
export const SimBai32LucHuongTam: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [radiusR, setRadiusR] = useState<number>(1.5); // m
  const [speedV, setSpeedV] = useState<number>(3.0); // m/s
  const [massM, setMassM] = useState<number>(0.8); // kg

  const omega = speedV / radiusR; // rad/s
  const periodT = (2 * Math.PI * radiusR) / speedV;
  const aCentripetal = (speedV * speedV) / radiusR;
  const fCentripetal = massM * aCentripetal;

  const maxTime = 6.0;
  const clock = useSimClock({
    maxTime,
    loop: true,
    onExplore: () => markSimulationExplored('bai-32-luc-huong-tam'),
  });

  const phi = omega * clock.time;
  const cx = 190;
  const cy = 135;
  const rPx = 38 + radiusR * 36; // 0.5m..2.2m -> 56..117 px
  const bx = cx + rPx * Math.cos(phi);
  const by = cy - rPx * Math.sin(phi); // counter-clockwise

  // Unit tangent (-sin phi, -cos phi in SVG y-down coords) and unit inward (-cos phi, +sin phi)
  const tx = -Math.sin(phi);
  const ty = -Math.cos(phi);
  const ix = -Math.cos(phi);
  const iy = Math.sin(phi);

  const forceVsSpeedSeries = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const vi = (i / 40) * 6.0;
      pts.push({ x: vi, y: (massM * vi * vi) / radiusR });
    }
    return pts;
  }, [massM, radiusR]);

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
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          <svg viewBox="0 0 380 270" className="w-full h-auto">
            <rect x="0" y="0" width="380" height="270" fill="#0B1220" />

            {/* Circular Orbit */}
            {clock.toggles.showTrajectory && (
              <circle
                cx={cx}
                cy={cy}
                r={rPx}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray="6,4"
              />
            )}

            {/* Taut string from center tube O */}
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#94A3B8" strokeWidth="1.6" />
            <circle cx={cx} cy={cy} r="5.5" fill="#E2E8F0" stroke="#22D3EE" strokeWidth="2" />
            {clock.toggles.showAnnotations && (
              <text x={cx + 12} y={cy + 15} fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">
                Tâm O (r={radiusR.toFixed(1)}m)
              </text>
            )}

            {/* Vectors: Tangential v and Inward F_ht / a_ht */}
            {clock.toggles.showVectors && (
              <>
                <VectorArrowSvg
                  x1={bx}
                  y1={by}
                  x2={bx + tx * Math.min(72, speedV * 14)}
                  y2={by + ty * Math.min(72, speedV * 14)}
                  color="#10B981"
                  label="v⃗"
                />
                <VectorArrowSvg
                  x1={bx}
                  y1={by}
                  x2={bx + ix * Math.min(rPx - 8, 18 + fCentripetal * 4)}
                  y2={by + iy * Math.min(rPx - 8, 18 + fCentripetal * 4)}
                  color="#F43F5E"
                  label="F⃗_ht, a⃗_ht"
                />
              </>
            )}

            {/* Orbiting Body */}
            <circle cx={bx} cy={by} r="10" fill="#22D3EE" stroke="#ECFEFF" strokeWidth="2" />
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
            <ParameterSlider
              label="Bán kính quỹ đạo tròn"
              symbol="r"
              value={radiusR}
              min={0.5}
              max={2.2}
              step={0.1}
              unit="m"
              onChange={(val) => {
                markSimulationExplored('bai-32-luc-huong-tam');
                setRadiusR(val);
              }}
            />
            <ParameterSlider
              label="Tốc độ dài trên quỹ đạo"
              symbol="v"
              value={speedV}
              min={1.0}
              max={6.0}
              step={0.2}
              unit="m/s"
              onChange={(val) => {
                markSimulationExplored('bai-32-luc-huong-tam');
                setSpeedV(val);
              }}
            />
            <ParameterSlider
              label="Khối lượng vật quay"
              symbol="m"
              value={massM}
              min={0.2}
              max={2.5}
              step={0.1}
              unit="kg"
              onChange={(val) => {
                markSimulationExplored('bai-32-luc-huong-tam');
                setMassM(val);
              }}
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono pt-1">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">ω = v/r</div>
                <div className="font-bold text-cyan-400">{omega.toFixed(2)} rad/s</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Chu kỳ T</div>
                <div className="font-bold text-slate-700 dark:text-slate-200">{periodT.toFixed(2)} s</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">a_ht = v²/r</div>
                <div className="font-bold text-amber-400">{aCentripetal.toFixed(2)} m/s²</div>
              </div>
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/25">
                <div className="text-[10px] text-rose-400">F_ht = mv²/r</div>
                <div className="font-bold text-rose-400">{fCentripetal.toFixed(2)} N</div>
              </div>
            </div>
          </div>

          {clock.toggles.showGraph && (
            <ScientificChart
              title="Đồ thị Lực hướng tâm F_ht phụ thuộc bậc hai vào tốc độ v"
              xLabel="v (m/s)"
              yLabel="F_ht (N)"
              xMax={6.0}
              yMax={Math.max(15, (massM * 36) / radiusR)}
              series={[{ label: 'F_ht(v) = mv²/r', color: '#F43F5E', data: forceVsSpeedSeries }]}
              currentX={speedV}
              height={145}
            />
          )}
        </div>
      </div>

      <LiveExplanationBanner
        text={`Vectơ vận tốc v⃗ (${speedV.toFixed(
          1
        )} m/s) luôn tiếp tuyến quỹ đạo, vuông góc với gia tốc hướng tâm a_ht = ${aCentripetal.toFixed(
          2
        )} m/s² và lực hướng tâm F_ht = ${fCentripetal.toFixed(2)} N luôn hướng thẳng vào tâm O.`}
        assumption="Chuyển động tròn đều trên mặt phẳng ngang nhẵn."
      />
    </div>
  );
};

// BÀI 33: BIẾN DẠNG CỦA VẬT RẮN (ĐỊNH LUẬT HOOKE)
export const SimBai33BienDangLoXo: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [stiffnessK, setStiffnessK] = useState<number>(50); // N/m
  const [massGrams, setMassGrams] = useState<number>(300); // g (0 to 800g)
  const [showVectors, setShowVectors] = useState<boolean>(true);

  const l0 = 0.15; // 15 cm natural length
  const g = 9.8;
  const massKg = massGrams / 1000;
  const forceElastic = massKg * g; // At equilibrium F_đh = P = mg
  const deltaL = forceElastic / stiffnessK; // m
  const totalL = l0 + deltaL;

  const hookeSeries = useMemo(() => {
    const pts = [];
    const maxDeltaPlot = (0.8 * g) / stiffnessK;
    for (let i = 0; i <= 25; i++) {
      const dl = (i / 25) * Math.max(0.16, maxDeltaPlot);
      pts.push({ x: dl * 100, y: stiffnessK * dl }); // x in cm, y in N
    }
    return { pts, maxCm: Math.max(16, maxDeltaPlot * 100) };
  }, [stiffnessK]);

  // Build spring zigzag points from y=32 to yEnd
  const topY = 32;
  const naturalPxY = topY + 75;
  const stretchPx = Math.min(115, deltaL * 520);
  const bottomY = naturalPxY + stretchPx;

  const springPolyline = useMemo(() => {
    const coils = 9;
    const pts = [`165,${topY}`, `165,${topY + 10}`];
    const availH = bottomY - (topY + 20);
    for (let i = 0; i < coils; i++) {
      const yMid = topY + 12 + ((i + 0.5) / coils) * availH;
      const xOff = i % 2 === 0 ? -16 : 16;
      pts.push(`${165 + xOff},${yMid.toFixed(1)}`);
    }
    pts.push(`165,${(bottomY - 8).toFixed(1)}`, `165,${bottomY.toFixed(1)}`);
    return pts.join(' ');
  }, [bottomY]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              markSimulationExplored('bai-33-bien-dang-lo-xo');
              setMassGrams((m) => Math.min(800, m + 100));
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Treo thêm quả nặng (+100g)</span>
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-33-bien-dang-lo-xo');
              setMassGrams((m) => Math.max(0, m - 100));
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            <Minus className="w-3.5 h-3.5" />
            <span>Bớt quả nặng (−100g)</span>
          </button>
        </div>

        <button
          onClick={() => setShowVectors((s) => !s)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-cyan-500/40 text-blue-600 dark:text-cyan-300"
        >
          {showVectors ? '✓ Đang hiện vectơ F⃗_đh & P⃗' : 'Hiện vectơ lực'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Vertical Spring Apparatus */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          <svg viewBox="0 0 380 280" className="w-full h-auto">
            <rect x="0" y="0" width="380" height="280" fill="#0B1220" />
            {/* Support ceiling */}
            <rect x="115" y="22" width="100" height="10" rx="3" fill="#475569" />

            {/* Millimeter Ruler next to spring */}
            <rect x="64" y="32" width="26" height="225" rx="4" fill="#1E293B" stroke="#475569" />
            {Array.from({ length: 9 }).map((_, i) => {
              const py = 32 + i * 26;
              return (
                <g key={i}>
                  <line x1="80" y1={py} x2="90" y2={py} stroke="#22D3EE" />
                  <text x="76" y={py + 3} fill="#CBD5E1" fontSize="8.5" textAnchor="end" fontFamily="JetBrains Mono">
                    {i * 5}cm
                  </text>
                </g>
              );
            })}

            {/* Natural length l0 marker */}
            <line x1="95" y1={naturalPxY} x2="255" y2={naturalPxY} stroke="#10B981" strokeDasharray="4,3" />
            <text x="260" y={naturalPxY + 4} fill="#10B981" fontSize="10" fontFamily="JetBrains Mono">
              l₀ = 15,0 cm
            </text>

            {/* Stretched length l marker */}
            {massGrams > 0 && (
              <>
                <line x1="95" y1={bottomY} x2="255" y2={bottomY} stroke="#F59E0B" strokeDasharray="4,3" />
                <text x="260" y={bottomY + 4} fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono">
                  |Δl| = {(deltaL * 100).toFixed(1)} cm
                </text>
              </>
            )}

            {/* Spring Coils */}
            <polyline fill="none" stroke="#22D3EE" strokeWidth="2.8" strokeLinejoin="round" points={springPolyline} />

            {/* Hanging Mass Block */}
            {massGrams > 0 && (
              <g transform={`translate(165, ${bottomY})`}>
                <rect x="-22" y="0" width="44" height="30" rx="5" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
                <text x="0" y="19" fill="#FFF" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
                  {massGrams}g
                </text>

                {showVectors && (
                  <>
                    <VectorArrowSvg
                      x1={-28}
                      y1={0}
                      x2={-28}
                      y2={-Math.min(65, 16 + forceElastic * 6)}
                      color="#10B981"
                      label={`F⃗_đh=${forceElastic.toFixed(2)}N`}
                      labelOffset={{ dx: -22, dy: -4 }}
                    />
                    <VectorArrowSvg
                      x1={28}
                      y1={28}
                      x2={28}
                      y2={28 + Math.min(45, 14 + forceElastic * 5)}
                      color="#F43F5E"
                      label="P⃗"
                      labelOffset={{ dx: 14, dy: 4 }}
                    />
                  </>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Sliders & Hooke Linear Chart */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3.5">
            <ParameterSlider
              label="Tổng khối lượng quả nặng treo"
              symbol="m"
              value={massGrams}
              min={0}
              max={800}
              step={50}
              unit="g"
              onChange={(val) => {
                markSimulationExplored('bai-33-bien-dang-lo-xo');
                setMassGrams(val);
              }}
            />
            <ParameterSlider
              label="Độ cứng của lò xo"
              symbol="k"
              value={stiffnessK}
              min={25}
              max={120}
              step={5}
              unit="N/m"
              onChange={(val) => {
                markSimulationExplored('bai-33-bien-dang-lo-xo');
                setStiffnessK(val);
              }}
            />

            <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Chiều dài l</div>
                <div className="font-bold text-slate-800 dark:text-white">{(totalL * 100).toFixed(1)} cm</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Độ dãn |Δl|</div>
                <div className="font-bold text-amber-400">{deltaL.toFixed(3)} m</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">F_đh = k·|Δl|</div>
                <div className="font-bold text-emerald-400">{forceElastic.toFixed(2)} N</div>
              </div>
            </div>
          </div>

          <ScientificChart
            title="Đồ thị Lực đàn hồi F_đh (N) theo Độ biến dạng |Δl| (cm)"
            xLabel="|Δl| (cm)"
            yLabel="F_đh (N)"
            xMax={hookeSeries.maxCm}
            yMax={9}
            series={[{ label: `F_đh = ${stiffnessK}·|Δl|`, color: '#10B981', data: hookeSeries.pts }]}
            currentX={deltaL * 100}
            height={155}
          />
        </div>
      </div>

      <LiveExplanationBanner
        text={`Khi treo m = ${massGrams} g (${massKg.toFixed(
          2
        )} kg), ở vị trí cân bằng lực đàn hồi cân bằng trọng lượng: F_đh = P = ${forceElastic.toFixed(
          2
        )} N. Với độ cứng k = ${stiffnessK} N/m, lò xo dãn đoạn |Δl| = F_đh / k = ${(
          deltaL * 100
        ).toFixed(2)} cm.`}
        assumption="Biến dạng nằm trong giới hạn đàn hồi của lò xo; lấy g = 9,8 m/s²."
      />
    </div>
  );
};

// BÀI 34: KHỐI LƯỢNG RIÊNG. ÁP SUẤT CHẤT LỎNG
export const SimBai34ApSuatChatLong: React.FC = () => {
  const { markSimulationExplored } = useLab();
  const [mode, setMode] = useState<'tank' | 'utube'>('tank');
  const [depthH, setDepthH] = useState<number>(2.5); // m (0 to 5 m)
  const [densityRho, setDensityRho] = useState<number>(1000); // kg/m³
  const [rhoRightBranch, setRhoRightBranch] = useState<number>(800); // Dầu trong nhánh phải bình thông nhau
  const [p0Kpa, setP0Kpa] = useState<number>(101.3); // kPa

  const g = 9.8;
  const deltaP = densityRho * g * depthH; // Pa
  const totalP = p0Kpa * 1000 + deltaP; // Pa

  const pressureSeries = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 25; i++) {
      const hi = (i / 25) * 5.0;
      pts.push({ x: hi, y: p0Kpa + (densityRho * g * hi) / 1000 }); // kPa
    }
    return pts;
  }, [densityRho, p0Kpa]);

  // U-Tube calculations: left column height h1 = 2.0m of densityRho => balancing column height h2 of rhoRightBranch
  // rho1 * g * h1 = rho2 * g * h2 => h2 = h1 * (rho1 / rho2)
  const hLeft = 1.6;
  const hRight = (hLeft * densityRho) / rhoRightBranch;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => {
              markSimulationExplored('bai-34-ap-suat-chat-long');
              setMode('tank');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'tank'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Bình đo áp suất theo độ sâu h
          </button>
          <button
            onClick={() => {
              markSimulationExplored('bai-34-ap-suat-chat-long');
              setMode('utube');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'utube'
                ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Chế độ Bình thông nhau chữ U
          </button>
        </div>

        {/* Liquid density presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { name: 'Dầu (800)', rho: 800 },
            { name: 'Nước ngọt (1000)', rho: 1000 },
            { name: 'Nước biển (1030)', rho: 1030 },
            { name: 'Glycerin (1260)', rho: 1260 },
          ].map((liq) => (
            <button
              key={liq.name}
              onClick={() => {
                markSimulationExplored('bai-34-ap-suat-chat-long');
                setDensityRho(liq.rho);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                densityRho === liq.rho
                  ? 'border-cyan-400 bg-cyan-500/15 text-blue-700 dark:text-cyan-300 font-bold'
                  : 'border-slate-300 dark:border-slate-700 text-slate-500'
              }`}
            >
              {liq.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-950 p-4">
          {mode === 'tank' ? (
            <svg viewBox="0 0 400 275" className="w-full h-auto">
              <rect x="0" y="0" width="400" height="275" fill="#0B1220" />
              {/* Transparent Tank */}
              <rect x="65" y="34" width="165" height="216" rx="6" fill="none" stroke="#64748B" strokeWidth="2.5" />
              {/* Liquid volume from y=50 (h=0m) to y=248 (h=5m) */}
              <rect x="67" y="50" width="161" height="198" rx="4" fill="rgba(34,211,238,0.22)" />
              <line x1="67" y1="50" x2="228" y2="50" stroke="#22D3EE" strokeWidth="2" />
              <text x="148" y="43" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                Mặt thoáng (p₀ = {p0Kpa.toFixed(1)} kPa)
              </text>

              {/* 3 Side comparison nozzles / pressure arrows */}
              {[1.0, 2.5, 4.2].map((hm, idx) => {
                const py = 50 + (hm / 5.0) * 196;
                const jetLen = 22 + hm * 20;
                return (
                  <g key={idx}>
                    <VectorArrowSvg
                      x1={80}
                      y1={py}
                      x2={80 + 12 + hm * 9}
                      y2={py}
                      color="#38BDF8"
                    />
                    {/* Water jet arc outside right wall showing higher pressure deeper down */}
                    <path
                      d={`M 230 ${py} Q ${230 + jetLen * 0.6} ${py + 4} ${230 + jetLen} ${248}`}
                      fill="none"
                      stroke="rgba(34,211,238,0.55)"
                      strokeWidth="2.2"
                      strokeDasharray="3,2"
                    />
                  </g>
                );
              })}

              {/* Interactive Pressure Sensor Probe at depthH */}
              {(() => {
                const probeY = 50 + (depthH / 5.0) * 196;
                return (
                  <g>
                    <line x1="155" y1="18" x2="155" y2={probeY} stroke="#F59E0B" strokeWidth="2" />
                    <circle cx="155" cy={probeY} r="7.5" fill="#F59E0B" stroke="#0B1220" strokeWidth="2" />
                    <line x1="52" y1="50" x2="52" y2={probeY} stroke="#10B981" strokeWidth="1.6" />
                    <text x="46" y={(50 + probeY) / 2 + 4} fill="#10B981" fontSize="10" textAnchor="end" fontFamily="JetBrains Mono">
                      h={depthH.toFixed(1)}m
                    </text>
                  </g>
                );
              })()}

              {/* Digital Manometer Gauge */}
              <g transform="translate(252, 34)">
                <rect x="0" y="0" width="134" height="92" rx="10" fill="#111C33" stroke="#22D3EE" />
                <text x="67" y="19" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                  ÁP KẾ TẠI ĐỘ SÂU h
                </text>
                <text x="67" y="45" fill="#22D3EE" fontSize="16" fontWeight="800" textAnchor="middle" fontFamily="JetBrains Mono">
                  {(totalP / 1000).toFixed(2)} kPa
                </text>
                <text x="67" y="66" fill="#10B981" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
                  Δp = {(deltaP / 1000).toFixed(2)} kPa
                </text>
                <text x="67" y="82" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">
                  ρ = {densityRho} kg/m³
                </text>
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 400 275" className="w-full h-auto">
              <rect x="0" y="0" width="400" height="275" fill="#0B1220" />
              {/* U-Tube glass outline */}
              <path
                d="M 100 35 L 100 215 Q 100 242 130 242 L 260 242 Q 290 242 290 215 L 290 35"
                fill="none"
                stroke="#64748B"
                strokeWidth="38"
                strokeLinecap="butt"
              />
              <path
                d="M 100 35 L 100 215 Q 100 242 130 242 L 260 242 Q 290 242 290 215 L 290 35"
                fill="none"
                stroke="#0F172A"
                strokeWidth="32"
                strokeLinecap="butt"
              />

              {/* Base liquid (rho1) filling bottom + left branch up to hLeft */}
              {(() => {
                const refLineY = 195;
                const leftTopY = refLineY - hLeft * 55;
                const rightTopY = Math.max(42, refLineY - hRight * 55);
                return (
                  <g>
                    <path
                      d={`M 100 ${leftTopY} L 100 215 Q 100 242 130 242 L 260 242 Q 290 242 290 215 L 290 ${refLineY}`}
                      fill="none"
                      stroke="rgba(34,211,238,0.45)"
                      strokeWidth="30"
                    />
                    {/* Right branch liquid (rhoRightBranch) above reference interface */}
                    <line
                      x1="290"
                      y1={refLineY}
                      x2="290"
                      y2={rightTopY}
                      stroke={rhoRightBranch === densityRho ? 'rgba(34,211,238,0.45)' : 'rgba(245,158,11,0.55)'}
                      strokeWidth="30"
                    />
                    {/* Equal pressure reference plane */}
                    <line x1="60" y1={refLineY} x2="340" y2={refLineY} stroke="#10B981" strokeDasharray="4,3" />
                    <text x="200" y={refLineY - 6} fill="#10B981" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">
                      Mặt đẳng áp: p_A = p_B
                    </text>
                    <text x="100" y={leftTopY - 8} fill="#22D3EE" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
                      h₁={hLeft.toFixed(2)}m
                    </text>
                    <text x="290" y={rightTopY - 8} fill="#FBBF24" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
                      h₂={hRight.toFixed(2)}m
                    </text>
                  </g>
                );
              })()}
            </svg>
          )}
        </div>

        {/* Sliders & Linear Pressure Graph */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2E] p-4 space-y-3">
            {mode === 'tank' ? (
              <ParameterSlider
                label="Độ sâu điểm đo dưới mặt thoáng"
                symbol="h"
                value={depthH}
                min={0}
                max={5.0}
                step={0.2}
                unit="m"
                onChange={(val) => {
                  markSimulationExplored('bai-34-ap-suat-chat-long');
                  setDepthH(val);
                }}
              />
            ) : (
              <ParameterSlider
                label="Khối lượng riêng nhánh phải"
                symbol="ρ₂"
                value={rhoRightBranch}
                min={700}
                max={1400}
                step={50}
                unit="kg/m³"
                onChange={(val) => {
                  markSimulationExplored('bai-34-ap-suat-chat-long');
                  setRhoRightBranch(val);
                }}
              />
            )}

            <ParameterSlider
              label="Khối lượng riêng chất lỏng chính"
              symbol="ρ"
              value={densityRho}
              min={700}
              max={1500}
              step={20}
              unit="kg/m³"
              onChange={(val) => {
                markSimulationExplored('bai-34-ap-suat-chat-long');
                setDensityRho(val);
              }}
            />

            <ParameterSlider
              label="Áp suất khí quyển mặt thoáng"
              symbol="p₀"
              value={p0Kpa}
              min={80}
              max={110}
              step={0.5}
              unit="kPa"
              onChange={(val) => setP0Kpa(val)}
            />
          </div>

          <ScientificChart
            title="Đồ thị Áp suất tuyệt đối p = p₀ + ρgh (kPa) theo Độ sâu h (m)"
            xLabel="Độ sâu h (m)"
            yLabel="p (kPa)"
            xMax={5.0}
            yMin={75}
            yMax={185}
            series={[{ label: 'p(h)', color: '#22D3EE', data: pressureSeries }]}
            currentX={depthH}
            height={150}
          />
        </div>
      </div>

      <LiveExplanationBanner
        text={
          mode === 'tank'
            ? `Tại độ sâu h = ${depthH.toFixed(
                1
              )} m trong chất lỏng ρ = ${densityRho} kg/m³, áp suất cột chất lỏng Δp = ρgh = ${(
                deltaP / 1000
              ).toFixed(2)} kPa cộng với áp suất khí quyển p₀ cho áp suất toàn phần p = ${(
                totalP / 1000
              ).toFixed(2)} kPa.`
            : densityRho === rhoRightBranch
            ? `Khi hai nhánh bình thông nhau chứa cùng một chất lỏng (ρ₁ = ρ₂ = ${densityRho} kg/m³), mực mặt thoáng hai nhánh luôn ngang bằng nhau (${hLeft.toFixed(
                2
              )} m).`
            : `Hai chất lỏng không trộn lẫn cân bằng áp suất tại mặt phân cách: ρ₁gh₁ = ρ₂gh₂ ⇒ nhánh chất lỏng nhẹ hơn có cột cao hơn (h₂ = ${hRight.toFixed(
                2
              )} m so với h₁ = ${hLeft.toFixed(2)} m).`
        }
        assumption="Chất lỏng đứng yên, đồng chất và không chịu nén; lấy g = 9,8 m/s²."
      />
    </div>
  );
};
