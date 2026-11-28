# IGCSE Physics (course `igcse-physics`)

Cambridge IGCSE Physics 0625, following the **2026–2028 syllabus** (version 2, December 2025). The **2029 syllabus** (version 1,
published September 2026, `../IGCSE-Physics/Physics-764332-2029-syllabus.pdf`) has "no significant changes which affect
teaching", so the course serves both.
Aim: students understand each idea well enough to teach it, and are ready for the board papers.

## Sources used
- Official syllabus PDF from cambridgeinternational.org (content, assessment overview, command words,
  mathematical requirements, practical skills). Extracted text is not kept in the repo.
- 2023 specimen papers and the past papers in `../IGCSE-Physics` (read-only), for question style only.
  Questions on the site are our own; never copy past-paper wording, numbers or diagrams.
- `../IGCSE-Physics/Physics.pdf`: the user's syllabus outline and draft Unit 1 notes (home experiments,
  everyday applications), used as background.

## Papers this course prepares for
| Paper | Format | Weight |
|---|---|---|
| 1 (Core) / 2 (Extended) | 40 four-option MCQ, 45 min, 40 marks | 30% |
| 3 (Core) / 4 (Extended) | short-answer and structured questions, 1 h 15 min, 80 marks | 50% |
| 5 / 6 | practical test / alternative to practical, 40 marks | 20% |

Command words (state, define, describe, explain, calculate, determine, suggest, sketch…) are used as in
the syllabus. Units in Cambridge style: m/s, m/s², kg/m³, N/kg, N/m, N m, Pa, J, W; g = 9.8 N/kg.

## Structure
- Chapters are syllabus sections ("1.1"…"1.8"), grouped under the unit heading
  (`unit` on each chapter, shown on the course page).
- **Core and Extended:** Supplement content is marked "Extended" in topic summaries, name-it cards
  and cheat sheets. Practice items carry `extended: true`; the practice list has a "Core only" filter.
- Lesson flow is the same as NCERT, with worldwide everyday examples. Every topic's explain-it screen is
  a "Teach it" prompt, because the aim is to be able to teach the idea to someone else.

## Practice bank
- Forms (`FORMS["igcse-physics"]` in `scripts/practice/bank.py`): MCQ, definition, short answer,
  calculation, descriptive, practical, structured (multi-part, written parts with marks, like Paper 4).
- Levels shown as Easy / Medium / Difficult (`levelNames` in the registry).
- Counts: 2 per form × level pair, weighted by each section's number of syllabus learning outcomes
  (Cambridge gives no marks per topic): 1.1: 2, 1.2: 3, 1.3: 2, 1.4: 2, 1.5: 4, 1.6: 2, 1.7: 3, 1.8: 2
  per pair. MCQs get about 3.5 times as many (Paper 1/2 is 40 MCQs): 8, 13, 6, 6, 21, 6, 16, 6 per
  level. Unit 1: 606 questions, of which 246 are MCQs.
- MCQ options are shuffled evenly over A–D (`EVEN_SHUFFLE` in `bank.py`), as in Cambridge papers.
- Timed MCQ papers (`components/McqPaper.tsx`, `mcqPaper` in the registry): a 40-question, 45-minute
  paper per unit (`#/c/igcse-physics/mcq/unit-1`, linked under the unit heading) and a 15-question
  quiz per chapter (`…/mcq/<chapter>`). Exam conditions: no feedback until the end, a countdown that
  marks the paper when time runs out, free movement between questions, Core (Paper 1) or Extended
  (Paper 2) choice; untried questions first; results by chapter with explanations; wrong answers go
  to Review.
- **Practical-paper skills (Papers 5/6):** two answer types marked on the spot, in mark-scheme
  language: typed answers (`kind: "numeric"`, value + unit + decimal places or significant figures;
  `src/lib/numeric.ts`) and graph plotting (`kind: "plot"`: tap to plot points, drag the best-fit line,
  find the gradient; `components/Practical.tsx`). Readings come from drawn instruments
  (`scripts/practice/instruments.py`). Each chapter has 6 of these (2 per level) on top of the planning
  questions: 48 in Unit 1, including 13 graphs. They are marked in the browser, not by the AI.
- **Graphs & diagrams** (category `diagram`, 6 per chapter, 2 per level): sketch questions
  (`kind: "sketch"`, drawn freehand, marked by key features: start point, rise / fall / flat, and
  curvature of each stretch), force diagrams (`kind: "forces"`: name, one of 8 directions and a size for
  each force; marked for each force, extras and size relations), graph and diagram reading, "which graph"
  panels, and plots where the student first chooses the axis scales (`scaleChoices`; marked against the
  syllabus rule that points use more than half the grid). Marking rules: `src/lib/diagrams.ts`,
  components: `components/Diagrams.tsx`. Pointer positions use the SVG's own transform (`toViewBox`).
- **Calculations marked like a mark scheme** (177 calculations: standalone and parts of structured
  questions): each has a `calc` scheme on its written question, marked in the browser with no AI
  (`src/lib/calc.ts`, `components/Calc.tsx`). She writes her working and types each final answer with
  its unit. C1 method marks are found in the working: an equation in any form, symbols or words
  (`EQUATIONS`), a correct substitution or a correct intermediate value; a correct substitution implies
  the equation, and a right final value earns its method marks. A1 needs the value (rounding allowed),
  the unit (any equivalent unit, e.g. km for m, unless the question names one) and at least 2 significant
  figures unless exact. B1 is a decision (floats or sinks, direction). Error carried forward: later parts
  are marked against her own earlier answers (`ecf`, using p1, p2 … and a1, a2 …). The result shows the
  mark-scheme lines, a note for each lost mark, and the model answer. Schemes live in
  `scripts/practice/calc_schemes.py` (rerun it after rebuilding a chapter bank).
- **Timed unit test** (`#/c/<course>/unit-test/<n>`, `components/UnitTest.tsx`, `unitTest` in the
  registry): a theory paper on the whole unit, like Paper 3 (Core) / Paper 4 (Extended): 15 questions
  (definition, 2 short, 3 calculations, 2 descriptive, practical, 2 graphs & diagrams, 4 structured;
  about 55–60 marks) spread over the unit's chapters, untried questions first, timed at the real
  paper's pace (75 min / 80 marks). Exam conditions (`src/lib/exam.ts`): questions show only their
  inputs, answers stay editable, no hints or feedback; on Finish or at 0:00 every question is marked
  as it stands (blank = 0). Results: score, marks by chapter and by question type, calculation marks
  lost (method, value, unit, significant figures, blank), topics to revisit, then every question with
  its marking. Each attempt is saved (`tests` in progress, `recordTest`) and listed on the start
  screen, for before / after comparisons.
- Chapter test: `paperBlueprint` in the registry (5 MCQ, definition, short answer, 2 calculations,
  descriptive, practical, graphs & diagrams, structured; about 30 marks).

## Status
| Unit | Lessons | Practice bank |
|---|---|---|
| 1 Motion, forces and energy | 29 topics | 702 (246 MCQ, 48 practical-skills, 48 graphs & diagrams; 177 calculations marked by mark scheme) |
| 2 Thermal physics | 10 topics | 324 (132 MCQ, 45 practical-skills, 18 graphs & diagrams incl. particle drawings; 28 calculations marked by mark scheme) |
| 3 Waves | 13 topics | 438 (161 MCQ, 51 practical-skills, 33 graphs & diagrams incl. ray diagrams and oscilloscope traces; 59 calculations marked by mark scheme) |
| 4 Electricity and magnetism | 19 topics | 564 (210 MCQ, 63 practical-skills, 48 graphs & diagrams incl. circuit diagrams, I–V graphs and field patterns; 75 calculations marked by mark scheme) |
| 5 Nuclear physics | Listed (coming soon) | Not yet |
| 6 Space physics | Listed (coming soon) | Not yet |

Units 3–6 appear on the course page in syllabus order, each section as a chapter with its lessons listed as
"Coming soon" (`later` in `catalog.ts`: a chapter with no `topics` and the lesson titles in `upcoming`). To start
a section, write its topics, move them into `topics` and remove their titles from `upcoming`.

## Unit 2 · Thermal physics
- Chapters 2.1 Kinetic particle model of matter (states and particle model; temperature, gas pressure and
  Brownian motion; gases and the kelvin scale, pV = constant), 2.2 Thermal properties and temperature
  (thermal expansion; internal energy and specific heat capacity; melting, boiling and evaporation), 2.3
  Transfer of thermal energy (conduction; convection; thermal radiation; everyday applications).
- Visuals: particles in each state and the water heating curve (shared from IGCSE Chemistry), Brownian
  motion, Boyle's law, convection currents, infrared emission and absorption by surfaces.
- Bank scripts: `scripts/practice/igcse-physics/u2_1.py`, `u2_2.py`, `u2_3.py` (then `calc_schemes.py`).
  Counts by learning outcomes (13, 15, 17): MCQ 13/15/16 per level, practical 5, graphs & diagrams 2, others 3
  (2.3 has 1 calculation per level, since its syllabus has almost none).
- The marker knows K, J/(kg °C) and litres, and the equations T = θ + 273, pV = constant and ΔE = mcΔθ.

## Unit 3 · Waves
- Chapters 3.1 General properties of waves (waves and their features, v = fλ; transverse and longitudinal; reflection,
  refraction and diffraction in a ripple tank), 3.2 Light (reflection; refraction and n; total internal reflection and
  optical fibres; thin lenses and real images; Extended: magnifying glasses and spectacles; dispersion), 3.3
  Electromagnetic spectrum (regions, uses, harm; communication: satellites, Extended: analogue and digital), 3.4 Sound
  (sound waves and their speed; loudness, pitch, echoes, ultrasound).
- Visuals (`visuals-waves.tsx`): wave features, transverse/longitudinal particles, ripple tank (reflection, refraction
  with continuous fronts, diffraction through a gap and at an edge), plane mirror (angles, image), refraction and
  critical angle (n = 1.5), converging-lens ray diagrams (object from 0.5f to 3f, real and virtual images), prism
  dispersion, EM spectrum explorer, analogue vs digital with noise and a repeater, sound (particles and oscilloscope trace).
- Question figures (`scripts/practice/optics.py`): wave graphs, oscilloscope traces, mirrors, flat boundaries,
  rectangular and semicircular blocks, lens ray diagrams, prisms, ripple-tank gaps, EM spectrum boxes.
- Bank scripts: `scripts/practice/igcse-physics/u3_1.py` … `u3_4.py` (then `calc_schemes.py`). Counts by learning
  outcomes (10, 24, 10, 12): MCQ 11/20/12/12 per level; light has 6 practical and 4 diagram items per level.
- The marker knows Hz, kHz, MHz, GHz, μs, nm, km/s and degrees, and the equations v = fλ, n = sin i ÷ sin r,
  n = 1 ÷ sin c and n = speed in air ÷ speed in the material.

## Unit 4 · Electricity and magnetism
- Chapters 4.1 Simple phenomena of magnetism (magnets and magnetic materials; magnetic fields), 4.2 Electrical
  quantities (charge and, Extended, electric fields; current; e.m.f. and p.d.; resistance and, Extended, I–V graphs;
  energy, power and the kW h), 4.3 Electric circuits (components; series; parallel; potential dividers), 4.4 Electrical
  safety (mains hazards; fuses, trip switches and earthing), 4.5 Electromagnetic effects (induction; Extended: the
  a.c. generator; magnetic effect of a current; force on a conductor; the d.c. motor; transformers and transmission).
- Visuals (`visuals-electric.tsx`): bar-magnet field with a plotting compass and two-magnet patterns, electric field
  patterns, series and parallel lamps with meters, I–V graphs, wire resistance, potential divider (resistor, LDR,
  thermistor), kW h cost, induction coil, a.c. generator with its e.m.f. graph, fields of a wire and a solenoid, the
  motor effect, the d.c. motor, the transformer, and power loss in transmission lines.
- Question figures (`scripts/practice/circuits.py`): series loops and parallel branches with standard symbols (cell,
  battery, lamp, resistor, variable resistor, fuse, switch, meters, motor, LDR, thermistor, diode, LED, heater; a
  voltmeter drawn across a part), I–V graphs, bar magnets with traced field lines, a wire between poles, transformers,
  e.m.f.–time graphs; analogue meters are drawn in `u4_2.py`.
- Bank scripts: `u4_1.py` … `u4_5.py`. Counts by learning outcomes (11, 32, 15, 5, 25): MCQ 11/22/15/8/20 per level;
  no calculations in 4.1 (none in the syllabus); 4.4 has one calculation, one practical and one diagram item per level.
- The marker knows Ω, kΩ, MΩ, A, mA, V, kV, mV, C (coulomb), kW h and cents, and the equations R = V ÷ I, P = IV,
  E = IVt, Q = It, E (or V) = W ÷ Q, series and parallel resistance, the potential divider, the turns ratio,
  IₚVₚ = IₛVₛ and P = I²R. Fuse choices are marked as decisions with error carried forward.
