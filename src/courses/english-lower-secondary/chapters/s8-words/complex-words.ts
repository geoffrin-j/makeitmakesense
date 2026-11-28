import type { Topic } from "../../schema";

export const complexWords: Topic = {
  id: "complex-words",
  title: "Complex and unfamiliar words",
  summary: "Spelling and understanding longer, academic words: syllable-by-syllable spelling, unstressed vowels, prefixes that change form (in-, im-, il-, ir-), suffix rules for -able/-ible, and using several clues at once to pin down meaning.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Illegal, impossible, irregular, inactive. Four words, four spellings of the same prefix."],
      question: {
        kind: "mcq",
        id: "complex-words.hook",
        question: "Why does the prefix change?",
        options: [
          { text: "It changes to match the first sound of the root: il- before l, im- before m or p, ir- before r", correct: true, feedback: "Yes. The prefix bends to fit the next sound, which is why illegal has a double l." },
          { text: "It's random", feedback: "There's a clear sound pattern." },
          { text: "They're different prefixes with different meanings", feedback: "All four mean not." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Assimilated prefixes:** *in-* (not) becomes *il-* before l (illogical), *im-* before m, b or p (immature, imbalance, impatient), *ir-* before r (irrelevant). That's why these words have a double letter where the prefix meets the root.",
        "**-able or -ible?** -able usually follows a whole word (*enjoy → enjoyable*, *depend → dependable*); -ible usually follows a part-word root (*vis → visible*, *terr → terrible*). Keep a soft c or g with e: *noticeable*, *manageable*.",
      ],
    },
    {
      type: "name-it",
      term: "Spelling complex words",
      statement: "Complex words can be spelt by breaking them into syllables and morphemes, checking how prefixes change (il-, im-, ir-), applying suffix patterns (-able after a whole word, -ible after a part-word), and using a related word to hear unstressed vowels (definite → finite).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "complex-words.able",
        question: "Which spelling is correct?",
        options: [
          { text: "dependable", correct: true, feedback: "Yes. Depend is a whole word, so it takes -able." },
          { text: "dependible", feedback: "Whole words usually take -able." },
          { text: "dependeble", feedback: "The suffix is -able." },
          { text: "dependabel", feedback: "The ending is -able." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Unstressed vowels** hide in long words: *comp?rison*, *categ?ry*. Find a relative where the vowel is stressed: *compare → comparison*, *categorical → category*.",
        "**Meaning of academic words:** combine clues. In *The results were inconclusive, so the scientists repeated the experiment*, the prefix *in-* (not), the root *conclu-* (conclude) and the context (repeating) all point to *not settled*.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes *ireversible* and *ilegible*."],
      question: {
        kind: "mcq",
        id: "complex-words.double",
        question: "What's wrong?",
        options: [
          { text: "The prefix keeps its own letter, so you get a double: irreversible, illegible", correct: true, feedback: "Yes. ir + reversible, il + legible." },
          { text: "Nothing", feedback: "Both need a double letter." },
          { text: "They should use un-", feedback: "Unreversible and unlegible aren't standard words." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Spell and explain: (a) not + responsible, (b) not + mobile, (c) manage + able.",
      steps: [
        "(a) Responsible begins with r, so in- becomes ir-: irresponsible.",
        "(b) Mobile begins with m, so in- becomes im-: immobile.",
        "(c) Manage is a whole word with a soft g, so keep the e before -able: manageable.",
      ],
      answer: "irresponsible, immobile, manageable",
    },
    {
      type: "explain-it",
      id: "complex-words.teach",
      prompt: "Teach it: why do words like illegal and irrelevant have double letters?",
      modelAnswer:
        "The prefix in-, meaning not, changes its last letter to match the sound at the start of the root: il- before l and ir- before r, and im- before m, b or p. The prefix keeps its own letter and the root keeps its first letter, so a double letter appears where they meet, as in il + legal and ir + relevant.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "complex-words.exam-sort",
          question: "Which form of the prefix (not) does each word take?",
          columns: ["il-", "im-", "ir-", "in-"],
          rows: [
            { label: "___logical", answer: [0] },
            { label: "___possible", answer: [1] },
            { label: "___regular", answer: [2] },
            { label: "___accurate", answer: [3] },
          ],
          explanation: "illogical, impossible, irregular, inaccurate.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "complex-words.exam-fix",
          question: "Correct the two spellings: \"The noticable change was irelevant.\"",
          fields: [{ answers: ["The noticeable change was irrelevant."], format: "sentence" }],
          explanation: "Noticeable keeps the e (soft c); irrelevant = ir + relevant.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "complex-words.exam-tap",
          question: "Tap the two misspelt words.",
          text: "The [visable] cracks showed that the old gate was [imovable] and unusable.",
          explanation: "Visible (part-word root takes -ible); immovable (im + movable). Unusable is correct.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Assimilated prefix", meaning: "A prefix that changes its last letter to match the root (il-, im-, ir-)." }],
      points: [
        "in- → il- (l), im- (m, b, p), ir- (r): illegal, impatient, irregular.",
        "-able after a whole word (dependable); -ible after a part-word (visible).",
        "Keep e after soft c/g: noticeable, manageable.",
        "Unstressed vowels: find a relative (compare → comparison).",
        "Meaning: combine prefix, root and context.",
      ],
      mistakes: ["Don't write ilegal, imature or irelevant."],
      examTips: ["Accurate spelling of ambitious vocabulary is part of how writing is marked."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-words.p-il",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which spelling is correct?",
      "options": [
        {
          "text": "inlegal",
          "feedback": "in- changes to il- before l."
        },
        {
          "text": "ilegal",
          "feedback": "The prefix keeps its l and the root keeps its l."
        },
        {
          "text": "illegal",
          "correct": true,
          "feedback": "Yes. in- becomes il- before l: il + legal."
        },
        {
          "text": "unlegal",
          "feedback": "The standard word is illegal."
        }
      ]
    },
    {
      "id": "complex-words.p-ible",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word is spelt correctly?",
      "options": [
        {
          "text": "terrable",
          "feedback": "Part-word roots usually take -ible."
        },
        {
          "text": "terribel",
          "feedback": "The ending is -ible."
        },
        {
          "text": "terible",
          "feedback": "Double r."
        },
        {
          "text": "terrible",
          "correct": true,
          "feedback": "Yes. Terr- is not a whole word, so it takes -ible."
        }
      ]
    },
    {
      "id": "complex-words.p-manageable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "managible",
          "feedback": "Keep the e; use -able."
        },
        {
          "text": "manageible",
          "feedback": "Manage is a whole word: -able."
        },
        {
          "text": "managable",
          "feedback": "Without the e, the g would sound hard."
        },
        {
          "text": "manageable",
          "correct": true,
          "feedback": "Yes. Keep the e to keep the g soft."
        }
      ]
    },
    {
      "id": "complex-words.p-tap-double",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the misspelt word.",
      "text": "The rules seemed [irational] to everyone.",
      "explanation": "Irrational = ir + rational.",
      "form": "tap"
    },
    {
      "id": "complex-words.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two misspelt words.",
      "text": "The [noticable] crack made the old bridge [unmoveable] and unsafe.",
      "explanation": "Noticeable (keep the e); immovable (im + movable).",
      "form": "tap"
    },
    {
      "id": "complex-words.p-sort-prefix",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which form of the prefix (not)?",
      "columns": [
        "il-",
        "im-",
        "ir-"
      ],
      "rows": [
        {
          "label": "___mature",
          "answer": [
            1
          ]
        },
        {
          "label": "___responsible",
          "answer": [
            2
          ]
        },
        {
          "label": "___literate",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "immature, irresponsible, illiterate.",
      "form": "table"
    },
    {
      "id": "complex-words.p-sort-able",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "-able or -ible?",
      "columns": [
        "-able",
        "-ible"
      ],
      "rows": [
        {
          "label": "comfort___",
          "answer": [
            0
          ]
        },
        {
          "label": "vis___",
          "answer": [
            1
          ]
        },
        {
          "label": "depend___",
          "answer": [
            0
          ]
        },
        {
          "label": "poss___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Whole word → -able; part-word → -ible.",
      "form": "table"
    },
    {
      "id": "complex-words.p-fix-immature",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling: \"That was an imature thing to do.\"",
      "fields": [
        {
          "answers": [
            "That was an immature thing to do."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "im + mature.",
      "form": "fix"
    },
    {
      "id": "complex-words.p-fix-two",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the two errors: \"His irelevant comments were irresistable.\"",
      "fields": [
        {
          "answers": [
            "His irrelevant comments were irresistible."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "ir + relevant; resist → resistible is a common exception (-ible).",
      "form": "fix"
    },
    {
      "id": "complex-words.p-short-unstressed",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can a related word help you spell *definite* and *comparison*? [2]",
      "modelAnswer": "Definite: think of finite, where the i is clearly heard.\nComparison: think of compare, where the a is clearly heard.",
      "form": "short"
    },
    {
      "id": "complex-words.p-write-prefixes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences, each using a word with a different form of the prefix not: il-, im- and ir-. [3]",
      "modelAnswer": "Uses an il- word correctly.\nUses an im- word correctly.\nUses an ir- word correctly, all spelt correctly.",
      "form": "writing"
    },
    {
      "id": "complex-words.p-write-guide",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short guide (5 sentences) for younger students explaining how to spell long words, with an example for each tip. [5]",
      "modelAnswer": "Explains breaking words into syllables or morphemes, with an example.\nExplains prefix changes (il-, im-, ir-), with an example.\nExplains -able/-ible, with an example.\nExplains using related words for unstressed vowels, with an example.\nUses a clear, friendly tone for younger readers.",
      "form": "writing"
    },
    {
      "id": "complex-words.p-st-sign",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the sign.\n\"Parking here is ilegal. Vehicles are imovable after 6 p.m.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "complex-words.p-st-sign-1",
          "question": "Tap the two misspelt words.",
          "text": "Parking here is [ilegal]. Vehicles are [imovable] after 6 p.m.",
          "explanation": "Illegal; immovable.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "complex-words.p-st-sign-2",
          "question": "Why do both words need a double letter?",
          "options": [
            {
              "text": "It's a typing rule",
              "feedback": "No."
            },
            {
              "text": "The prefix keeps its letter and the root keeps its first letter",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Because they're long",
              "feedback": "Length isn't the reason."
            },
            {
              "text": "They don't",
              "feedback": "They do."
            }
          ]
        },
        {
          "kind": "written",
          "id": "complex-words.p-st-sign-3",
          "question": "Write one more word with the prefix ir-. [1]",
          "modelAnswer": "A correct word, e.g. irregular, irrelevant or irresponsible.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "complex-words.p-st-academic",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the sentence.\n\"The results were inconclusive, so the scientists said the evidence was insufficient and the theory was unverifiable.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "complex-words.p-st-academic-1",
          "question": "What does the prefix mean in each word?",
          "columns": [
            "not",
            "under/too little"
          ],
          "rows": [
            {
              "label": "inconclusive",
              "answer": [
                0
              ]
            },
            {
              "label": "insufficient",
              "answer": [
                0
              ]
            },
            {
              "label": "unverifiable",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "All three use a negative prefix.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "complex-words.p-st-academic-2",
          "question": "What does *unverifiable* mean?",
          "options": [
            {
              "text": "Impossible to prove true or false",
              "correct": true,
              "feedback": "Yes. un (not) + verify (prove true) + able."
            },
            {
              "text": "Easy to check",
              "feedback": "The opposite."
            },
            {
              "text": "Old-fashioned",
              "feedback": "No."
            },
            {
              "text": "Very true",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "complex-words.p-st-academic-3",
          "question": "Explain the meaning of *inconclusive* using its parts and the context. [2]",
          "modelAnswer": "In (not) + conclusive (settling the question): not settling the question.\nThe context supports this: the evidence wasn't enough, so nothing was proved.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
