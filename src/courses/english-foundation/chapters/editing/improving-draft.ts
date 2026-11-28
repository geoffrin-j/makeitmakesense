import type { Topic } from "../../schema";

export const improvingDraft: Topic = {
  id: "improving-draft",
  title: "Improving a draft",
  summary: "Revising for quality, not just accuracy: sharper vocabulary, varied sentences, stronger openings and endings, cutting what doesn't help, and checking the task is fully answered.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Draft: \"The park was nice. There were nice trees. It was a nice day. I had a nice time.\""],
      question: {
        kind: "mcq",
        id: "improving-draft.hook",
        question: "What's the most important improvement?",
        options: [
          { text: "Replace vague, repeated words (nice) with precise ones and vary the sentences", correct: true, feedback: "Yes. The writing is accurate but flat. Revising makes it vivid." },
          { text: "Add more full stops", feedback: "The punctuation is fine." },
          { text: "Make it longer with more \"nice\"", feedback: "More of the same won't help." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Revising (editing for quality)",
      statement: "Revising improves a draft's quality: checking it answers the task, then improving vocabulary, sentence variety, structure, openings and endings, and cutting anything that doesn't help. Proofreading for accuracy comes after.",
    },
    {
      type: "chat",
      messages: [
        "**Big picture first:** Does it answer the task (form, audience, purpose, bullet points)? Is it in clear paragraphs?",
        "**Then sentences:** vary length and openings (Lesson 2.3); join choppy sentences; break up run-ons.",
        "**Then words:** swap vague words (nice, good, bad, things, very) for precise ones; use strong verbs (strode, not walked quickly).",
        "**Cut:** repetition, waffle and anything off-topic.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "improving-draft.verb",
        question: "Which revision of \"He walked very slowly up the hill\" is strongest?",
        options: [
          { text: "He trudged up the hill.", correct: true, feedback: "Yes. One precise verb replaces a weak verb + adverbs." },
          { text: "He walked very, very slowly up the hill.", feedback: "More adverbs, still vague." },
          { text: "He went up the hill.", feedback: "Even vaguer." },
          { text: "He walked slowly up the big hill.", feedback: "Only slightly better." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student \"improves\" a sentence by adding six adjectives: \"The big, old, dark, scary, gloomy, creepy house.\""],
      question: {
        kind: "mcq",
        id: "improving-draft.overload",
        question: "Is this better?",
        options: [
          { text: "No: too many similar adjectives clutter it; choose one or two precise ones", correct: true, feedback: "Yes. \"The crumbling house\" says more with less." },
          { text: "Yes: more adjectives are always better", feedback: "Overloading weakens description." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Revise: \"The park was nice. There were nice trees. It was a nice day. I had a nice time.\"",
      steps: [
        "Replace vague words with precise, sensory details.",
        "Combine and vary sentences.",
        "Keep one focused mood.",
      ],
      answer: "Sunlight filtered through the tall plane trees, dappling the path with gold. Children chased each other round the fountain while I sat on a bench, warm and unhurried, wishing the afternoon would never end.",
    },
    {
      type: "explain-it",
      id: "improving-draft.teach",
      prompt: "Teach it: what's the difference between revising and proofreading, and what order should you do them in?",
      modelAnswer:
        "Revising improves the quality of the writing: checking it answers the task, then improving structure, sentence variety and vocabulary, and cutting what doesn't help. Proofreading checks accuracy: spelling, punctuation and grammar. Revise first, because changes can introduce new errors, then proofread last.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "improving-draft.exam-sort",
          question: "Is each change revising (quality) or proofreading (accuracy)?",
          columns: ["Revising", "Proofreading"],
          rows: [
            { label: "Changing \"nice\" to \"tranquil\"", answer: [0] },
            { label: "Correcting \"recieve\" to \"receive\"", answer: [1] },
            { label: "Moving a paragraph to improve the order", answer: [0] },
            { label: "Adding a missing full stop", answer: [1] },
          ],
          explanation: "Quality vs accuracy.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "improving-draft.exam-fix",
          question: "Replace the weak verb and adverb with one precise verb: \"She ate her food very quickly.\"",
          fields: [{ answers: ["She gobbled her food.", "She wolfed her food.", "She devoured her food.", "She bolted her food.", "She gulped her food.", "She wolfed down her food.", "She gobbled up her food."], format: "sentence" }],
          explanation: "For example: She devoured her food.",
        },
        {
          format: "writing",
          kind: "written",
          id: "improving-draft.exam-write",
          question: "Revise this paragraph to make it more vivid and varied: \"The storm was bad. The wind was strong. The rain was heavy. We were scared.\" [4]",
          modelAnswer: "Replaces vague words (bad, strong, heavy, scared) with precise or figurative ones.\nVaries sentence length and structure.\nShows fear rather than only stating it.\nKeeps the meaning and a consistent tense.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Revising", meaning: "Improving a draft's quality: task, structure, sentences, words." },
        { term: "Proofreading", meaning: "Checking accuracy: spelling, punctuation, grammar." },
      ],
      points: [
        "Order: big picture (task, paragraphs) → sentences → words → proofread.",
        "Swap vague words (nice, good, very) for precise ones; use strong verbs.",
        "Cut repetition, waffle and off-topic sentences.",
      ],
      mistakes: ["Don't overload with adjectives.", "Don't proofread before revising."],
      examTips: ["Under time pressure, one quick revision pass (vague words → precise) plus a proofread makes a real difference."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "improving-draft.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you do first when revising a draft?",
      "options": [
        {
          "text": "Fix commas",
          "feedback": "That's proofreading, later."
        },
        {
          "text": "Check it answers the task",
          "correct": true,
          "feedback": "Yes: big picture first."
        },
        {
          "text": "Add adjectives",
          "feedback": "Not first."
        },
        {
          "text": "Change the font",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "improving-draft.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the strongest revision of \"walked very quickly\"?",
      "options": [
        {
          "text": "moved",
          "feedback": "Vague."
        },
        {
          "text": "walked very very quickly",
          "feedback": "Weaker."
        },
        {
          "text": "went",
          "feedback": "Vaguer."
        },
        {
          "text": "hurried",
          "correct": true,
          "feedback": "Yes: one precise verb."
        }
      ]
    },
    {
      "id": "improving-draft.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In what order should you revise and proofread?",
      "options": [
        {
          "text": "Only proofread",
          "feedback": "Misses quality."
        },
        {
          "text": "Revise first, then proofread",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Proofread first, then revise",
          "feedback": "Revising may add errors."
        },
        {
          "text": "Only revise",
          "feedback": "Misses accuracy."
        }
      ]
    },
    {
      "id": "improving-draft.p-tap-vague",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague word to replace.",
      "text": "The view from the hill was [nice].",
      "explanation": "Nice → breathtaking / sweeping.",
      "form": "tap"
    },
    {
      "id": "improving-draft.p-sort-rev",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Revising or proofreading?",
      "columns": [
        "Revising",
        "Proofreading"
      ],
      "rows": [
        {
          "label": "Adding a missing apostrophe",
          "answer": [
            1
          ]
        },
        {
          "label": "Making the opening more gripping",
          "answer": [
            0
          ]
        },
        {
          "label": "Fixing a spelling",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Quality vs accuracy.",
      "form": "table"
    },
    {
      "id": "improving-draft.p-sort-improve",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Improvement or not?",
      "columns": [
        "Improves",
        "Doesn't"
      ],
      "rows": [
        {
          "label": "Replacing \"very big\" with \"towering\"",
          "answer": [
            0
          ]
        },
        {
          "label": "Adding six similar adjectives",
          "answer": [
            1
          ]
        },
        {
          "label": "Cutting a repeated sentence",
          "answer": [
            0
          ]
        },
        {
          "label": "Adding \"really really\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Precision over quantity.",
      "form": "table"
    },
    {
      "id": "improving-draft.p-fix-verb",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace the verb and adverb with one precise verb: \"He talked very quietly.\"",
      "fields": [
        {
          "answers": [
            "He whispered.",
            "He murmured.",
            "He mumbled.",
            "He muttered."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whispered / murmured.",
      "form": "fix"
    },
    {
      "id": "improving-draft.p-short-diff",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What's the difference between revising and proofreading? [2]",
      "modelAnswer": "Revising improves quality: task, structure, sentences and word choice.\nProofreading checks accuracy: spelling, punctuation and grammar.",
      "form": "short"
    },
    {
      "id": "improving-draft.p-short-steps",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three things to check when revising a draft. [3]",
      "modelAnswer": "That it fully answers the task (form, audience, purpose, all bullet points).\nThat sentences are varied in length and openings.\nThat vague words are replaced with precise ones (and repetition or waffle is cut).",
      "form": "short"
    },
    {
      "id": "improving-draft.p-write-revise",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Revise to make it vivid: \"The beach was good. The sea was blue. The sun was hot. We had fun.\" [4]",
      "modelAnswer": "Replaces vague words with precise or sensory ones.\nVaries sentence length and structure.\nShows enjoyment rather than stating it.\nKeeps a consistent tense and mood.",
      "form": "writing"
    },
    {
      "id": "improving-draft.p-write-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Revise and proofread: \"The forest was scary. It was dark and their was noises. I was scared and I ran, it was really scary.\" [5]",
      "modelAnswer": "Corrects their → there and was → were (there were noises).\nFixes the comma splice.\nReplaces repeated \"scary/scared\" with showing details.\nVaries sentences for tension.\nThe final version is accurate and vivid.",
      "form": "writing"
    },
    {
      "id": "improving-draft.p-st-revise",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the draft.\n\"The dog was big. It was very big. It barked loudly. It was scary.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "improving-draft.p-st-revise-1",
          "question": "What's the main weakness?",
          "options": [
            {
              "text": "Spelling",
              "feedback": "No errors."
            },
            {
              "text": "Punctuation",
              "feedback": "Correct."
            },
            {
              "text": "Vague, repeated words and choppy sentences",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Nothing",
              "feedback": "It's flat."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "improving-draft.p-st-revise-2",
          "question": "Tap the word that tells instead of shows.",
          "text": "It was [scary].",
          "explanation": "Scary tells.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "improving-draft.p-st-revise-3",
          "question": "Revise the draft (2 sentences).",
          "modelAnswer": "Replaces vague words with precise ones (e.g. enormous, snarled).\nCombines sentences and shows the fear.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "improving-draft.p-st-task",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the task and the draft.\nTask: \"Write a letter to your head teacher about improving the playground.\"\nDraft: \"The playground is rubbish. Its boring. We want stuff. Bye!\"",
      "parts": [
        {
          "kind": "grid",
          "id": "improving-draft.p-st-task-1",
          "question": "Revising or proofreading issue?",
          "columns": [
            "Revising",
            "Proofreading"
          ],
          "rows": [
            {
              "label": "Informal tone for a head teacher",
              "answer": [
                0
              ]
            },
            {
              "label": "Its → It's",
              "answer": [
                1
              ]
            },
            {
              "label": "No greeting or proper sign-off",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Quality and accuracy.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "improving-draft.p-st-task-2",
          "question": "Tap the vague word.",
          "text": "We want [stuff].",
          "explanation": "Stuff is vague.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "improving-draft.p-st-task-3",
          "question": "Rewrite the draft as a formal opening (2 sentences).",
          "modelAnswer": "A formal greeting and a clear statement of purpose.\nPrecise, polite language (e.g. new equipment, seating).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
