import type { Topic } from "../../schema";

export const suffixes: Topic = {
  id: "suffixes",
  title: "Suffixes",
  summary: "Care, careful, careless, carefully, carer: how word endings change a word's meaning and its class, and the -ful, -able and -ible spellings that catch people out.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Start with one word, *care*, and add endings: careful, careless, carefully, carer."],
      question: {
        kind: "mcq",
        id: "suffixes.hook",
        question: "What do the endings change?",
        options: [
          { text: "The meaning and the word class", correct: true, feedback: "Yes. Careful and careless are adjectives with opposite meanings, carefully is an adverb, and carer is a noun for a person." },
          { text: "Only the spelling", feedback: "The meaning changes too: careful and careless are opposites." },
          { text: "Only the tense", feedback: "Tense endings like -ed are a small part of it. These endings make new words." },
          { text: "Nothing important", feedback: "Try swapping careful for careless in a sentence: the meaning flips." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Suffix",
      statement: "A suffix is added to the end of a word. It changes the meaning (hope → hopeless) and often the word class (hope, a verb → hopeful, an adjective).",
    },
    {
      type: "chat",
      messages: [
        "Suffixes often tell you the word class:\n**Nouns:** -ness (kindness), -ment (enjoyment), -tion/-sion (creation, decision), -er/-or (teacher, actor), -ist (artist), -ity (activity)\n**Adjectives:** -ful (helpful), -less (homeless), -able/-ible (readable, visible), -ous (dangerous), -ive (creative), -al (musical)\n**Verbs:** -ise, -ify, -en (organise, simplify, brighten)\n**Adverbs:** -ly (quickly)",
        "That's useful in reading: even if you don't know a word, its ending tells you what job it's doing.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "suffixes.less",
        question: "Which suffix turns a noun into an adjective meaning \"without\"?",
        options: [
          { text: "-less (fearless, endless)", correct: true, feedback: "Yes. Fearless means without fear." },
          { text: "-ful (fearful)", feedback: "-ful means full of: fearful is full of fear, the opposite." },
          { text: "-ness (fearlessness)", feedback: "-ness makes a noun from an adjective (kind → kindness)." },
          { text: "-ly (fearly)", feedback: "-ly usually makes adverbs, and fearly isn't a word." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Three spelling points (the full rules for adding endings come in the Spelling chapter):",
        "The suffix **-ful** has one l: hope**ful**, beauti**ful**, care**ful**. Only the word *full* on its own has two.",
        "When the root ends in e and the suffix starts with a vowel, the e usually drops: create → creat**ion**, creat**ive**. And a y after a consonant usually turns to i: happy → happ**i**ness, beauty → beaut**i**ful.",
      ],
    },
    {
      type: "trap",
      messages: ["-able and -ible sound the same, so they're easy to mix up."],
      question: {
        kind: "mcq",
        id: "suffixes.ible",
        question: "Which spelling is correct?",
        options: [
          { text: "responsible", correct: true, feedback: "Yes. A useful guide: -ible usually follows a root that isn't a whole word on its own (respons-, vis-, terr-)." },
          { text: "responsable", feedback: "Respons isn't a word by itself, which usually points to -ible." },
          { text: "responsibel", feedback: "The ending is -ible, not -ibel." },
          { text: "responcible", feedback: "The root is spelt with an s, as in response." },
        ],
      },
      after: ["The guide: -able usually follows a complete word (read**able**, enjoy**able**, depend**able**); -ible usually follows a root that can't stand alone (vis**ible**, poss**ible**, horr**ible**). It's a guide, not a rule, so check a dictionary when unsure."],
    },
    {
      type: "visual",
      visual: "word-builder",
      caption: "Pick a root, then add a prefix and a suffix. See which combinations make real words, and what they mean.",
    },
    {
      type: "worked",
      problem: "Build a word family from the root *create*: a noun for the thing made, a noun for the person, an adjective, an adverb and a noun for the quality.",
      steps: [
        "The thing made: create + -ion, dropping the e: creation.",
        "The person: create + -or, dropping the e: creator.",
        "The adjective: create + -ive: creative. Then the adverb adds -ly to that: creatively.",
        "The quality: creative + -ity, dropping the e: creativity.",
      ],
      answer: "creation, creator, creative, creatively, creativity",
    },
    {
      type: "explain-it",
      id: "suffixes.teach",
      prompt: "Teach it: how can a suffix help you work out the word class of a word you've never seen? Give two examples.",
      modelAnswer:
        "Many suffixes belong to one word class, so the ending is a clue to the word's job. A word ending in -ness, -ment or -tion is very likely a noun (stillness, judgement, isolation). A word ending in -ous, -ful or -less is very likely an adjective (enormous, graceful, pointless), and -ly usually marks an adverb.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "suffixes.exam-fix",
          question: "Correct the spelling mistakes: \"She was carefull and very hopefull.\"",
          fields: [{ answers: ["She was careful and very hopeful."], format: "sentence" }],
          explanation: "The suffix -ful always has one l: careful, hopeful.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "suffixes.exam-sort",
          question: "Which word class does each suffix make here?",
          columns: ["Noun", "Verb", "Adjective", "Adverb"],
          rows: [
            { label: "brightness", answer: [0] },
            { label: "brighten", answer: [1] },
            { label: "brightly", answer: [3] },
            { label: "dangerous", answer: [2] },
          ],
          explanation: "-ness makes a noun, -en a verb, -ly an adverb and -ous an adjective.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "suffixes.exam-tap",
          question: "Tap the three nouns made with a suffix.",
          text: "Her [kindness] earned the [admiration] of every [visitor] to the busy ward.",
          explanation: "Kind + -ness, admire + -ation (dropping the e), visit + -or. Busy is an adjective; ward is a noun without a suffix.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Suffix", meaning: "Letters added to the end of a word that change its meaning and often its word class (hope → hopeful)." }],
      points: [
        "Nouns: -ness, -ment, -tion/-sion, -er/-or, -ist, -ity. Adjectives: -ful, -less, -able/-ible, -ous, -ive, -al. Verbs: -ise, -ify, -en. Adverbs: -ly.",
        "-ful means full of; -less means without.",
        "-ful has one l. Drop a final e before a vowel suffix (create → creation). A consonant + y becomes i (happy → happiness).",
        "-able usually follows a whole word (readable); -ible usually follows a root that can't stand alone (visible).",
      ],
      mistakes: ["Don't write -full (beautifull).", "Don't forget the e-drop: creation, not createion."],
      examTips: ["In a reading paper, a word's suffix tells you its job even when you don't know the word."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "suffixes.p-joyful",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word means \"full of joy\"?",
      "options": [
        {
          "text": "joyless",
          "feedback": "-less means without: joyless is the opposite."
        },
        {
          "text": "joyful",
          "correct": true,
          "feedback": "Yes. -ful means full of."
        },
        {
          "text": "enjoyment",
          "feedback": "This is a noun for the feeling, not a word meaning full of joy."
        },
        {
          "text": "joyfully",
          "feedback": "This is the adverb: it describes how something is done (she sang joyfully)."
        }
      ]
    },
    {
      "id": "suffixes.p-happiness",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word is spelt correctly?",
      "options": [
        {
          "text": "happiness",
          "correct": true,
          "feedback": "Yes. Happy ends in consonant + y, so the y changes to i before -ness."
        },
        {
          "text": "happines",
          "feedback": "The suffix is -ness, with two s's."
        },
        {
          "text": "hapiness",
          "feedback": "The root is happy, with two p's; the suffix doesn't change that."
        },
        {
          "text": "happyness",
          "feedback": "When a word ends in consonant + y, the y changes to i: happiness."
        }
      ]
    },
    {
      "id": "suffixes.p-tap-adjectives",
      "kind": "tap",
      "marks": 3,
      "level": "average",
      "question": "Tap the three adjectives made with a suffix.",
      "text": "The [helpful] guide led us along a [dangerous] path to a [peaceful] lake.",
      "explanation": "Help + -ful, danger + -ous, peace + -ful. Guide, path and lake are nouns.",
      "form": "tap"
    },
    {
      "id": "suffixes.p-sort-classes",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Is each word a noun or an adjective?",
      "columns": [
        "Noun",
        "Adjective"
      ],
      "rows": [
        {
          "label": "enjoyment",
          "answer": [
            0
          ]
        },
        {
          "label": "careless",
          "answer": [
            1
          ]
        },
        {
          "label": "creation",
          "answer": [
            0
          ]
        },
        {
          "label": "famous",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "-ment and -tion make nouns; -less and -ous make adjectives.",
      "form": "table"
    },
    {
      "id": "suffixes.p-sort-able-ible",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Which ending completes each word?",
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
          "label": "terr___",
          "answer": [
            1
          ]
        },
        {
          "label": "enjoy___",
          "answer": [
            0
          ]
        },
        {
          "label": "poss___",
          "answer": [
            1
          ]
        },
        {
          "label": "depend___",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Comfort, enjoy and depend are whole words, so -able; terr- and poss- can't stand alone, so -ible: terrible, possible.",
      "form": "table"
    },
    {
      "id": "suffixes.p-fix-ful",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling mistake: \"The view was beautifull.\"",
      "fields": [
        {
          "answers": [
            "The view was beautiful."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The suffix -ful has one l: beautiful.",
      "form": "fix"
    },
    {
      "id": "suffixes.p-fix-happiness",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling mistake: \"Her happyness was obvious.\"",
      "fields": [
        {
          "answers": [
            "Her happiness was obvious."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Consonant + y changes to i before a suffix: happy → happiness.",
      "form": "fix"
    },
    {
      "id": "suffixes.p-short-ness",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how adding *-ness* changes the word *dark*, and give another example of the same suffix. [2]",
      "modelAnswer": "Adding -ness turns the adjective dark into the noun darkness.\nAnother correct example, e.g. kind → kindness or sad → sadness.",
      "form": "short"
    },
    {
      "id": "suffixes.p-write-place",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences about a place you know well. Use at least three words with suffixes (for example -ful, -less, -ness, -ment). [3]",
      "modelAnswer": "Writes three complete sentences about one place.\nUses at least three different words with suffixes correctly.\nSpells the suffixes correctly (for example one l in -ful).",
      "form": "writing"
    },
    {
      "id": "suffixes.p-st-driver",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the passage.\n\"The careless driver caused a dangerous crash. Afterwards, his carelessness was clear to everyone, and he gave a nervous apology.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "suffixes.p-st-driver-1",
          "question": "What word class is each word?",
          "columns": [
            "Noun",
            "Adjective"
          ],
          "rows": [
            {
              "label": "careless",
              "answer": [
                1
              ]
            },
            {
              "label": "carelessness",
              "answer": [
                0
              ]
            },
            {
              "label": "dangerous",
              "answer": [
                1
              ]
            },
            {
              "label": "apology",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Careless and dangerous describe nouns; carelessness and apology name things.",
          "marks": 4
        },
        {
          "kind": "typed",
          "id": "suffixes.p-st-driver-2",
          "question": "Write the noun formed from *nervous* by adding a suffix.",
          "fields": [
            {
              "answers": [
                "nervousness"
              ],
              "format": "text"
            }
          ],
          "explanation": "Nervous + -ness = nervousness.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "suffixes.p-st-driver-3",
          "question": "Explain how the suffix in *careless* changes the meaning of *care*.",
          "modelAnswer": "The suffix -less means without.\nSo careless means without care: not paying attention.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
