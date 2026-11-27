import React from 'react';
import { TrendingUp, TrendingDown, Minus, Bell, BellRing, MapPin } from 'lucide-react';
import StatusPill, { statusColor } from './StatusPill.jsx';
import Sparkline from './Sparkline.jsx';
import { formatLevel, pctToDanger } from '../lib/alerts.js';

function TrendIcon({ trend }) {
  if (trend === 'rising') return <TrendingUp size={15} className="text-danger" aria-label="rising" />;
  if (trend === 'falling') return <TrendingDown size={15} className="text-river-600" aria-label="falling" />;
  return <Minus size={15} className="text-ink/40" aria-label="steady" />;
}

export default function GaugeCard({ gauge, level, history, status, trend, watched, onToggleWatch, onOpen }) {
  const pct = pctToDanger(level, gauge);
  const color = statusColor(status);
  const toDanger = Math.max(0, gauge.dangerAt - level);

  return (
    <article className="rise-in rounded-2xl border border-sanddark bg-white shadow-card transition-shadow hover:shadow-lift">
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold leading-tight text-river-900">{gauge.river}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-ink/55">
              <MapPin size={12} /> {gauge.station}, {gauge.state} State
            </p>
          </div>
          <StatusPill status={status} />
        </div>

        <button type="button" onClick={onOpen} className="mt-3 block w-full text-left" aria-label={`Open details for ${gauge.river} at ${gauge.station}`}>
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap font-mono text-3xl font-semibold tracking-tight text-ink">{formatLevel(level)}</span>
                <TrendIcon trend={trend} />
              </div>
              <p className="mt-1 text-xs font-medium text-ink/55">
                Danger level {gauge.dangerAt.toFixed(1)} m
                {status !== 'danger' && <> · {toDanger.toFixed(2)} m to go</>}
              </p>
            </div>
            <Sparkline
              points={history}
              color={color}
              width={110}
              height={38}
              dangerY={gauge.dangerAt}
              min={gauge.baseLevel - 1.2}
              max={gauge.dangerAt + 0.9}
            />
          </div>

          {/* Level bar styled like a physical gauge ruler */}
          <div className="relative mt-3 h-3 overflow-hidden rounded-full bg-river-50">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, backgroundColor: color }}
            />
            <div className="gauge-ticks absolute inset-0" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-ink/45">
            <span>{(gauge.baseLevel - 1.2).toFixed(1)}</span>
            <span>watch {gauge.watchAt.toFixed(1)}</span>
            <span>warning {gauge.warningAt.toFixed(1)}</span>
            <span className="font-semibold text-danger">danger {gauge.dangerAt.toFixed(1)}</span>
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between border-t border-sand px-4 py-2.5">
        <span className="text-xs font-semibold text-ink/60">{gauge.community}</span>
        <button
          type="button"
          onClick={onToggleWatch}
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
            watched ? 'bg-river-700 text-white' : 'bg-river-50 text-river-800 hover:bg-river-100'
          }`}
          aria-pressed={watched}
        >
          {watched ? <BellRing size={13} /> : <Bell size={13} />}
          {watched ? 'Watching' : 'Watch river'}
        </button>
      </div>
    </article>
  );
}
