import type { Topic } from "../../schema";

export const etymology: Topic = {
  id: "etymology",
  title: "Etymology: where words come from",
  summary: "How English borrowed words from Latin, Greek, French, Old Norse and languages worldwide, why that explains odd spellings, how meanings shift over time, and how to use a word's history to remember it.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Shampoo, pyjamas, bungalow and jungle all came into English from languages of South Asia. Safari came from Swahili, and robot from Czech."],
      question: {
        kind: "mcq",
        id: "etymology.hook",
        question: "What does this show about English?",
        options: [
          { text: "English has borrowed words from languages all over the world", correct: true, feedback: "Yes. English is a borrowing language: its vocabulary has many sources." },
          { text: "These words were invented in England", feedback: "They were borrowed." },
          { text: "English never changes", feedback: "It changes all the time." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Layers of English:** Old English gave everyday words (*house, eat, mother*). Old Norse added *sky, egg, knife*. After 1066, French brought words of law, food and power (*court, beef, government*). Latin and Greek supplied learned and scientific words (*structure, photograph*). Trade and travel added words from everywhere.",
        "That's why English often has pairs: everyday *ask* (Old English) and formal *enquire* (French, from Latin); *kingly* and *royal*.",
      ],
    },
    {
      type: "name-it",
      term: "Etymology",
      statement: "Etymology is the study of where words come from and how their forms and meanings have changed. Knowing a word's origin can explain its spelling (the ch in chorus from Greek) and help with meaning and register (Latin-based words often sound more formal).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "etymology.greek",
        question: "Chorus, character and chemistry spell a k sound with ch. Why?",
        options: [
          { text: "They come from Greek, where that sound was written chi", correct: true, feedback: "Yes. Greek-origin words often use ch for k, ph for f (photo) and y for i (rhythm)." },
          { text: "It's a typing error that stuck", feedback: "There's a historical reason." },
          { text: "They're French", feedback: "French ch is usually a sh sound (chef)." },
          { text: "No reason", feedback: "Etymology explains it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Meanings shift.** *Nice* once meant foolish; *awful* meant full of awe; *silly* meant blessed. Words can **broaden** (*holiday* from holy day), **narrow** (*meat* once meant any food), **improve** or **worsen** in connotation.",
        "**Spelling clues:** French gives -que (*unique*), -eau (*plateau*) and soft g (*rouge*); Italian gives -o and double letters (*spaghetti*); Greek gives ph, ch, rh, y.",
      ],
    },
    {
      type: "trap",
      messages: ["A student reads a text from the 1600s that calls a man \"nice\" and decides the writer was praising his kindness."],
      question: {
        kind: "mcq",
        id: "etymology.shift",
        question: "What should they check?",
        options: [
          { text: "What the word meant at the time: meanings shift, and nice once meant foolish or fussy", correct: true, feedback: "Yes. Older texts need historical meanings." },
          { text: "Nothing: words don't change", feedback: "They do, often a lot." },
          { text: "Whether the man was real", feedback: "The issue is word meaning." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use etymology to explain the spelling of *rhythm* and the meaning of *democracy*.",
      steps: [
        "Rhythm comes from Greek: rh and y are Greek spellings, which explains the strange letters.",
        "Democracy: Greek demos (people) + kratos (power, rule).",
        "So democracy means rule by the people.",
      ],
      answer: "Rhythm keeps its Greek rh and y. Democracy = demos (people) + kratos (rule): government by the people.",
    },
    {
      type: "explain-it",
      id: "etymology.teach",
      prompt: "Teach it: how can knowing where a word comes from help you?",
      modelAnswer:
        "A word's origin can explain unusual spellings, such as ph and ch in Greek words or -que in French ones, which makes them easier to remember. Roots from Latin and Greek help you work out meanings, as in democracy (people + rule). It also helps with register, since Latin-based words often sound more formal, and with older texts, where meanings may have shifted.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "etymology.exam-sort",
          question: "Which language does each spelling pattern suggest?",
          columns: ["Greek", "French", "Italian"],
          rows: [
            { label: "physics (ph, y)", answer: [0] },
            { label: "boutique (-que)", answer: [1] },
            { label: "piano (-o)", answer: [2] },
            { label: "chaos (ch for k)", answer: [0] },
          ],
          explanation: "Spelling patterns reveal origins.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "etymology.exam-tap",
          question: "Tap the word that comes from Old English (everyday), not French or Latin.",
          text: "Please [ask] at reception if you wish to enquire about tickets.",
          explanation: "Ask is Old English; enquire came through French from Latin.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "etymology.exam-short",
          question: "Give an example of a word whose meaning has changed over time, and explain the change. [2]",
          modelAnswer: "Names a word whose meaning has shifted, e.g. nice, awful, silly or meat.\nExplains the old and new meanings, e.g. nice once meant foolish and now means pleasant.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Etymology", meaning: "The origin and history of a word." }],
      points: [
        "Sources: Old English (everyday), Old Norse, French (law, food, power), Latin and Greek (learned), world languages.",
        "Greek spellings: ph, ch (k), rh, y. French: -que, -eau.",
        "Meanings broaden, narrow, improve or worsen.",
        "Latin/French words often sound more formal (enquire vs ask).",
      ],
      mistakes: ["Don't read older texts with modern meanings only."],
      examTips: ["Choosing between a plain and a Latin-based word is a register choice."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "etymology.p-greek",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word's spelling shows it comes from Greek?",
      "options": [
        {
          "text": "bread",
          "feedback": "Old English."
        },
        {
          "text": "castle",
          "feedback": "Not Greek."
        },
        {
          "text": "photograph",
          "correct": true,
          "feedback": "Yes. ph for an f sound is a Greek pattern."
        },
        {
          "text": "table",
          "feedback": "Not Greek."
        }
      ]
    },
    {
      "id": "etymology.p-shift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Awful* once meant \"full of awe\". This is an example of a word that has:",
      "options": [
        {
          "text": "changed meaning over time",
          "correct": true,
          "feedback": "Yes. Its meaning has worsened to \"very bad\"."
        },
        {
          "text": "come from Greek",
          "feedback": "That's not the point here."
        },
        {
          "text": "never changed",
          "feedback": "It has changed a lot."
        },
        {
          "text": "lost a letter",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "etymology.p-register",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does *commence* sound more formal than *start*?",
      "options": [
        {
          "text": "It's longer, so it's always better",
          "feedback": "Length isn't the reason."
        },
        {
          "text": "It's slang",
          "feedback": "It's formal."
        },
        {
          "text": "It comes from French and Latin, which often supply formal vocabulary",
          "correct": true,
          "feedback": "Yes. Old English words like start tend to sound plainer."
        },
        {
          "text": "It's Greek",
          "feedback": "It came through French from Latin."
        }
      ]
    },
    {
      "id": "etymology.p-tap-old",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word whose meaning has changed most since the 1600s.",
      "text": "In the old letter, the lord called his foolish servant [nice].",
      "explanation": "Nice once meant foolish or simple.",
      "form": "tap"
    },
    {
      "id": "etymology.p-sort-origin",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which language did each word come from?",
      "columns": [
        "French",
        "Greek",
        "Old English"
      ],
      "rows": [
        {
          "label": "restaurant",
          "answer": [
            0
          ]
        },
        {
          "label": "democracy",
          "answer": [
            1
          ]
        },
        {
          "label": "house",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "English borrows from many sources.",
      "form": "table"
    },
    {
      "id": "etymology.p-fix-rhythm",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the Greek-origin spelling: \"The song had a strong rythm.\"",
      "fields": [
        {
          "answers": [
            "The song had a strong rhythm."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Rhythm keeps Greek rh and y.",
      "form": "fix"
    },
    {
      "id": "etymology.p-short-pairs",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one pair of words with similar meanings, one from Old English and one from French or Latin, and say which sounds more formal. [2]",
      "modelAnswer": "A valid pair, e.g. ask/enquire, start/commence, buy/purchase or help/assist.\nIdentifies the French or Latin word as more formal.",
      "form": "short"
    },
    {
      "id": "etymology.p-short-why",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain three ways knowing a word's origin can help a student. [3]",
      "modelAnswer": "It explains unusual spellings (ph, ch, rh in Greek words; -que in French).\nRoots help work out meanings of new words.\nIt helps with register and with reading older texts where meanings have shifted.",
      "form": "short"
    },
    {
      "id": "etymology.p-write-entry",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short \"word history\" entry (3–4 sentences) for *democracy* or *telephone*, explaining its parts and meaning. [4]",
      "modelAnswer": "Identifies the word's origin (Greek).\nExplains the meaning of each part.\nGives the full meaning.\nWritten clearly in own words.",
      "form": "writing"
    },
    {
      "id": "etymology.p-st-words",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the list.\n\"chorus, chef, chaos, chandelier\"",
      "parts": [
        {
          "kind": "grid",
          "id": "etymology.p-st-words-1",
          "question": "How is ch pronounced?",
          "columns": [
            "k (Greek)",
            "sh (French)"
          ],
          "rows": [
            {
              "label": "chorus",
              "answer": [
                0
              ]
            },
            {
              "label": "chef",
              "answer": [
                1
              ]
            },
            {
              "label": "chaos",
              "answer": [
                0
              ]
            },
            {
              "label": "chandelier",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Origin explains pronunciation.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "etymology.p-st-words-2",
          "question": "What does this show?",
          "options": [
            {
              "text": "English has no patterns",
              "feedback": "It does."
            },
            {
              "text": "Spelling and sound patterns can reveal a word's origin",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "These are all Italian",
              "feedback": "No."
            },
            {
              "text": "Ch always sounds the same",
              "feedback": "It doesn't."
            }
          ]
        },
        {
          "kind": "written",
          "id": "etymology.p-st-words-3",
          "question": "Give one more Greek word with ch pronounced k. [1]",
          "modelAnswer": "E.g. character, chemistry, school, stomach or echo.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
