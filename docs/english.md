# English (First Language): from the basics to IGCSE

One ladder of three courses under Cambridge, built bottom up. Each works as a learning, practice and
self-test resource on its own, and as reference material for learners at that level.

| Course (id) | Level | Covers | Based on |
|---|---|---|---|
| Foundation English (`english-foundation`) | Foundation | The skills of Cambridge Primary Stages 4–6, written for older learners (no phonics) | Primary English 0058 skill areas; `../IGCSE-English` Stage 4–6 notes and Milestone Vol 2 for order |
| Lower Secondary English (`english-lower-secondary`) | Lower Secondary | Stages 7, 8 and 9 | Cambridge Lower Secondary English 0861 framework (objective codes such as 8Rv.02) |
| IGCSE First Language English (`igcse-english`) | IGCSE | Paper 1 Reading, Paper 2 Directed Writing and Composition, optional Speaking and Listening | Syllabus 0500 for 2027–2029 |

English as a Second Language (0510/0990) comes later as separate courses; nothing here depends on it.

Everyday and workplace English (`english-usage`) moved to its own site and codebase on 2026-11-11, now called **Say It
Well**: `../say-it-well` (see its `docs/course.md`). Links to the old section here show a page pointing there.

Sources are in `../IGCSE-English` (read-only). Official: the 0500 syllabus (2027–2029), the 2027 specimen Papers 1 and 2
with mark schemes, the June 2024 Papers 11 and 21 (insert, question papers, mark schemes; the older 2024–2026 layout,
where Question 1 also held the summary) and the June 2024 examiner report, and the 0861 framework.
**Paper 1 Question 1 (2027 specimen):** nine items on Text A, an informative article: (a) [1], (b)(i) and (b)(ii) [2 each]
own words for a short phrase (one mark per part), (c) and (d) [2 each] give or identify two, (e)(i) and (e)(ii) [3 each]
explain, mostly in own words, (f)(i) [2] why this word rather than another, (f)(ii) [3] what a phrase suggests. Full
practice questions copy this layout (`FULL()` checks the marks). Use the Paper 2 specimen for Units 5–6.
The Milestone Handbooks and the Stage 3–9 notes are used for the order of topics only: every lesson,
passage and question is our own. Never copy past-paper or textbook wording; passages are written fresh.

## Shared approach
- Same lesson flow as the other subjects (hook → chat → name-it → predict → trap → worked → explain-it →
  exam → cheat sheet). The "worked" screen is a worked example of the skill: annotate a sentence, improve
  a paragraph, build an answer.
- Audience: teenagers, including older learners filling gaps. Never childish; worldwide everyday
  examples. Spelling is British (Cambridge): colour, organise, travelled.
- Buddy: **Quill** (written answers, hints, "Explain it another way").
- Difficulty shows as Easy / Medium / Difficult.

### IGCSE lesson style: notes, then a workshop (agreed with the user 2026-11-11)
English skills are taught as **notes, then a workshop**, not as a chat. Model lesson: 2.1 "Finding the relevant points".
1. `notes` screen: one readable page of sections (what the question asks; the method as numbered steps; easy-to-miss
   points; a worked example `tone: "example"`; examiner tips `tone: "tip"`; common mistakes `tone: "mistake"`), then the
   `cheatsheet` as the summary box.
2. `part` screen "Workshop", then one full text (`read` screen; it stays one tap away in a dock), `try` screens (any
   question kind), a `highlight` task on the whole text marked by idea, a `samples` screen (rate example answers like an
   examiner), and a written answer with `source: "text"` (copied phrases shown, `src/lib/lifting.ts`) and `redraft: true`.
3. "Teach it" (`explain-it`), then a quick check (`exam` screen).
Cambridge's "Writing a summary" guide recommends the same steps and reflecting on example responses. Done for Units 1–3. Unit 1 workshops share one full Text A per chapter (texts.ts: `textOf` numbers the paragraphs;
`annotate` marks sentences for a highlight task, so lessons can run different tasks on the same text). Use it for later units.

### Practice forms (English)
| Form | What it is | Marked by |
|---|---|---|
| `mcq` | Multiple choice | Device |
| `tap` | "Tap the word(s)": find the adverb, the word that shows fear, the error (`kind: "tap"`). When a target is a punctuation mark (`[,]`), every punctuation mark becomes tappable | Device |
| `table` | Sort or tick: word classes, fact/opinion, formal/informal (`grid`) | Device |
| `fix` | Type the corrected word or sentence (`typed`, text) | Device |
| `short` | Short written answer (explain, give an example) | Quill + key points |
| `writing` | Extended writing task (paragraph to full composition) | Quill against levels + self-check list |
| `structured` | A passage with several parts (reading comprehension) | Per part |
| `full` | IGCSE only: a whole exam question, e.g. Paper 1 Question 1 (a Text A-style passage with numbered paragraphs and all its sub-questions, 20 marks) | Per part |

### Chapter test and unit check
- Chapter test: about 12 questions from the chapter bank in the order above.
- Unit check (Foundation, Lower Secondary): a timed self-test per unit. IGCSE gets full timed Paper 1 and
  Paper 2 style papers.

## Course plans
The full plan of every course (units, chapters and lesson titles) is in each course's `catalog.ts`; lessons not
written yet are listed in `upcoming` and show on the site as "Coming soon · n lessons planned" (tap a chapter to
see them). To add a lesson, write the topic, add it to the chapter's `topics` and remove its title from `upcoming`.

| Course | Units | Chapters | Lessons planned |
|---|---|---|---|
| Foundation English | 7: Words; Sentences; Punctuation; Texts and paragraphs; Reading; Writing; Speaking and listening | 31 | 100 (all written) |
| Lower Secondary English | 3: Stage 7, Stage 8, Stage 9. Each stage has 10 chapters on the 0861 framework's areas: words and spelling; language and technique; grammar and punctuation; structure; reading fiction; reading poetry and drama; reading non-fiction; creating texts; presentation and editing; speaking and listening | 30 | 114 |
| IGCSE First Language English | 9: Reading for meaning (P1 Q1); Summary (P1 Q2); Writers' effects (P1 Q3); Extended response (P1 Q4); Directed writing (P2 A); Composition (P2 B); Coursework (C3); Speaking and listening (C4); Exam practice | 22 | 70 |

Lower Secondary lessons follow the stage's objectives (e.g. 8Rv.04 hyperbole and oxymoron → "Interpreting
techniques"); cite the objective codes in `// ` comments when writing them.

## Status
| Course | Built |
|---|---|
| Foundation English | Complete: all 7 units (Words, Sentences, Punctuation, Texts and paragraphs, Reading, Writing, Speaking and listening): 31 chapters, 110 lessons, 906 practice questions, checked against the Cambridge Primary (Stages 4–6) and Lower Secondary 0861 strands, a test per chapter and a check per unit. Visuals: word-xray, word-builder, tense-timeline, sentence-joiner, conditional-builder, punctuation-switch, apostrophe-builder, register-dial, pee-builder, story-mountain |
| Lower Secondary English | Complete: Stages 7, 8 and 9, 30 chapters, 114 lessons (41 + 38 + 35), 798 practice questions (273 + 267 + 258), a test per chapter and a unit check per stage. Visuals: morph-split, sentence-shaper, bias-lens (Stage 7); clause-mover, main-points (Stage 8); evidence-weigher (Stage 9). Stage 9 is pitched at IGCSE-style tasks |
| IGCSE First Language English | Units 1–3 built. Unit 1 (Reading for meaning, Paper 1 Question 1): 3 chapters, 8 lessons, 102 practice questions including 6 full Question 1s; checked against the 2027 specimen. Unit 2 (Summary, Question 2): 3 chapters, 7 lessons in the notes-then-workshop style (each workshop on its own full Text B), 93 practice questions including 6 full Question 2s (Text B, the 120-word summary [15] with a live word count and a copied-phrase check, and 2(b) attitude [5]), chapter tests with summary-writing tasks, and a timed unit test opening with a full Question 2. Unit 3 (Writers' effects, Question 3): 3 chapters, 8 lessons (connotation, images, sound, sentence structure; choosing powerful words, explaining effects and 3(c); 3(a)–(b), and the 200–250 word 3(d)), each chapter sharing one Text C in `texts.ts` (*The night ferry*, *The Regal*, *The power cut*), 96 practice questions including 6 full Question 3s (3(a)–(d), 20 marks, 3(d) with a live word count; `scripts/practice/igcse-english/u3_full.py`), chapter tests with 3(c)/3(d) writing tasks, and a timed unit test opening with a full Question 3. Units 4–9 are listed as coming soon. All 23 lessons of Units 1–3 are in the notes-then-workshop style; Unit 1's workshops share one Text A per chapter (`src/courses/igcse-english/texts.ts`: *The ice road*, *Keepers of the light*, *The seed vaults*) |
