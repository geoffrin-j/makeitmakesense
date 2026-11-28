import type { Topic } from "../../schema";

export const summarisingTexts: Topic = {
  id: "summarising-texts",
  title: "Summarising several texts",
  summary: "Writing a fluent summary from two or more texts: finding relevant points in each, merging overlaps, organising by idea not by source, writing in your own words within a word limit, and keeping an objective tone.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Summary A: \"Text 1 says… Text 1 also says… Text 2 says…\"\nSummary B: \"Both sources agree that… They also highlight…\""],
      question: {
        kind: "mcq",
        id: "summarising-texts.hook",
        question: "Which is the better summary structure?",
        options: [
          { text: "B: organised by idea, merging points from both texts", correct: true, feedback: "Yes. A summary of several texts should combine them, not list them one by one." },
          { text: "A: it keeps the texts separate", feedback: "That repeats points and reads like a list." },
          { text: "No difference", feedback: "B is more concise and fluent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Step 1:** underline the focus of the question. **Step 2:** highlight relevant points in every text. **Step 3:** group points by idea and **merge** duplicates (if both texts say exercise improves sleep, it's one point).",
        "**Step 4:** write in **your own words**, organised by idea, using linking words (*also, in addition, however*). Keep within the word limit.",
      ],
    },
    {
      type: "name-it",
      term: "Synthesis",
      statement: "Synthesis means combining information from several sources into one coherent account. A synthesised summary is organised by idea rather than by source, merges overlapping points, notes any differences if relevant, and is concise, objective and in your own words.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "summarising-texts.merge",
        question: "Text 1: \"Gardens teach pupils where food comes from.\" Text 2: \"Growing vegetables shows children how food is produced.\" How should a summary handle this?",
        options: [
          { text: "Merge them into one point: school gardens teach pupils how food is grown", correct: true, feedback: "Yes. Same idea, so one point." },
          { text: "Include both separately", feedback: "That's repetition." },
          { text: "Leave both out", feedback: "It's a relevant point." },
          { text: "Copy both sentences", feedback: "Use your own words and merge." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Word limits:** combine points in one sentence, cut examples, use general terms and avoid repeating the question.",
        "**Stay objective:** no *I think* and no new opinions. Report what the texts say.",
      ],
    },
    {
      type: "trap",
      messages: ["A student's 120-word summary of two texts uses 40 words on an introduction about why the topic is interesting."],
      question: {
        kind: "mcq",
        id: "summarising-texts.intro",
        question: "What's the problem?",
        options: [
          { text: "A third of the word limit is spent on comment instead of relevant points", correct: true, feedback: "Yes. Start straight away with the first point." },
          { text: "It should be longer", feedback: "Summaries should be concise." },
          { text: "Nothing", feedback: "Every word should carry a point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Synthesise: Text 1: \"Reading before bed helps people relax and fall asleep faster.\" Text 2: \"Readers fall asleep more quickly than those who use phones, and they report feeling calmer.\" Focus: the benefits of reading before bed.",
      steps: [
        "Points: helps you relax / feel calmer (both); fall asleep faster (both).",
        "Merge the overlaps: two points, not four.",
        "Write concisely in your own words.",
      ],
      answer: "Both texts suggest that reading before bed helps people feel calmer and get to sleep more quickly.",
    },
    {
      type: "explain-it",
      id: "summarising-texts.teach",
      prompt: "Teach it: how do you write a summary that combines two texts?",
      modelAnswer:
        "Identify the focus of the question, then highlight every relevant point in both texts. Group the points by idea and merge any that appear in both, so you don't repeat yourself. Write the summary organised by idea rather than text by text, in your own words, concisely and objectively, keeping within the word limit and leaving out examples and opinions.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "summarising-texts.exam-sort",
          question: "Good summary practice?",
          columns: ["Good practice", "Poor practice"],
          rows: [
            { label: "Merging points that appear in both texts", answer: [0] },
            { label: "Writing about Text 1, then Text 2, separately", answer: [1] },
            { label: "Adding your own opinion at the end", answer: [1] },
            { label: "Using general terms instead of lists", answer: [0] },
          ],
          explanation: "Synthesise, stay objective, be concise.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "summarising-texts.exam-tap",
          question: "Tap the phrase that shows synthesis.",
          text: "[Both sources agree] that the scheme reduced waste.",
          explanation: "It combines the two texts in one point.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "summarising-texts.exam-short",
          question: "Text 1: \"Learning a language improves memory and helps with travel.\" Text 2: \"Bilingual people often have sharper memories and find jobs abroad more easily.\" Summarise the benefits in one sentence. [3]",
          modelAnswer: "Merges the memory point from both texts into one.\nIncludes the travel and work abroad benefits.\nWritten concisely in own words as a single sentence.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Synthesis", meaning: "Combining information from several sources into one account." }],
      points: [
        "Focus → highlight → group → merge → write.",
        "Organise by idea, not by source.",
        "Own words; concise; within the limit.",
        "Objective: no opinions.",
      ],
      mistakes: ["Don't summarise text by text.", "Don't waste words on an introduction."],
      examTips: ["IGCSE summary questions reward concision and own words."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "summarising-texts.p-synthesis",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does synthesis mean in a summary of two texts?",
      "options": [
        {
          "text": "Adding your opinion",
          "feedback": "No."
        },
        {
          "text": "Combining the information into one account",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Summarising one text only",
          "feedback": "No."
        },
        {
          "text": "Copying both texts",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "summarising-texts.p-organise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should a summary of two texts be organised?",
      "options": [
        {
          "text": "Alphabetically",
          "feedback": "No."
        },
        {
          "text": "Text by text",
          "feedback": "That repeats points."
        },
        {
          "text": "By paragraph length",
          "feedback": "No."
        },
        {
          "text": "By idea, merging overlapping points",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "summarising-texts.p-fix-general",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace the list with one general word: \"They sold buns, cakes and biscuits.\"",
      "fields": [
        {
          "answers": [
            "They sold baked goods.",
            "They sold baking.",
            "They sold cakes.",
            "They sold food.",
            "They sold treats."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A general term keeps a summary concise.",
      "form": "fix"
    },
    {
      "id": "summarising-texts.p-fix-merge",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Merge into one sentence: \"Text A says exercise improves sleep. Text B says exercise helps people sleep better.\"",
      "fields": [
        {
          "answers": [
            "Both texts say exercise improves sleep.",
            "Both texts say that exercise improves sleep.",
            "Both texts agree that exercise improves sleep.",
            "Both texts suggest exercise improves sleep.",
            "Both texts say exercise helps people sleep better."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One point, not two.",
      "form": "fix"
    },
    {
      "id": "summarising-texts.p-write-summary",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Summarise in one or two sentences: \"Text 1: Plants cool cities and clean the air. Text 2: Green spaces lower city temperatures and improve mental health.\" [3]",
      "modelAnswer": "Merges the cooling point from both texts.\nIncludes clean air and mental health.\nConcise and in own words.",
      "form": "writing"
    },
    {
      "id": "summarising-texts.p-st-two",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extracts.\nText A: \"Learning an instrument improves memory and teaches patience.\"\nText B: \"Musicians often have stronger memories and learn to keep going when things are hard.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "summarising-texts.p-st-two-1",
          "question": "Which points overlap?",
          "columns": [
            "In both",
            "In one only"
          ],
          "rows": [
            {
              "label": "Improves memory",
              "answer": [
                0
              ]
            },
            {
              "label": "Teaches patience / perseverance",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Both points appear in both texts.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "summarising-texts.p-st-two-2",
          "question": "How many separate points should the summary contain?",
          "options": [
            {
              "text": "One",
              "feedback": "There are two ideas."
            },
            {
              "text": "Four",
              "feedback": "That double-counts."
            },
            {
              "text": "None",
              "feedback": "Both are relevant."
            },
            {
              "text": "Two",
              "correct": true,
              "feedback": "Yes. Memory and patience."
            }
          ]
        },
        {
          "kind": "written",
          "id": "summarising-texts.p-st-two-3",
          "question": "Write a one-sentence synthesised summary. [3]",
          "modelAnswer": "Mentions improved memory.\nMentions patience or perseverance.\nCombines both texts concisely in own words (e.g. \"Both texts suggest that learning an instrument strengthens memory and builds patience.\").",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
