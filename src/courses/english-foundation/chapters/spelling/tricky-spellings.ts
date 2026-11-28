import type { Topic } from "../../schema";

export const trickySpellings: Topic = {
  id: "tricky-spellings",
  title: "Silent letters and tricky spellings",
  summary: "Knife, lamb, island, Wednesday: silent letters and where they come from, i before e (and when it fails), and the words people most often get wrong.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Knife, write, lamb, island, listen, autumn."],
      question: {
        kind: "mcq",
        id: "tricky-spellings.hook",
        question: "What do these words have in common?",
        options: [
          { text: "Each has a letter you don't pronounce", correct: true, feedback: "Yes: the k in knife, w in write, b in lamb, s in island, t in listen and n in autumn." },
          { text: "They're all nouns", feedback: "Write and listen are verbs. Look at how they're said." },
          { text: "They all have two syllables", feedback: "Knife, write and lamb have one. Listen to each one." },
          { text: "They're spelt as they sound", feedback: "The opposite: each has a letter you can't hear." },
        ],
      },
      after: ["Silent letters were usually pronounced once. Spelling stayed the same while the way people spoke changed."],
    },
    {
      type: "name-it",
      term: "Silent letter",
      statement: "A silent letter is written but not pronounced, such as the k in knee or the b in thumb. Many can be remembered from a related word where the letter is heard.",
    },
    {
      type: "chat",
      messages: [
        "Common silent letters: **k** before n (knee, knock, knowledge) · **w** before r (wrap, wrong, write), and in answer, sword · **b** after m (lamb, thumb, climb) and in doubt, debt · **g** before n (sign, gnome, foreign) · **h** (hour, honest, rhythm, ghost) · **t** (listen, castle, whistle) · **n** after m (autumn, column) · **l** (half, calm, should).",
        "Remember from the last chapter: a related word often says the letter aloud: sign/signature, autumn/autumnal, column/columnist.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**I before e, except after c**, when the sound is \"ee\": bel**ie**ve, ach**ie**ve, f**ie**ld, but rec**ei**ve, c**ei**ling, dec**ei**ve.",
        "It only works for the \"ee\" sound, and even then there are exceptions to learn: s**ei**ze, w**ei**rd, prot**ei**n. Words like w**ei**gh, th**ei**r and sc**ie**nce don't have the \"ee\" sound, so the rule doesn't apply to them.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "tricky-spellings.receive",
        question: "Which is correct?",
        options: [
          { text: "receive", correct: true, feedback: "Yes. The sound is \"ee\" and it follows c, so e comes before i." },
          { text: "recieve", feedback: "After c, with the \"ee\" sound, it's ei: receive, ceiling, deceive." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Some words are just often wrong. Memory tricks help:",
        "**necessary**: one collar (c), two sleeves (ss) · **separate**: there's \"a rat\" in sep-a-rate · **definitely**: it contains *finite* · **accommodation**: room for two c's and two m's · **embarrass**: two r's and two s's · **friend**: a fri-end to the end · **Wednesday**: say it as spelt, Wed-nes-day · **February**: Feb-ru-ary.",
      ],
    },
    {
      type: "trap",
      messages: ["Which one is spelt correctly?"],
      question: {
        kind: "mcq",
        id: "tricky-spellings.definitely",
        question: "Choose the correct spelling.",
        options: [
          { text: "definitely", correct: true, feedback: "Yes. It comes from finite (with a limit): de-fin-ite-ly." },
          { text: "definately", feedback: "The most common misspelling of all. Think of finite: definitely." },
          { text: "defiantly", feedback: "That's a real word, but it means boldly refusing to obey. Spellcheck won't catch the swap." },
          { text: "definitly", feedback: "Keep the e from finite: definitely." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make a memory trick for *environment*, a word often spelt without its n.",
      steps: [
        "Find the part people miss: the n in the middle (enviro-n-ment).",
        "Link it to a word you know: the word contains *iron*: env-IRON-ment.",
        "Say it in syllables as it's spelt: en-vi-ron-ment, so the n can't drop out.",
      ],
      answer: "environment: \"there's iron in the environment\" (en-vi-ron-ment)",
    },
    {
      type: "explain-it",
      id: "tricky-spellings.teach",
      prompt: "Teach it: explain the rule \"i before e except after c\" and say when it doesn't work.",
      modelAnswer:
        "When a word has the \"ee\" sound spelt with i and e, the i usually comes first (believe, field), except straight after c, where it's ei (receive, ceiling). The rule only applies to the \"ee\" sound, so words like weigh and their don't follow it, and there are exceptions even with that sound, such as seize, weird and protein.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "tricky-spellings.exam-fix",
          question: "Correct the spelling mistakes: \"It is neccessary to seperate the papers.\"",
          fields: [{ answers: ["It is necessary to separate the papers."], format: "sentence" }],
          explanation: "Necessary: one collar, two sleeves (one c, two s's). Separate: there's a rat in it.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "tricky-spellings.exam-tap",
          question: "Tap the three words with a silent letter.",
          text: "The [knight] waited by the [castle] gate for an [hour] in the cold.",
          explanation: "The k (and gh) in knight, the t in castle and the h in hour are silent.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "tricky-spellings.exam-ie",
          question: "Which word is spelt correctly?",
          options: [
            { text: "achieve", correct: true, feedback: "Yes. \"Ee\" sound, not after c: i before e." },
            { text: "acheive", feedback: "Not after c, so i comes first: achieve." },
            { text: "recieve", feedback: "After c it's ei: receive." },
            { text: "beleive", feedback: "Not after c: believe." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Silent letter", meaning: "A letter that's written but not pronounced (knee, lamb, listen)." }],
      points: [
        "Silent k (knee), w (write), b (lamb, doubt), g (sign), h (hour, rhythm), t (listen), n (autumn), l (half).",
        "A related word often sounds the letter: sign/signature, autumn/autumnal.",
        "I before e except after c, for the \"ee\" sound: believe, receive. Exceptions: seize, weird, protein.",
        "Tricky words: necessary, separate, definitely, accommodation, embarrass, friend, Wednesday, February, environment.",
      ],
      mistakes: ["Don't write definately, seperate, neccessary or recieve.", "Watch real-word swaps spellcheck misses: defiantly for definitely."],
      examTips: ["Keep a personal list of the words you get wrong and test yourself on them weekly."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "tricky-spellings.p-friend",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which spelling is correct?",
      "options": [
        {
          "text": "friand",
          "feedback": "The ending is -end."
        },
        {
          "text": "friend",
          "correct": true,
          "feedback": "Yes. A fri-end is a friend to the end."
        },
        {
          "text": "freind",
          "feedback": "The i comes first: fri-end."
        },
        {
          "text": "frend",
          "feedback": "There's a silent i: friend."
        }
      ]
    },
    {
      "id": "tricky-spellings.p-accommodation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which spelling is correct?",
      "options": [
        {
          "text": "acommodation",
          "feedback": "It needs two c's at the start."
        },
        {
          "text": "accommodation",
          "correct": true,
          "feedback": "Yes. It accommodates two c's and two m's."
        },
        {
          "text": "accomodation",
          "feedback": "It needs two m's as well as two c's."
        },
        {
          "text": "accommadation",
          "feedback": "The vowel after mm is o: accom-mo-da-tion."
        }
      ]
    },
    {
      "id": "tricky-spellings.p-tap-misspelt",
      "kind": "tap",
      "marks": 3,
      "level": "average",
      "question": "Tap the three misspelt words.",
      "text": "We [recieved] a [wierd] letter on [Wensday].",
      "explanation": "Received (ei after c), weird (an exception to i before e), Wednesday (Wed-nes-day).",
      "form": "tap"
    },
    {
      "id": "tricky-spellings.p-sort-silent",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which letter is silent in each word?",
      "columns": [
        "k",
        "w",
        "b",
        "h"
      ],
      "rows": [
        {
          "label": "knowledge",
          "answer": [
            0
          ]
        },
        {
          "label": "wrist",
          "answer": [
            1
          ]
        },
        {
          "label": "climb",
          "answer": [
            2
          ]
        },
        {
          "label": "honest",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Knowledge (silent k), wrist (silent w), climb (silent b), honest (silent h).",
      "form": "table"
    },
    {
      "id": "tricky-spellings.p-fix-friend",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the spellings: \"My freind was embarased.\"",
      "fields": [
        {
          "answers": [
            "My friend was embarrassed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Friend (fri-end); embarrassed has two r's and two s's.",
      "form": "fix"
    },
    {
      "id": "tricky-spellings.p-fix-government",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Correct the three spelling mistakes: \"The goverment's enviroment report was definately late.\"",
      "fields": [
        {
          "answers": [
            "The government's environment report was definitely late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Govern + ment = government; env-iron-ment; definitely (finite).",
      "form": "fix"
    },
    {
      "id": "tricky-spellings.p-write-advice",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) giving advice to a younger student on how to improve their spelling. Describe at least three strategies. [5]",
      "modelAnswer": "Describes at least three different spelling strategies (e.g. look–say–cover–write–check, syllables, mnemonics, word families, rules).\nExplains how or when each strategy helps.\nGives at least one example word.\nWritten as advice for a younger reader (clear, encouraging, direct).\nAccurate spelling and punctuation throughout.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
