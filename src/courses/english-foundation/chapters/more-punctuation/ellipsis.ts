import type { Topic } from "../../schema";

export const ellipsis: Topic = {
  id: "ellipsis",
  title: "Ellipsis",
  summary: "Three dots that do three jobs: showing words left out of a quotation, a voice trailing off, and suspense. Plus how to use it without overdoing it.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["\"I opened the door and…\""],
      question: {
        kind: "mcq",
        id: "ellipsis.hook",
        question: "What effect do the three dots create?",
        options: [
          { text: "Suspense: the reader wants to know what happened next", correct: true, feedback: "Yes. The ellipsis leaves the sentence hanging, so the reader leans in." },
          { text: "It shows the writer forgot the ending", feedback: "It's deliberate: the gap creates tension." },
          { text: "It marks a list", feedback: "Nothing is listed." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ellipsis",
      statement: "An ellipsis (…) is three dots showing that words have been left out, that speech trails off or hesitates, or that something is left unsaid for suspense.",
    },
    {
      type: "chat",
      messages: [
        "**1 Words left out of a quotation:** \"The writer describes the sea as 'cold … and endless'.\" Useful in essays to keep quotations short. Don't change the meaning by what you cut.",
        "**2 Trailing off or hesitating in speech:** \"I just thought… never mind.\" \"Well… I suppose so.\"",
        "**3 Suspense or something unsaid:** \"The footsteps stopped right outside the door…\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ellipsis.hesitate",
        question: "\"I… I didn't mean to break it,\" whispered Tom. What does the ellipsis show?",
        options: [
          { text: "Tom is nervous and hesitating", correct: true, feedback: "Yes. The break and repetition show he's struggling to get the words out." },
          { text: "Words are missing from a quotation", feedback: "This is a character's speech, not a cut quotation." },
          { text: "Tom is confident", feedback: "The hesitation suggests the opposite." },
          { text: "A new speaker begins", feedback: "Tom is still speaking." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An ellipsis is **always three dots**, never two or seven. If it ends a sentence, you don't add an extra full stop.",
        "Use it sparingly. One ellipsis at the right moment creates suspense; one on every line makes the writing feel vague.",
      ],
    },
    {
      type: "trap",
      messages: ["A student ends every paragraph of a story with \"…\"."],
      question: {
        kind: "mcq",
        id: "ellipsis.overuse",
        question: "What's the effect?",
        options: [
          { text: "The suspense wears off and the writing feels vague", correct: true, feedback: "Yes. Overused, the ellipsis loses its power. Save it for the one moment that matters." },
          { text: "Constant tension throughout", feedback: "Readers stop noticing it when it appears everywhere." },
          { text: "It shows strong control of punctuation", feedback: "Control means choosing when to use it, not using it everywhere." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Shorten this quotation with an ellipsis, keeping the meaning: \"The forest was dark, cold, silent and, worst of all, completely unfamiliar.\" (Keep: dark … completely unfamiliar.)",
      steps: [
        "Decide what to keep: the opening description and the key idea at the end.",
        "Replace the cut words (cold, silent and, worst of all,) with an ellipsis.",
        "Check the meaning hasn't changed: it's still a dark, unfamiliar forest.",
      ],
      answer: "\"The forest was dark … completely unfamiliar.\"",
    },
    {
      type: "explain-it",
      id: "ellipsis.teach",
      prompt: "Teach it: describe two different ways an ellipsis can be used, with an example of each.",
      modelAnswer:
        "First, it can show that words have been left out of a quotation, as in \"The poet calls the city 'loud … and alive'\". Second, it can show hesitation or a voice trailing off in speech, such as \"I'm not sure… maybe tomorrow.\" It can also create suspense at the end of a sentence: \"Then the lights went out…\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "ellipsis.exam-sort",
          question: "What is each ellipsis doing?",
          columns: ["Words left out", "Hesitation", "Suspense"],
          rows: [
            { label: "\"Um… I think it was… Tuesday?\"", answer: [1] },
            { label: "The writer calls the river 'wide … and slow'.", answer: [0] },
            { label: "Slowly, the handle began to turn…", answer: [2] },
          ],
          explanation: "Speech that stops and starts shows hesitation; a cut quotation shows words left out; a sentence left hanging builds suspense.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "ellipsis.exam-fix",
          question: "Correct the ellipsis: \"Well.. I'm not sure.......\"",
          fields: [{ answers: ["Well… I'm not sure…", "Well... I'm not sure..."], format: "sentence" }],
          explanation: "An ellipsis is always exactly three dots.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "ellipsis.exam-quote",
          question: "Why might a student use an ellipsis in a quotation in an essay?",
          options: [
            { text: "To leave out words that aren't needed, keeping the quotation short", correct: true, feedback: "Yes. It keeps the focus on the important words, without changing the meaning." },
            { text: "To change what the writer meant", feedback: "Cutting must never change the meaning." },
            { text: "To show the writer was nervous", feedback: "In a quotation it shows omitted words." },
            { text: "To end the essay", feedback: "That isn't its job." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Ellipsis", meaning: "Three dots (…) showing omitted words, trailing or hesitant speech, or suspense." }],
      points: [
        "In quotations: shows words cut, without changing the meaning.",
        "In speech: hesitation or trailing off (I… I'm not sure).",
        "In narrative: suspense at the end of a sentence.",
        "Always three dots; no extra full stop at the end.",
      ],
      mistakes: ["Don't use two dots or ten.", "Don't end every paragraph with an ellipsis."],
      examTips: ["Save the ellipsis for one key moment of suspense in a story: rarity gives it power."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ellipsis.p-dots",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many dots are in an ellipsis?",
      "options": [
        {
          "text": "Two",
          "feedback": "An ellipsis is three dots."
        },
        {
          "text": "As many as you like",
          "feedback": "Always exactly three."
        },
        {
          "text": "Four or more",
          "feedback": "Always exactly three."
        },
        {
          "text": "Three",
          "correct": true,
          "feedback": "Yes. Always three: …"
        }
      ]
    },
    {
      "id": "ellipsis.p-effect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"She opened the envelope, read the first line, and…\" What is the ellipsis doing?",
      "options": [
        {
          "text": "Ending a list",
          "feedback": "It interrupts a sequence for suspense."
        },
        {
          "text": "Showing words left out of a quotation",
          "feedback": "This is narrative, not a quotation."
        },
        {
          "text": "Creating suspense by leaving the outcome unsaid",
          "correct": true,
          "feedback": "Yes. The reader has to wait to find out."
        },
        {
          "text": "Showing she is hesitating in speech",
          "feedback": "Nobody is speaking."
        }
      ]
    },
    {
      "id": "ellipsis.p-tap-dots",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the punctuation mark that is wrong.",
      "text": "\"Wait… what was that?\" whispered Kai. \"I heard something[..]\"",
      "explanation": "An ellipsis needs exactly three dots: something…",
      "form": "tap"
    },
    {
      "id": "ellipsis.p-fix-ellipsis",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the ellipsis: \"I'm not sure.....\"",
      "fields": [
        {
          "answers": [
            "I'm not sure…",
            "I'm not sure..."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exactly three dots.",
      "form": "fix"
    },
    {
      "id": "ellipsis.p-short-uses",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three different uses of an ellipsis, with a short example of each. [3]",
      "modelAnswer": "Showing words left out of a quotation, e.g. 'cold … and endless'.\nShowing hesitation or a voice trailing off in speech, e.g. \"I… I'm not sure.\"\nCreating suspense or leaving something unsaid at the end of a sentence, e.g. The door slowly opened…",
      "form": "short"
    },
    {
      "id": "ellipsis.p-write-suspense",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a suspenseful paragraph (5–6 sentences). Use one ellipsis for suspense, one semicolon joining two related clauses, one dash for a dramatic pause, and one colon. [5]",
      "modelAnswer": "Builds suspense across the paragraph.\nUses one ellipsis effectively for suspense (three dots).\nUses a semicolon correctly between two related main clauses.\nUses a dash for a dramatic pause or twist.\nUses a colon correctly after a complete clause.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
