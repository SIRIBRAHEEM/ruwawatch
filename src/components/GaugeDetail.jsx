import React from 'react';
import { X, ShieldAlert, Info } from 'lucide-react';
import StatusPill, { statusColor } from './StatusPill.jsx';
import Sparkline from './Sparkline.jsx';
import { formatLevel, STATUS_META } from '../lib/alerts.js';

export default function GaugeDetail({ gauge, level, history, status, onClose }) {
  if (!gauge) return null;
  const color = statusColor(status);
  const min = gauge.baseLevel - 1.2;
  const max = gauge.dangerAt + 0.9;

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-river-950/60 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`${gauge.river} at ${gauge.station}`}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:rounded-3xl">
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-sand bg-white px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-river-900">
              {gauge.river} at {gauge.station}
            </h2>
            <p className="text-sm font-medium text-ink/60">
              {gauge.state} State · serving {gauge.community}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full bg-river-50 p-2 text-river-800 hover:bg-river-100" aria-label="Close details">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-4xl font-semibold text-ink">{formatLevel(level)}</span>
            <StatusPill status={status} size="lg" />
            <span className="text-sm font-medium text-ink/60">updated just now</span>
          </div>

          <div className="mt-4 rounded-2xl border border-sand bg-sand/40 p-4">
            <Sparkline points={history} color={color} width={560} height={140} dangerY={gauge.dangerAt} min={min} max={max} />
            <div className="mt-2 flex justify-between font-mono text-[11px] text-ink/50">
              <span>last 24 readings</span>
              <span className="text-danger">dashed line = danger level {gauge.dangerAt.toFixed(1)} m</span>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-river-50 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-river-700">Watch from</p>
              <p className="font-mono text-lg font-semibold">{gauge.watchAt.toFixed(1)} m</p>
            </div>
            <div className="rounded-xl bg-[#e8734a]/10 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-[#9c3a1a]">Warning from</p>
              <p className="font-mono text-lg font-semibold">{gauge.warningAt.toFixed(1)} m</p>
            </div>
            <div className="rounded-xl bg-danger/10 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-[#8f211d]">Danger from</p>
              <p className="font-mono text-lg font-semibold">{gauge.dangerAt.toFixed(1)} m</p>
            </div>
          </div>

          <div className="mt-4 flex gap-3 rounded-2xl border border-amberalert/50 bg-amberalert/10 p-4">
            <ShieldAlert size={20} className="mt-0.5 shrink-0 text-[#8a5a12]" />
            <div>
              <p className="font-display font-bold text-ink">What to do now</p>
              <p className="mt-0.5 text-sm font-medium text-ink/75">{STATUS_META[status].advice}</p>
            </div>
          </div>

          <div className="mt-4 flex gap-3 rounded-2xl bg-river-50 p-4">
            <Info size={20} className="mt-0.5 shrink-0 text-river-700" />
            <div>
              <p className="font-display font-bold text-ink">About this station</p>
              <p className="mt-0.5 text-sm font-medium text-ink/75">{gauge.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
