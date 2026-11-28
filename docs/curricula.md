# Adding a curriculum (e.g. Cambridge)

The site is organised as **curriculum → level → subject course**. NCERT (Class 11, 12) is
live. Cambridge (IGCSE, AS Level, A Level) is set up in `src/courses/registry.ts` but stays
hidden until it has at least one course.

## Already done (works for any curriculum)
- Each course says which curriculum and level it belongs to (`curriculum`, `level`).
- Home shows a curriculum switch (only when more than one has courses), then the levels,
  then the subject cards. NCERT keeps its old links (`#/class/11`); others use
  `#/l/<curriculum>/<level>`.
- Course names ("Class 11 Physics", "IGCSE Physics"), the chapter-list heading, the footer and
  the Terms page text all come from the curriculum.
- Progress, Review, chapter tests, notes and stats are per course, so nothing mixes.
- Torque/Bond's AI instructions (answer check, hints, explain another way) take the audience,
  syllabus and kind of everyday examples from the curriculum (`aiContext` in the registry).
- No exam board is named in lessons or AI output.

## Done with the first Cambridge course (IGCSE Physics, Unit 1)
- Course `igcse-physics` is live; Cambridge shows on the home page. The footer carries a trademark /
  "not endorsed" line (`notice` on the curriculum).
- Chapters can be numbered by syllabus section ("1.2") and grouped under a `unit` heading.
- Exam formats `mcq`, `structured`, `practical`; practice forms definition / short / calculation /
  descriptive / practical / structured; written parts show their marks; Core/Extended tagging.
- Level names per course (`levelNames`) and a chapter-test blueprint per course (`paperBlueprint`).
- Worldwide everyday examples; Cambridge conventions (g = 9.8 N/kg, units such as m/s and kg/m³).
- Site title and description mention IGCSE Physics.
- Details: `docs/igcse-physics.md`.

## Still to do for Cambridge
1. **Name and wording:** "Cambridge", "IGCSE" and "A Level" belong to Cambridge University Press &
   Assessment. Check the exact wording they ask third parties to use (the footer `notice` is marked
   REVIEW) before launch.
2. **Board-answer coach (Phase 2):** use Cambridge command words (state, define, describe, explain,
   suggest, calculate) and mark-scheme style for Cambridge courses.
3. **Reuse, don't copy:** IGCSE overlaps NCERT Class 9–11; AS/A Level overlaps Class 11–12. Visuals
   can be shared (IGCSE Physics re-exports the Physics 11 visuals). Lessons are adapted to the
   syllabus's content and depth; all questions are our own.
4. **New subjects** (Chemistry 0620, Biology, Mathematics): pick an accent colour (light and dark)
   and a buddy name, as for Physics (Torque) and Chemistry (Bond).
5. **Payments and policies (Phase 1):** students outside India need prices in other currencies and a
   gateway that takes international cards. The Terms page says "Indian rupees" and the Privacy page
   assumes Indian users; both need updating for other countries.

## Where it sits in the plan
IGCSE Physics Unit 1 is built (November 2026). Next: IGCSE Physics Units 2–6, then other IGCSE
subjects, alongside NCERT Class 12.
