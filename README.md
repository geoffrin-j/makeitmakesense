# Make It Make Sense

Class 11 and 12 Physics and Chemistry (NCERT syllabus, board-exam style) taught as a guided conversation.
The learner guesses first, then finds out why. Home page → pick a class → pick a subject.

React + TypeScript + Vite, with a few Netlify Functions for the AI features (answer checking,
hints, "Explain it another way"). Every live course is free for now; accounts and paid courses
come later (see "Next steps"). Each chapter ends with a practice bank in the board paper's forms
(Physics 11: 792 questions, Chemistry 11: 576) and has a paper-style chapter test.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
```

## Deploy (Netlify)

Connect the folder's repo in Netlify (or deploy with the Netlify CLI, `netlify deploy --prod`);
`netlify.toml` sets the build command, publish folder and cache headers. Don't drag `dist` into
Netlify: that uploads only the static files, so the AI functions in `netlify/functions` would be
missing (the site still works, falling back to the manual checklist and built-in hints).

## Project layout

```
src/
  courses/
    registry.ts                   Every course (class, subject, live or coming soon)
    physics-11/                   Class 11 Physics (from Why Though)
      catalog.ts                  Chapter list in NCERT order: add new topics here
      chapters/<chapter>/*.ts     One file per topic
      visuals.tsx                 This course's interactive diagrams
      schema.ts                   Re-exports src/content/schema.ts
    chemistry-11/                 Class 11 Chemistry (from The Catalyst Club), same layout
  content/
    schema.ts                     Types for every screen type
    index.ts                      What the app imports: topic lists + on-demand loading
    manifest.generated.json       Built from each catalog.ts; don't edit by hand
  components/
    Pages.tsx                     Home (class + subject), course, chapter, review,
                                  progress and notes pages
    TopicPlayer.tsx               Turns screens into a conversation feed
    Questions.tsx                 MCQ, written answer, explain-it
    CourseVisual.tsx              Loads the current course's diagrams on demand
    CheatSheet.tsx                End-of-topic revision notes (Chemistry)
    RichText.tsx                  **bold**, $maths$, \ce{} chemistry and line breaks
  lib/
    storage.ts                    All progress, per course (localStorage today)
    hooks.ts                      Progress hook, hash router, current course
    theme.ts                      Light / dark / match device
  styles.css                      Design tokens and all styles
```

## Routes

`#/` home (Class 11) · `#/class/12` · `#/c/<course>` course page ·
`#/c/<course>/chapter/<id>` · `#/c/<course>/topic/<id>` · `#/c/<course>/notes` ·
`#/review` (all courses) · `#/settings` (progress).

## How lessons are cached

Each topic is built into its own small file with a content hash in its name, and each
course's diagrams are one more file. The app downloads a topic only when a student opens
it, and `netlify.toml` tells browsers to keep `/assets/` files for a year, so each topic
is fetched once per device. Editing a topic changes only that topic's file name.

`scripts/manifest.mjs` reads `courses/registry.ts` and each live course's `catalog.ts`
and writes `manifest.generated.json` (chapter lists, titles, summaries, file names; no
lesson screens). It runs on `npm run dev` and `npm run build`, and checks that every
question id starts with `<topicId>.`.

## Adding a course (e.g. Class 12 Physics)

1. Create `src/courses/physics-12/` with `catalog.ts`, `chapters/`, `visuals.tsx`
   (export `visuals`, may be empty) and `schema.ts` (copy from another course).
2. In `registry.ts`, set the course's `status` to `"live"`.

## Adding a topic

1. Copy an existing topic file in the same course.
2. Write the screens. Question ids are `<topicId>.<name>` and must be unique within
   the course. Topic ids only need to be unique within a course.
3. Import it in the course's `catalog.ts`, add it to the chapter's `topics`, and remove
   its title from `upcoming`.

## Business details and policies

`src/content/site.ts` holds the name, contact details and refund rule used by the footer
and the Contact, Terms, Privacy and Refund pages (`#/contact`, `#/terms`, `#/privacy`,
`#/refunds`). Anything in [square brackets] is a placeholder and shows highlighted in red
on the site until it's replaced. Payment gateways such as Razorpay check these pages
before approving an account. Have the policy text reviewed before taking payments.

## Torque and Bond (AI answer checking)

Written answers are checked by `netlify/functions/check-answer.mts` (served at
`/api/check-answer`). The browser sends only the question's ids and the student's answer;
the function looks up the question and model answer from the course content, asks the AI
which key points were covered, and replies with the points and a short message.

Netlify → Site configuration → Environment variables:

| Variable | Value |
|---|---|
| `LLM_API_KEY` | provider's API key (secret; never in code, `.env` only for local tests) |
| `LLM_PROVIDER` | `gemini` (or `mock` for testing without a key) |
| `LLM_MODEL` | the provider's model name, e.g. a Gemini Flash-Lite model |
| `CHECKS_PER_DAY` | optional, checks per device per day (default 15) |

If the key is missing, the daily limit is reached, the provider fails or the student is
offline, the page falls back to the tick-the-points checklist. Functions don't run under
`npm run dev`; use `netlify dev` to test them locally. Switching provider: add an adapter
in the function, change the three variables, update `aiProvider` in `src/content/site.ts`.

## Next steps (planned)

1. Student accounts (Supabase): progress saved to the account instead of the browser.
2. Paid courses (Razorpay). Paid lesson content must then be served from Supabase only
   to students who bought the course, not bundled in the public site. Payments are
   confirmed by a server function, never in the browser. The Supabase service-role key
   and Razorpay secret never go in the frontend or in Git.

## Content rules

- Write original explanations. Use the NCERT books for syllabus, order and terms only;
  don't copy paragraphs or figures, and don't put the PDFs in the site.
- Check the science in every topic before publishing.
