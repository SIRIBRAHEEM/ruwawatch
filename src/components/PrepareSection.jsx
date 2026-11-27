import React from 'react';
import { Backpack, PhoneCall, Check } from 'lucide-react';
import { CHECKLIST_ITEMS, checklistProgress, EMERGENCY_CONTACTS, PHASE_GUIDANCE } from '../lib/checklist.js';

export default function PrepareSection({ doneIds, onToggle }) {
  const progress = checklistProgress(doneIds);

  return (
    <section className="rise-in grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="rounded-3xl border border-sanddark bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-river-900">
            <Backpack size={20} className="text-river-700" /> Your flood go-bag
          </h2>
          <span className="rounded-full bg-river-50 px-3 py-1 font-mono text-sm font-semibold text-river-800">
            {progress.done} of {progress.total} ready
          </span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-river-50">
          <div className="h-full rounded-full bg-aqua transition-all duration-500" style={{ width: `${progress.pct}%` }} />
        </div>
        <p className="mt-2 text-sm font-medium text-ink/60">
          Tick each item as you pack it. Your progress is saved on this device.
          {progress.pct === 100 && <span className="font-bold text-river-800"> Your go-bag is complete. Well done.</span>}
        </p>

        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {CHECKLIST_ITEMS.map((item) => {
            const done = doneIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onToggle(item.id)}
                  aria-pressed={done}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                    done ? 'border-aqua/60 bg-aqua/10' : 'border-sand bg-sand/30 hover:border-river-200 hover:bg-river-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${
                      done ? 'border-aqua bg-aqua text-white' : 'border-river-300 bg-white text-transparent'
                    }`}
                  >
                    <Check size={15} strokeWidth={3.5} />
                  </span>
                  <span>
                    <span className={`block font-display text-sm font-bold ${done ? 'text-river-900 line-through decoration-aqua/60' : 'text-ink'}`}>
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium leading-snug text-ink/55">{item.hint}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-5">
        <div className="rounded-3xl bg-river-950 p-5 text-white shadow-card sm:p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <PhoneCall size={18} className="text-aqua" /> Emergency contacts
          </h3>
          <ul className="mt-3 space-y-3">
            {EMERGENCY_CONTACTS.map((c) => (
              <li key={c.name} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                <p className="text-sm font-bold">{c.name}</p>
                <p className="font-mono text-base font-semibold text-aqua">{c.number}</p>
                <p className="text-xs font-medium text-white/60">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>

        {PHASE_GUIDANCE.map((phase) => (
          <div key={phase.phase} className="rounded-3xl border border-sanddark bg-white p-5 shadow-card">
            <h3 className="font-display text-lg font-bold text-river-900">{phase.phase}</h3>
            <ul className="mt-2 space-y-2">
              {phase.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm font-medium leading-snug text-ink/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-river-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
