import React, { useMemo, useState } from 'react';
import { Home, Ruler, Layers, Droplets, History, ClipboardCheck } from 'lucide-react';
import { computeRiskScore, riskBand, BAND_META, recommendationsFor } from '../lib/risk.js';

const QUESTIONS = [
  {
    key: 'distance',
    icon: Ruler,
    label: 'How far is your home from the nearest river or stream?',
    options: [
      { value: 'under100', label: 'Under 100 metres' },
      { value: '100to500', label: '100 to 500 metres' },
      { value: '500to1000', label: '500 metres to 1 km' },
      { value: 'over1000', label: 'More than 1 km' },
    ],
  },
  {
    key: 'elevation',
    icon: Layers,
    label: 'Is your home on low ground compared to the river bank?',
    options: [
      { value: 'below', label: 'Below the bank, in a dip' },
      { value: 'same', label: 'About the same level' },
      { value: 'above', label: 'Clearly higher ground' },
    ],
  },
  {
    key: 'housing',
    icon: Home,
    label: 'What is your house built with?',
    options: [
      { value: 'mud', label: 'Mud or clay walls' },
      { value: 'block', label: 'Cement block, ground floor' },
      { value: 'raised', label: 'Raised floor or upstairs flat' },
    ],
  },
  {
    key: 'drainage',
    icon: Droplets,
    label: 'How are the drains on your street?',
    options: [
      { value: 'blocked', label: 'Blocked with refuse' },
      { value: 'poor', label: 'Poor, water stays after rain' },
      { value: 'good', label: 'Clear, water flows away' },
    ],
  },
  {
    key: 'history',
    icon: History,
    label: 'Has your area flooded before?',
    options: [
      { value: 'often', label: 'Yes, more than once' },
      { value: 'once', label: 'Yes, once' },
      { value: 'never', label: 'Never' },
    ],
  },
];

const BAND_COLORS = {
  'very-high': '#d64541',
  high: '#e8734a',
  moderate: '#e8a33d',
  low: '#1fb6a6',
};

function ScoreDial({ score, color }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const filled = (score / 100) * c;
  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 128 128" className="h-32 w-32 -rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="#eef7f7" strokeWidth="12" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${c - filled}`}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-3xl font-semibold text-white">{score}</span>
        <span className="text-[11px] font-bold uppercase tracking-wide text-white/50">of 100</span>
      </div>
    </div>
  );
}

export default function RiskChecker() {
  const [answers, setAnswers] = useState({
    distance: '100to500',
    elevation: 'same',
    housing: 'block',
    drainage: 'poor',
    history: 'once',
  });

  const score = useMemo(() => computeRiskScore(answers), [answers]);
  const band = riskBand(score);
  const meta = BAND_META[band];
  const recs = useMemo(() => recommendationsFor(answers, score), [answers, score]);

  return (
    <section className="rise-in rounded-3xl border border-sanddark bg-white shadow-card">
      <div className="border-b border-sand px-5 py-4 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-river-900">Check your home flood risk</h2>
        <p className="mt-1 max-w-2xl text-sm font-medium text-ink/65">
          Answer five simple questions. No instruments needed. The score updates as you answer, and the
          advice below is matched to your answers.
        </p>
      </div>

      <div className="grid gap-6 px-5 py-5 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {QUESTIONS.map((q) => {
            const Icon = q.icon;
            return (
              <fieldset key={q.key}>
                <legend className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <Icon size={17} className="text-river-700" /> {q.label}
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const active = answers[q.key] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAnswers((a) => ({ ...a, [q.key]: opt.value }))}
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-sm font-bold transition-colors ${
                          active
                            ? 'border-river-700 bg-river-700 text-white'
                            : 'border-sanddark bg-sand/50 text-ink/75 hover:border-river-300 hover:bg-river-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>

        <aside className="rounded-2xl bg-river-950 p-5 text-white">
          <div className="flex items-center gap-4">
            <ScoreDial score={score} color={BAND_COLORS[band]} />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-aqua">Your risk score</p>
              <p className="font-display text-2xl font-bold leading-tight">{meta.label}</p>
            </div>
          </div>
          <p className="mt-3 text-sm font-medium leading-relaxed text-white/80">{meta.summary}</p>
          <div className="mt-4 border-t border-white/15 pt-4">
            <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-aqua">
              <ClipboardCheck size={16} /> Do these first
            </p>
            <ul className="mt-2 space-y-2">
              {recs.map((r) => (
                <li key={r} className="flex gap-2 text-sm font-medium leading-snug text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
