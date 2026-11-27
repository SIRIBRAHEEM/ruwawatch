// Community flood reports: types, validation and seed data.

export const REPORT_TYPES = [
  { id: 'rising-water', label: 'River rising fast', severity: 'high' },
  { id: 'street-flood', label: 'Street flooded', severity: 'medium' },
  { id: 'blocked-drain', label: 'Blocked drain', severity: 'low' },
  { id: 'house-flood', label: 'Water in homes', severity: 'high' },
  { id: 'bridge-risk', label: 'Bridge or road at risk', severity: 'medium' },
  { id: 'all-clear', label: 'Water going down', severity: 'low' },
];

export function typeMeta(id) {
  return REPORT_TYPES.find((t) => t.id === id) || REPORT_TYPES[0];
}

export function validateReport(input) {
  const errors = {};
  if (!input.community || input.community.trim().length < 2) {
    errors.community = 'Enter your community or area name.';
  }
  if (!REPORT_TYPES.some((t) => t.id === input.type)) {
    errors.type = 'Pick what you are reporting.';
  }
  if (!input.details || input.details.trim().length < 10) {
    errors.details = 'Add a short detail, at least 10 characters.';
  }
  if (input.details && input.details.trim().length > 400) {
    errors.details = 'Keep it under 400 characters.';
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

export function makeReport(input, now = new Date()) {
  return {
    id: `r-${now.getTime()}`,
    community: input.community.trim(),
    type: input.type,
    details: input.details.trim(),
    severity: typeMeta(input.type).severity,
    at: now.toISOString(),
    mine: true,
  };
}

export const SEED_REPORTS = [
  {
    id: 'seed-1',
    community: 'Ganaja, Lokoja',
    type: 'rising-water',
    details: 'Water has covered the footpath near the primary school. Canoes are out already.',
    severity: 'high',
    at: '2026-11-26T15:20:00.000Z',
    mine: false,
  },
  {
    id: 'seed-2',
    community: 'Barnawa, Kaduna',
    type: 'blocked-drain',
    details: 'Main drain on Water Intake Road is full of refuse again. Rain water has nowhere to go.',
    severity: 'low',
    at: '2026-11-26T09:05:00.000Z',
    mine: false,
  },
  {
    id: 'seed-3',
    community: 'Wurukum, Makurdi',
    type: 'street-flood',
    details: 'Two streets behind the market are ankle deep after last night rain.',
    severity: 'medium',
    at: '2026-11-25T18:40:00.000Z',
    mine: false,
  },
  {
    id: 'seed-4',
    community: 'Isheri, Ogun',
    type: 'house-flood',
    details: 'Water entered three houses on our close this morning. Families moving things upstairs.',
    severity: 'high',
    at: '2026-11-25T07:15:00.000Z',
    mine: false,
  },
  {
    id: 'seed-5',
    community: 'Ogbaru, Anambra',
    type: 'all-clear',
    details: 'River level dropped since yesterday. Farm paths are passable again.',
    severity: 'low',
    at: '2026-11-24T12:30:00.000Z',
    mine: false,
  },
];

export function timeAgo(iso, now = new Date()) {
  const then = new Date(iso).getTime();
  const diffMs = now.getTime() - then;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}
