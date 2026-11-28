import type { Topic } from "../../schema";

export const technicalWords: Topic = {
  id: "technical-words",
  title: "Polysyllabic and technical words",
  summary: "Reading, spelling and using long and subject-specific words with confidence: breaking them into morphemes, recognising Greek and Latin building blocks, spelling common tricky academic words, and using technical vocabulary precisely, not just impressively.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Photosynthesis\", \"chronological\", \"juxtaposition\", \"bibliography\". Long words can look frightening."],
      question: {
        kind: "mcq",
        id: "technical-words.hook",
        question: "What's the quickest way to read and spell a word like *chronological*?",
        options: [
          { text: "Break it into meaningful parts: chrono (time) + log (study/word) + ical", correct: true, feedback: "Yes. Long words are usually short parts joined together." },
          { text: "Memorise it letter by letter", feedback: "Possible, but slow; parts carry meaning and spelling." },
          { text: "Avoid using it", feedback: "Precise vocabulary is worth learning." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Greek and Latin building blocks** recur across subjects: *photo* (light), *graph* (write), *bio* (life), *geo* (earth), *-ology* (study of), *micro* (small), *hydro* (water), *aqua* (water), *struct* (build), *ject* (throw), *rupt* (break).",
        "**Syllable by syllable:** say it in beats and spell each part: *ju-xta-po-si-tion*, *en-vi-ron-ment*, *par-lia-ment* (the silent *a*!).",
      ],
    },
    {
      type: "name-it",
      term: "Technical vocabulary",
      statement: "Technical (subject-specific) vocabulary has precise meanings in a field: metaphor in English, photosynthesis in science. Polysyllabic words can be read and spelt by breaking them into morphemes and syllables. Use technical words precisely, where they help the reader, not to show off.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "technical-words.hydro",
        question: "*Hydro* means water and *phobia* means fear. What is *hydrophobia*?",
        options: [
          { text: "A fear of water", correct: true, feedback: "Yes. Two parts, one meaning." },
          { text: "A love of swimming", feedback: "Phobia means fear." },
          { text: "A type of boat", feedback: "No." },
          { text: "A water plant", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tricky academic spellings worth learning:** *parliament, environment, government, separate, necessary, rhythm, conscience, conscious, occurrence, embarrass, accommodate, questionnaire*.",
        "**Using technical words well:** in an English answer, *the writer uses pathetic fallacy* is precise. But don't use a term you can't explain; *the juxtaposition of the two images* only works if there is a contrast.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses onomatopoeia, enjambment and personification, which is effective.\" No examples or explanation follow."],
      question: {
        kind: "mcq",
        id: "technical-words.show-off",
        question: "What's the problem?",
        options: [
          { text: "Technical terms without examples or explanation show knowledge of labels, not understanding", correct: true, feedback: "Yes. Terms earn credit when used precisely, with evidence and effect." },
          { text: "Too few terms", feedback: "More labels won't help." },
          { text: "The terms are spelt wrong", feedback: "They're spelt correctly; the issue is use." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Work out the meaning and spelling of *biodegradable*.",
      steps: [
        "Split: bio (life) + de (down) + grade (step) + able.",
        "Meaning: able to be broken down by living things (bacteria).",
        "Spell by parts: bio-de-grad-able (drop the e of grade before -able).",
      ],
      answer: "Biodegradable: able to be broken down naturally by living organisms. Spelt bio + de + grad + able.",
    },
    {
      type: "explain-it",
      id: "technical-words.teach",
      prompt: "Teach it: how can you read, spell and use long technical words confidently?",
      modelAnswer:
        "Break long words into morphemes and syllables, using common Greek and Latin parts like photo, graph, bio and -ology to work out meaning and spelling. Learn tricky academic spellings such as parliament and environment with a strategy. Use technical vocabulary precisely, only where it fits, and always support a technical term with an example and an explanation.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "technical-words.exam-sort",
          question: "What does each part mean?",
          columns: ["light", "earth", "small", "study of"],
          rows: [
            { label: "geo-", answer: [1] },
            { label: "-ology", answer: [3] },
            { label: "photo-", answer: [0] },
            { label: "micro-", answer: [2] },
          ],
          explanation: "Greek building blocks.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "technical-words.exam-fix",
          question: "Correct the two spellings: \"The goverment is protecting the enviroment.\"",
          fields: [{ answers: ["The government is protecting the environment."], format: "sentence" }],
          explanation: "Government (govern + ment); environment (environ + ment).",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "technical-words.exam-tap",
          question: "Tap the misspelt word.",
          text: "The [parliment] voted on the new law.",
          explanation: "Parliament has a silent a.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Polysyllabic", meaning: "Having many syllables." }],
      points: [
        "Break long words into morphemes and syllables.",
        "Building blocks: photo, graph, bio, geo, micro, hydro, -ology, struct, ject, rupt.",
        "Learn: parliament, environment, government, conscience, occurrence, accommodate.",
        "Use technical terms precisely, with example and effect.",
      ],
      mistakes: ["Don't list technical terms without explaining them."],
      examTips: ["Precise subject terminology is credited when it's used accurately."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "technical-words.p-geo",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Geo* means earth and *-ology* means study of. What is *geology*?",
      "options": [
        {
          "text": "Fear of earth",
          "feedback": "No."
        },
        {
          "text": "The study of life",
          "feedback": "That's biology."
        },
        {
          "text": "The study of the earth",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A map",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "technical-words.p-parliament",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is spelt correctly?",
      "options": [
        {
          "text": "parliamant",
          "feedback": "Ending is -ment."
        },
        {
          "text": "parlament",
          "feedback": "Missing the i."
        },
        {
          "text": "parliment",
          "feedback": "Missing the a."
        },
        {
          "text": "parliament",
          "correct": true,
          "feedback": "Yes. Remember the silent a."
        }
      ]
    },
    {
      "id": "technical-words.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which use of a technical term is most effective?",
      "options": [
        {
          "text": "\"The pathetic fallacy of the storm mirrors his rage.\"",
          "correct": true,
          "feedback": "Yes. Precise term, with its effect."
        },
        {
          "text": "\"There is pathetic fallacy, enjambment and imagery.\"",
          "feedback": "Labels without explanation."
        },
        {
          "text": "\"It's descriptive.\"",
          "feedback": "Vague."
        },
        {
          "text": "\"The writer uses lots of techniques.\"",
          "feedback": "No term or effect."
        }
      ]
    },
    {
      "id": "technical-words.p-tap-env",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the misspelt word.",
      "text": "We must protect the [enviroment] for future generations.",
      "explanation": "Environment: environ + ment.",
      "form": "tap"
    },
    {
      "id": "technical-words.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two misspelt words.",
      "text": "The [goverment] report on [occurence] of floods was published.",
      "explanation": "Government; occurrence (double c, double r).",
      "form": "tap"
    },
    {
      "id": "technical-words.p-sort-blocks",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does each part mean?",
      "columns": [
        "water",
        "life",
        "write"
      ],
      "rows": [
        {
          "label": "hydro-",
          "answer": [
            0
          ]
        },
        {
          "label": "bio-",
          "answer": [
            1
          ]
        },
        {
          "label": "graph",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Greek building blocks.",
      "form": "table"
    },
    {
      "id": "technical-words.p-fix-env",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling: \"The goverment met today.\"",
      "fields": [
        {
          "answers": [
            "The government met today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Govern + ment.",
      "form": "fix"
    },
    {
      "id": "technical-words.p-fix-conscious",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the spelling: \"She was concious of the noise.\"",
      "fields": [
        {
          "answers": [
            "She was conscious of the noise."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Conscious contains sc.",
      "form": "fix"
    },
    {
      "id": "technical-words.p-short-split",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Split *biology* into parts and explain its meaning. [2]",
      "modelAnswer": "Bio (life) + -ology (study of).\nSo biology means the study of living things.",
      "form": "short"
    },
    {
      "id": "technical-words.p-write-sentences",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences, each using a technical word from a different school subject correctly. [3]",
      "modelAnswer": "A technical word from one subject, used correctly.\nA technical word from a second subject, used correctly.\nA technical word from a third subject, used correctly.",
      "form": "writing"
    },
    {
      "id": "technical-words.p-write-explain",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5 sentences) explaining a technique from English (e.g. juxtaposition or enjambment) to a younger student, using the technical term precisely with an example. [5]",
      "modelAnswer": "Names the technical term and defines it accurately.\nGives a clear example.\nExplains the effect of the technique.\nUses language suited to a younger reader.\nUses the term precisely throughout.",
      "form": "writing"
    },
    {
      "id": "technical-words.p-st-word",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the word: *photosynthesis*.",
      "parts": [
        {
          "kind": "grid",
          "id": "technical-words.p-st-word-1",
          "question": "What does each part mean?",
          "columns": [
            "light",
            "putting together"
          ],
          "rows": [
            {
              "label": "photo",
              "answer": [
                0
              ]
            },
            {
              "label": "synthesis",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Greek parts.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "technical-words.p-st-word-2",
          "question": "What does *photosynthesis* describe?",
          "options": [
            {
              "text": "Plants making food using light",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Fear of light",
              "feedback": "No."
            },
            {
              "text": "Taking photographs",
              "feedback": "No."
            },
            {
              "text": "Writing",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "technical-words.p-st-word-3",
          "question": "Name one more word with *photo*. [1]",
          "modelAnswer": "E.g. photograph, photocopy or photon.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "technical-words.p-st-essay",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the student's sentence.\n\"The poet uses juxtaposition, enjambment and caesura, which are effective.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "technical-words.p-st-essay-1",
          "question": "What's the weakness?",
          "options": [
            {
              "text": "Wrong terms",
              "feedback": "Not necessarily."
            },
            {
              "text": "Technical terms listed without examples or effects",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Too few terms",
              "feedback": "No."
            },
            {
              "text": "Spelling errors",
              "feedback": "None."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "technical-words.p-st-essay-2",
          "question": "What does each term describe?",
          "columns": [
            "Contrast",
            "Run-on line",
            "Mid-line pause"
          ],
          "rows": [
            {
              "label": "juxtaposition",
              "answer": [
                0
              ]
            },
            {
              "label": "enjambment",
              "answer": [
                1
              ]
            },
            {
              "label": "caesura",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Know the terms.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "technical-words.p-st-essay-3",
          "question": "Rewrite the sentence using one term precisely with an effect. [1]",
          "modelAnswer": "E.g. \"The caesura in 'She turned. Smiled.' creates a sudden pause that makes the moment feel final.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
