// ---------------------------------------------------------------------------
// Chad's Prep video guide.
//
// Chad's Prep (https://www.youtube.com/@ChadsPrep) is a US college-level channel:
// General Chemistry, Organic Chemistry and General Physics. It has NO maths
// channel and is NOT built to the Edexcel IAL spec. It is still very useful as a
// concept-builder for both the JEE and IAL science syllabuses — below we map
// what he teaches to each syllabus and list the videos/chapters to watch.
//
// Playlists referenced:
//  - General Physics 2023-2024 : PLMlqayk59IvqlQXhrUTgro6-63fQ9Gh6w  (84 videos)
//  - General Chemistry        : PLMlqayk59Ivp6m_JYBgt78oHvMNmxKYvA     (96 videos)
//  - Organic Chemistry        : PLMlqayk59IvrDL0v151TesyTA9-OjVjnQ     (168 videos)
// ---------------------------------------------------------------------------

export interface ChadCourse {
  slug: string;
  title: string;
  badge: string;
  playlistId: string;
  videoCount: number;
  blurb: string;
  chapters: string[];
}

export interface ChadMapping {
  subject: string;
  badge: string;
  // Chapters / topics in Chad's course that map onto the syllabus.
  jeeWatch: string[];
  ialWatch: string[];
  // Topics in the syllabus Chad does NOT cover (study elsewhere).
  jeeGaps: string[];
  ialGaps: string[];
  note: string;
}

export const chadCourses: ChadCourse[] = [
  {
    slug: "general-chemistry",
    title: "General Chemistry",
    badge: "⚗️",
    playlistId: "PLMlqayk59Ivp6m_JYBgt78oHvMNmxKYvA",
    videoCount: 96,
    blurb:
      "A full year of US college General Chemistry (Gen Chem 1 & 2) — from matter and stoichiometry through to thermodynamics, quantum theory, bonding, equilibria, electrochemistry, kinetics and coordination chemistry.",
    chapters: [
      "1. Matter, Elements, Compounds & Mixtures",
      "2. Scientific Notation & Significant Figures",
      "3. Unit Conversion & SI Units",
      "4. Atomic Theory & Atomic Structure",
      "5–7. Naming Ionic, Molecular & Acid Compounds",
      "8–11. Chemical Reactions, Stoichiometry & Limiting Reactants",
      "12–16. Electrolytes, Reactions in Solution, Molarity & Solution Stoichiometry",
      "17–20. Thermodynamics: First Law, PV Work, Calorimetry, Hess's Law & ΔH",
      "21–25. Quantum Theory: Photoelectric Effect, de Broglie, Quantum Numbers, Electron Configuration",
      "26–30. Periodic Trends: Atomic Radius, Ionisation Energy, Electronegativity, Groups",
      "31–34. Bonding: Ionic, Born-Haber, Lewis Structures, Bond Enthalpy",
      "35–39. Molecular Geometry: VSEPR, Polarity, Hybridisation, Sigma/Pi Bonds, MO Theory",
      "40–43. Gases: Properties, Ideal Gas Law, Dalton's Law, Real Gases",
      "44–46. Intermolecular Forces, Phase Diagrams, Solid Structures",
      "47–49. Solutions: Solubility, Concentration, Colligative Properties",
      "50–55. Kinetics: Rate Laws, Mechanisms, Arrhenius, Integrated Rate Laws",
      "56–58. Equilibrium: Constants, Le Chatelier, ICE Tables",
      "59–68. Acids & Bases: pH, Weak Acids, Buffers, Titrations",
      "69–71. Solubility Equilibria: Ksp, Common Ion Effect",
      "72–76. Thermodynamics II: Entropy, Gibbs Free Energy, ΔG & K",
      "77–86. Electrochemistry: Redox, Galvanic & Electrolytic Cells, Nernst, Faraday",
      "87–91. Nuclear Chemistry: Decay, Half-Life, Binding Energy",
      "92–96. Coordination Chemistry: Complexes, Isomers, Crystal Field Theory, Colour",
    ],
  },
  {
    slug: "organic-chemistry",
    title: "Organic Chemistry",
    badge: "🧬",
    playlistId: "PLMlqayk59IvrDL0v151TesyTA9-OjVjnQ",
    videoCount: 168,
    blurb:
      "A full year of US college Organic Chemistry — structure and bonding, stereochemistry, reaction mechanisms (SN1/SN2/E1/E2), alkenes, alkynes, alcohols, ethers/epoxides, spectroscopy (IR/MS/NMR) and synthesis.",
    chapters: [
      "1–6. Structure & Bonding: Lewis Structures, Formal Charge, Hybridisation, MO Theory, Polarity, Intermolecular Forces",
      "7–10. Representations: Condensed, Bond-Line, Functional Groups, Resonance",
      "11–12. Acids & Bases, pKa and Acid Strength",
      "13–18. Alkanes: IUPAC Naming, Isomers, Newman Projections, Conformations",
      "19–25. Stereochemistry: Stereoisomers, R/S, Fischer Projections, Optical Activity",
      "26–30. Reaction Fundamentals: Enthalpy, Thermodynamics, Kinetics, Nucleophiles/Electrophiles, Curved Arrows",
      "31–37. Substitution & Elimination: SN2, SN1, E2, E1 and comparisons",
      "38–47. Alkenes: Naming, Addition Reactions, Markovnikov, Hydration, Halogenation, Ozonolysis",
      "48–56. Alkynes: Naming, Acidity, Synthesis, Reduction, Addition, Ozonolysis",
      "57–60. Radical Reactions: Halogenation, NBS, Radical Mechanisms",
      "61–63. Organic Synthesis & Retrosynthesis",
      "64–72. Alcohols: Naming, Properties, Synthesis, Grignard, Substitution, Elimination, Oxidation",
      "73–81. Ethers, Epoxides, Thiols & Sulfides",
      "82–90. Spectroscopy: IR Spectroscopy, Mass Spectrometry",
      "91–100. Spectroscopy: NMR (C13 & Proton, Chemical Shift, Integration, Splitting)",
      "101+. Carbonyl Chemistry, Carboxylic Acids, Derivatives, Amines & Enolates",
    ],
  },
  {
    slug: "general-physics",
    title: "General Physics",
    badge: "🔭",
    playlistId: "PLMlqayk59IvqlQXhrUTgro6-63fQ9Gh6w",
    videoCount: 84,
    blurb:
      "A full year of algebra-based US college General Physics — mechanics, energy, momentum, rotation, fluids, thermodynamics, waves, sound, electricity and magnetism, optics, relativity, quantum physics and nuclear physics.",
    chapters: [
      "1–3. Units, Dimensional Analysis, Significant Figures, Metric Conversions",
      "4. Vectors",
      "5–8. Kinematics in 1D: Velocity & Acceleration, Motion Graphs, Free Fall",
      "9–11. Kinematics in 2D: Projectiles, Relative Motion",
      "12–15. Newton's Laws: Free Body Diagrams, Friction, Inclined Planes, Pulleys",
      "16–20. Work & Energy: Work, Mechanical Energy, Springs/Hooke's Law, Power",
      "21–23. Momentum: Impulse, Collisions in 1D and 2D",
      "24–26. Rotation & Gravity: Rotational Kinematics, Centripetal Force, Universal Gravity",
      "27–31. Rotational Dynamics: Torque, Centre of Mass, Moment of Inertia, Angular Momentum",
      "32–35. Fluids & Materials: Density, Pressure, Buoyancy, Fluid Dynamics, Stress & Strain",
      "36–40. Thermodynamics: Thermal Expansion, Ideal Gas Law, Calorimetry, First & Second Law",
      "41–46. Oscillations & Waves: SHM, Waves, Sound, Doppler, Standing Waves",
      "47–53. Electrostatics: Charge, Coulomb's Law, Electric Fields, Gauss's Law, Potential, Capacitors",
      "54–58. Circuits: Ohm's Law, Resistors, Kirchhoff's Rules, RC Circuits",
      "59–65. Magnetism & Induction: Magnetic Fields, Forces, Faraday's/Lenz's Law, Generators, Inductance",
      "66–67. AC Circuits: RLC Circuits, Electromagnetic Waves",
      "68–74. Optics: Reflection & Refraction, Mirrors, Lenses, Interference, Diffraction, Polarisation",
      "75–77. Relativity: Special Relativity, Time Dilation, Relativistic Momentum & Energy",
      "78–80. Quantum Physics: Photoelectric Effect, de Broglie, Bohr Model, Wave Functions",
      "81–84. Nuclear Physics: Nuclear Physics, Decay Kinetics, Decay Processes & Energy",
    ],
  },
];

export const chadMappings: ChadMapping[] = [
  // ------------------------------------------------------------ CHEMISTRY --
  {
    subject: "Chemistry",
    badge: "⚗️",
    note:
      "Chad's General + Organic Chemistry is an excellent conceptual foundation for both the JEE and IAL Chemistry syllabuses. His treatment of physical chemistry (thermodynamics, kinetics, equilibria, electrochemistry) maps almost directly onto the JEE physical chemistry units and the IAL Energetics/Rates/Equilibria content. His organic mechanisms go beyond what either exam strictly needs, which helps for IAL's mechanism-led organic chemistry.",
    jeeWatch: [
      "General Chemistry Ch. 1–16 — Matter, mole concept, stoichiometry, reactions in solution (JEE: Some Basic Concepts, Solutions)",
      "General Chemistry Ch. 4, 21–25 — Atomic structure, quantum numbers, electron configuration (JEE: Atomic Structure)",
      "General Chemistry Ch. 17–20, 72–76 — Thermodynamics, entropy, Gibbs free energy (JEE: Chemical Thermodynamics)",
      "General Chemistry Ch. 26–30 — Periodic trends and classification (JEE: Classification & Periodicity, p-Block)",
      "General Chemistry Ch. 31–39 — Chemical bonding, VSEPR, hybridisation, MO theory (JEE: Chemical Bonding & Molecular Structure)",
      "General Chemistry Ch. 40–43 — Gases and kinetic theory (JEE: Kinetic Theory of Gases)",
      "General Chemistry Ch. 44–49 — Intermolecular forces, solutions, colligative properties (JEE: Solutions)",
      "General Chemistry Ch. 50–58 — Kinetics and equilibria, ICE tables (JEE: Chemical Kinetics, Equilibrium)",
      "General Chemistry Ch. 59–71 — Acids, bases, pH, buffers, solubility product (JEE: Ionic Equilibrium)",
      "General Chemistry Ch. 77–86 — Redox, electrochemistry, cells, Nernst (JEE: Redox Reactions & Electrochemistry)",
      "General Chemistry Ch. 87–91 — Nuclear chemistry (JEE: Atoms & Nuclei / Nuclear)",
      "General Chemistry Ch. 92–96 — Coordination compounds, CFT, isomers (JEE: Coordination Compounds, d/f-Block)",
      "Organic Chemistry Ch. 1–30 — Structure, bonding, stereochemistry, reaction fundamentals (JEE: GOC, Organic basics)",
      "Organic Chemistry Ch. 31–72 — SN/E reactions, alkenes, alkynes, alcohols (JEE: Hydrocarbons, Oxygen/Halogen compounds)",
      "Organic Chemistry Ch. 73–100 — Ethers/epoxides, IR/MS/NMR spectroscopy (JEE: Organic characterisation, compounds)",
    ],
    ialWatch: [
      "General Chemistry Ch. 1–16 — Amount of substance, formulae, stoichiometry, molarity (IAL U1: formulae, equations, amount of substance)",
      "General Chemistry Ch. 4, 26–30 — Atomic structure, electron configuration, periodic trends (IAL U1: atomic structure & periodic table)",
      "General Chemistry Ch. 31–39 — Bonding, VSEPR, hybridisation, intermolecular forces (IAL U1: bonding and structure)",
      "General Chemistry Ch. 17–20 — Enthalpy, Hess's law, bond enthalpy (IAL U2: energetics)",
      "General Chemistry Ch. 31–32 — Ionic bonding, Born-Haber cycles, lattice energy (IAL U2)",
      "General Chemistry Ch. 30 — Group properties (IAL U2: Group 1, 2 and 7 chemistry)",
      "General Chemistry Ch. 50–55 — Rates, order, Arrhenius, mechanisms (IAL U4: rates of reaction)",
      "General Chemistry Ch. 72–76 — Entropy, Gibbs free energy (IAL U4: entropy & Gibbs free energy)",
      "General Chemistry Ch. 56–71 — Equilibria, Kc, acid-base, buffers, solubility product (IAL U4: equilibria)",
      "General Chemistry Ch. 77–86 — Redox, electrode potentials, cells, Nernst (IAL U5: redox equilibria)",
      "General Chemistry Ch. 92–96 — Transition-metal complexes, ligands, colour, CFT (IAL U5: transition metals)",
      "Organic Chemistry Ch. 7–12 — Structures, functional groups, resonance, acids/bases (IAL U1: intro organic chemistry)",
      "Organic Chemistry Ch. 13–25 — Alkanes, naming, isomers, stereochemistry/chirality (IAL U1/U4: nomenclature, isomerism, chirality)",
      "Organic Chemistry Ch. 31–72 — Mechanisms (SN/E), alkenes, alkynes, alcohols, carbonyls (IAL U2/U4: halogenoalkanes, alcohols, carbonyls, arenes)",
      "Organic Chemistry Ch. 82–100 — IR, MS and NMR spectroscopy (IAL U2/U4/U5: analytical and NMR techniques)",
      "Organic Chemistry Ch. (Carbonyls/Amines) — Amines, amides, amino acids (IAL U5: organic nitrogen chemistry)",
    ],
    jeeGaps: [
      "p-Block elements as a full, systematic unit (Chad covers trends but not group-by-group p-block detail)",
      "d- and f-Block elements in depth (transition-metal chemistry is covered, but lanthanides/actinides are not)",
      "Biomolecules — carbohydrates, proteins, vitamins, nucleic acids (not covered by Chad's chem courses)",
      "Indian-context named reactions and GOC fine detail required for JEE (supplement with a JEE-specific source)",
      "Practical/experimental organic chemistry (purification, characterisation methods beyond spectroscopy)",
    ],
    ialGaps: [
      "Two assessed practical-skills units — Chad teaches theory only; use IAL past-paper practical questions",
      "The full Edexcel IAL specification detail (mechanism wording, required practicals) — Chad is not IAL-aligned",
      "Group 2 and Group 7 (halogen) specific reactions in the IAL depth",
      "IAL-specific stoichiometry/amount-of-substance exam technique — practise with IAL past papers",
    ],
  },

  // -------------------------------------------------------------- PHYSICS --
  {
    subject: "Physics",
    badge: "🔭",
    note:
      "Chad's General Physics is algebra-based US college physics. It is an outstanding conceptual and problem-solving primer for the shared mechanics, waves, electricity, fields and thermodynamics content of both the JEE and IAL Physics syllabuses. Because it is algebra-based (not calculus-based), some IAL A-level and JEE Advanced quantitative depth must be supplemented.",
    jeeWatch: [
      "Physics Ch. 1–4 — Units, dimensions, significant figures, vectors (JEE: Units & Measurements)",
      "Physics Ch. 5–11 — Kinematics 1D and 2D, projectiles (JEE: Kinematics)",
      "Physics Ch. 12–15 — Newton's laws, friction, inclined planes, pulleys (JEE: Laws of Motion)",
      "Physics Ch. 16–20 — Work, energy, power, springs/Hooke's law (JEE: Work, Energy & Power)",
      "Physics Ch. 21–23 — Momentum, impulse, collisions (JEE: Laws of Motion / Rotational)",
      "Physics Ch. 24–31 — Rotational kinematics & dynamics, torque, angular momentum (JEE: Rotational Motion)",
      "Physics Ch. 26 — Universal gravity and planetary motion (JEE: Gravitation)",
      "Physics Ch. 32–35 — Density, pressure, buoyancy, fluid dynamics, elasticity (JEE: Properties of Solids & Liquids)",
      "Physics Ch. 36–40 — Thermal expansion, ideal gas, calorimetry, laws of thermodynamics, entropy (JEE: Thermodynamics, Kinetic Theory)",
      "Physics Ch. 41–46 — SHM, waves, sound, Doppler, standing waves (JEE: Oscillations & Waves)",
      "Physics Ch. 47–53 — Electrostatics: charge, Coulomb, fields, Gauss, potential, capacitors (JEE: Electrostatics)",
      "Physics Ch. 54–58 — Circuits, Ohm's law, Kirchhoff, RC circuits (JEE: Current Electricity)",
      "Physics Ch. 59–65 — Magnetism, magnetic forces, Faraday's/Lenz's law, generators, inductance (JEE: Magnetism, EMI & AC)",
      "Physics Ch. 66–67 — RLC circuits, electromagnetic waves (JEE: EM Induction/AC, EM Waves)",
      "Physics Ch. 68–74 — Optics: reflection, refraction, mirrors, lenses, interference, diffraction, polarisation (JEE: Optics)",
      "Physics Ch. 78–80 — Photoelectric effect, de Broglie, Bohr model (JEE: Dual Nature, Atoms & Nuclei)",
      "Physics Ch. 81–84 — Nuclear physics, decay kinetics, nuclear energy (JEE: Atoms & Nuclei)",
    ],
    ialWatch: [
      "Physics Ch. 1–4 — Units, dimensions, vectors (IAL U1: mechanics basics)",
      "Physics Ch. 5–11 — Kinematics, projectiles (IAL U1: motion)",
      "Physics Ch. 12–15 — Newton's laws, forces, friction, inclined planes (IAL U1: forces & Newton's laws)",
      "Physics Ch. 16–20 — Work, energy, power, springs/Hooke's law (IAL U1: work, energy & power, materials)",
      "Physics Ch. 21–23 — Momentum, impulse, collisions (IAL U1/U4: momentum)",
      "Physics Ch. 24–25 — Rotational kinematics, centripetal force (IAL U4: further mechanics/circular motion)",
      "Physics Ch. 32–35 — Fluids, pressure, buoyancy, elasticity, stress & strain (IAL U1: materials)",
      "Physics Ch. 36–40 — Thermal physics, ideal gas, thermodynamics (IAL U5: thermal physics & ideal gases)",
      "Physics Ch. 41–46 — SHM, waves, sound, Doppler, standing waves (IAL U5: oscillations; U2: waves)",
      "Physics Ch. 47–53 — Electrostatics: Coulomb, fields, Gauss, potential, capacitors (IAL U4: electric fields & capacitors)",
      "Physics Ch. 54–58 — Circuits, Kirchhoff, RC (IAL U2: electric circuits)",
      "Physics Ch. 59–65 — Magnetism, magnetic forces, induction (IAL U4: magnetic fields & electromagnetic effects)",
      "Physics Ch. 68–74 — Wave optics: interference, diffraction, polarisation (IAL U2: waves & particle nature of light)",
      "Physics Ch. 78–80 — Photoelectric effect, de Broglie (IAL U2: particle nature of light)",
      "Physics Ch. 81–84 — Nuclear radiation and decay (IAL U5: nuclear radiation)",
    ],
    jeeGaps: [
      "Electronic devices — semiconductors, diodes, transistors, logic gates (not covered by Chad)",
      "Calculus-based derivations and the deeper electrodynamics required for JEE Advanced",
      "Detailed current-electricity calculation techniques (Indian-exam style)",
      "Ray optics (mirror/lens formula depth) — Chad covers it lightly; supplement for JEE",
      "JEE-specific experimental-skills and laboratory questions",
    ],
    ialGaps: [
      "Astrophysics & cosmology (stellar classification, expanding universe) — not in Chad's physics",
      "Particle physics (quarks, Standard Model, accelerators) — not covered",
      "Gravitational fields as a field theory (IAL-specific treatment)",
      "IAL required practicals and the two practical-skills papers (theory only from Chad)",
      "IAL exam technique and specification-specific wording — practise with IAL past papers",
    ],
  },

  // --------------------------------------------------------------- MATHS ----
  {
    subject: "Mathematics",
    badge: "📐",
    note:
      "Chad's Prep has no mathematics channel — his content is limited to General Chemistry, Organic Chemistry and General Physics. For the Maths syllabus comparison you should use the Maths tab of this site and a dedicated maths resource (e.g. a JEE/IAL maths course). The lists below are empty by design.",
    jeeWatch: [],
    ialWatch: [],
    jeeGaps: [
      "No maths content at all — Chad's Prep does not cover JEE Mathematics. Use a JEE-specific maths resource.",
    ],
    ialGaps: [
      "No maths content at all — Chad's Prep does not cover IAL Mathematics. Use an IAL-specific maths resource.",
    ],
  },
];

export const chadsPrepNotes = [
  "Chad's Prep is a US college-level channel. It teaches General Chemistry, Organic Chemistry and General Physics — there is no maths channel and nothing is built to the Edexcel IAL specification.",
  "Use Chad for building conceptual understanding and problem-solving intuition. Combine it with past-paper practice for the specific exam board (JEE / IAL) because the exact specification wording, required depth and exam technique differ.",
  "The watch-lists below map Chad's chapters onto each syllabus. Where a syllabus topic is not covered by Chad (a 'gap'), study it from an exam-specific resource.",
  "All videos are free on the Chad's Prep YouTube channel. The three playlists linked in the app are the full courses referenced for this guide.",
];
