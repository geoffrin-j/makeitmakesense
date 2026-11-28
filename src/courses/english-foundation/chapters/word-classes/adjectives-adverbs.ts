import type { Topic } from "../../schema";

export const adjectivesAdverbs: Topic = {
  id: "adjectives-adverbs",
  title: "Adjectives and adverbs",
  summary: "Did she sing beautiful or beautifully? Words that describe nouns and words that describe actions, comparing with -er and -est, and when a strong verb beats an adverb.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A friend posts: \"She sang beautiful at the concert.\" Something sounds off."],
      question: {
        kind: "mcq",
        id: "adjectives-adverbs.hook",
        question: "Which is correct?",
        options: [
          { text: "She sang beautifully.", correct: true, feedback: "Yes. You're describing how she sang (an action), so you need an adverb." },
          { text: "She sang beautiful.", feedback: "Beautiful describes a thing or person (a beautiful song). For how she sang, you need beautifully." },
          { text: "Both are fine.", feedback: "In casual speech people say it, but in written English only beautifully is correct here." },
        ],
      },
      after: ["Beautiful and beautifully describe different things. That difference is the whole lesson."],
    },
    {
      type: "chat",
      messages: [
        "**Adjectives** describe nouns: a **steep** hill, **three** tickets, a **broken** phone. They usually come before the noun, or after a linking verb: \"The hill was **steep**.\"",
        "**Adverbs** describe verbs, adjectives or other adverbs. They answer how? (slowly), when? (yesterday), where? (outside), how often? (always) and how much? (very, quite, extremely).",
        "\"She ran **very quickly**\": quickly describes ran (how), and very describes quickly (how much).",
      ],
    },
    {
      type: "name-it",
      term: "Adjective and adverb",
      statement: "An adjective describes a noun (a cold wind). An adverb describes a verb, an adjective or another adverb, saying how, when, where, how often or how much (it blew coldly; extremely cold).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "adjectives-adverbs.fast",
        question: "\"Kofi is a fast runner.\" \"Kofi runs fast.\" What is *fast* in each?",
        options: [
          { text: "An adjective, then an adverb", correct: true, feedback: "Yes. First it describes runner (a noun); then it describes how he runs (a verb). Same spelling, different jobs." },
          { text: "An adverb both times", feedback: "In the first sentence fast describes runner, a noun, so it's an adjective there." },
          { text: "An adjective both times", feedback: "In \"runs fast\" it tells you how he runs, so it's working as an adverb." },
          { text: "A verb, then an adverb", feedback: "Fast isn't an action here. Look at which word it describes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Many adverbs end in -ly (quietly, suddenly), but not all: fast, hard, well, soon, often, never.",
        "And some -ly words are adjectives: a **friendly** smile, a **lovely** view, a **lonely** road. Always ask what the word describes.",
        "To compare, short adjectives add -er and -est: tall, taller, tallest. Longer ones use more and most: careful, more careful, most careful. A few are irregular: good, better, best; bad, worse, worst.",
      ],
    },
    {
      type: "trap",
      messages: ["Your teacher asks how the test went."],
      question: {
        kind: "mcq",
        id: "adjectives-adverbs.well",
        question: "Which reply is correct in written English?",
        options: [
          { text: "I did well.", correct: true, feedback: "Yes. Did is an action, so it needs an adverb: well." },
          { text: "I did good.", feedback: "Good is an adjective (a good test). For how you did, use the adverb well." },
          { text: "I did more better.", feedback: "Better already means \"more good\": never put more in front of it." },
          { text: "I did goodly.", feedback: "Goodly isn't used this way. The adverb of good is well." },
        ],
      },
      after: ["\"I feel good\" is fine, though: feel is a linking verb there, so it takes an adjective."],
    },
    {
      type: "worked",
      problem: "Improve this flat sentence: \"The man walked very slowly up the very big hill.\"",
      steps: [
        "Spot the weak spots: \"walked very slowly\" (a plain verb propped up by two adverbs) and \"very big\" (a vague adjective propped up by very).",
        "Swap verb + adverb for one precise verb: walked very slowly → trudged (or plodded, crept).",
        "Swap very + adjective for one precise adjective: very big → steep, or towering. Add a detail only if it helps the reader see it.",
      ],
      answer: "The man trudged up the steep hill.",
    },
    {
      type: "explain-it",
      id: "adjectives-adverbs.teach",
      prompt: "Teach it: how can you tell whether a word is an adjective or an adverb? Use the word *hard* in two sentences to show it.",
      modelAnswer:
        "Look at the word it describes. If it describes a noun, it's an adjective; if it describes a verb, an adjective or another adverb, it's an adverb. In \"This is a hard question\", hard describes the noun question, so it's an adjective. In \"She worked hard\", hard tells you how she worked, so it's an adverb.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "adjectives-adverbs.exam-tap",
          question: "Tap the three adverbs.",
          text: "The old ferry [slowly] crossed the [incredibly] calm river and [finally] reached the busy harbour.",
          explanation: "Slowly (how it crossed), incredibly (how calm) and finally (when it reached) are adverbs. Old, calm and busy are adjectives describing nouns.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "adjectives-adverbs.exam-fix",
          question: "Correct the mistake: \"This is the most tallest building in the city.\"",
          fields: [{ answers: ["This is the tallest building in the city."], format: "sentence" }],
          explanation: "Tallest already means \"most tall\", so most must go: This is the tallest building in the city.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "adjectives-adverbs.exam-sort",
          question: "Is the word in capitals an adjective or an adverb?",
          columns: ["Adjective", "Adverb"],
          rows: [
            { label: "She gave a FRIENDLY wave.", answer: [0] },
            { label: "He arrived LATE.", answer: [1] },
            { label: "It was a LATE train.", answer: [0] },
            { label: "They NEVER give up.", answer: [1] },
          ],
          explanation: "Friendly describes wave (adjective, despite -ly). Late describes when he arrived (adverb), then the train (adjective). Never tells you how often (adverb).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Adjective", meaning: "Describes a noun: a steep hill; the hill was steep." },
        { term: "Adverb", meaning: "Describes a verb, an adjective or another adverb: how, when, where, how often or how much (slowly, soon, here, always, very)." },
        { term: "Comparative", meaning: "Compares two: taller, more careful, better." },
        { term: "Superlative", meaning: "The most of all: tallest, most careful, best." },
      ],
      points: [
        "Ask what the word describes: a noun → adjective; anything else → adverb.",
        "Not every -ly word is an adverb (friendly, lovely) and not every adverb ends in -ly (fast, well, often).",
        "Short adjectives: -er/-est. Long ones: more/most. Irregular: good–better–best, bad–worse–worst.",
        "Good is an adjective; well is its adverb (a good singer sings well).",
      ],
      mistakes: [
        "Don't double up: more better, most tallest.",
        "Don't use an adjective for how something is done (she sang beautiful).",
        "Don't prop up a weak word with very: choose a stronger word.",
      ],
      examTips: ["In your own writing, one precise verb (trudged) usually beats a verb plus adverbs (walked very slowly)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "adjectives-adverbs.p-comparative",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Choose the correct word: \"The new bridge is ___ than the old one.\"",
      "options": [
        {
          "text": "more stronger",
          "feedback": "Stronger already means \"more strong\": don't add more."
        },
        {
          "text": "stronger",
          "correct": true,
          "feedback": "Yes. Strong is short, so it compares with -er: stronger."
        },
        {
          "text": "strongly",
          "feedback": "Strongly is an adverb; here you're describing the bridge (a noun)."
        },
        {
          "text": "strongest",
          "feedback": "Strongest is for the most of three or more; than needs the comparative."
        }
      ]
    },
    {
      "id": "adjectives-adverbs.p-early",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The early bus left early.\" What is each *early*?",
      "options": [
        {
          "text": "An adjective both times",
          "feedback": "The second early tells you when the bus left: that's an adverb's job."
        },
        {
          "text": "An adverb both times",
          "feedback": "The first early describes the noun bus, so it's an adjective."
        },
        {
          "text": "An adjective, then an adverb",
          "correct": true,
          "feedback": "Yes. The first describes bus (a noun); the second says when it left (a verb)."
        },
        {
          "text": "An adverb, then an adjective",
          "feedback": "Check what each describes: the first is before bus, the second after left."
        }
      ]
    },
    {
      "id": "adjectives-adverbs.p-tap-adjectives",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two adjectives.",
      "text": "A [cold] wind blew across the [empty] beach.",
      "explanation": "Cold describes wind and empty describes beach. Blew is a verb; across is a preposition.",
      "form": "tap"
    },
    {
      "id": "adjectives-adverbs.p-tap-adverbs",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap every adverb.",
      "text": "She [almost] missed the train because it left [unusually] [early].",
      "explanation": "Almost describes missed, unusually describes early, and early describes left. Because is a conjunction.",
      "form": "tap"
    },
    {
      "id": "adjectives-adverbs.p-sort-adj-adv",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Is each word an adjective or an adverb?",
      "columns": [
        "Adjective",
        "Adverb"
      ],
      "rows": [
        {
          "label": "quiet",
          "answer": [
            0
          ]
        },
        {
          "label": "quietly",
          "answer": [
            1
          ]
        },
        {
          "label": "careful",
          "answer": [
            0
          ]
        },
        {
          "label": "often",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Quiet and careful describe nouns (a quiet room). Quietly and often describe verbs (speak quietly, visit often).",
      "form": "table"
    },
    {
      "id": "adjectives-adverbs.p-sort-jobs",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "What job does the word in capitals do here?",
      "columns": [
        "Adjective",
        "Adverb",
        "Preposition"
      ],
      "rows": [
        {
          "label": "She works HARD.",
          "answer": [
            1
          ]
        },
        {
          "label": "a HARD seat",
          "answer": [
            0
          ]
        },
        {
          "label": "We walked ROUND the lake.",
          "answer": [
            2
          ]
        },
        {
          "label": "a ROUND table",
          "answer": [
            0
          ]
        },
        {
          "label": "He turned ROUND.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Hard describes how she works (adverb), then a seat (adjective). Round links walked to the lake (preposition), describes a table (adjective), and says how he turned with nothing after it (adverb).",
      "form": "table"
    },
    {
      "id": "adjectives-adverbs.p-fix-adverb",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the mistake: \"He drives very careful.\"",
      "fields": [
        {
          "answers": [
            "He drives very carefully."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "How he drives needs an adverb: He drives very carefully.",
      "form": "fix"
    },
    {
      "id": "adjectives-adverbs.p-fix-well",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two mistakes: \"She sings good and plays even more better.\"",
      "fields": [
        {
          "answers": [
            "She sings well and plays even better."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "How she sings needs the adverb well; better already means \"more good\": She sings well and plays even better.",
      "form": "fix"
    },
    {
      "id": "adjectives-adverbs.p-short-angry",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between \"She looked angry\" and \"She looked angrily at the clock\". [2]",
      "modelAnswer": "In the first, looked is a linking verb and angry is an adjective describing her (how she seemed).\nIn the second, looked is an action and angrily is an adverb saying how she looked at the clock.",
      "form": "short"
    },
    {
      "id": "adjectives-adverbs.p-write-market",
      "kind": "written",
      "marks": 4,
      "level": "easy",
      "question": "Write two or three sentences describing a busy market. Use at least three adjectives and two adverbs, then list the adjectives and adverbs you used. [4]",
      "modelAnswer": "Writes two or three complete sentences describing a market.\nUses at least three adjectives correctly, each describing a noun.\nUses at least two adverbs correctly, each describing a verb, adjective or adverb.\nLists the adjectives and adverbs accurately.",
      "form": "writing"
    },
    {
      "id": "adjectives-adverbs.p-st-storm",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "Read the passage.\n\"The wind howled furiously around the tiny cabin. Inside, Lena worked steadily by candlelight, although her fingers were painfully cold. Outside, the storm grew stronger.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "adjectives-adverbs.p-st-storm-1",
          "question": "Tap the three adverbs that end in -ly.",
          "text": "The wind howled [furiously] around the tiny cabin. Inside, Lena worked [steadily] by candlelight, although her fingers were [painfully] cold.",
          "explanation": "Furiously describes howled, steadily describes worked, painfully describes cold. Tiny and cold are adjectives.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "adjectives-adverbs.p-st-storm-2",
          "question": "In the last sentence, what is *Outside*?",
          "options": [
            {
              "text": "An adjective",
              "feedback": "It doesn't describe a noun here; it describes where the storm grew."
            },
            {
              "text": "A noun",
              "feedback": "It would be a noun in \"the outside of the box\", but here it says where."
            },
            {
              "text": "An adverb: it says where the storm grew",
              "correct": true,
              "feedback": "Yes. Nothing follows it as an object, and it tells you where."
            },
            {
              "text": "A preposition",
              "feedback": "A preposition needs a noun after it (outside the cabin). Here it stands alone."
            }
          ]
        },
        {
          "kind": "written",
          "id": "adjectives-adverbs.p-st-storm-3",
          "question": "Explain the effect of the verb *howled* compared with \"blew loudly\".",
          "modelAnswer": "Howled is a single precise verb that makes the wind sound wild, like an animal crying.\nIt creates a stronger, more threatening picture than the plain verb blew with the adverb loudly.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "adjectives-adverbs.p-st-storm-4",
          "question": "What kind of word is *although*, and what does it show here?",
          "modelAnswer": "Although is a subordinating conjunction.\nIt shows a contrast: Lena keeps working steadily even though her fingers are painfully cold.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
