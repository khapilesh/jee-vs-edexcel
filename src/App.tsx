import { useState } from "react";
import { comparison, type SubjectComparison } from "./data/comparison";
import {
  chadCourses,
  chadMappings,
  chadsPrepNotes,
} from "./data/chadsPrep";

type Tab =
  | "overview"
  | "maths"
  | "chemistry"
  | "physics"
  | "chads";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "maths", label: "Maths" },
  { id: "chemistry", label: "Chemistry" },
  { id: "physics", label: "Physics" },
  { id: "chads", label: "Chad's Prep" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("overview");
  const subject = comparison.find((s) => s.slug === tab);

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <span className="kicker">JEE · Edexcel IAL · 2027–2028</span>
          <h1>JEE vs Edexcel IAL Syllabus Comparison</h1>
          <p className="lede">
            Side-by-side comparison of the <strong>JEE (Main 2027)</strong> syllabus and the
            <strong> Pearson Edexcel International A-Level (IAL)</strong> Maths, Chemistry and
            Physics specifications for the <strong>2027–2028</strong> academic year, with the
            differences and the content each board is missing. A separate tab maps
            <strong> Chad's Prep</strong> videos to both syllabi.
          </p>
          <div className="spec-note">
            <strong>Which Edexcel spec?</strong> This site uses the current IAL specifications
            (Maths <code>YMA01</code>, Chemistry <code>YCH11</code>, Physics <code>YPH11</code>),
            which are the specifications valid for the final A-level exam sitting in summer
            <strong> 2028</strong>. Pearson has also redeveloped "2027" IAL specifications —
            teaching from September 2027, first certification August 2028 (IAS) — for students
            starting fresh; those replace the current specs for new cohorts.
          </div>
        </div>
      </header>

      <nav className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`tab ${tab === t.id ? "is-active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === "overview" && <Overview />}
        {tab !== "overview" && subject && <SubjectView subject={subject} />}
        {tab === "chads" && <ChadView />}
      </main>

      <footer className="footer">
        <p>
          Built from the NTA JEE Main 2027 syllabus and Pearson Edexcel IAL specifications
          (YMA01 / YCH11 / YPH11), plus Chad's Prep YouTube courses. Comparison is indicative —
          always confirm against the latest official specification and past papers.
        </p>
        <p className="muted">
          Sources: NTA JEE Main syllabus · qualifications.pearson.com · Chad's Prep
          (chadsprep.com / @ChadsPrep)
        </p>
      </footer>
    </div>
  );
}

function Overview() {
  return (
    <section className="panel">
      <h2>How to read this site</h2>
      <p>
        Each subject tab shows the two syllabi side by side — the <span className="tag tag-jee">JEE</span> column
        and the <span className="tag tag-ial">Edexcel IAL</span> column — followed by three analysis sections:
      </p>
      <ol className="legend-list">
        <li><strong>Key differences</strong> — how the two exams are structured and tested differently.</li>
        <li><strong>Only in JEE (missing from IAL)</strong> — topics you must study for JEE but that IAL does not cover.</li>
        <li><strong>Only in IAL (missing from JEE)</strong> — topics IAL tests that JEE does not require.</li>
      </ol>

      <h2>Exam structure at a glance</h2>
      <div className="table-wrap">
        <table className="cmp-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>JEE (Main 2027)</th>
              <th>Edexcel IAL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Format</td>
              <td>Single integrated paper per subject (Paper 1: PCM)</td>
              <td>Modular — separate units, each sat individually</td>
            </tr>
            <tr>
              <td>Subjects covered</td>
              <td>Maths, Physics, Chemistry (all in one paper)</td>
              <td>Maths, Physics, Chemistry as separate qualifications</td>
            </tr>
            <tr>
              <td>Maths units</td>
              <td>14 units, all compulsory</td>
              <td>4 Pure (P1–P4) + 2 applied (choice of M/S/D)</td>
            </tr>
            <tr>
              <td>Chemistry units</td>
              <td>20 units (Physical / Inorganic / Organic)</td>
              <td>4 theory units + 2 practical-skills units</td>
            </tr>
            <tr>
              <td>Physics units</td>
              <td>20 units + experimental skills</td>
              <td>4 theory units + 2 practical-skills units</td>
            </tr>
            <tr>
              <td>Choice</td>
              <td>None — every topic examined</td>
              <td>Choice of applied units (Maths) and resit-able units</td>
            </tr>
            <tr>
              <td>Practical / lab</td>
              <td>Experimental-skills section in the paper</td>
              <td>Two written practical-skills papers (20% of grade)</td>
            </tr>
            <tr>
              <td>Resits</td>
              <td>Whole-paper re-sits in multiple sessions</td>
              <td>Per-unit resit; best mark counts</td>
            </tr>
            <tr>
              <td>Grading</td>
              <td>Percentile / rank based</td>
              <td>A*–E (A*–E for IAL, A–E for IAS) via UMS</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Big picture — what really separates them</h2>
      <div className="grid-3">
        <div className="card">
          <h3>📐 Maths</h3>
          <p>
            JEE Maths is broader and more computational — complex numbers, matrices,
            permutations/combinations and 3D geometry are core. IAL Maths is modular, splits
            pure content across P1–P4, and adds a compulsory applied strand plus formal proof.
          </p>
        </div>
        <div className="card">
          <h3>⚗️ Chemistry</h3>
          <p>
            JEE Chemistry is broad with standalone d/f-block and biomolecules units. IAL is more
            mechanism-led and spectroscopy-focused, and assesses two written practical papers.
          </p>
        </div>
        <div className="card">
          <h3>🔭 Physics</h3>
          <p>
            JEE Physics is calculation-heavy, with dedicated electronic-devices and optics units.
            IAL Physics adds cosmology, particle physics and materials, and weights practicals at
            20%.
          </p>
        </div>
      </div>

      <p className="cta">
        Use the tabs above to drill into each subject, or jump to the{" "}
        <button className="link" onClick={() => (window.location.hash = "#chads")}>
          Chad's Prep
        </button>{" "}
        tab for the video watch-lists.
      </p>
    </section>
  );
}

function SubjectView({ subject }: { subject: SubjectComparison }) {
  return (
    <section className="panel">
      <div className="subject-head">
        <span className="badge">{subject.badge}</span>
        <div>
          <h2>{subject.label}</h2>
          <p className="codes">
            <span className="tag tag-jee">{subject.jeeCode}</span>{" "}
            <span className="tag tag-ial">{subject.edexcelCode}</span>
          </p>
        </div>
      </div>

      <div className="intro-grid">
        <div className="intro-box jee">
          <h3>JEE</h3>
          <p>{subject.jeeIntro}</p>
        </div>
        <div className="intro-box ial">
          <h3>Edexcel IAL</h3>
          <p>{subject.edexcelIntro}</p>
        </div>
      </div>

      <div className="syllabus-grid">
        <SyllabusColumn
          title="JEE syllabus"
          tone="jee"
          units={subject.jeeUnits}
        />
        <SyllabusColumn
          title="Edexcel IAL syllabus"
          tone="ial"
          units={subject.edexcelUnits}
        />
      </div>

      <h3 className="section-title">Key differences</h3>
      <ul className="diff-list">
        {subject.keyDifferences.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <div className="missing-grid">
        <div className="missing missing-jee">
          <h3>
            <span className="dot dot-jee" /> Only in JEE — missing from IAL
          </h3>
          <ul>
            {subject.onlyInJEE.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
        <div className="missing missing-ial">
          <h3>
            <span className="dot dot-ial" /> Only in IAL — missing from JEE
          </h3>
          <ul>
            {subject.onlyInIAL.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SyllabusColumn({
  title,
  tone,
  units,
}: {
  title: string;
  tone: "jee" | "ial";
  units: SubjectComparison["jeeUnits"];
}) {
  return (
    <div className={`column column-${tone}`}>
      <h3 className="column-title">
        <span className={`tag tag-${tone}`}>{title}</span>
      </h3>
      {units.map((u, i) => (
        <div className="unit" key={i}>
          <div className="unit-head">
            <span className="unit-name">{u.title}</span>
            {u.code && <span className="unit-code">{u.code}</span>}
          </div>
          <ul className="topic-list">
            {u.topics.map((t, j) => (
              <li key={j}>{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ChadView() {
  return (
    <section className="panel">
      <h2>Chad's Prep — video watch-list</h2>
      <p className="lede">
        Compare what Chad's Prep teaches against each syllabus, and see the videos you need to
        watch for <strong>JEE</strong> and for <strong>Edexcel IAL</strong>.
      </p>

      <div className="notes">
        {chadsPrepNotes.map((n, i) => (
          <p key={i} className="note">
            {n}
          </p>
        ))}
      </div>

      <h3 className="section-title">Chad's courses</h3>
      <div className="grid-3">
        {chadCourses.map((c) => (
          <div className="card course-card" key={c.slug}>
            <div className="course-head">
              <span className="badge">{c.badge}</span>
              <h3>{c.title}</h3>
            </div>
            <p className="course-meta">
              {c.videoCount} videos · playlist{" "}
              <code>{c.playlistId}</code>
            </p>
            <p>{c.blurb}</p>
            <details>
              <summary>Chapters covered</summary>
              <ol className="chapter-list">
                {c.chapters.map((ch, i) => (
                  <li key={i}>{ch}</li>
                ))}
              </ol>
            </details>
            <a
              className="yt-link"
              href={`https://www.youtube.com/playlist?list=${c.playlistId}`}
              target="_blank"
              rel="noreferrer"
            >
              Open playlist on YouTube ↗
            </a>
          </div>
        ))}
      </div>

      <h3 className="section-title">Which videos to watch — mapped to each syllabus</h3>
      <p className="muted">
        Each mapping lists the Chad's Prep chapters/topics to watch for that exam board, plus the
        syllabus topics Chad does <strong>not</strong> cover (study those elsewhere).
      </p>

      {chadMappings.map((m) => (
        <div className="mapping" key={m.subject}>
          <div className="mapping-head">
            <span className="badge">{m.badge}</span>
            <h3>{m.subject}</h3>
          </div>
          <p className="mapping-note">{m.note}</p>

          <div className="watch-grid">
            <WatchBox title="For JEE" tone="jee" items={m.jeeWatch} />
            <WatchBox title="For Edexcel IAL" tone="ial" items={m.ialWatch} />
          </div>

          <div className="gap-grid">
            <div className="gap gap-jee">
              <h4>JEE gaps (not in Chad's videos)</h4>
              <ul>
                {m.jeeGaps.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
            <div className="gap gap-ial">
              <h4>IAL gaps (not in Chad's videos)</h4>
              <ul>
                {m.ialGaps.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function WatchBox({
  title,
  tone,
  items,
}: {
  title: string;
  tone: "jee" | "ial";
  items: string[];
}) {
  return (
    <div className={`watch-box watch-${tone}`}>
      <h4>
        <span className={`tag tag-${tone}`}>{title}</span>
      </h4>
      {items.length === 0 ? (
        <p className="muted empty">
          No Chad's Prep videos apply — Chad's Prep does not cover this subject.
        </p>
      ) : (
        <ol className="watch-list">
          {items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
