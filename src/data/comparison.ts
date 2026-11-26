// ---------------------------------------------------------------------------
// JEE vs Edexcel IAL syllabus data for 2027-2028.
//
// JEE side: NTA JEE Main 2027 syllabus (Paper 1: Physics, Chemistry, Mathematics).
//           JEE Advanced follows essentially the same topics at a deeper level.
// Edexcel side: Pearson Edexcel International Advanced Level (IAL) specifications
//           (YMA01 Maths, YCH11 Chemistry, YPH11 Physics) — the specifications
//           valid for the 2027-2028 academic year and the final A-level exam
//           sitting in summer 2028. A note on the redeveloped "2027" specs is
//           included in the app (teaching from Sept 2027, first IAS
//           certification Aug 2028).
//
// The "onlyInJEE" / "onlyInIAL" lists are the "missing content" analysis:
// topics that appear in one syllabus but have no real counterpart in the other.
// ---------------------------------------------------------------------------

export interface Unit {
  title: string;
  code?: string;
  topics: string[];
}

export interface SubjectComparison {
  slug: "maths" | "chemistry" | "physics";
  label: string;
  badge: string;
  jeeCode: string;
  edexcelCode: string;
  jeeIntro: string;
  edexcelIntro: string;
  jeeUnits: Unit[];
  edexcelUnits: Unit[];
  keyDifferences: string[];
  onlyInJEE: string[];
  onlyInIAL: string[];
}

export const comparison: SubjectComparison[] = [
  // ------------------------------------------------------------------ MATH --
  {
    slug: "maths",
    label: "Mathematics",
    badge: "📐",
    jeeCode: "NTA JEE Main 2027 · Paper 1 (Mathematics)",
    edexcelCode: "Pearson Edexcel IAL Mathematics · YMA01",
    jeeIntro:
      "A single, integrated 14-unit pure-and-applied paper. The emphasis is on heavy computation, speed and a very wide range of algebra/calculus topics, tested in a single 3-hour paper per subject. There is no choice: every topic is examined.",
    edexcelIntro:
      "A modular qualification built from 4 compulsory Pure units (P1-P4) plus 2 applied units chosen from Mechanics, Statistics and Decision Mathematics. Each unit is a separate 1h30 exam (75 marks, 16⅔% each) that can be resat; marks are banked and cashed in for the final grade.",
    jeeUnits: [
      {
        title: "Sets, Relations and Functions",
        topics: [
          "Sets and their representations",
          "Types of relations and functions",
          "Composition of functions, inverse functions",
          "Domain, range and co-domain",
        ],
      },
      {
        title: "Complex Numbers and Quadratic Equations",
        topics: [
          "Complex numbers, Argand plane, polar representation",
          "De Moivre's theorem, roots of unity",
          "Quadratic equations (real and complex roots, nature of roots)",
        ],
      },
      {
        title: "Matrices and Determinants",
        topics: [
          "Algebra of matrices and determinants",
          "Adjoint, inverse of a matrix",
          "Solution of systems of linear equations",
        ],
      },
      {
        title: "Permutations and Combinations",
        topics: [
          "Fundamental principle of counting",
          "Permutations and combinations",
          "Pigeon-hole principle",
        ],
      },
      {
        title: "Binomial Theorem",
        topics: [
          "Binomial expansion and general/middle terms",
          "Binomial theorem for rational indices (infinite series)",
        ],
      },
      {
        title: "Sequences and Series",
        topics: [
          "Arithmetic and geometric progressions",
          "Arithmetic-geometric progression",
          "Infinite series, summation techniques",
        ],
      },
      {
        title: "Limits, Continuity and Differentiability",
        topics: [
          "Limits, continuity and differentiability",
          "Differentiation of functions",
          "L'Hospital's rule, maxima and minima",
        ],
      },
      {
        title: "Integral Calculus",
        topics: [
          "Indefinite and definite integrals",
          "Integration by substitution, parts and partial fractions",
          "Applications (area under curves)",
        ],
      },
      {
        title: "Differential Equations",
        topics: [
          "Order and degree of differential equations",
          "Solutions of linear and reducible differential equations",
        ],
      },
      {
        title: "Coordinate Geometry",
        topics: [
          "Straight lines and circles",
          "Conic sections: parabola, ellipse, hyperbola",
          "Standard forms and applications",
        ],
      },
      {
        title: "Vector Algebra",
        topics: [
          "Vectors, scalar and vector products",
          "Applications of vectors",
        ],
      },
      {
        title: "Three-Dimensional Geometry",
        topics: [
          "Lines and planes in 3D",
          "Shortest distance, coplanarity",
        ],
      },
      {
        title: "Statistics and Probability",
        topics: [
          "Mean, variance, standard deviation",
          "Probability, conditional probability, Bayes' theorem",
          "Random variables and distributions",
        ],
      },
      {
        title: "Trigonometry",
        topics: [
          "Trigonometric identities and equations",
          "Inverse trigonometric functions",
          "Solution of triangles",
        ],
      },
    ],
    edexcelUnits: [
      {
        title: "Pure Mathematics 1 (P1)",
        code: "WMA11",
        topics: [
          "Algebra and functions (indices, surds, quadratics, inequalities)",
          "Coordinate geometry of straight lines",
          "Trigonometry (sine/cosine rules, radians)",
          "Differentiation of xⁿ, tangents and normals",
          "Integration of powers of x",
        ],
      },
      {
        title: "Pure Mathematics 2 (P2)",
        code: "WMA12",
        topics: [
          "Proof, algebra and functions",
          "Coordinate geometry of circles",
          "Sequences and series",
          "Exponentials and logarithms",
          "Trigonometric identities and equations",
          "Differentiation (stationary points, rates of change)",
          "Integration (trapezium rule, areas under curves)",
        ],
      },
      {
        title: "Pure Mathematics 3 (P3)",
        code: "WMA13",
        topics: [
          "Algebra and functions (modulus, functions, partial fractions)",
          "Trigonometry (addition, double-angle and half-angle formulae)",
          "Exponentials and logarithms (modelling, equations)",
          "Differentiation (chain/product/quotient, implicit, parametric)",
          "Integration (substitution, parts, volumes, numerical methods)",
        ],
      },
      {
        title: "Pure Mathematics 4 (P4)",
        code: "WMA14",
        topics: [
          "Proof (including proof by contradiction)",
          "Algebra and functions (partial fractions)",
          "Coordinate geometry (parametric equations)",
          "Binomial expansion for any index",
          "Differentiation (implicit/parametric, rates)",
          "Integration (substitution, parts, differential equations)",
          "Vectors in 2D and 3D (lines, intersections)",
        ],
      },
      {
        title: "Applied units — choose two (e.g. M1 + S1)",
        code: "M1 / S1 / S2 / M2 / D1",
        topics: [
          "Mechanics 1: models, vectors, kinematics, dynamics, statics, moments",
          "Mechanics 2: momentum, energy, circular motion, collisions",
          "Statistics 1: representation, probability, correlation, Normal distribution",
          "Statistics 2: binomial, conditional probability, hypothesis testing",
          "Decision 1: algorithms, graph theory, networks, critical path analysis",
        ],
      },
    ],
    keyDifferences: [
      "JEE is one integrated, compulsory 14-unit exam with no choice; IAL Maths is modular — 4 compulsory Pure units plus a choice of 2 applied units (Mechanics/Statistics/Decision).",
      "JEE tests a much wider pure-maths range in one sitting; IAL splits pure content across P1-P4 and lets students resit individual units.",
      "IAL requires a rigorous 'proof' strand (P2/P4, incl. contradiction) that JEE does not assess as a standalone topic.",
      "IAL's applied strand (mechanics/statistics/decision) is compulsory and significant; JEE's statistics & probability is a smaller portion of one paper.",
      "Complex numbers, matrices/determinants, permutations & combinations and full 3D geometry are core JEE topics that IAL Maths does not cover at all.",
      "Differential equations appear in both, but JEE goes deeper (order/degree, general solutions) while IAL keeps them to basic separable/linear forms in P4.",
    ],
    onlyInJEE: [
      "Complex numbers & Argand plane, De Moivre's theorem, roots of unity",
      "Matrices and determinants (linear algebra: adjoint, inverse, Cramer's rule)",
      "Permutations and combinations (counting theory)",
      "Binomial theorem for rational/infinite indices (full series expansion)",
      "Three-dimensional geometry (planes, shortest distance, coplanarity)",
      "Solution of triangles (sine/cosine rules applied to triangles) and inverse trigonometric functions",
      "Deep probability theory: Bayes' theorem, full random-variable distributions",
      "L'Hospital's rule and formal limits/continuity analysis",
      "Multivariable-style calculus extension (partial derivatives are outside IAL Maths)",
    ],
    onlyInIAL: [
      "Structured proof techniques (deduction, contradiction, algebraic proof)",
      "Decision Mathematics (algorithms, graph theory, networks, critical path) — if D1 chosen",
      "Mechanics & Statistics as dedicated, assessed applied strands (M1/M2, S1/S2)",
      "Correlation and regression with the Normal distribution (S1)",
      "Trapezium rule and numerical integration methods",
      "Rigorous treatment of partial fractions, modulus functions and function transformations",
      "Modular, resat-able unit structure with UMS grading (A* requires P3/P4 threshold)",
    ],
  },

  // -------------------------------------------------------------- CHEMISTRY --
  {
    slug: "chemistry",
    label: "Chemistry",
    badge: "⚗️",
    jeeCode: "NTA JEE Main 2027 · Paper 1 (Chemistry)",
    edexcelCode: "Pearson Edexcel IAL Chemistry · YCH11",
    jeeIntro:
      "A broad 20-unit syllabus split into Physical, Inorganic and Organic chemistry, all examined in one paper. Heavy weighting on physical chemistry fundamentals, the periodic table, and a large organic chemistry component including biomolecules and practical principles.",
    edexcelIntro:
      "A modular 6-unit qualification. Units 1-2 cover structure, bonding, energetics, groups and intro organic; units 4-5 cover rates, equilibria, further organic, transition metals and nitrogen chemistry. Two units (3 and 6) assess practical skills by written exam (10% each).",
    jeeUnits: [
      {
        title: "Physical · Some Basic Concepts in Chemistry",
        topics: [
          "Atoms, molecules, mole concept and stoichiometry",
          "Mole concept, limiting reagents",
        ],
      },
      {
        title: "Physical · Atomic Structure",
        topics: [
          "Bohr model, quantum numbers, orbitals",
          "de Broglie relation, dual nature",
        ],
      },
      {
        title: "Physical · Chemical Thermodynamics",
        topics: [
          "First and second laws, enthalpy, internal energy",
          "Gibbs free energy and entropy",
        ],
      },
      {
        title: "Physical · Solutions",
        topics: [
          "Types of solutions, Raoult's law",
          "Colligative properties, van't Hoff factor",
        ],
      },
      {
        title: "Physical · Equilibrium",
        topics: [
          "Chemical and ionic equilibrium, Le Chatelier's principle",
          "pH, buffers, solubility product",
        ],
      },
      {
        title: "Physical · Redox & Electrochemistry",
        topics: [
          "Oxidation states, balancing redox reactions",
          "EMF, Nernst equation, galvanic and electrolytic cells",
        ],
      },
      {
        title: "Physical · Chemical Kinetics",
        topics: [
          "Rate laws, order and molecularity",
          "Mechanisms, Arrhenius equation",
        ],
      },
      {
        title: "Inorganic · Chemical Bonding",
        topics: [
          "VSEPR, hybridisation, molecular orbital theory",
          "Bond parameters, hydrogen bonding, intermolecular forces",
        ],
      },
      {
        title: "Inorganic · Classification & Periodicity",
        topics: ["Periodic trends in properties of elements"],
      },
      {
        title: "Inorganic · p-Block Elements",
        topics: [
          "Groups 13-18 elements and their compounds",
          "Oxoacids of P, S, N; inter-halogen compounds",
        ],
      },
      {
        title: "Inorganic · d- and f-Block Elements",
        topics: [
          "Transition elements, lanthanides and actinides",
          "Oxidation states, colour, catalytic properties",
        ],
      },
      {
        title: "Inorganic · Coordination Compounds",
        topics: [
          "Werner's theory, IUPAC naming, isomerism",
          "Crystal field theory and applications",
        ],
      },
      {
        title: "Organic · Purification & Characterisation",
        topics: [
          "Chromatography, qualitative and quantitative analysis",
          "Characterisation of organic compounds",
        ],
      },
      {
        title: "Organic · Basic Principles (GOC)",
        topics: [
          "Inductive effect, resonance, hyperconjugation",
          "Carbocation stability, types of reactions",
        ],
      },
      {
        title: "Organic · Hydrocarbons",
        topics: [
          "Alkanes, alkenes, alkynes",
          "Aromatic hydrocarbons",
        ],
      },
      {
        title: "Organic · Compounds with Halogens",
        topics: ["Haloalkanes and haloarenes: reactions and mechanisms"],
      },
      {
        title: "Organic · Compounds with Oxygen",
        topics: [
          "Alcohols, phenols, ethers",
          "Aldehydes, ketones, carboxylic acids",
        ],
      },
      {
        title: "Organic · Compounds with Nitrogen",
        topics: ["Amines, amides, nitriles and related compounds"],
      },
      {
        title: "Organic · Biomolecules",
        topics: [
          "Carbohydrates, proteins, amino acids",
          "Vitamins, nucleic acids (DNA/RNA)",
        ],
      },
      {
        title: "Practical · Principles of Practical Chemistry",
        topics: ["Laboratory techniques, analysis and experiments"],
      },
    ],
    edexcelUnits: [
      {
        title: "Structure, Bonding & Intro Organic Chemistry",
        code: "WCH11",
        topics: [
          "Formulae, equations and amount of substance (mole, stoichiometry)",
          "Atomic structure and the periodic table (electron configuration, trends)",
          "Bonding and structure (ionic, covalent, metallic, intermolecular forces)",
          "Introductory organic chemistry and alkanes (nomenclature, isomerism)",
        ],
      },
      {
        title: "Energetics, Group Chemistry, Halogenoalkanes & Alcohols",
        code: "WCH12",
        topics: [
          "Energetics: enthalpy changes, Hess's law, bond enthalpies",
          "Born-Haber cycles and lattice energy",
          "Group 1, 2 and 7 (halogen) chemistry",
          "Halogenoalkanes, alcohols and carbonyl compounds (preparation & mechanisms)",
          "Analytical techniques: IR and mass spectrometry",
        ],
      },
      {
        title: "Practical Skills in Chemistry I",
        code: "WCH13",
        topics: [
          "Experimental design and measurement",
          "Data processing, analysis and evaluation (from Units 1-2)",
        ],
      },
      {
        title: "Rates, Equilibria & Further Organic Chemistry",
        code: "WCH14",
        topics: [
          "Kinetics: rate equations, order, Arrhenius, collision theory",
          "Entropy and Gibbs free energy",
          "Equilibria (Kc, Kp), acid-base equilibria, buffers, solubility product",
          "Further organic: arenes/benzene, electrophilic substitution",
          "Carbonyls, carboxylic acids and chirality",
          "Spectroscopic technique: NMR",
        ],
      },
      {
        title: "Transition Metals & Organic Nitrogen Chemistry",
        code: "WCH15",
        topics: [
          "Redox equilibria: electrode potentials and electrochemical cells",
          "Transition metal properties, complexes, colour, ligands, catalysis",
          "Organic nitrogen: amines, amides, amino acids, proteins, DNA",
        ],
      },
      {
        title: "Practical Skills in Chemistry II",
        code: "WCH16",
        topics: [
          "Advanced practical analysis and evaluation (across the course)",
        ],
      },
    ],
    keyDifferences: [
      "JEE spreads chemistry across 20 units in one paper; IAL uses 4 theory units plus 2 written practical-skills units (20% of the grade).",
      "JEE gives full standalone units to d- and f-block elements and to biomolecules; IAL folds transition metals into one unit and does not have a biomolecules unit.",
      "IAL places much more emphasis on reaction mechanisms (halogenoalkanes, alcohols, electrophilic substitution) and on spectroscopy (IR, MS, NMR); JEE emphasises breadth of reaction types and principles.",
      "JEE has a dedicated 'Purification and Characterisation' unit and a 'Principles of Practical Chemistry' unit; IAL assesses practicals through two written papers rather than a broad theory unit.",
      "Both cover energetics, kinetics and equilibria, but IAL builds a more stepwise physical-chemistry narrative (entropy, Gibbs, electrode potentials) while JEE tests them as discrete topics.",
      "JEE's organic chemistry is organised by functional-group class across many units; IAL's organic chemistry is threaded through Units 1, 2, 4 and 5.",
    ],
    onlyInJEE: [
      "d- and f-block elements as a full standalone unit (including lanthanides/actinides)",
      "Biomolecules (carbohydrates, proteins, vitamins, nucleic acids)",
      "Dedicated organic characterisation / purification unit (chromatography, quantitative organic analysis)",
      "In-depth atomic structure & quantum theory (quantum numbers, orbitals)",
      "Full periodic classification and periodicity of elements as a unit",
      "Ammonia/nitriles and the wider nitrogen-organic family beyond amines/amides",
      "Practical chemistry as a broad principles unit",
    ],
    onlyInIAL: [
      "Mechanism-led organic chemistry: halogenoalkanes, alcohols, carbonyl and electrophilic-substitution mechanisms",
      "Dedicated spectroscopy content: IR, mass spectrometry and NMR (Unit 5)",
      "Detailed chirality and stereochemistry of organic compounds (Unit 4)",
      "Systematic group chemistry for Groups 1, 2 and 7",
      "Energetics strand: Born-Haber cycles and lattice energy",
      "Transition-metal complex chemistry (ligands, colour, catalytic and redox roles) in depth",
      "Two assessed practical-skills papers (20% of the qualification)",
    ],
  },

  // ---------------------------------------------------------------- PHYSICS --
  {
    slug: "physics",
    label: "Physics",
    badge: "🔭",
    jeeCode: "NTA JEE Main 2027 · Paper 1 (Physics)",
    edexcelCode: "Pearson Edexcel IAL Physics · YPH11",
    jeeIntro:
      "A 20-unit syllabus spanning mechanics, thermodynamics, waves, electricity and magnetism, optics, modern physics and electronic devices, plus experimental skills. All topics are examined in a single paper with strong weighting on electrodynamics, mechanics and modern physics.",
    edexcelIntro:
      "A modular 6-unit qualification. Units 1-2 (IAS) cover mechanics & materials and waves & electricity; units 4-5 (IA2) cover further mechanics, fields and particles, and thermodynamics, radiation, oscillations and cosmology. Units 3 and 6 are written practical-skills papers (10% each).",
    jeeUnits: [
      { title: "Units and Measurements", topics: ["SI units, significant figures, dimensional analysis"] },
      { title: "Kinematics", topics: ["Motion in a straight line and in a plane, projectiles"] },
      { title: "Laws of Motion", topics: ["Newton's laws, friction, momentum, equilibrium"] },
      { title: "Work, Energy and Power", topics: ["Work, energy, power, conservation laws"] },
      { title: "Rotational Motion", topics: ["Moment of inertia, torque, angular momentum, theorems of axes"] },
      { title: "Gravitation", topics: ["Universal gravitation, orbits, escape velocity"] },
      { title: "Properties of Solids and Liquids", topics: ["Elasticity, surface tension, fluids, viscosity"] },
      { title: "Thermodynamics", topics: ["Laws of thermodynamics, heat transfer"] },
      { title: "Kinetic Theory of Gases", topics: ["Ideal gas, kinetic theory, gas laws"] },
      { title: "Oscillations and Waves", topics: ["SHM, wave motion, superposition, Doppler effect"] },
      { title: "Electrostatics", topics: ["Coulomb's law, Gauss's law, electric potential, capacitors, dielectrics"] },
      { title: "Current Electricity", topics: ["Ohm's law, Kirchhoff's laws, circuits, cells"] },
      { title: "Magnetic Effects of Current and Magnetism", topics: ["Magnetic fields, forces, magnetic materials"] },
      { title: "Electromagnetic Induction and AC", topics: ["Faraday's/Lenz's laws, LCR circuits, transformers"] },
      { title: "Electromagnetic Waves", topics: ["EM spectrum, propagation, production"] },
      { title: "Optics", topics: ["Ray optics (mirrors, lenses), wave optics (interference, diffraction, polarisation)"] },
      { title: "Dual Nature of Matter and Radiation", topics: ["Photoelectric effect, de Broglie, matter waves"] },
      { title: "Atoms and Nuclei", topics: ["Atomic models, spectra, nuclear physics, radioactivity"] },
      { title: "Electronic Devices", topics: ["Semiconductors, diodes, transistors, logic gates, circuits"] },
      { title: "Experimental Skills", topics: ["Laboratory instruments, measurements, experiments"] },
    ],
    edexcelUnits: [
      {
        title: "Mechanics and Materials",
        code: "WPH11",
        topics: [
          "Motion, forces and Newton's laws",
          "Work, energy and power",
          "Momentum and materials (Hooke's law, Young modulus, fluids)",
        ],
      },
      {
        title: "Waves and Electricity",
        code: "WPH12",
        topics: [
          "Waves, superposition, stationary waves, diffraction, refraction",
          "Polarisation and the particle nature of light (photoelectric effect)",
          "Electric circuits, resistivity, internal resistance, components",
        ],
      },
      {
        title: "Practical Skills in Physics I",
        code: "WPH13",
        topics: [
          "Experimental techniques from Units 1 and 2",
          "Planning, data handling, uncertainties and evaluation",
        ],
      },
      {
        title: "Further Mechanics, Fields and Particles",
        code: "WPH14",
        topics: [
          "Momentum in two dimensions, circular motion",
          "Electric fields, radial fields, Coulomb's law, capacitors",
          "Magnetic fields, electric motors, generating electricity",
          "Particle physics (fundamental particles, quarks, Standard Model)",
        ],
      },
      {
        title: "Thermodynamics, Radiation, Oscillations and Cosmology",
        code: "WPH15",
        topics: [
          "Thermal physics and ideal gases",
          "Nuclear radiation and radioactive decay",
          "Oscillations (simple harmonic motion, resonance)",
          "Gravitational fields, astrophysics and cosmology",
        ],
      },
      {
        title: "Practical Skills in Physics II",
        code: "WPH16",
        topics: [
          "Advanced practical analysis and evaluation (across the course)",
        ],
      },
    ],
    keyDifferences: [
      "JEE physics is a single 20-unit paper; IAL is modular — 4 theory units plus 2 written practical-skills units (20% of the grade).",
      "JEE has standalone, deep units for current electricity, magnetism, EM induction, EM waves, electronic devices and optics; IAL distributes these across fewer, broader units.",
      "IAL includes astrophysics/cosmology and particle physics as explicit content; JEE does not cover cosmology or particle physics.",
      "JEE tests electronic devices (semiconductors, diodes, transistors, logic gates) as a unit; IAL does not.",
      "Both teach mechanics, waves, electricity, fields and thermodynamics, but JEE places more depth on calculation-heavy electrodynamics and modern physics, while IAL adds materials, cosmology and particle physics.",
      "Practical skills: JEE has a single experimental-skills section; IAL assesses practicals through two separate written papers worth 20%.",
    ],
    onlyInJEE: [
      "Electronic devices: semiconductors, diodes, transistors and logic gates",
      "Electromagnetic waves as a standalone unit (EM spectrum, production and propagation)",
      "Detailed current electricity and circuit theory (heavy calculation content)",
      "Deep magnetism and magnetic effects of current as a unit",
      "Electromagnetic induction, AC and LCR circuits in depth",
      "Ray optics (mirrors and lenses) with a full optics unit",
      "Dual nature of matter and radiation in depth (photoelectric effect, de Broglie)",
      "Detailed rotational motion and gravitation as separate units",
      "Properties of solids, liquids and kinetic theory as separate units",
    ],
    onlyInIAL: [
      "Astrophysics and cosmology (stellar classification, life cycles, expanding universe)",
      "Particle physics (fundamental particles, quarks, Standard Model, accelerators)",
      "Mechanics of materials: stress, strain, Young modulus and fluid properties",
      "Capacitor charging/discharging and transient behaviour",
      "Gravitational fields as a field theory (in addition to force-based gravity)",
      "Polarisation and wave-optics content within the waves unit",
      "Two assessed practical-skills papers (20% of the qualification)",
    ],
  },
];
