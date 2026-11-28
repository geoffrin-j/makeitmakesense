import type { Topic } from "../../schema";

export const wordEndings: Topic = {
  id: "word-endings",
  title: "Endings that sound alike",
  summary: "-tion, -sion or -cian? -ant or -ent? -ous, -ough and unstressed vowels: patterns for the word endings that sound the same but are spelt differently.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Say these aloud: station, television, musician. The endings all sound like \"shun\"."],
      question: {
        kind: "mcq",
        id: "word-endings.hook",
        question: "Why is musician spelt with -cian?",
        options: [
          { text: "It's a person whose job comes from a word ending in c (music)", correct: true, feedback: "Yes. -cian is for people linked to a word ending in c: music → musician, magic → magician, electric → electrician." },
          { text: "It's a random spelling", feedback: "There's a pattern: think of the root word." },
          { text: "All \"shun\" endings are -cian", feedback: "Most are -tion; -cian is mainly for people." },
          { text: "Because it's a long word", feedback: "Length isn't the reason." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ending patterns",
      statement: "Several endings sound alike but follow patterns: -tion is the most common \"shun\"; -sion usually comes from a root ending in d, de, s or se (extend → extension); -cian is for people from a c root. The root word is usually the best clue.",
    },
    {
      type: "chat",
      messages: [
        "**\"shun\":** -tion is most common (action, station). -sion when the root ends in d, de, s or se (decide → decision, expand → expansion, confuse → confusion), and for the \"zhun\" sound (television). -ssion when the root ends in -ss or -mit (discuss → discussion, permit → permission). -cian for people from a c root (optician, politician).",
        "**-ant / -ent:** the noun matches the adjective: -ance or -ancy goes with -ant (important → importance, hesitant → hesitancy); -ence or -ency with -ent (different → difference, urgent → urgency). Learn the pairs together.",
        "**-ous:** famous, dangerous. A y root changes to i (vary → various); a soft ge keeps its e (courage → courageous).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "word-endings.decision",
        question: "decide → ?",
        options: [
          { text: "decision", correct: true, feedback: "Yes. A root ending in -de usually becomes -sion." },
          { text: "decition", feedback: "Roots ending in -de take -sion." },
          { text: "decician", feedback: "-cian is for people from a c root." },
          { text: "decission", feedback: "Only one s: decision." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**-ough** is the trickiest: one spelling, many sounds: though (oh), through (oo), rough (uff), cough (off), bough (ow), thought (or). Learn these as a group.",
        "**Unstressed vowels:** in library, February, separate, different and interest, a vowel is barely said. Say the word as it's spelt (lib-ra-ry, dif-fer-ent) or use a family member (separate → separation).",
      ],
    },
    {
      type: "trap",
      messages: ["Which is spelt correctly?"],
      question: {
        kind: "mcq",
        id: "word-endings.importance",
        question: "Choose one.",
        options: [
          { text: "importance", correct: true, feedback: "Yes. Important (-ant) → importance (-ance)." },
          { text: "importence", feedback: "Important ends in -ant, so the noun is -ance." },
          { text: "importants", feedback: "That's not the noun." },
          { text: "importanse", feedback: "The ending is -ance." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Spell the nouns: (a) confuse, (b) electric (a person), (c) independent, (d) admit.",
      steps: [
        "(a) Root ends in -se → -sion: confusion.",
        "(b) A person from a c root → -cian: electrician.",
        "(c) -ent root → -ence noun: independence.",
        "(d) A -mit root → -ssion: admission.",
      ],
      answer: "confusion, electrician, independence, admission",
    },
    {
      type: "explain-it",
      id: "word-endings.teach",
      prompt: "Teach it: how can the root word help you choose between -ance and -ence?",
      modelAnswer:
        "The noun usually matches the adjective: if the adjective ends in -ant, the noun ends in -ance or -ancy (important → importance); if it ends in -ent, the noun ends in -ence or -ency (different → difference). So think of the related adjective first, then choose the matching ending.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "word-endings.exam-sort",
          question: "Which ending completes each word?",
          columns: ["-tion", "-sion", "-ssion", "-cian"],
          rows: [
            { label: "magi___", answer: [3] },
            { label: "explo___ (from explode)", answer: [1] },
            { label: "informa___", answer: [0] },
            { label: "discu___ (from discuss)", answer: [2] },
          ],
          explanation: "magician (person, c root); explosion (-de root); information (most common); discussion (-ss root).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "word-endings.exam-fix",
          question: "Correct the spelling: \"The musition showed great patiance.\"",
          fields: [{ answers: ["The musician showed great patience."], format: "sentence" }],
          explanation: "Musician (person from music); patience (patient → -ence).",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "word-endings.exam-tap",
          question: "Tap the two misspelt words.",
          text: "It was a [dangerus] climb, and the [differance] in height was huge.",
          explanation: "Dangerous (-ous); difference (different → -ence).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Unstressed vowel", meaning: "A vowel that's barely sounded in speech (the a in separate, the ra in library)." }],
      points: [
        "\"shun\": -tion (most); -sion after d/de/s/se roots and for \"zhun\"; -ssion after -ss/-mit roots; -cian for people from c roots.",
        "-ant → -ance/-ancy; -ent → -ence/-ency.",
        "-ous: vary → various; courage → courageous.",
        "-ough: though, through, rough, cough, bough, thought.",
        "Unstressed vowels: say it as spelt or use a family member.",
      ],
      mistakes: ["Don't write musition, decition or importence."],
      examTips: ["When unsure, think of the root word: it usually decides the ending."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "word-endings.p-station",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which spelling is correct?",
      "options": [
        {
          "text": "staytion",
          "feedback": "The vowel sound is spelt a: station."
        },
        {
          "text": "stasion",
          "feedback": "The usual \"shun\" ending is -tion."
        },
        {
          "text": "station",
          "correct": true,
          "feedback": "Yes. -tion is the most common \"shun\" ending."
        },
        {
          "text": "stashun",
          "feedback": "\"shun\" is never spelt -shun."
        }
      ]
    },
    {
      "id": "word-endings.p-magician",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A person who performs magic is a ___.",
      "options": [
        {
          "text": "magition",
          "feedback": "People from a c root take -cian."
        },
        {
          "text": "magicion",
          "feedback": "The ending is -cian."
        },
        {
          "text": "magician",
          "correct": true,
          "feedback": "Yes. A person linked to a word ending in c takes -cian."
        },
        {
          "text": "magisian",
          "feedback": "The c from magic stays: -cian."
        }
      ]
    },
    {
      "id": "word-endings.p-through",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"We walked ___ the forest.\" Which spelling is correct?",
      "options": [
        {
          "text": "throgh",
          "feedback": "The ending is -ough: through."
        },
        {
          "text": "through",
          "correct": true,
          "feedback": "Yes. Through (oo sound) is one of the -ough words."
        },
        {
          "text": "thorough",
          "feedback": "Thorough means careful and complete."
        },
        {
          "text": "threw",
          "feedback": "Threw is the past of throw."
        }
      ]
    },
    {
      "id": "word-endings.p-fix-dangerous",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling: \"The road was dangerus.\"",
      "fields": [
        {
          "answers": [
            "The road was dangerous."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Dangerous ends in -ous.",
      "form": "fix"
    },
    {
      "id": "word-endings.p-fix-permission",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling: \"I asked for permition to leave.\"",
      "fields": [
        {
          "answers": [
            "I asked for permission to leave."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Permit → permission: a -mit root takes -ssion.",
      "form": "fix"
    },
    {
      "id": "word-endings.p-fix-separate",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two spellings: \"We kept the books in seperate piles in the libary.\"",
      "fields": [
        {
          "answers": [
            "We kept the books in separate piles in the library."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Separate (think separation); library (lib-ra-ry).",
      "form": "fix"
    },
  ],
  // practice-bank:end
};
