# Notes for Claude Code

Make It Make Sense: Class 11 and 12 Physics and Chemistry (NCERT syllabus), and Cambridge IGCSE Physics,
Chemistry and Computer Science, and English from Foundation to IGCSE, for learners in India. Everyday and workplace English
moved to its own site and codebase on 2026-11-11: **Say It Well**, `../say-it-well`. Links to the old English section
show a short page pointing there (`MovedPage` in App.tsx), and the footer links to it; its name and address are in
`site.englishSite`.
Never use the word "CBSE" anywhere on the site (pages, lessons, metadata, AI prompts); say
"board exam" or "NCERT" instead. Read
README.md first. `../PhysicsResource` and `../ChemistryResource` are read-only
references: never change them. `../why-though` and `../catalyst-club` are the older
single-subject sites this one was built from; new content goes here.

Building a new course (Chemistry, Class 12, other curricula)? Follow `docs/course-blueprint.md`:
the checklist of everything Class 11 Physics has (lessons, practice bank, paper-style tests).

## How it works
- The site is curriculum → level → course. Curricula (NCERT live; Cambridge prepared but hidden
  until it has a course) and courses are in `src/courses/registry.ts`. Never hard-code "NCERT",
  "Class 11" or Indian context in shared UI or AI prompts: take it from the course's curriculum
  (`courseName`, `curriculumOf`, `aiContext`). Plan for new curricula: `docs/curricula.md`.
- Courses are listed in `src/courses/registry.ts`. Each live course is a folder in
  `src/courses/<id>/` with its own `catalog.ts`, `chapters/`, `visuals.tsx`.
- Topics are pure data. The UI never contains lesson text.
- The app never imports topic files directly: `src/content/index.ts` loads them on
  demand (`loadTopic(courseId, id)` / `useTopic`) so each is a separate, long-cached
  file. Question ids must start with `<topicId>.` (the review queue relies on it).
- Topic ids can repeat across courses (both have "si-units"), so everything that
  stores or links a topic also carries the course id. Components get the current course
  from `useCourseId()` (CourseContext, set in App.tsx and in Review).
- Each chapter has a test (`#/c/<course>/chapter/<id>/test`): a 13-question, 27-mark board-style
  paper from the chapter's practice bank (`components/PaperTest.tsx`); chapters without a bank use
  the older 10-question test from the topics' `exam` screens (`components/ChapterTest.tsx`).
- Every answer goes through `recordAnswer` in `src/lib/storage.ts`. Progress is kept
  per course; wrong answers enter a review queue (1, 3, 7 days). Components must not
  use localStorage directly.
- Routing is hash-based (`#/c/<course>/topic/<id>`) so the site works on any static host.
- Contact details and policy values live in `src/content/site.ts`; the policy pages are
  in `src/components/SitePages.tsx`. Update the Privacy page when accounts/payments ship.
- Torque (Physics) and Bond (Chemistry) check written answers via
  `netlify/functions/check-answer.mts`. Key and model come from env vars `LLM_API_KEY`,
  `LLM_PROVIDER`, `LLM_MODEL`; never put a key in code, Git or a `VITE_` variable. The
  page must always fall back to the manual checklist if the function fails.
- Exam questions in a topic have a hint ladder (`HintLadder` in `Questions.tsx`, `src/lib/hints.ts`):
  two AI hints from `netlify/functions/hint.mts` (saved per question in Netlify Blobs, so
  each is generated once), then a last rung built from the question (cross out wrong options /
  starts of the key points). Without the AI, the rungs built from the question are used.
  Chapter tests have no hints. An answer given after a hint goes to Review.
  Shared server code (question lookup, daily limits, Gemini call) is in `netlify/shared/llm.ts`.
- "Explain it another way" (`components/AnotherWay.tsx`, `netlify/functions/explain.mts`): a link
  under the last message of each chat screen and under each name-it card, shown on the newest
  beat only. The AI re-explains that screen with a different everyday example; saved per screen.
- Each chapter page ends with its practice bank, after the topic list, like textbook exercises
  (`PracticeSection` in `components/Practice.tsx`; `#/c/<course>/chapter/<id>/practice` opens the
  chapter page scrolled to it, and the last topic's finish screen links there). Items live in each topic's
  `practice` array (ids `<topicId>.p-<name>`, with `marks` and `level`), so Review, answer checking and
  hints work for them. Forms follow the current paper (2025-26): 1-mark MCQ, 1-mark assertion–reason
  (`form: "assertion-reason"`), 2, 3, 4-mark case study (`kind: "case"`: passage + 4 MCQ parts) and 5.
  Rule: every form × difficulty pair gets 2 items, scaled by the unit's marks weightage:
  round(2 × chapter marks / 3), a unit's marks split evenly over its chapters. Physics 11: 792 items;
  Chemistry 11: 576.
  Written answers need at least as many key points (lines/sentences) as marks. Assertion–reason
  options are each subject's paper's: Physics d = "Both A and R are false" (never write "A false, R
  true"); Chemistry d = "A is false, but R is true" (never write "both false").
  MCQ options are shuffled at build time; never copy past-paper or textbook questions.
- Questions can carry a `figure` (graphs and diagrams drawn from data by `QuestionFigure.tsx`; several
  panels for "which graph is correct?"). Every figure needs `alt` text: it is also what the answer
  checker and hint AI are told about the figure.
- Cambridge courses (IGCSE Physics, `docs/igcse-physics.md`): chapters are syllabus sections ("1.2")
  under a `unit` heading; practice forms are MCQ, definition, short, calculation, descriptive, practical
  and structured (multi-part, written parts with `marks`); Supplement content is tagged `extended`;
  levels show as Easy/Medium/Difficult (`levelNames`); the chapter test uses the course's
  `paperBlueprint`. Cambridge units (m/s, kg/m³, N/kg), g = 9.8 N/kg, worldwide examples.
  Timed MCQ papers (`components/McqPaper.tsx`, `mcqPaper` in the registry): per unit and per chapter.
  Question kinds also include `numeric` (typed value + unit, `src/lib/numeric.ts`) and `plot` (graph
  plotting, optionally choosing scales), `sketch` (freehand graph sketch) and `forces` (force diagram);
  render any question with `AnyQuestion`. They are marked in the browser by rules (`src/lib/numeric.ts`,
  `src/lib/diagrams.ts`), never by the AI. Keep text above a drawing area fixed while drawing.
  Written calculations carry a `calc` mark scheme (C1 method marks found in the working, A1 value + unit +
  2 s.f., B1 decisions, error carried forward between parts) and are marked by `src/lib/calc.ts` in
  `components/Calc.tsx` (via `Written`), also never by the AI. Schemes: `scripts/practice/calc_schemes.py`;
  rerun it after `bank.py` rebuilds an IGCSE chapter.
  IGCSE Chemistry (`docs/igcse-chemistry.md`) is built the same way; it adds `particles` questions (tap to
  draw the particles of a solid, liquid or gas; `src/lib/particles.ts`) and data tables in question text
  (lines starting with `|`). Chapter scripts: `scripts/practice/igcse-chemistry/`.
  IGCSE Computer Science (`docs/igcse-cs.md`, subject `computer-science`, buddy Byte): no MCQ paper and no
  Core/Extended; adds `typed` answers (binary/hex/denary/text boxes marked exactly) and `grid` tick-box tables
  (`src/lib/typed.ts`, `components/Typed.tsx`, form "table"); file sizes use 1024. Scripts: `scripts/practice/igcse-cs/`.
  Unit 2 (Paper 2) adds `trace` questions (trace tables, truth tables, SQL results to complete; marked by column
  or by cells), `logic` typed answers (marked by truth table, so equivalent expressions count), pseudocode answers
  (`code: true`: code-style box; model answer = mark points, then an example program in ``` lines, which isn't a
  key point), code blocks in any text (``` lines), and gate/flowchart shapes in figures (`src/lib/gates.ts`).
  Forms "trace" and "code"; a unit can override the chapter-test and unit-test layout (`byUnit` in the registry).
  English (First Language, `docs/english.md`, subject `english`, buddy Quill): a ladder of Foundation English
  (`english-foundation`, Primary Stage 4–6 skills for older learners), Lower Secondary (Stages 7–9) and IGCSE 0500,
  built bottom up. Adds `tap` questions (tap the words in a text; targets in [brackets]; a wrong tap cancels a right
  one; `src/lib/typed.ts`), typed `sentence` answers (capitals and punctuation count), *italics* in any text, and
  forms "tap", "fix" and "writing". Lesson exam screens can hold tap, typed and grid questions too. British spelling.
  Scripts: `scripts/practice/english-foundation/` and `scripts/practice/english-lower-secondary/` (Stages 7–9 complete) and `scripts/practice/igcse-english/`
  (0500 Units 1–3, Paper 1 Questions 1–3, built; Unit 4 next). IGCSE English adds the form "full" (`FULL()` in bank.py): a whole
  exam question, a Text A-style passage with numbered paragraphs and all its sub-questions (6–10 parts, 15–20 marks); the
  unit test starts with one. A unit test can set its course-page link text (`link` in `unitTest`).
  IGCSE English lessons are "notes, then a workshop" (docs/english.md): screens `notes`, `part`, `read` (a full text kept in
  a dock), `try`, `highlight` (tap ideas in the text, marked by idea), `samples` (rate example answers), and written answers
  with `source` (copied phrases shown, `src/lib/lifting.ts`), `redraft` and `wordLimit` (live word count). Components in
  `components/Reading.tsx`.
  Timed unit test (`components/UnitTest.tsx`, `unitTest` in the registry): a theory paper per unit under
  exam conditions. Question components support exam mode through `useExam` (`src/lib/exam.ts`): inside
  an `ExamContext` they hide Check / "I don't know" / feedback, keep answers editable, and register a
  `mark()` the test calls at the end. Any new question kind must do the same.
- Payments are not built yet. When they are: paid content is served by the backend
  only to buyers, payment is verified server-side, and secret keys never reach the
  frontend or Git.

- Skills section (`curriculum: "skills"`, no syllabus): **The Reasoning Lab** (`reasoning-lab`, subject `reasoning`,
  buddy Spark), a 17-phase thinking-skills course from the owner's book in `../Reasoning`. Each chapter is a phase and its
  chapter test is the phase checkpoint. Speed drills and the plan: `docs/reasoning-lab.md`. Scripts:
  `scripts/practice/reasoning-lab/`. Typed answers can use the `number` format (value compared; commas, %, ₹, fractions).

## Teaching style for new content
- Topic flow: hook → chat (build the idea) → name-it → (derivation) → predict → chat →
  trap → (visual) → worked → explain-it → exam → cheatsheet. Aim for ~300 words of
  teaching per topic, not just questions.
- Every formula is earned: a chat explains the idea before name-it states it.
- `worked`: one solved numerical per topic that has numericals, one step per Continue.
- `derivation`: for results the exam asks students to derive. It's collapsed by default.
  The list to cover is in `docs/physics-11-derivations.md`; tick items as they're added.
  Chemistry's chapter-by-chapter progress is in `docs/chemistry-11-deepening.md`.
- The cheat sheet (definitions, formulas, points, exam tips) is also shown
  on the course's Notes page, so it must stand alone.
- Never more than 2–4 short messages in a row without a question.
- Conversational, second person, Indian everyday examples.
- Introduce the formal term or formula only after the idea is understood.
- Wrong-option feedback addresses the specific wrong idea.
- Exam questions use board-exam formats: 1-mark, assertion–reason (use `ar()` from the
  course's `chapters/shared.ts`), short answer; JEE/NEET-style use format "challenge".
- Chemistry formulas use mhchem: `"$\\ce{2H2 + O2 -> 2H2O}$"`.
- Long inline formulas can't wrap on phones: split them at " = " into separate `$..$`
  pieces, or use a display formula.
- Accuracy comes first. Add a `// REVIEW:` comment above anything uncertain.

## Design ("Navy & yellow" over "Paper", with "Ink" kept as an option)
- Since 2026-11-11 the owner's chosen look is "Navy & yellow" (`src/styles-bright.css`, loaded after `styles-paper.css`):
  cream paper, deep navy ink, butter-yellow tags and highlights, brighter solid subject colours, bolder Fraunces
  headings, and the hero's accent words (`.hero-title .grad-text`) handwritten in Caveat with a yellow underline.
  Dark mode: deep navy page, yellow as the site accent. The home page is wider (`.shell.is-wide`, 64rem) with a
  chat-bubble illustration beside the headline (`components/HomeArt.tsx`). The notes below describe the Paper base.
- Default look is "Paper" (`src/styles-paper.css`, `data-look="paper"` on <html>, set in `src/lib/theme.ts`):
  warm paper background, soft earthy subject colours, Fraunces serif headings, Nunito Sans text, pill buttons,
  a wavy band behind the page heading. `?look=ink` brings back the original look below (saved per device).
  Paper only overrides tokens and a few shapes; new styles still go in `styles.css` using the variables.
- Audience is 15–17: modern and minimal, never childish. No mascots or emoji.
- Neutral charcoal (dark) and near-white (light). Each subject has an accent:
  Physics blue → cyan, Chemistry lavender → violet. `.subject-physics` /
  `.subject-chemistry` on a wrapper switch `--accent`, `--grad`, `--grad-text` and
  `--name-bg`; pages outside a course use the neutral ink accent.
- Fonts: Jost (headings, buttons, labels), Plus Jakarta Sans (body and lesson text).
- Colours come only from CSS variables in `styles.css`; every colour has a dark value.
- The gradient "name-it" card is the one loud element. Keep everything else quiet.
- Chemistry diagram styles are scoped under `.subject-chemistry` because Physics
  reuses some `.v-*` class names.
- Mobile-first (test at 340px). Respect `prefers-reduced-motion`. Keep visible
  keyboard focus.

## One place for each value (owner's rule, 2026-11-18)
Never write the same value in two places. The site's name, short name, description and theme colours are in
`src/content/site.ts`; the logo text is `WordmarkText` (components/SitePages.tsx, header and footer); index.html
(`%SITE_NAME%` etc.) and the app manifest (no file in public/) are filled from site.ts by vite.config.ts; the sister
site's name and address are `site.englishSite`.
