# JEE vs Edexcel IAL · Syllabus Comparison (2027–2028)

A static website that compares the **JEE (Main 2027)** syllabus against the
**Pearson Edexcel International A-Level (IAL)** syllabus for **Mathematics,
Chemistry and Physics** for the **2027–2028** academic year, and maps
**Chad's Prep** videos to both syllabuses.

## What's inside

- **Overview** — how the two exam boards are structured and tested, at a glance.
- **Maths / Chemistry / Physics tabs** — for each subject:
  - the full JEE syllabus and the full Edexcel IAL syllabus side by side,
  - the **key differences** between the two,
  - the **content missing** from IAL (present only in JEE),
  - the **content missing** from JEE (present only in IAL).
- **Chad's Prep tab** —
  - what Chad's Prep teaches (General Chemistry, Organic Chemistry, General Physics),
  - the videos/chapters you need to watch **for the JEE syllabus**,
  - the videos/chapters you need to watch **for the Edexcel IAL syllabus**,
  - the topics Chad does **not** cover (gaps to study elsewhere).

## Which specifications are used

- **JEE**: NTA JEE Main 2027 syllabus, Paper 1 (Physics, Chemistry, Mathematics).
- **Edexcel IAL**: the current Pearson Edexcel International Advanced Level
  specifications — Maths **YMA01**, Chemistry **YCH11**, Physics **YPH11** —
  which are the specifications valid for the final A-level exam sitting in
  summer **2028**. Pearson has also redeveloped "2027" IAL specifications
  (teaching from September 2027, first certification August 2028 / IAS) for new
  cohorts; these are noted in the app.

## Tech

Built with **Vite + React + TypeScript**. The syllabus data lives in
`src/data/comparison.ts` and the Chad's Prep mapping in `src/data/chadsPrep.ts`.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Deploy

Deployed to Vercel (project `jee-vs-edexcel`), production build from the
`arena/ffb3f3a0-jee-vs-edexcel` branch.

## Disclaimer

The comparison is indicative and synthesised from the published specifications
and Chad's Prep course pages. Always confirm against the latest official
specification and past papers.
