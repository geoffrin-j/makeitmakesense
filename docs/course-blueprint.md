# Course blueprint (from Class 11 Physics)

Everything Class 11 Physics has, as a checklist for the next course (Class 11 Chemistry, Class 12,
other curricula). Shared features need no new code; course content and paper-specific choices do.

## 1. Lessons (per topic)
- Flow: hook → chat → name-it → (derivation) → predict → chat → trap → (visual) → worked → explain-it →
  exam → cheat sheet. About 300 words of teaching; never more than 2–4 messages without a question.
- Every formula is earned (a chat before each name-it card).
- `worked`: a solved numerical for every topic with numericals, one step per Continue; check the arithmetic.
- `derivation`: every result the exam asks students to derive (list them first, as in
  `docs/physics-11-derivations.md`).
- Exam screen: 1-mark, assertion–reason, short answer and challenge questions (at least 3).
- Cheat sheet: definitions (worded the way a board answer expects), formulas with units, points,
  mistakes, exam tips. It is also the course's Notes page, so it must stand alone.
- Interactive visuals: at least one per chapter, more where the idea is visual.
- Formulas must fit at 340px (split long ones); mhchem for chemistry.

## 2. Practice bank (end of every chapter)
1. **Get the paper design** for the subject: question forms, difficulty levels, marks per unit.
   Physics 11 used the 2025-26 sample paper's forms (1-mark MCQ, 1-mark assertion–reason, 2, 3,
   4-mark case study with 4 MCQ parts, 5) and the older design's difficulty levels (easy 15%,
   average 70%, difficult 15%) and unit weightage.
   Chemistry 11 uses the same forms (from its sample papers), its design's difficulty mix (easy 18%,
   average 64%, difficult 18%, `paperLevels` in the registry) and its unit weightage.
2. **Counts:** every form × difficulty pair gets round(2 × chapter marks / 3) items, where a unit's
   marks are split evenly over its chapters (the smallest unit keeps 2 per pair). Set `FORMS` and
   `PER` in `scripts/practice/bank.py`.
3. **Write each chapter** with the tools in `scripts/practice/` (one script per chapter). Rules:
   - Our own questions only; never copy past-paper or textbook questions (change the set-up and numbers).
   - Check every numerical. Written answers: at least as many key points (lines) as marks, each a
     full sentence.
   - Assertion–reason: use the subject's own paper options (`AR_OPTIONS_BY` in `bank.py`). Physics:
     d = "Both A and R are false", so never write "A false, R true". Chemistry: d = "A is false, but
     R is true", so never write "both false". Spread the answers so guessing one option doesn't pay
     (Physics about 34% a, 22% b, 31% c, 13% d; Chemistry 35% a, 22% b, 23% c, 20% d).
   - MCQ feedback says why each wrong option is wrong; options are shuffled at build time.
   - Case studies: a short passage (and figure if useful) with 4 MCQ parts.
4. **Figures** (`figure` on a question or case): graphs and diagrams drawn from data; several panels
   for "which graph is correct?". Every figure needs `alt` text (screen readers and the AI read it).
   Use them for graph reading (v–t, x–t, F–x, P–V, stress–strain, heating/cooling, waves) and set-ups
   (inclines, pulleys, strings, apparatus). Look at each one at 340px in both themes.
5. **Checks:** content checker (ids, formulas, figures, control characters), key-point check
   (`kp.ts`), build, and a browser walk opening every item at 340 and 390px.

### Cambridge courses
- Forms follow the Cambridge papers: MCQ, definition, short answer, calculation, descriptive, practical,
  and multi-part structured questions (`ST(...)` in `bank.py`: written parts with marks, shown as (a), (b)…).
- Mark Supplement content `extended` (and "Extended" in lesson text); the practice list offers "Core only".
- No unit marks are published, so weight sections by their number of syllabus learning outcomes.
- See `docs/igcse-physics.md`.

## 3. Chapter test (paper-style)
- `PaperTest.tsx`: 13 questions in paper order, 27 marks (4 MCQ, 2 assertion–reason, 3 × 2 marks,
  2 × 3 marks, 1 case study, 1 × 5 marks), drawn from the chapter's bank with the 15/70/15 difficulty
  mix, preferring questions not tried yet and spreading topics; a fresh paper each attempt.
- Written answers score marks × share of key points covered (to the half mark); case studies a
  mark per part. Results: total, marks by section, topics to go back over.
- Set `paperBlueprint` on the course in the registry if a subject's paper has different forms. Chapters with no bank fall back to
  the older 10-question test from the topics' exam screens.

## 4. Shared features (work for any course automatically)
- Review queue (spaced repetition), progress, streak, "How am I doing?", Notes page.
- AI (Torque for Physics, Bond for Chemistry; name a buddy for each new subject): answer checking,
  hint ladder, "Explain it another way". Prompts take the audience from the curriculum (`aiContext`).
- Curriculum → level → course structure (`docs/curricula.md` for adding Cambridge and others).
- Never write "CBSE" anywhere; say "board exam" or name the curriculum.

## 5. Status
| Course | Lessons deepened | Practice bank | Paper-style test |
|---|---|---|---|
| Physics 11 | Yes | Yes (792) | Yes |
| Chemistry 11 | Yes (`docs/chemistry-11-deepening.md`) | Yes (576) | Yes |
| IGCSE Physics | Units 1–2 (39 topics; Units 3–6 listed; `docs/igcse-physics.md`) | Units 1–2 (1026) | Yes, plus timed MCQ papers and unit tests |
| IGCSE Chemistry | Units 1–2 (16 topics; Topics 3–12 listed; `docs/igcse-chemistry.md`) | Units 1–2 (471) | Yes, plus timed MCQ papers and unit tests |
| IGCSE Computer Science | Units 1–2 = Sections 1–2, the whole syllabus (49 topics; `docs/igcse-cs.md`) | Units 1–2 (555) | Yes, plus unit tests (no MCQ paper in 0478) |
| Foundation English | Complete: 7 units, 110 topics (`docs/english.md`) | 906 | Yes, plus unit checks |
| Lower Secondary English | Complete: 3 stages, 30 chapters, 114 topics | 798 | Yes, plus a unit check per stage |
| IGCSE First Language English | Units 1–2 (Paper 1 Questions 1–2): 6 chapters, 15 topics; Units 3–9 coming soon | 195 (6 full Question 1s, 6 full Question 2s) | Yes, plus a timed test per unit |
| Physics 12 | All 14 chapters complete (122 lessons; `docs/class-12.md`) | All chapters (900) | Yes (all chapters) |
| Chemistry 12 | All 10 chapters complete (113 lessons; `docs/class-12.md`) | All chapters (864) | Yes (all chapters) |
| The Reasoning Lab (Skills) | Phase 1 of 17 (9 topics: notes, try it, drills and timed sets; `docs/reasoning-lab.md`) | Phase 1 (21) | Yes (the phase checkpoint) |
