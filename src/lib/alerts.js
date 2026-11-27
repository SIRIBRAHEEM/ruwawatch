// Alert status logic and the simulated live feed for river levels.

export const STATUS_ORDER = ['normal', 'watch', 'warning', 'danger'];

export const STATUS_META = {
  normal: {
    label: 'Normal',
    advice: 'River is within its banks. No action needed.',
  },
  watch: {
    label: 'Watch',
    advice: 'Water is rising. Check your go-bag and follow updates.',
  },
  warning: {
    label: 'Warning',
    advice: 'Flooding is likely in low lying areas. Move valuables up and be ready to leave.',
  },
  danger: {
    label: 'Danger',
    advice: 'Flooding is happening or imminent. Move to high ground now.',
  },
};

export function levelStatus(level, gauge) {
  if (level >= gauge.dangerAt) return 'danger';
  if (level >= gauge.warningAt) return 'warning';
  if (level >= gauge.watchAt) return 'watch';
  return 'normal';
}

export function statusRank(status) {
  return STATUS_ORDER.indexOf(status);
}

// One simulation step: gentle random walk with a slight pull back to base.
// Rain events (passed in as rainBoost) push levels up faster.
export function nextLevel(current, gauge, rng = Math.random, rainBoost = 0) {
  const drift = (gauge.baseLevel - current) * 0.04;
  const noise = (rng() - 0.5) * 0.14;
  const next = current + drift + noise + rainBoost;
  const floor = gauge.baseLevel - 1.2;
  const ceiling = gauge.dangerAt + 0.9;
  return Math.min(ceiling, Math.max(floor, Math.round(next * 100) / 100));
}

// Seed a plausible 24 point history ending near the base level.
export function seedHistory(gauge, rng = Math.random) {
  const points = [];
  let level = gauge.baseLevel - 0.4 + rng() * 0.3;
  for (let i = 0; i < 24; i += 1) {
    level = nextLevel(level, gauge, rng, 0.01);
    points.push(level);
  }
  points[points.length - 1] = gauge.baseLevel;
  return points;
}

export function trendOf(history) {
  if (!history || history.length < 2) return 'steady';
  const first = history[0];
  const last = history[history.length - 1];
  const diff = last - first;
  if (diff > 0.15) return 'rising';
  if (diff < -0.15) return 'falling';
  return 'steady';
}

export function formatLevel(level) {
  return `${level.toFixed(2)} m`;
}

export function pctToDanger(level, gauge) {
  const pct = ((level - (gauge.baseLevel - 1.2)) / (gauge.dangerAt - (gauge.baseLevel - 1.2))) * 100;
  return Math.min(100, Math.max(0, Math.round(pct)));
}
