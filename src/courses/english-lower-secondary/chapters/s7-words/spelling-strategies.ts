import type { Topic } from "../../schema";

export const spellingStrategies: Topic = {
  id: "spelling-strategies",
  title: "Spelling strategies",
  summary: "Choosing the right strategy for a tricky word: morphology, word origins, mnemonics, saying it as it's spelt, and a personal spelling log. Plus the confusable pairs that trip up older students: affect/effect, practice/practise, principal/principle and more.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The new rule will effect everyone, and we must practise our fire drill in the main hall.\""],
      question: {
        kind: "mcq",
        id: "spelling-strategies.hook",
        question: "Which word is wrong?",
        options: [
          { text: "effect: it should be affect (a verb)", correct: true, feedback: "Yes. Affect is usually the verb (to influence); effect is usually the noun (the result)." },
          { text: "practise", feedback: "In British English practise is the verb, so it's right here." },
          { text: "everyone", feedback: "That's correct." },
          { text: "drill", feedback: "That's correct." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Good spellers don't just memorise: they choose a strategy that fits the word.",
        "**Morphology:** split it (dis + appear = disappear, so one s and two p's). **Word origins:** *rhythm* and *rhyme* come from Greek, which explains the rh. **Say it as spelt:** Wed-nes-day, en-vir-on-ment. **Mnemonics:** a *necessary* shirt has one collar and two sleeves (one c, two s's).",
      ],
    },
    {
      type: "name-it",
      term: "Spelling strategy",
      statement: "A spelling strategy is a method for remembering or working out a spelling: morphology (word parts), word origins, word families, mnemonics, saying the word as it's spelt, and keeping a personal log of words you get wrong.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spelling-strategies.which",
        question: "Which strategy best explains the double s in *dissatisfied*?",
        options: [
          { text: "Morphology: dis + satisfied", correct: true, feedback: "Yes. The prefix keeps its s and the root keeps its s." },
          { text: "A rhyme", feedback: "Rhymes don't explain letters here." },
          { text: "Saying it slowly", feedback: "You can't hear two s's: the word parts explain it." },
          { text: "It's random", feedback: "There's a clear reason." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Confusable pairs:** *practice* (noun) / *practise* (verb), and the same with *advice*/*advise*, *licence*/*license* in British English. *Principal* (main, or a head teacher) / *principle* (a rule or belief). *Stationary* (still: a car) / *stationery* (paper: envelopes). *Complement* (completes) / *compliment* (praise).",
        "**Keep a spelling log:** write each word you get wrong, underline the tricky part, and note the strategy that will fix it.",
      ],
    },
    {
      type: "trap",
      messages: ["\"I bought some new stationary for school.\""],
      question: {
        kind: "mcq",
        id: "spelling-strategies.stationery",
        question: "Is it correct?",
        options: [
          { text: "No: stationery (with e) means paper and pens. Stationary (with a) means not moving.", correct: true, feedback: "Yes. Mnemonic: e for envelopes." },
          { text: "Yes", feedback: "Stationary means standing still." },
          { text: "It should be stationairy", feedback: "That isn't a word." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A student keeps writing *seperate* and *definately*. Choose a strategy for each.",
      steps: [
        "Separate: there's a rat in sep-a-rat-e (a mnemonic), or use the family: separation.",
        "Definitely: the root is finite (fin-ite), so de-fin-ite-ly. No a anywhere.",
        "Add both to the spelling log with the tricky letters underlined.",
      ],
      answer: "separate (mnemonic: a rat in the middle); definitely (morphology: finite + ly)",
    },
    {
      type: "explain-it",
      id: "spelling-strategies.teach",
      prompt: "Teach it: explain the difference between practice and practise, and give a way to remember it.",
      modelAnswer:
        "In British English, practice with a c is the noun (football practice) and practise with an s is the verb (I practise every day). The same pattern works for advice and advise, where you can hear the difference. So if you could use advice in its place, write -ice; if advise fits, write -ise.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "spelling-strategies.exam-sort",
          question: "Which word completes each sentence?",
          columns: ["principal", "principle"],
          rows: [
            { label: "The ___ called a meeting.", answer: [0] },
            { label: "Honesty is an important ___.", answer: [1] },
            { label: "Rice is the ___ crop in the region.", answer: [0] },
          ],
          explanation: "Principal = head of a school, or main; principle = a rule or belief.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "spelling-strategies.exam-fix",
          question: "Correct the two errors: \"Her advise had a big affect on me.\"",
          fields: [{ answers: ["Her advice had a big effect on me."], format: "sentence" }],
          explanation: "Advice (noun); effect (noun: a result).",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "spelling-strategies.exam-tap",
          question: "Tap the two misspelt words.",
          text: "It is [neccessary] to keep a [seperate] list of tricky words.",
          explanation: "Necessary (one c, two s's); separate (a rat in the middle).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Mnemonic", meaning: "A memory trick for a spelling (a rat in separate)." }],
      points: [
        "Strategies: morphology, word origins, families, mnemonics, say it as spelt, spelling log.",
        "British: practice/advice/licence (noun); practise/advise/license (verb).",
        "Affect (verb: influence) / effect (noun: result).",
        "Principal (main, head) / principle (rule). Stationary (still) / stationery (envelopes). Complement (completes) / compliment (praise).",
      ],
      mistakes: ["Don't write seperate, definately, neccessary or stationary for paper."],
      examTips: ["Accurate spelling of ambitious words is rewarded: don't avoid good words, learn them."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spelling-strategies.p-mnemonic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a mnemonic?",
      "options": [
        {
          "text": "A type of dictionary",
          "feedback": "No."
        },
        {
          "text": "A memory trick to help you remember a spelling",
          "correct": true,
          "feedback": "Yes. For example, a rat in sep-a-rat-e."
        },
        {
          "text": "A spelling rule about plurals",
          "feedback": "No."
        },
        {
          "text": "A word with a silent letter",
          "feedback": "That's a feature of some words, not a strategy."
        }
      ]
    },
    {
      "id": "spelling-strategies.p-complement",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The red scarf ___ her coat perfectly.\" Which word fits?",
      "options": [
        {
          "text": "complimented",
          "feedback": "Compliment (with an i) means praised."
        },
        {
          "text": "complamented",
          "feedback": "That isn't a word."
        },
        {
          "text": "complemented",
          "correct": true,
          "feedback": "Yes. Complement (with an e) means goes well with or completes."
        },
        {
          "text": "complemanted",
          "feedback": "That isn't a word."
        }
      ]
    },
    {
      "id": "spelling-strategies.p-tap-wrong",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two misspelt words.",
      "text": "The [definately] [stationary] cupboard is full of paper and pens.",
      "explanation": "Definitely (finite inside); stationery (e for envelopes).",
      "form": "tap"
    },
    {
      "id": "spelling-strategies.p-sort-noun-verb",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Noun or verb (British English)?",
      "columns": [
        "Noun",
        "Verb"
      ],
      "rows": [
        {
          "label": "practice",
          "answer": [
            0
          ]
        },
        {
          "label": "advise",
          "answer": [
            1
          ]
        },
        {
          "label": "licence",
          "answer": [
            0
          ]
        },
        {
          "label": "practise",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "-ice/-ence = noun; -ise = verb.",
      "form": "table"
    },
    {
      "id": "spelling-strategies.p-fix-effect",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling: \"The rain had a bad affect on the match.\"",
      "fields": [
        {
          "answers": [
            "The rain had a bad effect on the match."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Effect is the noun (a result).",
      "form": "fix"
    },
    {
      "id": "spelling-strategies.p-fix-two",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two errors: \"The principle reason for the change was to practice more.\"",
      "fields": [
        {
          "answers": [
            "The principal reason for the change was to practise more."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Principal = main; practise = the verb.",
      "form": "fix"
    },
    {
      "id": "spelling-strategies.p-short-strategies",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Choose a strategy for each word and explain it: *necessary*, *disappear*, *rhythm*. [3]",
      "modelAnswer": "Necessary: a mnemonic, e.g. one collar (c) and two sleeves (s).\nDisappear: morphology: dis + appear, so one s and two p's.\nRhythm: word origin: it comes from Greek, which explains the rh and y.",
      "form": "short"
    },
    {
      "id": "spelling-strategies.p-write-log",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a spelling-log entry for three words you find tricky: for each, write the word, underline the tricky part in words, and explain a strategy to remember it. [5]",
      "modelAnswer": "Lists three genuinely tricky words, spelt correctly.\nIdentifies the tricky part of each word.\nGives a suitable strategy for the first word.\nGives a suitable strategy for the second word.\nGives a suitable strategy for the third word, using at least two different kinds of strategy overall.",
      "form": "writing"
    },
    {
      "id": "spelling-strategies.p-st-confusables",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the notice.\n\"Please bring your own stationary. Your parents' advise is welcome. The principle aim is to have fun.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "spelling-strategies.p-st-confusables-1",
          "question": "Tap the three misspelt words.",
          "text": "Please bring your own [stationary]. Your parents' [advise] is welcome. The [principle] aim is to have fun.",
          "explanation": "Stationery, advice, principal.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "spelling-strategies.p-st-confusables-2",
          "question": "Which mnemonic helps with stationery?",
          "options": [
            {
              "text": "i before e",
              "feedback": "Not relevant."
            },
            {
              "text": "e for envelopes",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "a for always",
              "feedback": "That's not a helpful link."
            },
            {
              "text": "double the last letter",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "spelling-strategies.p-st-confusables-3",
          "question": "Explain how to choose between *advice* and *advise*. [2]",
          "modelAnswer": "Advice (with c) is the noun; advise (with s) is the verb.\nYou can hear the difference: advice ends in an s sound, advise in a z sound.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
