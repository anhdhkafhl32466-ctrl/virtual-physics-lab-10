import React from 'react';
import { motion } from 'framer-motion';

export const HeroLabArtwork: React.FC = () => {
  return (
    <div className="relative w-full aspect-[4/3] max-w-lg mx-auto rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0D182E] via-[#0B1220] to-[#122444] p-4 shadow-cyan-glow overflow-hidden">
      {/* Subtle coordinate grid */}
      <svg viewBox="0 0 420 315" className="w-full h-full">
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="trajGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 42}
            y1={0}
            x2={i * 42}
            y2={315}
            stroke="rgba(34,211,238,0.08)"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={i * 45}
            x2={420}
            y2={i * 45}
            stroke="rgba(34,211,238,0.08)"
            strokeWidth="1"
          />
        ))}

        <circle cx="215" cy="155" r="125" fill="url(#heroGlow)" />

        {/* 1. Circular Motion Orbit (Chapter VI) */}
        <circle
          cx="295"
          cy="115"
          r="62"
          fill="none"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeDasharray="5,5"
        />
        <circle cx="295" cy="115" r="4" fill="#22D3EE" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 295 115"
            to="-360 295 115"
            dur="7s"
            repeatCount="indefinite"
          />
          {/* Centripetal force arrow */}
          <line x1="357" y1="115" x2="313" y2="115" stroke="#F43F5E" strokeWidth="2.2" />
          <polygon points="309,115 316,111 316,119" fill="#F43F5E" />
          {/* Tangential velocity arrow */}
          <line x1="357" y1="115" x2="357" y2="75" stroke="#10B981" strokeWidth="2.2" />
          <polygon points="357,70 353,78 361,78" fill="#10B981" />
          {/* Orbiting body */}
          <circle cx="357" cy="115" r="8" fill="#22D3EE" />
        </g>
        <text x="295" y="193" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
          F_ht = mv²/r
        </text>

        {/* 2. Simple Pendulum (Chapter IV) */}
        <line x1="80" y1="32" x2="140" y2="32" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="110" cy="32" r="3.5" fill="#94A3B8" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-24 110 32; 24 110 32; -24 110 32"
            keyTimes="0; 0.5; 1"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
            dur="3.2s"
            repeatCount="indefinite"
          />
          <line x1="110" y1="32" x2="110" y2="138" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="110" cy="144" r="12" fill="#2563EB" stroke="#22D3EE" strokeWidth="2.5" />
        </g>
        <text x="110" y="188" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
          W = W_đ + W_t
        </text>

        {/* 3. Projectile Parabola & Vectors (Chapter II) */}
        <path
          d="M 42 215 Q 130 215 205 282"
          fill="none"
          stroke="url(#trajGrad)"
          strokeWidth="2.5"
          strokeDasharray="6,4"
        />
        <motion.circle
          r="7"
          fill="#F59E0B"
          animate={{
            cx: [42, 96, 150, 205],
            cy: [215, 224, 246, 282],
          }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'linear' }}
        />
        <line x1="42" y1="215" x2="90" y2="215" stroke="#22D3EE" strokeWidth="2" />
        <polygon points="94,215 87,211 87,219" fill="#22D3EE" />
        <text x="72" y="207" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
          v₀
        </text>

        {/* 4. Live Telemetry HUD Box */}
        <g transform="translate(232, 220)">
          <rect
            x="0"
            y="0"
            width="168"
            height="74"
            rx="12"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(34,211,238,0.35)"
          />
          <circle cx="16" cy="18" r="4" fill="#10B981" />
          <text x="27" y="21" fill="#E2E8F0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
            REAL-TIME ENGINE
          </text>
          <text x="14" y="41" fill="#22D3EE" fontSize="10.5" fontFamily="JetBrains Mono">
            g = 9.80 m/s²  |  SI
          </text>
          <text x="14" y="59" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            18 Mô phỏng • 7 Chương
          </text>
        </g>
      </svg>
    </div>
  );
};

export const ChapterArtwork: React.FC<{ chapterId: string }> = ({ chapterId }) => {
  switch (chapterId) {
    case 'chuong-1':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <rect x="14" y="34" width="152" height="26" rx="5" fill="#1E293B" stroke="#22D3EE" strokeWidth="1.5" />
          {Array.from({ length: 15 }).map((_, i) => (
            <line
              key={i}
              x1={24 + i * 9.5}
              y1={34}
              x2={24 + i * 9.5}
              y2={i % 5 === 0 ? 48 : 42}
              stroke="#22D3EE"
              strokeWidth={i % 5 === 0 ? 1.8 : 1}
            />
          ))}
          <line x1="34" y1="20" x2="119" y2="20" stroke="#10B981" strokeWidth="2.5" />
          <circle cx="34" cy="20" r="3.5" fill="#10B981" />
          <circle cx="119" cy="20" r="3.5" fill="#10B981" />
          <text x="76" y="15" fill="#22D3EE" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
            A = Ā ± ΔA
          </text>
        </svg>
      );
    case 'chuong-2':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <line x1="16" y1="68" x2="164" y2="68" stroke="#475569" strokeWidth="2" />
          <path d="M 24 22 Q 92 22 152 66" fill="none" stroke="#22D3EE" strokeWidth="2.2" strokeDasharray="4,3" />
          <circle cx="24" cy="22" r="5.5" fill="#2563EB" stroke="#22D3EE" strokeWidth="1.5" />
          <circle cx="92" cy="36" r="5.5" fill="#22D3EE" />
          <circle cx="152" cy="64" r="5.5" fill="#10B981" />
          <line x1="24" y1="22" x2="62" y2="22" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="66,22 60,19 60,25" fill="#F59E0B" />
        </svg>
      );
    case 'chuong-3':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <rect x="64" y="30" width="38" height="26" rx="6" fill="#2563EB" stroke="#22D3EE" strokeWidth="1.5" />
          <line x1="102" y1="43" x2="152" y2="43" stroke="#10B981" strokeWidth="2.5" />
          <polygon points="157,43 149,39 149,47" fill="#10B981" />
          <line x1="64" y1="43" x2="26" y2="43" stroke="#F43F5E" strokeWidth="2.5" />
          <polygon points="21,43 29,39 29,47" fill="#F43F5E" />
          <text x="142" y="33" fill="#10B981" fontSize="10" fontFamily="JetBrains Mono">F⃗</text>
          <text x="28" y="33" fill="#F43F5E" fontSize="10" fontFamily="JetBrains Mono">F⃗_ms</text>
        </svg>
      );
    case 'chuong-4':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <path d="M 35 18 Q 90 82 145 18" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="90" y1="8" x2="128" y2="46" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="128" cy="46" r="8" fill="#22D3EE" />
          <rect x="20" y="56" width="38" height="8" rx="4" fill="#10B981" />
          <rect x="20" y="68" width="54" height="8" rx="4" fill="#2563EB" />
        </svg>
      );
    case 'chuong-5':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <line x1="12" y1="64" x2="168" y2="64" stroke="#475569" strokeWidth="2" />
          <rect x="28" y="38" width="38" height="22" rx="5" fill="#2563EB" />
          <rect x="112" y="38" width="38" height="22" rx="5" fill="#0891B2" />
          <line x1="68" y1="49" x2="94" y2="49" stroke="#22D3EE" strokeWidth="2.4" />
          <polygon points="98,49 91,45 91,53" fill="#22D3EE" />
          <line x1="110" y1="49" x2="88" y2="49" stroke="#F59E0B" strokeWidth="2.4" />
          <polygon points="84,49 91,45 91,53" fill="#F59E0B" />
        </svg>
      );
    case 'chuong-6':
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          <circle cx="90" cy="42" r="29" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4,3" />
          <circle cx="90" cy="42" r="3.5" fill="#94A3B8" />
          <circle cx="119" cy="42" r="6.5" fill="#22D3EE" />
          <line x1="119" y1="42" x2="96" y2="42" stroke="#F43F5E" strokeWidth="2.2" />
          <polygon points="93,42 99,39 99,45" fill="#F43F5E" />
          <line x1="119" y1="42" x2="119" y2="17" stroke="#10B981" strokeWidth="2.2" />
          <polygon points="119,13 116,19 122,19" fill="#10B981" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 84" className="w-full h-20">
          {/* Spring + Fluid container */}
          <polyline
            points="45,10 45,18 37,23 53,29 37,35 53,41 37,47 45,52 45,58"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2.2"
          />
          <rect x="36" y="58" width="18" height="14" rx="3" fill="#2563EB" />
          <rect x="104" y="18" width="48" height="54" rx="5" fill="none" stroke="#64748B" strokeWidth="2" />
          <rect x="106" y="34" width="44" height="36" rx="3" fill="rgba(34,211,238,0.28)" />
          <circle cx="128" cy="58" r="4" fill="#F59E0B" />
        </svg>
      );
  }
};
