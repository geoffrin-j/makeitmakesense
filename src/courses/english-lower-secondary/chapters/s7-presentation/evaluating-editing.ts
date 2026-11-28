import type { Topic } from "../../schema";

export const evaluatingEditing: Topic = {
  id: "evaluating-editing",
  title: "Evaluating and editing",
  summary: "Improving a draft in two passes: revising for effect (does it suit the task? cut, add, reorder, upgrade) and proofreading for accuracy (spelling, punctuation, grammar), using success criteria and peer feedback.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A student finishes a story and checks only the spelling before handing it in. The story has no clear ending and repeats the same opening word in every paragraph."],
      question: {
        kind: "mcq",
        id: "evaluating-editing.hook",
        question: "What have they missed?",
        options: [
          { text: "Revising: improving the content and structure, not just correcting errors", correct: true, feedback: "Yes. Editing has two jobs: making it better, then making it accurate." },
          { text: "Nothing: spelling is all that matters", feedback: "Content and structure carry most marks." },
          { text: "A longer title", feedback: "The title isn't the problem." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Pass 1, revise (the big picture):** Does it answer the task? Is the structure clear? Is anything repetitive, unclear or dull? **Cut** what doesn't help, **add** detail where it's thin, **reorder** for impact, **upgrade** vague words.",
        "**Pass 2, proofread (accuracy):** spelling, punctuation, capital letters, tense consistency, agreement. Read slowly, ideally aloud in your head.",
      ],
    },
    {
      type: "name-it",
      term: "Evaluating and editing",
      statement: "Evaluating means judging how well a draft meets its purpose and success criteria. Editing has two stages: revising (improving content, structure and language for effect) and proofreading (correcting spelling, punctuation and grammar).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "evaluating-editing.revise",
        question: "Which change is revising, not proofreading?",
        options: [
          { text: "Moving the most dramatic event to the opening to hook the reader", correct: true, feedback: "Yes. That improves the effect, not the accuracy." },
          { text: "Changing \"there\" to \"their\"", feedback: "That's proofreading." },
          { text: "Adding a missing full stop", feedback: "Proofreading." },
          { text: "Fixing \"seperate\"", feedback: "Proofreading." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Success criteria:** check your draft against a list (e.g. *a hooking opening, varied sentences, a clear ending*). Tick what's there; fix what's not.",
        "**Peer feedback:** a fresh reader spots what you miss. Ask specific questions: *Is the ending clear? Where did you get bored?*",
      ],
    },
    {
      type: "trap",
      messages: ["A student \"improves\" their writing by replacing every simple word with the longest synonym they can find."],
      question: {
        kind: "mcq",
        id: "evaluating-editing.overdo",
        question: "Is that good revising?",
        options: [
          { text: "No: upgrades should make meaning more precise, not just longer; some may be wrong or clumsy", correct: true, feedback: "Yes. Change a word only when the new one fits better." },
          { text: "Yes: longer words always score more", feedback: "Precision scores, not length." },
          { text: "It's proofreading", feedback: "It's revising, but badly done." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Revise and proofread: \"The storm was very bad. The storm broke windows. Their was lots of damage and people was scared.\"",
      steps: [
        "Revise: combine the repetitive sentences; replace \"very bad\" and \"lots of\".",
        "Proofread: their → there; people was → people were.",
        "Read it through again.",
      ],
      answer: "The violent storm shattered windows across the town. There was widespread damage, and people were terrified.",
    },
    {
      type: "explain-it",
      id: "evaluating-editing.teach",
      prompt: "Teach it: what's the difference between revising and proofreading, and why do both?",
      modelAnswer:
        "Revising improves the writing's effect: checking it answers the task, then cutting, adding, reordering and upgrading words or sentences. Proofreading corrects accuracy: spelling, punctuation, capital letters and grammar. Doing both matters because a piece can be accurate but dull or unclear, or interesting but full of errors that distract the reader.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "evaluating-editing.exam-sort",
          question: "Revising or proofreading?",
          columns: ["Revising", "Proofreading"],
          rows: [
            { label: "Cutting a paragraph that repeats an earlier point", answer: [0] },
            { label: "Adding a missing apostrophe", answer: [1] },
            { label: "Adding a short sentence for tension", answer: [0] },
            { label: "Correcting a tense change", answer: [1] },
          ],
          explanation: "Revising = effect; proofreading = accuracy.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "evaluating-editing.exam-fix",
          question: "Proofread: correct the three errors in \"their going to the museum on friday, arent they?\"",
          fields: [{ answers: ["They're going to the museum on Friday, aren't they?"], format: "sentence" }],
          explanation: "They're (they are); Friday (capital); aren't (apostrophe).",
          marks: 3,
        },
        {
          format: "tap",
          kind: "tap",
          id: "evaluating-editing.exam-tap",
          question: "Tap the two words a revision should upgrade.",
          text: "The view from the top was [nice] and the climb was [hard].",
          explanation: "Nice and hard are vague: try breathtaking and exhausting.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Revising", meaning: "Improving content, structure and language for effect." },
        { term: "Proofreading", meaning: "Correcting spelling, punctuation and grammar." },
      ],
      points: [
        "Pass 1 revise: task? structure? cut, add, reorder, upgrade.",
        "Pass 2 proofread: spelling, punctuation, capitals, tense, agreement.",
        "Use success criteria and peer feedback.",
        "Upgrade for precision, not length.",
      ],
      mistakes: ["Don't only check spelling.", "Don't replace words just to sound clever."],
      examTips: ["Leave 5 minutes at the end of an exam to proofread."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "evaluating-editing.p-proofread",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a proofreading correction?",
      "options": [
        {
          "text": "Moving a paragraph for impact",
          "feedback": "That's revising."
        },
        {
          "text": "Cutting a dull section",
          "feedback": "Revising."
        },
        {
          "text": "Adding a stronger opening",
          "feedback": "Revising."
        },
        {
          "text": "Changing \"there\" to \"their\"",
          "correct": true,
          "feedback": "Yes. Accuracy, not effect."
        }
      ]
    },
    {
      "id": "evaluating-editing.p-upgrade",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When is replacing a word with a longer synonym a good revision?",
      "options": [
        {
          "text": "Only in poems",
          "feedback": "It applies everywhere."
        },
        {
          "text": "Never",
          "feedback": "Sometimes it helps."
        },
        {
          "text": "When the new word is more precise and fits the context",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Always",
          "feedback": "Longer isn't automatically better."
        }
      ]
    },
    {
      "id": "evaluating-editing.p-tap-errors",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two errors to proofread.",
      "text": "[Their] going to the museum on [friday].",
      "explanation": "They're; Friday.",
      "form": "tap"
    },
    {
      "id": "evaluating-editing.p-sort-edit",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Revising or proofreading?",
      "columns": [
        "Revising",
        "Proofreading"
      ],
      "rows": [
        {
          "label": "Adding a short sentence for suspense",
          "answer": [
            0
          ]
        },
        {
          "label": "Correcting \"there\" to \"their\"",
          "answer": [
            1
          ]
        },
        {
          "label": "Reordering paragraphs",
          "answer": [
            0
          ]
        },
        {
          "label": "Fixing a missing full stop",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Effect vs accuracy.",
      "form": "table"
    },
    {
      "id": "evaluating-editing.p-fix-proof",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Proofread: \"the bus was late so we missed the start\"",
      "fields": [
        {
          "answers": [
            "The bus was late, so we missed the start.",
            "The bus was late so we missed the start."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Capital letter and full stop.",
      "form": "fix"
    },
    {
      "id": "evaluating-editing.p-fix-three",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Correct the three errors: \"me and my freind was late\"",
      "fields": [
        {
          "answers": [
            "My friend and I were late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "My friend and I (subject); friend (i before e); were (plural).",
      "form": "fix"
    },
    {
      "id": "evaluating-editing.p-short-both",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between revising and proofreading, and why you need both. [3]",
      "modelAnswer": "Revising improves the content, structure and language for effect.\nProofreading corrects spelling, punctuation and grammar.\nBoth are needed because a piece can be accurate but dull, or lively but full of distracting errors.",
      "form": "short"
    },
    {
      "id": "evaluating-editing.p-write-improve",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Revise and proofread this paragraph, then say what you changed: \"the beach was nice. the beach was very busy. their was lots of people and it was very hot and we had a good time.\" [5]",
      "modelAnswer": "Corrects capital letters and the their/there error.\nCorrects \"was lots\" to \"were lots\" (or rewords).\nReplaces vague words (nice, good, very) with precise ones.\nCombines or varies sentences to remove repetition.\nExplains the changes made.",
      "form": "writing"
    },
    {
      "id": "evaluating-editing.p-st-draft",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the draft.\n\"The storm was bad. The storm broke trees. The storm was loud. Everyone was scared.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "evaluating-editing.p-st-draft-1",
          "question": "What is the main revising issue?",
          "options": [
            {
              "text": "Too many commas",
              "feedback": "There are none."
            },
            {
              "text": "Wrong tense",
              "feedback": "The tense is consistent."
            },
            {
              "text": "Repetitive sentence openings and vague words",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Spelling errors",
              "feedback": "There aren't any."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "evaluating-editing.p-st-draft-2",
          "question": "Tap the vague word that should be upgraded.",
          "text": "The storm was [bad].",
          "explanation": "Bad is vague.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "evaluating-editing.p-st-draft-3",
          "question": "Rewrite the draft as two improved sentences. [2]",
          "modelAnswer": "Varies the sentence openings and removes the repetition of \"The storm\".\nUses precise, vivid vocabulary, e.g. \"The furious storm uprooted trees, and its roar left everyone terrified.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
