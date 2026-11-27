import React from 'react';

// Small SVG line chart for gauge history. Points are levels in metres.
export default function Sparkline({ points, color = '#1c6a73', width = 120, height = 36, dangerY = null, min, max }) {
  if (!points || points.length < 2) return null;
  const lo = min !== undefined ? min : Math.min(...points);
  const hi = max !== undefined ? max : Math.max(...points);
  const span = hi - lo || 1;
  const pad = 3;
  const innerW = width - pad * 2;
  const innerH = height - pad * 2;

  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * innerW;
    const y = pad + innerH - ((p - lo) / span) * innerH;
    return [x, y];
  });
  const line = coords.map((c) => c.join(',')).join(' ');
  const area = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`;
  const last = coords[coords.length - 1];

  let dangerLineY = null;
  if (dangerY !== null && dangerY >= lo && dangerY <= hi) {
    dangerLineY = pad + innerH - ((dangerY - lo) / span) * innerH;
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden="true">
      <polygon points={area} fill={color} opacity="0.14" />
      {dangerLineY !== null && (
        <line x1={pad} x2={width - pad} y1={dangerLineY} y2={dangerLineY} stroke="#d64541" strokeWidth="1" strokeDasharray="3 2" opacity="0.8" />
      )}
      <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="3" fill={color} stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}
