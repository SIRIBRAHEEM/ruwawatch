import React from 'react';
import { STATUS_META } from '../lib/alerts.js';

const STYLES = {
  normal: 'bg-aqua/15 text-river-800 border-aqua/40',
  watch: 'bg-amberalert/15 text-[#8a5a12] border-amberalert/50',
  warning: 'bg-[#e8734a]/15 text-[#9c3a1a] border-[#e8734a]/50',
  danger: 'bg-danger/15 text-[#8f211d] border-danger/50',
};

const DOTS = {
  normal: 'bg-aqua',
  watch: 'bg-amberalert',
  warning: 'bg-[#e8734a]',
  danger: 'bg-danger',
};

export default function StatusPill({ status, size = 'sm' }) {
  const meta = STATUS_META[status];
  const pad = size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-xs';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-bold ${pad} ${STYLES[status]}`}
    >
      <span className={`h-2 w-2 rounded-full ${DOTS[status]} ${status === 'danger' ? 'live-dot' : ''}`} />
      {meta.label}
    </span>
  );
}

export function statusColor(status) {
  switch (status) {
    case 'danger':
      return '#d64541';
    case 'warning':
      return '#e8734a';
    case 'watch':
      return '#e8a33d';
    default:
      return '#1fb6a6';
  }
}
