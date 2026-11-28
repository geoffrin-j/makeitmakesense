# Practice-bank tools

Helpers used to write the chapter practice banks (see `docs/course-blueprint.md`).

- `bank.py` — `Q` (written), `M` (MCQ), `AR` (assertion–reason), `CASE` (case study), `graph` / `scene` /
  `panels` (figures), `to_mcq`, `fig`, and `build(course, chapter, items)`, which checks the counts per
  form × difficulty (`FORMS`, `PER`) and writes the items into each topic file between
  `// practice-bank:start` and `// practice-bank:end` (MCQ options are shuffled, fixed per id).
- `AR_OPTIONS_BY` in `bank.py` holds each subject's assertion–reason options (Chemistry's option d differs).
- Cambridge (IGCSE) helpers in `bank.py`: `MC` (MCQ), `W(topic, name, form, marks, level, …)` for
  definition / short / calculation / descriptive / practical, and `ST` (structured question with written
  parts and marks). Pass `ext=True` for Supplement content. Run with `BANK_COURSE=igcse-physics`.
- Practical-skills builders in `bank.py`: `NUM(...)` (typed value + unit, marked for value, unit and
  decimals / significant figures) and `PLOT(...)` (plot a table, draw the best-fit line, find the gradient;
  `{m}` and `{c}` in the explanation become the best-fit gradient and intercept).
- `calc_schemes.py` — mark schemes for IGCSE calculations (C1 method, A1 answer, B1 decision, error
  carried forward), marked on the device by `src/lib/calc.ts`. `bank.py` rewrites the practice blocks
  without them, so run `python3 scripts/practice/calc_schemes.py` after rebuilding an IGCSE chapter; it
  checks each scheme's marks add up and lists calculations that have no scheme.
- `instruments.py` — drawn instruments to read from: ruler, measuring cylinder (with an optional
  "before" level), newton meter, stopwatch, metre-rule pointer, thermometer, gas syringe.
- `PARTICLES(...)` in `bank.py` — particle-diagram drawing questions (Chemistry).
- `TY(...)` (typed answers: binary, hex, denary, text) and `GRID(...)` (tick-box tables) in `bank.py`, also as
  structured-question parts `("typed", …)` and `("grid", …)` (Computer Science).
- `physics-12/` — Class 12 Physics chapter scripts, one per chapter (`electric_charges.py`, `potential_capacitance.py`,
  `current_electricity.py`, `moving_charges.py`, `magnetism_matter.py`, `induction.py`, `alternating_current.py`,
  `em_waves.py`, `ray_optics.py`, `wave_optics.py`, `dual_nature.py`, `atoms.py`, `nuclei.py`, `semiconductors.py`;
  each sets `BANK_COURSE` itself except `em_waves.py`). `figs12p.py` holds their figures (`apply(chapter, QS)` attaches them before `build()`).
- `chemistry-12/` — Class 12 Chemistry chapter scripts (`solutions.py`, `electrochemistry.py`, `kinetics.py`, `d_f_block.py`, `coordination.py`, `haloalkanes.py`, `alcohols.py`, `carbonyls.py`, `amines.py`, `biomolecules.py`; sets `BANK_COURSE=chemistry-12` itself). `figs12.py` holds their graph figures and `figp()` (attach a figure to a case and add a sentence to its passage).
- `igcse-physics/` — IGCSE Physics Unit 2 chapter scripts (`u2_1.py` … `u2_3.py`; Unit 1 scripts were not kept).
- `igcse-cs/` — IGCSE Computer Science chapter scripts (`t1.py` … `t6.py`).
- `igcse-chemistry/` — IGCSE Chemistry chapter scripts (`c1_1.py`, `c1_2.py`) and figures (`chemfigs.py`).
- `figs.py` — force-diagram helpers: inclines, pulleys, strings at angles, blocks in contact.
- `load.py` — load an existing chapter script's items without building.
- `kp.ts` — checks every written answer has at least as many key points as marks
  (`npx esbuild scripts/practice/kp.ts --bundle --platform=node --format=esm --outfile=/tmp/kp.mjs && node /tmp/kp.mjs`;
  set `BANK_COURSE=chemistry-11` to check Chemistry, and the same variable when running a Chemistry chapter script).

Write a chapter as a small Python script that builds a list of items and calls `build(...)`.
Once built, the topic files are the source of truth; edit them directly for small fixes.
- `reasoning-lab/` — The Reasoning Lab phase scripts (`speed_foundation.py`; answers computed from the expressions).
