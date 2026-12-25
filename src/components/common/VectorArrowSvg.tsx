import React from 'react';

interface VectorArrowSvgProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  label?: string;
  strokeWidth?: number;
  dashed?: boolean;
  labelOffset?: { dx: number; dy: number };
}

export const VectorArrowSvg: React.FC<VectorArrowSvgProps> = ({
  x1,
  y1,
  x2,
  y2,
  color = '#22D3EE',
  label,
  strokeWidth = 2.6,
  dashed = false,
  labelOffset = { dx: 0, dy: -10 },
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return null;

  const angle = Math.atan2(dy, dx);
  const headLen = Math.min(11, Math.max(6, len * 0.28));
  const p1x = x2 - headLen * Math.cos(angle - Math.PI / 6);
  const p1y = y2 - headLen * Math.sin(angle - Math.PI / 6);
  const p2x = x2 - headLen * Math.cos(angle + Math.PI / 6);
  const p2y = y2 - headLen * Math.sin(angle + Math.PI / 6);

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5,4' : undefined}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}`}
        fill={color}
      />
      {label && (
        <text
          x={x2 + labelOffset.dx}
          y={y2 + labelOffset.dy}
          fill={color}
          fontSize="12"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </g>
  );
};
