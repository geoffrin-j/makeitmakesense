import type { Topic } from "../../schema";

export const preciseVocabulary: Topic = {
  id: "precise-vocabulary",
  title: "Building a precise vocabulary",
  summary: "Choosing the exact word: shades of meaning between synonyms, replacing vague words, using a thesaurus well, and building subject and formal vocabulary.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Annoyed, irritated, furious, livid, cross. All mean angry."],
      question: {
        kind: "mcq",
        id: "precise-vocabulary.hook",
        question: "Which would you use for someone who has just discovered their bike was stolen?",
        options: [
          { text: "furious or livid: strong anger fits a serious loss", correct: true, feedback: "Yes. Synonyms differ in strength; choose the one that matches the situation." },
          { text: "cross", feedback: "Too mild for a stolen bike." },
          { text: "annoyed", feedback: "Too mild: annoyed fits a slow queue." },
          { text: "Any of them: they're the same", feedback: "They differ in strength." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Synonyms aren't identical.** They differ in **strength** (warm → hot → scorching), **connotation** (curious vs nosy), and **register** (kids vs children vs offspring).",
        "**Vague words** (nice, good, bad, thing, got, very) waste a chance to be precise. *The food was nice* → *The curry was fragrant and fiery*.",
      ],
    },
    {
      type: "name-it",
      term: "Shades of meaning",
      statement: "Shades of meaning are the small differences between related words, in strength, connotation and formality. A precise vocabulary means choosing the word that matches exactly what you mean, for your purpose and audience.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "precise-vocabulary.order",
        question: "Which list goes from weakest to strongest?",
        options: [
          { text: "loathe, dislike, hate", feedback: "Loathe is the strongest, so it belongs at the end." },
          { text: "chilly, cold, freezing", correct: true, feedback: "Yes. Each step is stronger." },
          { text: "huge, big, enormous", feedback: "Big is weaker than huge." },
          { text: "scorching, warm, hot", feedback: "That starts at the strongest." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Using a thesaurus well:** it gives options, not answers. Check each choice's meaning and connotation, and that it fits the sentence (*the ancient bus* is fine; *the antique bus* suggests it's valuable).",
        "**Build your word bank:** note strong words from your reading, with a sentence that shows how they're used. Learn the key terms of each subject (in English: connotation, imagery, viewpoint).",
      ],
    },
    {
      type: "trap",
      messages: ["Writing a thank-you letter to a museum, a student swaps \"I enjoyed the visit\" for \"I relished the excursion\" and \"the staff were helpful\" for \"the staff were obsequious\"."],
      question: {
        kind: "mcq",
        id: "precise-vocabulary.thesaurus",
        question: "What went wrong?",
        options: [
          { text: "Obsequious means too eager to please, which is insulting: the thesaurus word wasn't checked", correct: true, feedback: "Yes. Longer isn't better if the meaning or connotation is wrong." },
          { text: "Nothing: longer words are always better", feedback: "Precision matters more than length." },
          { text: "Relished is a spelling mistake", feedback: "It's spelt correctly; obsequious is the problem." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make this precise: \"It was a really nice day and we had a good time at the beach.\"",
      steps: [
        "Find the vague words: really nice, good time.",
        "Ask what exactly you mean: warm and sunny? relaxing? exciting?",
        "Choose words that show it, with detail.",
      ],
      answer: "The day was hot and cloudless, and we spent hours diving into the cool, glittering waves.",
    },
    {
      type: "explain-it",
      id: "precise-vocabulary.teach",
      prompt: "Teach it: why aren't synonyms interchangeable, and how should you use a thesaurus?",
      modelAnswer:
        "Synonyms differ in strength (warm, hot, scorching), in connotation (curious is positive, nosy negative) and in formality (kids, children, offspring), so swapping one for another can change your meaning. Use a thesaurus to find options, then check the meaning and connotation of each choice and make sure it fits your sentence, purpose and audience.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "precise-vocabulary.exam-sort",
          question: "Which register is each word?",
          columns: ["Informal", "Neutral", "Formal"],
          rows: [
            { label: "kids", answer: [0] },
            { label: "children", answer: [1] },
            { label: "offspring", answer: [2] },
            { label: "commence", answer: [2] },
          ],
          explanation: "Choose the register that suits your audience.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "precise-vocabulary.exam-tap",
          question: "Tap the two vague words that should be replaced.",
          text: "The film was [good] and the ending was [nice].",
          explanation: "Good and nice say nothing specific.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "precise-vocabulary.exam-fix",
          question: "Replace *very big* with one precise adjective: \"The whale was very big.\"",
          fields: [{ answers: ["The whale was enormous.", "The whale was huge.", "The whale was gigantic.", "The whale was massive.", "The whale was immense.", "The whale was colossal.", "The whale was vast."], format: "sentence" }],
          explanation: "One strong adjective (enormous, immense, colossal) beats very + a weak one.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Shades of meaning", meaning: "Small differences between related words in strength, connotation and formality." }],
      points: [
        "Synonyms differ in strength, connotation and register.",
        "Replace vague words (nice, good, thing, very) with precise ones.",
        "Thesaurus: options, not answers. Check meaning and fit.",
        "Keep a word bank with example sentences.",
      ],
      mistakes: ["Don't choose a long word just because it sounds clever."],
      examTips: ["Examiners reward precise, well-chosen vocabulary over showy vocabulary."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "precise-vocabulary.p-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is strongest?",
      "options": [
        {
          "text": "nervous",
          "feedback": "Mild."
        },
        {
          "text": "terrified",
          "correct": true,
          "feedback": "Yes. It's the most intense."
        },
        {
          "text": "worried",
          "feedback": "Mild."
        },
        {
          "text": "uneasy",
          "feedback": "Mild."
        }
      ]
    },
    {
      "id": "precise-vocabulary.p-thesaurus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A thesaurus suggests *notorious* for *famous*. Why might it be wrong in \"She is a notorious scientist who cured a disease\"?",
      "options": [
        {
          "text": "Notorious means famous for something bad",
          "correct": true,
          "feedback": "Yes. The connotation doesn't fit the praise."
        },
        {
          "text": "It's spelt wrong",
          "feedback": "The spelling is fine."
        },
        {
          "text": "It means unknown",
          "feedback": "No: it means infamous."
        },
        {
          "text": "It's too short",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "precise-vocabulary.p-sort-shades",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Positive or negative connotation?",
      "columns": [
        "Positive",
        "Negative"
      ],
      "rows": [
        {
          "label": "curious",
          "answer": [
            0
          ]
        },
        {
          "label": "nosy",
          "answer": [
            1
          ]
        },
        {
          "label": "determined",
          "answer": [
            0
          ]
        },
        {
          "label": "stubborn",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Similar meanings, opposite connotations.",
      "form": "table"
    },
    {
      "id": "precise-vocabulary.p-fix-vague",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace *very cold* with one precise word: \"The water was very cold.\"",
      "fields": [
        {
          "answers": [
            "The water was freezing.",
            "The water was icy.",
            "The water was frozen.",
            "The water was bitter.",
            "The water was glacial.",
            "The water was frigid."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One precise adjective beats very + a weak one.",
      "form": "fix"
    },
    {
      "id": "precise-vocabulary.p-fix-register",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make the vocabulary formal: \"Loads of kids think the rules are rubbish.\"",
      "fields": [
        {
          "answers": [
            "Many students think the rules are unfair.",
            "Many students believe the rules are unfair.",
            "Many children think the rules are unfair.",
            "Many students think the rules are poor.",
            "Many students believe the rules are poor.",
            "Many young people think the rules are unfair.",
            "Many students consider the rules unfair."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Loads of → many; kids → students; rubbish → unfair.",
      "form": "fix"
    },
  ],
  // practice-bank:end
};
