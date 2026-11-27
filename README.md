# RuwaWatch

Flood early warning, community reports and preparedness tools for Nigerian
riverine communities. Built for the GNEC Hackathon 2027 Winter, theme SDG 13
Climate Action.

"Ruwa" means water in Hausa. RuwaWatch watches the water so families can act
before it reaches their door.

## The problem

Nigeria's 2022 floods killed more than 600 people and displaced over 1.4
million. Over 20 million Nigerians live in flood prone areas along the Niger,
Benue and coastal rivers. Climate change is making heavy rain, dam releases
and high tides combine in the same season. The UN estimates that 24 hours of
warning can cut flood damage by about 30 percent, yet many riverine
communities get no warning at all, or get it too late to use.

## What RuwaWatch does

- **River Watch:** live levels for eight gauge stations on the Niger, Benue,
  Kaduna, Cross River, Sokoto and Ogun rivers, with clear normal, watch,
  warning and danger bands. Tap any station for a chart and safety advice.
  Watch a river to get alert banners when it gets worse.
- **Risk Check:** a five question home flood risk score (distance to river,
  ground level, housing type, drainage, flood history) with advice matched
  to your answers.
- **Reports:** community members report rising water, flooded streets,
  blocked drains and water in homes. Reports appear in a shared feed.
- **Prepare:** a ten item flood go-bag checklist with progress tracking,
  emergency contacts (NEMA, police, fire service, NiMet, NIHSA) and
  before, during and after guidance.
- **Learn:** SDG 13 explainer, Nigeria flood facts and how early warning
  builds resilience (SDG target 13.1).

Everything runs in the browser. River readings in this demo are simulated on
the device so the app works offline and can be judged anywhere; thresholds
and guidance follow Nigerian practice (NEMA, NIHSA, NiMet). In production
the same interface would read from NIHSA gauge feeds and send SMS alerts.

## Tech

React 18, Vite 5, Tailwind CSS 3, Lucide icons. Unit tests with Vitest
(29 tests covering alert thresholds, the level simulation, risk scoring,
report validation and checklist progress).

## Run it

```bash
npm install
npm run dev
npm test
npm run build
```

## Author

Ibrahim Yahaya, Bida, Niger State, Nigeria.
