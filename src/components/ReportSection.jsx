import React, { useState } from 'react';
import { Megaphone, Send, CheckCircle2 } from 'lucide-react';
import { REPORT_TYPES, validateReport, makeReport, typeMeta, timeAgo } from '../lib/reports.js';

const SEVERITY_STYLES = {
  high: 'bg-danger/10 text-[#8f211d] border-danger/40',
  medium: 'bg-amberalert/15 text-[#8a5a12] border-amberalert/50',
  low: 'bg-river-50 text-river-800 border-river-200',
};

export default function ReportSection({ reports, onAdd }) {
  const [form, setForm] = useState({ community: '', type: 'rising-water', details: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const res = validateReport(form);
    setErrors(res.errors);
    if (!res.ok) return;
    onAdd(makeReport(form));
    setForm({ community: '', type: 'rising-water', details: '' });
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <section className="rise-in grid gap-5 lg:grid-cols-[380px_1fr]">
      <form onSubmit={submit} className="rounded-3xl border border-sanddark bg-white p-5 shadow-card sm:p-6" noValidate>
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-river-900">
          <Megaphone size={20} className="text-river-700" /> Report what you see
        </h2>
        <p className="mt-1 text-sm font-medium text-ink/65">
          Community reports help neighbours act early. Reports stay on this device in the demo.
        </p>

        <label className="mt-4 block">
          <span className="text-sm font-bold text-ink">Your community or area</span>
          <input
            type="text"
            value={form.community}
            onChange={(e) => setForm((f) => ({ ...f, community: e.target.value }))}
            placeholder="e.g. Ganaja, Lokoja"
            className="mt-1 w-full rounded-xl border border-sanddark bg-sand/40 px-3 py-2.5 text-sm font-medium placeholder:text-ink/35"
          />
          {errors.community && <span className="mt-1 block text-xs font-bold text-danger">{errors.community}</span>}
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-bold text-ink">What is happening?</span>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-sanddark bg-sand/40 px-3 py-2.5 text-sm font-medium"
          >
            {REPORT_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
          {errors.type && <span className="mt-1 block text-xs font-bold text-danger">{errors.type}</span>}
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-bold text-ink">Short detail</span>
          <textarea
            value={form.details}
            onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
            placeholder="e.g. Water has covered the footpath near the primary school."
            rows={3}
            className="mt-1 w-full resize-none rounded-xl border border-sanddark bg-sand/40 px-3 py-2.5 text-sm font-medium placeholder:text-ink/35"
          />
          {errors.details && <span className="mt-1 block text-xs font-bold text-danger">{errors.details}</span>}
        </label>

        <button
          type="submit"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-river-700 px-4 py-3 font-display text-base font-bold text-white transition-colors hover:bg-river-800"
        >
          <Send size={16} /> Send report
        </button>
        {sent && (
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-aqua/15 px-3 py-2 text-sm font-bold text-river-800">
            <CheckCircle2 size={16} /> Report added to the feed. Thank you.
          </p>
        )}
      </form>

      <div className="rounded-3xl border border-sanddark bg-white p-5 shadow-card sm:p-6">
        <h3 className="font-display text-xl font-bold text-river-900">Latest community reports</h3>
        <div className="feed-scroll mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1">
          {reports.map((r) => (
            <article key={r.id} className="rounded-2xl border border-sand bg-sand/30 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${SEVERITY_STYLES[r.severity]}`}>
                  {typeMeta(r.type).label}
                </span>
                <span className="text-sm font-bold text-ink">{r.community}</span>
                <span className="ml-auto text-xs font-semibold text-ink/45">{timeAgo(r.at)}</span>
                {r.mine && <span className="rounded-full bg-river-700 px-2 py-0.5 text-[11px] font-bold text-white">You</span>}
              </div>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/80">{r.details}</p>
            </article>
          ))}
          {reports.length === 0 && (
            <p className="py-8 text-center text-sm font-medium text-ink/50">No reports yet. Be the first to report.</p>
          )}
        </div>
      </div>
    </section>
  );
}
