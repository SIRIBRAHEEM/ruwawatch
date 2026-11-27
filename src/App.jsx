import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Waves, Activity, Home, Megaphone, Backpack, BookOpen, Siren, X, CloudRainWind } from 'lucide-react';
import { GAUGES } from './lib/rivers.js';
import { levelStatus, nextLevel, seedHistory, trendOf, statusRank, STATUS_META } from './lib/alerts.js';
import { SEED_REPORTS } from './lib/reports.js';
import { load, save } from './lib/storage.js';
import GaugeCard from './components/GaugeCard.jsx';
import GaugeDetail from './components/GaugeDetail.jsx';
import RiskChecker from './components/RiskChecker.jsx';
import ReportSection from './components/ReportSection.jsx';
import PrepareSection from './components/PrepareSection.jsx';
import LearnSection from './components/LearnSection.jsx';
import StatusPill from './components/StatusPill.jsx';

const TABS = [
  { id: 'watch', label: 'River Watch', icon: Activity },
  { id: 'risk', label: 'Risk Check', icon: Home },
  { id: 'reports', label: 'Reports', icon: Megaphone },
  { id: 'prepare', label: 'Prepare', icon: Backpack },
  { id: 'learn', label: 'Learn', icon: BookOpen },
];

function initialGauges() {
  const state = {};
  for (const g of GAUGES) {
    const history = seedHistory(g);
    state[g.id] = { level: history[history.length - 1], history };
  }
  return state;
}

export default function App() {
  const [tab, setTab] = useState('watch');
  const [gauges, setGauges] = useState(initialGauges);
  const [watched, setWatched] = useState(() => load('watched', ['niger-lokoja']));
  const [reports, setReports] = useState(() => load('reports', SEED_REPORTS));
  const [doneIds, setDoneIds] = useState(() => load('checklist', []));
  const [openGauge, setOpenGauge] = useState(null);
  const [alert, setAlert] = useState(null);
  const [rainEvent, setRainEvent] = useState(false);
  const [clock, setClock] = useState(new Date());
  const prevStatus = useRef({});

  // Clock
  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Live simulated feed: levels drift every 3 seconds.
  useEffect(() => {
    const t = setInterval(() => {
      setGauges((prev) => {
        const next = {};
        for (const g of GAUGES) {
          const cur = prev[g.id];
          const boost = rainEvent ? 0.06 + Math.random() * 0.05 : 0;
          const level = nextLevel(cur.level, g, Math.random, boost);
          const history = [...cur.history.slice(-23), level];
          next[g.id] = { level, history };
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(t);
  }, [rainEvent]);

  // Rain events come and go.
  useEffect(() => {
    const t = setInterval(() => {
      setRainEvent((r) => (Math.random() < 0.18 ? !r : r));
    }, 20000);
    return () => clearInterval(t);
  }, []);

  // Persist user data.
  useEffect(() => save('watched', watched), [watched]);
  useEffect(() => save('reports', reports), [reports]);
  useEffect(() => save('checklist', doneIds), [doneIds]);

  const gaugeViews = useMemo(
    () =>
      GAUGES.map((g) => {
        const s = gauges[g.id];
        return {
          gauge: g,
          level: s.level,
          history: s.history,
          status: levelStatus(s.level, g),
          trend: trendOf(s.history),
        };
      }),
    [gauges],
  );

  const worstStatus = useMemo(() => {
    let worst = 'normal';
    for (const v of gaugeViews) {
      if (statusRank(v.status) > statusRank(worst)) worst = v.status;
    }
    return worst;
  }, [gaugeViews]);

  const alertCount = gaugeViews.filter((v) => v.status === 'warning' || v.status === 'danger').length;

  // Raise a banner when a watched river gets worse.
  useEffect(() => {
    for (const v of gaugeViews) {
      const prev = prevStatus.current[v.gauge.id];
      if (prev && statusRank(v.status) > statusRank(prev) && watched.includes(v.gauge.id)) {
        setAlert({
          gauge: v.gauge,
          status: v.status,
          level: v.level,
          at: new Date(),
        });
      }
      prevStatus.current[v.gauge.id] = v.status;
    }
  }, [gaugeViews, watched]);

  const openView = openGauge ? gaugeViews.find((v) => v.gauge.id === openGauge) : null;

  function toggleWatch(id) {
    setWatched((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }

  function toggleChecklist(id) {
    setDoneIds((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  }

  function addReport(report) {
    setReports((r) => [report, ...r]);
  }

  const timeText = clock.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-river-950 text-white">
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua text-river-950">
                <Waves size={26} strokeWidth={2.4} />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">
                  Ruwa<span className="text-aqua">Watch</span>
                </h1>
                <p className="mt-1 text-xs font-semibold text-white/65 sm:text-sm">
                  Flood early warning for Nigerian riverine communities
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="font-mono text-lg font-semibold leading-none">{timeText}</p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-white/50">Nigeria time</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="live-dot h-2.5 w-2.5 rounded-full bg-aqua" />
                <span className="text-xs font-bold">Live feed</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 pb-4 text-sm">
            <span className="font-semibold text-white/70">Overall river status:</span>
            <StatusPill status={worstStatus} />
            <span className="font-medium text-white/60">
              {alertCount === 0
                ? 'No station at warning or danger right now.'
                : `${alertCount} station${alertCount === 1 ? '' : 's'} at warning or danger.`}
            </span>
            {rainEvent && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/20 px-2.5 py-1 text-xs font-bold text-aqua">
                <CloudRainWind size={13} /> Heavy rain upstream
              </span>
            )}
          </div>

          {/* Tabs */}
          <nav className="flex gap-1 overflow-x-auto pb-0" aria-label="Main sections">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-t-2xl px-4 py-2.5 font-display text-sm font-bold transition-colors sm:text-base ${
                    active ? 'bg-[#f6ecd9] text-river-900' : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={16} />
                  {t.label}
                  {t.id === 'reports' && reports.some((r) => r.mine) && (
                    <span className="h-2 w-2 rounded-full bg-aqua" aria-label="You have reports" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Alert banner */}
      {alert && (
        <div className="alert-in sticky top-0 z-30 bg-danger text-white shadow-lift" role="alert">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <Siren size={22} className="shrink-0" />
            <p className="text-sm font-bold leading-snug sm:text-base">
              {alert.gauge.river} at {alert.gauge.station} is now {STATUS_META[alert.status].label} at{' '}
              {alert.level.toFixed(2)} m. {STATUS_META[alert.status].advice}
            </p>
            <button
              type="button"
              onClick={() => {
                setTab('watch');
                setOpenGauge(alert.gauge.id);
              }}
              className="ml-auto shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-danger"
            >
              View
            </button>
            <button type="button" onClick={() => setAlert(null)} className="shrink-0 rounded-full bg-white/20 p-1.5" aria-label="Dismiss alert">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {tab === 'watch' && (
          <>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-river-900">River stations</h2>
                <p className="text-sm font-medium text-ink/60">
                  Eight gauges on Nigeria&apos;s major rivers. Tap a card for detail. Watch a river to get
                  alert banners here.
                </p>
              </div>
              <p className="text-xs font-semibold text-ink/50">Demo feed: readings are simulated on your device.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {gaugeViews.map((v) => (
                <GaugeCard
                  key={v.gauge.id}
                  gauge={v.gauge}
                  level={v.level}
                  history={v.history}
                  status={v.status}
                  trend={v.trend}
                  watched={watched.includes(v.gauge.id)}
                  onToggleWatch={() => toggleWatch(v.gauge.id)}
                  onOpen={() => setOpenGauge(v.gauge.id)}
                />
              ))}
            </div>
          </>
        )}

        {tab === 'risk' && <RiskChecker />}
        {tab === 'reports' && <ReportSection reports={reports} onAdd={addReport} />}
        {tab === 'prepare' && <PrepareSection doneIds={doneIds} onToggle={toggleChecklist} />}
        {tab === 'learn' && <LearnSection />}
      </main>

      <footer className="border-t border-sanddark bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm font-medium text-ink/60 sm:px-6">
          <p>
            <span className="font-display font-bold text-river-900">RuwaWatch</span> · SDG 13 Climate Action ·
            GNEC Hackathon 2027 Winter
          </p>
          <p>Built by Ibrahim Yahaya, Bida, Niger State, Nigeria.</p>
        </div>
      </footer>

      {openView && (
        <GaugeDetail
          gauge={openView.gauge}
          level={openView.level}
          history={openView.history}
          status={openView.status}
          onClose={() => setOpenGauge(null)}
        />
      )}
    </div>
  );
}
