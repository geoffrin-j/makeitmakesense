# Class 12 Physics and Chemistry: plan

Both courses are complete: every chapter has its lessons, visuals, practice bank and 27-mark chapter test.
To add or revise a lesson, follow `docs/course-blueprint.md` and the "Adding a topic" steps in `CLAUDE.md`.

Sources (2026-27 reprints): Physics `../PhysicsResource/class 12` (Part I, Chapters 1–8) and
`../PhysicsResource/leph2dd` (Part II, Chapters 9–14); Chemistry `../ChemistryResource/lech1dd` (Part I,
Chapters 1–5) and `../ChemistryResource/lech2dd` (Part II, Chapters 6–10). Lesson lists follow the books'
sections. Nuclei includes a short Radioactivity section (types of decay only), Biomolecules includes Hormones,
and Alcohols includes commercially important alcohols. Check these against the year's syllabus before
writing practice banks, in case they're in the book but not examined.

## Marks weightage (theory, 70) and practice-bank size

Practice items for each form × difficulty pair = round(2 × chapter marks / 3). A unit's marks are split
evenly over its chapters.
<!-- REVIEW: check these figures against the current year's syllabus before building the banks. -->

### Physics 12

| Unit | Chapters | Marks | Per chapter | Items per pair |
|---|---|---|---|---|
| Electrostatics + Current Electricity | 1, 2, 3 | 16 | 5.3 | 4 |
| Magnetic Effects and Magnetism + EMI and AC | 4, 5, 6, 7 | 17 | 4.25 | 3 |
| EM Waves + Optics | 8, 9, 10 | 18 | 6 | 4 |
| Dual Nature + Atoms and Nuclei | 11, 12, 13 | 12 | 4 | 3 |
| Electronic Devices | 14 | 7 | 7 | 5 |

### Chemistry 12

| Chapter | Marks | Items per pair |
|---|---|---|
| 1 Solutions | 7 | 5 |
| 2 Electrochemistry | 9 | 6 |
| 3 Chemical Kinetics | 7 | 5 |
| 4 The d- and f-Block Elements | 7 | 5 |
| 5 Coordination Compounds | 7 | 5 |
| 6 Haloalkanes and Haloarenes | 6 | 4 |
| 7 Alcohols, Phenols and Ethers | 6 | 4 |
| 8 Aldehydes, Ketones and Carboxylic Acids | 8 | 5 |
| 9 Amines | 6 | 4 |
| 10 Biomolecules | 7 | 5 |

## Settings

- `FORMS`, AR options and `PER` (items per form × level for every chapter) for both courses are in `scripts/practice/bank.py`.
- `paperLevels` is set for Physics 12 (15/70/15) and Chemistry 12 (18/64/18), both marked REVIEW.

## Progress

| Course | Chapter | Lessons | Visuals | Derivations | Practice bank |
|---|---|---|---|---|---|
| Physics 12 | 1 Electric Charges and Fields | 13 | `field-lines` | 8 (see `docs/physics-12-derivations.md`) | 72; `electric_charges.py` |
| Physics 12 | 2 Electrostatic Potential and Capacitance | 14 | `capacitor`, `equipotentials` | 11 | 72; `potential_capacitance.py` |
| Physics 12 | 3 Current Electricity | 11 | `wheatstone`, `internal-resistance` | 9 | 72; `current_electricity.py` |
| Physics 12 | 4 Moving Charges and Magnetism | 11 | `charge-in-field` | 11 | 54; `moving_charges.py` |
| Physics 12 | 5 Magnetism and Matter | 8 | `magnetic-dipole` | 3 | 54; `magnetism_matter.py` |
| Physics 12 | 6 Electromagnetic Induction | 8 | `sliding-rod`, `ac-generator` | 8 | 54; `induction.py` |
| Physics 12 | 7 Alternating Current | 8 | `lcr-resonance`, `ac-phasors` | 8 | 54; `alternating_current.py` |
| Physics 12 | 8 Electromagnetic Waves | 4 of 4 | `em-wave`, `em-spectrum` | Displacement current equals conduction current (charging capacitor) | 72 items (4 per form × difficulty); `scripts/practice/physics-12/em_waves.py` |
| Physics 12 | 9 Ray Optics and Optical Instruments | 10 | `lens-rays`, `critical-angle`, `mirror-rays`, `prism-deviation` | 8 (see `docs/physics-12-derivations.md`) | 72; `ray_optics.py` |
| Physics 12 | 10 Wave Optics | 7 | `ydse`, `malus`, `single-slit` | 5 | 72; `wave_optics.py` |
| Physics 12 | 11 Dual Nature of Radiation and Matter | 7 | `photoelectric` | 2 | 54; `dual_nature.py` |
| Physics 12 | 12 Atoms | 7 | `hydrogen-levels`, `bohr-waves` | 5 | 54; `atoms.py` |
| Physics 12 | 13 Nuclei | 8 | `binding-energy` | 2 | 54; `nuclei.py` |
| Physics 12 | 14 Semiconductor Electronics | 6 | `rectifier`, `diode-iv` | none (descriptive chapter) | 90; `semiconductors.py` |
| Chemistry 12 | 1 Solutions | 11 | `vapour-pressure`, `osmosis` | 6: Raoult total pressure and vapour composition; relative lowering = x₂ and M₂; M₂ from ΔTb; M₂ from ΔTf; M₂ from π; α from i | 90; `solutions.py` |
| Chemistry 12 | 2 Electrochemistry | 12 | `galvanic-cell`, `molar-conductivity` | 5: Nernst for the Daniell cell; E°cell and K; α and Ka from Λm; mass deposited m = MIt/nF (plus ΔG = −nFE) | 108; `electrochemistry.py` |
| Chemistry 12 | 3 Chemical Kinetics | 11 | `conc-time`, `maxwell-boltzmann` | 6: units of k; zero-order and first-order integrated equations; both half-lives; Arrhenius at two temperatures (gas-phase first order in a chat) | 90; `kinetics.py` |
| Chemistry 12 | 4 The d- and f-Block Elements | 12 | `transition-trends`, `ion-magnetism` | None needed (descriptive chapter; spin-only moments, oxidation states and titration stoichiometry are worked) | 90; `d_f_block.py` |
| Chemistry 12 | 5 Coordination Compounds | 14 of 14 | `cf-splitting`, `isomers` | None needed (no derivations in this chapter) | 90 items (5 per form × difficulty); `scripts/practice/chemistry-12/coordination.py` |
| Chemistry 12 | 6 Haloalkanes and Haloarenes | 11 | `substitution-mechanism` | None needed (organic; mechanisms and conversions are worked) | 72; `haloalkanes.py` |
| Chemistry 12 | 7 Alcohols, Phenols and Ethers | 11 | `acidity-ladder` | None needed (organic; mechanisms of hydration, dehydration and ether formation are taught) | 72; `alcohols.py` |
| Chemistry 12 | 8 Aldehydes, Ketones and Carboxylic Acids | 11 | `carbonyl-tests` (and `acidity-ladder`) | None needed (organic; mechanisms of nucleophilic addition, aldol and Cannizzaro are taught) | 90; `carbonyls.py` |
| Chemistry 12 | 9 Amines | 8 | `basicity-ladder` | None needed (organic) | 72; `amines.py` |
| Chemistry 12 | 10 Biomolecules | 12 | `protein-levels`, `dna-pairing` | None needed (descriptive; the evidence for glucose's structure is taught step by step) | 90; `biomolecules.py` |

Chapter 8 follows the 2026-27 book: no energy density, momentum or radiation pressure of EM waves (dropped in the
rationalised syllabus). Both Class 12 catalogs are in `CATALOGS` in `netlify/shared/llm.ts`, so answer checking and hints work.

Chapter 8 is complete: lessons, visuals, derivation, practice bank (all numericals checked in the script's `check()`,
key-point check passes) and the 27-mark paper-style chapter test, walked in a browser at 340 and 390 px.
Run the bank with `BANK_COURSE=physics-12 python3 scripts/practice/physics-12/em_waves.py`; once built, the topic files
are the source of truth.

Chemistry Chapter 5 is complete: 14 lessons following the 2026-27 book (it still includes 5.6 Bonding in Metal
Carbonyls, so that has a lesson; the catalog's planned list was revised to match), two visuals, a 90-item bank and the
27-mark chapter test, walked in a browser at 340 and 390 px. Long IUPAC names wrap on phones (`main { overflow-wrap:
break-word }` in styles.css). Run the bank with `python3 scripts/practice/chemistry-12/coordination.py`.

Physics Part II (Chapters 9–14) is complete, following the 2026-27 reprint: 45 lessons, 9 visuals (in
`visuals-optics.tsx` and `visuals-modern.tsx`), practice banks of 396 items in all, and a 27-mark chapter test for
each chapter, all walked in a browser at 340 and 390 px. Bank scripts are in `scripts/practice/physics-12/`; once
built, the topic files are the source of truth.

Physics Part I (Chapters 1–7) is complete, following the 2026-27 reprint (`../PhysicsResource/class 12`): 73 lessons,
7 visuals (`visuals-electric.tsx`, `visuals-magnetic.tsx`), banks of 432 items, and a 27-mark chapter test for each
chapter, all walked in a browser at 340 and 390 px. Left out, as in the rationalised book: meter bridge, potentiometer
and colour code (Ch 3); velocity selector and toroid (Ch 4); the Earth's magnetism, hysteresis and Curie's law (Ch 5);
eddy currents (Ch 6, mentioned only as a transformer loss in Ch 7); LC oscillations and the quality factor (Ch 7).
With Part II, all 14 Physics 12 chapters are written: 122 lessons and 900 practice items.
On 2026-11-28 Physics 12 was brought up to Class 11's level: worked examples for the 17 lessons that teach a numerical
but had none (dipole field, charge densities, work function, photon energy, potential, mirror focal lengths, refraction
at a curved surface, doping, two-source intensity, light in a medium, Malus's law, fusion energy, rectifier output, de Broglie
waves in an orbit, closest approach, dielectrics, decay chains); 9 more visuals (`visuals-extra.tsx`: mirror rays, prism
deviation, single slit, AC phasors, AC generator, diode I–V, Bohr orbit waves, equipotentials, internal resistance), 26 in all;
and drawn figures in the practice banks (graphs, circuits, field and set-up diagrams, "which graph?" panels), from
`scripts/practice/physics-12/figs12p.py`, which each chapter script applies before `build()`. Every figure was checked at
340 px in both themes. Lessons without a worked example now teach no numerical (for example Huygens' principle, Lenz's law, the p-n junction).

Chemistry 12 is complete (written 2026-11-27 to 2026-11-28, to the same standard as Class 11 Chemistry: about 300 words
of teaching per lesson, worked examples, derivation panels where the exam asks for them, interactive visuals, banks and
chapter tests). All ten chapters follow the 2026-27 reprint: 113 lessons, 864 practice items and 16 visuals
(`visuals.tsx`, `visuals-physical.tsx` for Chapters 1–4, `visuals-organic.tsx` for Chapters 6–10), each chapter walked in a
browser at 340 and 390 px. Like Class 11, the banks include drawn-graph questions (10 figures, from
`scripts/practice/chemistry-12/figs12.py`): vapour pressure–composition sketches, a total-pressure line and boiling-point
curves (Solutions); Λm–√c sketches, the KCl extrapolation and E against log Q (Electrochemistry); rate-graph shapes,
an I-131 decay curve, an Arrhenius line and energy distributions (Kinetics). Each was checked at 340 px in both themes. Points to check against the book are marked `// REVIEW:` in the lesson files: titanium's density
(the book's table says 4.1 g cm⁻³), the Wacker process (the book says ethyne; ethene is used) and the pressure for
chlorobenzene → phenol (300 atm in Chapter 6, 320 atm in Chapter 7). Bank scripts are in `scripts/practice/chemistry-12/`;
once built, the topic files are the source of truth.
