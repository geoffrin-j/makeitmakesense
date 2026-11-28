import type { Topic } from "../../schema";

export const editingPurpose: Topic = {
  id: "editing-purpose",
  title: "Editing for purpose and audience",
  summary: "Editing at IGCSE level: checking every choice against purpose and audience, sharpening openings and endings, cutting to the most effective version, upgrading precision and variety, and a final accuracy check under exam time.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A student's speech to Year 7s is accurate and well organised, but full of phrases like \"it is imperative that one considers\"."],
      question: {
        kind: "mcq",
        id: "editing-purpose.hook",
        question: "What should the edit focus on?",
        options: [
          { text: "Audience: the register is far too formal for eleven-year-olds", correct: true, feedback: "Yes. Edit against purpose and audience, not just accuracy." },
          { text: "Spelling", feedback: "It's already accurate." },
          { text: "Nothing: it's accurate", feedback: "Accuracy isn't the whole job." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Edit in layers:** (1) **purpose and audience** (does every part serve them?); (2) **structure** (strong opening, logical order, powerful ending); (3) **language** (precision, variety, tone); (4) **accuracy** (spelling, punctuation, grammar).",
        "**Openings and endings matter most:** examiners and readers form impressions there. Rewrite them twice if needed.",
      ],
    },
    {
      type: "name-it",
      term: "Purposeful editing",
      statement: "Purposeful editing checks every choice against the purpose and audience, then strengthens structure (especially openings and endings), sharpens language for precision, variety and tone, and finishes with an accuracy check. Under exam conditions, prioritise high-impact edits and proofreading.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "editing-purpose.priority",
        question: "With five minutes left in an exam, which edit is most valuable?",
        options: [
          { text: "Proofread for errors and sharpen the final sentence", correct: true, feedback: "Yes. Quick, high-impact improvements." },
          { text: "Rewrite the whole piece", feedback: "No time." },
          { text: "Add three new paragraphs", feedback: "Risky and rushed." },
          { text: "Change the title only", feedback: "Low impact." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Precision:** replace vague words; cut filler; choose verbs that do the work of adverbs.",
        "**Variety:** check sentence openings and lengths; vary them where the rhythm is flat.",
        "**Neat exam corrections:** a single line through errors, with the correction above; use an asterisk to add a sentence elsewhere.",
      ],
    },
    {
      type: "trap",
      messages: ["A student edits only for spelling and leaves a weak, rambling conclusion untouched."],
      question: {
        kind: "mcq",
        id: "editing-purpose.only-spelling",
        question: "What's the missed opportunity?",
        options: [
          { text: "Strengthening the conclusion, which strongly affects the reader's final impression", correct: true, feedback: "Yes. Edit structure and impact, not just accuracy." },
          { text: "Nothing: spelling is all", feedback: "It's one layer." },
          { text: "Adding a title", feedback: "Not the main issue." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Edit for audience (younger students) and impact: \"It is imperative that one considers the significance of recycling, which is basically very important for the environment and stuff.\"",
      steps: [
        "Audience: simpler, friendlier register.",
        "Precision: cut filler (basically, very, and stuff).",
        "Impact: direct address and a concrete image.",
      ],
      answer: "Every bottle you recycle is one less bottle floating in the sea. Recycling really matters, and it starts with you.",
    },
    {
      type: "explain-it",
      id: "editing-purpose.teach",
      prompt: "Teach it: describe a layered approach to editing a piece of writing.",
      modelAnswer:
        "Edit in layers. First check that every part serves the purpose and audience, including the register. Then check the structure, especially the opening and ending, and the logical order. Next sharpen the language: precise words, no filler, varied sentences and a consistent tone. Finally proofread for accuracy. Under exam time, focus on proofreading and strengthening the ending.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "editing-purpose.exam-sort",
          question: "Which editing layer does each check belong to?",
          columns: ["Purpose and audience", "Structure", "Language", "Accuracy"],
          rows: [
            { label: "Is the register right for parents?", answer: [0] },
            { label: "Are there missing apostrophes?", answer: [3] },
            { label: "Does the ending leave an impact?", answer: [1] },
            { label: "Have I used too many vague adjectives?", answer: [2] },
          ],
          explanation: "Edit in layers.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "editing-purpose.exam-fix",
          question: "Cut the filler and make it precise: \"The film was basically really, really good and stuff.\"",
          fields: [{ answers: ["The film was excellent.", "The film was brilliant.", "The film was outstanding.", "The film was superb.", "The film was gripping.", "The film was wonderful.", "The film was fantastic.", "The film was very good."], format: "sentence" }],
          explanation: "One precise adjective replaces filler.",
        },
        {
          format: "writing",
          kind: "written",
          id: "editing-purpose.exam-write",
          question: "Rewrite this conclusion for a speech to classmates so it has more impact: \"So yeah, that's basically why we should have a garden. Thanks.\" [4]",
          modelAnswer: "Removes filler and informal weak phrasing.\nSums up the main reason(s) briefly.\nEnds with impact (a vision, challenge or call to action).\nUses a register suitable for classmates (direct, confident)."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Layered editing", meaning: "Editing in stages: purpose and audience, structure, language, accuracy." }],
      points: [
        "Layer 1: purpose and audience.",
        "Layer 2: structure (openings and endings especially).",
        "Layer 3: language: precision, variety, tone.",
        "Layer 4: accuracy.",
        "Exam: proofread + sharpen the ending; neat corrections.",
      ],
      mistakes: ["Don't edit only for spelling."],
      examTips: ["Leave five minutes: proofreading and a stronger last line are quick wins."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "editing-purpose.p-layers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the first layer of purposeful editing?",
      "options": [
        {
          "text": "Changing the font",
          "feedback": "No."
        },
        {
          "text": "Checking purpose and audience",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Checking commas",
          "feedback": "That's the last layer."
        },
        {
          "text": "Counting words",
          "feedback": "Not first."
        }
      ]
    },
    {
      "id": "editing-purpose.p-exam",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "With five minutes left, which edit gives the most value?",
      "options": [
        {
          "text": "Proofread and strengthen the final sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Add new paragraphs",
          "feedback": "Risky."
        },
        {
          "text": "Rewrite the whole piece",
          "feedback": "No time."
        },
        {
          "text": "Change the title",
          "feedback": "Low impact."
        }
      ]
    },
    {
      "id": "editing-purpose.p-tap-filler",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two filler words to cut.",
      "text": "The ending is [basically] strong and [really] memorable.",
      "explanation": "They add nothing.",
      "form": "tap"
    },
    {
      "id": "editing-purpose.p-sort-layer",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which editing layer?",
      "columns": [
        "Purpose and audience",
        "Structure",
        "Language",
        "Accuracy"
      ],
      "rows": [
        {
          "label": "Is the register right for younger readers?",
          "answer": [
            0
          ]
        },
        {
          "label": "Does the ending have impact?",
          "answer": [
            1
          ]
        },
        {
          "label": "Are there vague words?",
          "answer": [
            2
          ]
        },
        {
          "label": "Is \"their\" used correctly?",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Edit in layers.",
      "form": "table"
    },
    {
      "id": "editing-purpose.p-fix-filler",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Cut the filler: \"It was basically a really good idea.\"",
      "fields": [
        {
          "answers": [
            "It was a good idea.",
            "It was an excellent idea.",
            "It was a great idea.",
            "It was a strong idea.",
            "It was a brilliant idea."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Basically and really add nothing.",
      "form": "fix"
    },
    {
      "id": "editing-purpose.p-fix-young",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for younger readers: \"It is imperative that one participates.\"",
      "fields": [
        {
          "answers": [
            "Everyone should join in.",
            "It's important that everyone joins in.",
            "You should join in.",
            "Please join in.",
            "Everyone needs to join in.",
            "It's important to join in.",
            "Join in!",
            "Everyone should take part.",
            "You should take part."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple, friendly words for young readers.",
      "form": "fix"
    },
    {
      "id": "editing-purpose.p-short-layers",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the four layers of purposeful editing. [3]",
      "modelAnswer": "Check purpose and audience, then structure (especially openings and endings).\nSharpen language for precision, variety and tone.\nFinally proofread for accuracy.",
      "form": "short"
    },
    {
      "id": "editing-purpose.p-write-edit",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Edit this speech ending for classmates and explain two changes: \"So yeah, basically we should probably have a garden or something. Thanks.\" [5]",
      "modelAnswer": "Removes filler and vague phrasing.\nStates the proposal confidently.\nEnds with impact (a vision or call to action).\nExplains one change and its purpose.\nExplains a second change and its purpose.",
      "form": "writing"
    },
    {
      "id": "editing-purpose.p-st-draft",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the draft (for parents).\n\"Yo! The trip is gonna be lit. Like, it costs £20 and stuff. Pay by Fri.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "editing-purpose.p-st-draft-1",
          "question": "Tap the three most inappropriate phrases for parents.",
          "text": "[Yo]! The trip is [gonna be lit]. Like, it costs £20 [and stuff].",
          "explanation": "Slang and filler.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "editing-purpose.p-st-draft-2",
          "question": "Which layer of editing matters most here?",
          "options": [
            {
              "text": "Spelling only",
              "feedback": "Register is the issue."
            },
            {
              "text": "Font",
              "feedback": "No."
            },
            {
              "text": "Purpose and audience (register)",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Word count",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "editing-purpose.p-st-draft-3",
          "question": "Rewrite the message for parents. [2]",
          "modelAnswer": "Uses a polite, clear register for parents.\nKeeps the key facts: the trip, the £20 cost and payment by Friday.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
