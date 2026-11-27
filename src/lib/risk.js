// Household flood risk scoring. Inputs are simple answers a resident can
// give without instruments. Output is a 0 to 100 score, a band, and plain
// language recommendations.

const DISTANCE_POINTS = {
  under100: 30,
  '100to500': 22,
  '500to1000': 12,
  over1000: 4,
};

const ELEVATION_POINTS = {
  below: 25,
  same: 16,
  above: 6,
};

const HOUSING_POINTS = {
  mud: 18,
  block: 10,
  raised: 3,
};

const DRAINAGE_POINTS = {
  blocked: 15,
  poor: 9,
  good: 2,
};

const HISTORY_POINTS = {
  often: 12,
  once: 7,
  never: 0,
};

export function computeRiskScore(input) {
  const distance = DISTANCE_POINTS[input.distance] ?? 0;
  const elevation = ELEVATION_POINTS[input.elevation] ?? 0;
  const housing = HOUSING_POINTS[input.housing] ?? 0;
  const drainage = DRAINAGE_POINTS[input.drainage] ?? 0;
  const history = HISTORY_POINTS[input.history] ?? 0;
  const total = distance + elevation + housing + drainage + history;
  return Math.min(100, Math.max(0, total));
}

export function riskBand(score) {
  if (score >= 75) return 'very-high';
  if (score >= 55) return 'high';
  if (score >= 35) return 'moderate';
  return 'low';
}

export const BAND_META = {
  'very-high': {
    label: 'Very high risk',
    summary: 'Your home is very likely to flood in a heavy season. Plan to move early when warnings come.',
  },
  high: {
    label: 'High risk',
    summary: 'Flooding is likely in bad years. Prepare now and watch river alerts closely.',
  },
  moderate: {
    label: 'Moderate risk',
    summary: 'Flooding is possible in extreme rain. Basic preparation will protect most of what you own.',
  },
  low: {
    label: 'Low risk',
    summary: 'Your home is unlikely to flood, but stay alert during extreme weather.',
  },
};

export function recommendationsFor(input, score) {
  const recs = [];
  if (input.distance === 'under100' || input.distance === '100to500') {
    recs.push('Keep a packed go-bag by the door during the rainy season.');
    recs.push('Agree on a high ground meeting point with your family now.');
  }
  if (input.elevation === 'below' || input.elevation === 'same') {
    recs.push('Raise beds, electronics and documents at least one metre off the floor.');
    recs.push('Store food and medicine in sealed containers on high shelves.');
  }
  if (input.housing === 'mud') {
    recs.push('Mud walls weaken fast in water. Leave early, do not wait for water to enter.');
  }
  if (input.drainage === 'blocked' || input.drainage === 'poor') {
    recs.push('Clear the drain in front of your house and report blocked public drains.');
    recs.push('Never dump refuse in gutters. It is the top cause of street flooding.');
  }
  if (input.history === 'often' || input.history === 'once') {
    recs.push('Your area has flooded before. Treat every warning as real.');
  }
  if (score >= 55) {
    recs.push('Subscribe to alerts for your nearest river station in RuwaWatch.');
    recs.push('Keep phone numbers of NEMA and your state emergency line saved.');
  }
  if (recs.length === 0) {
    recs.push('Keep following river updates in the rainy season.');
  }
  return recs;
}
