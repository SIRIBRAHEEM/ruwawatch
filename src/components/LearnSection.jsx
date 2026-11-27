import React from 'react';
import { Globe2, CloudRain, Users, TrendingUp } from 'lucide-react';

const FACTS = [
  {
    icon: CloudRain,
    title: '2022 floods',
    body: 'Nigeria saw its worst flooding in a decade in 2022. More than 600 people died and over 1.4 million were displaced, mostly in riverine states like Kogi, Bayelsa, Anambra and Benue.',
  },
  {
    icon: Users,
    title: 'Who is at risk',
    body: 'Over 20 million Nigerians live in flood prone areas along the Niger, Benue and coastal rivers. Many rely on farming and fishing, so floods also destroy income and food supply.',
  },
  {
    icon: TrendingUp,
    title: 'Climate change is raising the risk',
    body: 'Heavier rainfall, rising sea levels and dam releases now combine in the same season. Events that used to happen once in 20 years are happening far more often.',
  },
  {
    icon: Globe2,
    title: 'Why early warning works',
    body: 'The UN estimates that 24 hours of warning can cut flood damage by about 30 percent. A warning that reaches people early, in a form they trust, saves lives and property.',
  },
];

export default function LearnSection() {
  return (
    <section className="rise-in space-y-5">
      <div className="rounded-3xl bg-river-950 p-6 text-white shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-aqua">SDG 13 · Climate Action</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
          Floods are a climate problem. Warning people early is a climate solution.
        </h2>
        <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-white/80">
          SDG 13 calls for urgent action to combat climate change and its impacts. Target 13.1 is about
          strengthening resilience and adaptive capacity to climate related hazards. RuwaWatch works on
          exactly that: it turns river data and community reports into warnings people can act on, and it
          helps households prepare before the water comes.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {['Target 13.1 Resilience', 'Target 13.3 Awareness', 'Sendai Framework Priority 4'].map((tag) => (
            <span key={tag} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FACTS.map((f) => {
          const Icon = f.icon;
          return (
            <article key={f.title} className="rounded-3xl border border-sanddark bg-white p-5 shadow-card sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-river-50 text-river-700">
                <Icon size={22} />
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-river-900">{f.title}</h3>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/70">{f.body}</p>
            </article>
          );
        })}
      </div>

      <div className="rounded-3xl border border-sanddark bg-white p-5 shadow-card sm:p-6">
        <h3 className="font-display text-xl font-bold text-river-900">How RuwaWatch helps</h3>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            {
              step: '1',
              title: 'Watch the river',
              body: 'Live levels for eight major stations, with clear watch, warning and danger bands anyone can read.',
            },
            {
              step: '2',
              title: 'Know your risk',
              body: 'A five question home risk check that gives a score and specific steps for your household.',
            },
            {
              step: '3',
              title: 'Prepare together',
              body: 'Community reports, a go-bag checklist and emergency contacts, so nobody faces the water unprepared.',
            },
          ].map((s) => (
            <li key={s.step} className="rounded-2xl bg-sand/50 p-4">
              <span className="font-display text-3xl font-extrabold text-river-300">{s.step}</span>
              <p className="mt-1 font-display font-bold text-ink">{s.title}</p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm font-medium text-ink/60">
          Sources: NEMA 2022 flood reports, NIHSA annual flood outlook, NiMet seasonal forecasts, UNDRR
          Sendai Framework. River readings in this demo are simulated so the app works offline; the
          thresholds and guidance follow Nigerian practice.
        </p>
      </div>
    </section>
  );
}
