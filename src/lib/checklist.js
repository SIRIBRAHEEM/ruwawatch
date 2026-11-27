// Flood preparedness checklist (go-bag) and emergency contacts.

export const CHECKLIST_ITEMS = [
  { id: 'documents', label: 'Documents in a sealed bag', hint: 'ID cards, bank cards, certificates, land papers.' },
  { id: 'water', label: 'Clean drinking water', hint: 'At least 3 litres per person for the first day.' },
  { id: 'food', label: 'Dry food that needs no cooking', hint: 'Garri, biscuits, groundnuts, canned food.' },
  { id: 'medicine', label: 'Medicine and first aid', hint: 'Regular drugs, pain relief, plasters, antiseptic.' },
  { id: 'torch', label: 'Torch and spare batteries', hint: 'Power usually goes during floods.' },
  { id: 'phone', label: 'Phone charged plus power bank', hint: 'Keep emergency numbers saved offline.' },
  { id: 'clothes', label: 'Change of clothes in a dry bag', hint: 'One set per person, plus a wrapper or blanket.' },
  { id: 'cash', label: 'Small cash', hint: 'Card machines and transfers may fail.' },
  { id: 'whistle', label: 'Whistle for signalling', hint: 'Helps rescuers find you at night.' },
  { id: 'plan', label: 'Family meeting point agreed', hint: 'A high place everyone knows, like a school or mosque on high ground.' },
];

export function checklistProgress(doneIds) {
  const total = CHECKLIST_ITEMS.length;
  const done = CHECKLIST_ITEMS.filter((item) => doneIds.includes(item.id)).length;
  return { done, total, pct: Math.round((done / total) * 100) };
}

export const EMERGENCY_CONTACTS = [
  { name: 'NEMA (National Emergency Management Agency)', number: '0800 2255 6362', note: 'Toll free emergency line' },
  { name: 'Nigeria Police emergency', number: '112', note: 'Works on all networks' },
  { name: 'Fire Service', number: '112', note: 'Ask for the nearest station' },
  { name: 'NiMet weather updates', number: 'nimet.gov.ng', note: 'Daily rain forecasts' },
  { name: 'NIHSA flood outlook', number: 'nihsa.gov.ng', note: 'Annual flood outlook by state' },
];

export const PHASE_GUIDANCE = [
  {
    phase: 'Before the flood',
    points: [
      'Know your nearest river station and follow its alerts.',
      'Pack a go-bag and keep it where everyone can reach it.',
      'Raise valuables and store documents in sealed bags.',
      'Clear drains around your house. Never dump refuse in gutters.',
    ],
  },
  {
    phase: 'During the flood',
    points: [
      'Move to high ground early. Do not wait for water to enter.',
      'Never walk or drive through moving water. 15 cm can knock you down.',
      'Switch off electricity at the mains if water is entering.',
      'Keep children away from flood water. It carries disease and sharp objects.',
    ],
  },
  {
    phase: 'After the flood',
    points: [
      'Return only when officials say it is safe.',
      'Boil drinking water until supplies are confirmed clean.',
      'Throw away food that touched flood water.',
      'Watch for snakes and weak walls in flooded buildings.',
    ],
  },
];
