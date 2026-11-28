# IGCSE Chemistry (course `igcse-chemistry`)

Cambridge IGCSE Chemistry 0620, following the **2026–2028 syllabus** (version 2, August 2026; the only
change from version 1 is the Assessment Overview). Built the same way as IGCSE Physics
(`docs/igcse-physics.md`): same papers, question forms, levels, tools and marking.

## Sources used
- Official syllabus PDF from cambridgeinternational.org (Topic 1 learning outcomes, assessment overview).
- 2023 specimen papers and past papers in `../IGCSE_Chemistry` (read-only), for question style and
  mark-scheme wording only. Questions on the site are our own.
- `../IGCSE_Chemistry/Chemistry IGCSE.pdf`: the user's syllabus outline and draft notes, used as background.

## Papers
Same as Physics: Paper 1/2 (40 MCQ, 45 min), Paper 3/4 (theory, 80 marks, 1 h 15 min), Paper 5/6
(practical). Core and Supplement (Extended) as in the syllabus.

## Unit 1 · States of matter
| Chapter | Topics |
|---|---|
| 1.1 Solids, liquids and gases | States and the particle model; changes of state; heating and cooling curves (Extended); gas volume, temperature and pressure |
| 1.2 Diffusion | Diffusion; diffusion and relative molecular mass (Extended) |

Supplement outcomes (tagged Extended): explaining changes of state with kinetic particle theory,
interpreting heating and cooling curves, explaining the effect of temperature and pressure on gas volume,
and the effect of Mr on the rate of diffusion (Mr is introduced briefly here; Topic 3 covers it fully).

Visuals (`src/courses/igcse-chemistry/visuals.tsx`, classes `ic-*`): particles in each state, heating
curve of water, gas syringe (temperature and pressure), diffusion spreading (air or water, temperature),
ammonia–hydrogen chloride tube (three gas pairs).

## Unit 2 · Atoms, elements and compounds
| Chapter | Topics |
|---|---|
| 2.1 Elements, compounds and mixtures | Elements, compounds and mixtures |
| 2.2 Atomic structure and the Periodic Table | Inside the atom; electron shells and the Periodic Table |
| 2.3 Isotopes | Isotopes; relative atomic mass from abundances (Extended) |
| 2.4 Ions and ionic bonds | Ions and ionic bonding; properties of ionic compounds (giant lattice, Extended) |
| 2.5 Simple molecules and covalent bonds | Covalent bonds and dot-and-cross diagrams (double/triple bonds Extended); properties of simple molecular substances (intermolecular forces, Extended) |
| 2.6 Giant covalent structures | Diamond, graphite and silicon(IV) oxide (SiO₂ Extended) |
| 2.7 Metallic bonding | Metallic bonding (all Extended) |

Visuals: atom builder (protons/neutrons/electrons and shells), ionic transfer (NaCl, MgO, LiF, CaCl₂),
dot-and-cross molecules (H₂, Cl₂, HCl, H₂O, NH₃, CH₄; Extended O₂, N₂, CO₂), giant structures
(NaCl, diamond, graphite, metal).

## Practice bank
- Chapter scripts: `scripts/practice/igcse-chemistry/c1_1.py`, `c1_2.py` (figures in `chemfigs.py`).
  Run each, then `python3 scripts/practice/calc_schemes.py` (it covers both IGCSE courses).
- Counts (`PER["igcse-chemistry"]` in `bank.py`): 2 per form × level, practical 4, MCQ 10 (1.1) and
  6 (1.2) per level, so the unit has 48 MCQs for a full 40-question paper. Unit 1: 144 questions.
- **Particle diagrams** (`kind: "particles"`, `PARTICLES(...)` in `bank.py`): she taps to place particles
  in a box (optional "Snap to rows"); marked on the device (`src/lib/particles.ts`) for separation
  (touching / far apart), arrangement (regular rows / irregular / random and spread out) and number of
  particles (the number only counts with a correct feature), 3 marks. Tests score the share of marks.
- Drawn instruments added for chemistry: thermometer and gas syringe (`instruments.py`).
- Data tables in question text: lines starting with `|` render as a table (`RichText`).
- Unit 2 scripts: `c2a.py` (2.1–2.3) and `c2b.py` (2.4–2.7); dot-and-cross figures for questions in
  `dotcross.py` (`atom`, `ionic`, `molecule`, ready-made H2 … MgO). Counts are set per section, since
  some sections have no calculation or practical content (no calculations in 2.1, 2.6 or 2.7; no
  practicals in 2.2 or 2.3). Unit 2: 327 questions.
- Typed answers (from Computer Science) are reused for counting particles, formulae and electronic
  configurations: format `config` accepts "2,8,1", "2.8.1" or "2 8 1".
- Calculations (19, with mark schemes): ranges of temperature, volume changes, rates (°C/min, cm/min,
  cm/s, cm/h), Mr values and decisions. The marker accepts °C typed as C, oC or deg C.

## Status
| Unit | Lessons | Practice bank |
|---|---|---|
| 1 States of matter | 6 topics | 144 (48 MCQ, 24 practical, 12 graphs & diagrams incl. 3 particle drawings; 19 calculations marked by mark scheme) |
| 2 Atoms, elements and compounds | 10 topics | 327 (126 MCQ, 18 practical, 30 graphs & diagrams incl. dot-and-cross figures; 7 Aᵣ calculations marked by mark scheme) |
| 3 Stoichiometry onwards | Listed as "Coming soon" | Not yet |

Next for Units 1 and 2: teacher review, then a pilot with past-paper questions (as for Physics).
