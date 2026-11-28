import type { Topic } from "../../schema";

export const plurals: Topic = {
  id: "plurals",
  title: "Plurals",
  summary: "Boxes, cities, knives, potatoes, children: the rules for making plurals, the exceptions worth knowing, and why an apostrophe never makes a plural.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A market sign says: TOMATO'S AND POTATOS — HALF PRICE."],
      question: {
        kind: "mcq",
        id: "plurals.hook",
        question: "How should the sign be written?",
        options: [
          { text: "TOMATOES AND POTATOES", correct: true, feedback: "Yes. Both take -es, and a plural never needs an apostrophe." },
          { text: "TOMATO'S AND POTATO'S", feedback: "An apostrophe shows a missing letter or ownership, never a plural." },
          { text: "TOMATOS AND POTATOS", feedback: "Close: no apostrophes. But these two words add -es, not just -s." },
          { text: "It's fine as it is", feedback: "Two mistakes: the apostrophe and the missing e." },
        ],
      },
      after: ["Most plurals just add -s. The rest follow a handful of patterns, which this lesson covers."],
    },
    {
      type: "name-it",
      term: "Plural",
      statement: "A plural is the form of a noun that means more than one. Most nouns add -s; others follow patterns by their ending, and a few are irregular.",
    },
    {
      type: "chat",
      messages: [
        "**Add -es** when the word ends in s, ss, sh, ch, x or z, because you need an extra syllable to say it: bus → bus**es**, glass → glass**es**, wish → wish**es**, church → church**es**, box → box**es**.",
        "**Consonant + y → -ies:** city → cit**ies**, baby → bab**ies**. But **vowel + y just adds -s:** day → day**s**, key → key**s**, toy → toy**s**.",
        "**-f or -fe → -ves** in many words: knife → kni**ves**, leaf → lea**ves**, half → hal**ves**, wolf → wol**ves**. Some just add -s: roof**s**, chief**s**, belief**s**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "plurals.keys",
        question: "What is the plural of *key*?",
        options: [
          { text: "keys", correct: true, feedback: "Yes. A vowel (e) comes before the y, so just add -s." },
          { text: "keies", feedback: "The y only changes to i after a consonant (city → cities). Here it follows a vowel." },
          { text: "kies", feedback: "The e stays, and so does the y: keys." },
          { text: "keyes", feedback: "-es is for words ending in s, sh, ch, x or z." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Words ending in **-o** are mixed. Learn these -es ones: potato**es**, tomato**es**, hero**es**, echo**es**. Most others just add -s: piano**s**, photo**s**, radio**s**, zoo**s**.",
        "**Irregular plurals** change the word itself: child → children, man → men, woman → women, mouse → mice, tooth → teeth, foot → feet, person → people. Some don't change at all: sheep, deer, fish, series.",
        "A few science and academic words keep Latin or Greek plurals: cactus → cacti, crisis → crises, phenomenon → phenomena.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"Our two school's both won.\""],
      question: {
        kind: "mcq",
        id: "plurals.apostrophe",
        question: "What's wrong?",
        options: [
          { text: "School's should be schools: a plural doesn't take an apostrophe", correct: true, feedback: "Yes. \"Our two schools both won.\" Apostrophes show missing letters (it's) or ownership (the school's hall)." },
          { text: "Nothing: the apostrophe shows there are two", feedback: "This is the \"greengrocer's apostrophe\", a very common mistake. Plurals never need one." },
          { text: "It should be schools'", feedback: "Schools' shows something belongs to more than one school (the schools' results). Here it's just a plural." },
          { text: "It should be schooles", feedback: "School just adds -s." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make these plural: church, baby, knife, piano, child.",
      steps: [
        "Church ends in ch: add -es → churches.",
        "Baby ends in consonant + y: change y to i and add -es → babies.",
        "Knife ends in -fe: change to -ves → knives.",
        "Piano ends in -o, and it's not one of the -es words: add -s → pianos.",
        "Child is irregular → children.",
      ],
      answer: "churches, babies, knives, pianos, children",
    },
    {
      type: "explain-it",
      id: "plurals.teach",
      prompt: "Teach it: why is the plural of *city* \"cities\" but the plural of *day* \"days\"?",
      modelAnswer:
        "It depends on the letter before the y. In city the y comes after a consonant (t), so the y changes to i and -es is added: cities. In day the y comes after a vowel (a), so you simply add -s: days. The same rule gives babies and parties, but keys and toys.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "plurals.exam-fix",
          question: "Correct the three plurals: \"The ladys put the boxs on the shelfs.\"",
          fields: [{ answers: ["The ladies put the boxes on the shelves."], format: "sentence" }],
          explanation: "Lady → ladies (consonant + y), box → boxes (ends in x), shelf → shelves (-f → -ves).",
          marks: 3,
        },
        {
          format: "tap",
          kind: "tap",
          id: "plurals.exam-tap",
          question: "Tap the three irregular plurals.",
          text: "The [children] watched the [geese] chase the [mice] across the fields.",
          explanation: "Child → children, goose → geese, mouse → mice change the word itself. Fields is a regular plural (just -s).",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "plurals.exam-hero",
          question: "Which sentence spells every plural correctly?",
          options: [
            { text: "The heroes saved the photos.", correct: true, feedback: "Yes. Hero is one of the -es words; photo just adds -s." },
            { text: "The heros saved the photoes.", feedback: "The other way round: heroes, photos." },
            { text: "The hero's saved the photo's.", feedback: "Plurals never take apostrophes." },
            { text: "The heroes saved the photoes.", feedback: "Heroes is right; photo just adds -s." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Plural", meaning: "The form of a noun meaning more than one (cats, boxes, children)." }],
      points: [
        "Most nouns: add -s. Ending in s, ss, sh, ch, x, z: add -es (buses, churches, boxes).",
        "Consonant + y → -ies (cities); vowel + y → -s (days, keys).",
        "Many -f/-fe → -ves (knives, leaves, halves); some just -s (roofs, chiefs, beliefs).",
        "-o: potatoes, tomatoes, heroes, echoes take -es; pianos, photos, radios, zoos take -s.",
        "Irregular: children, men, women, mice, teeth, feet, people. No change: sheep, deer, fish, series.",
      ],
      mistakes: ["Never use an apostrophe to make a plural (two schools, not two school's)."],
      examTips: ["Not sure? Say the plural aloud: if it has an extra syllable (box-es), it probably needs -es."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "plurals.p-boxes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the plural of *box*?",
      "options": [
        {
          "text": "boxes",
          "correct": true,
          "feedback": "Yes. Words ending in x add -es."
        },
        {
          "text": "boxs",
          "feedback": "Say it: box-es has an extra syllable, so it needs -es."
        },
        {
          "text": "boxies",
          "feedback": "Only consonant + y changes to -ies."
        },
        {
          "text": "box's",
          "feedback": "An apostrophe never makes a plural."
        }
      ]
    },
    {
      "id": "plurals.p-leaves",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the plural of *leaf*?",
      "options": [
        {
          "text": "leaves",
          "correct": true,
          "feedback": "Yes. Leaf is one of the -f → -ves words."
        },
        {
          "text": "leavs",
          "feedback": "It's -ves: leaves."
        },
        {
          "text": "leafs",
          "feedback": "Some -f words just add -s (roofs), but leaf changes: leaves."
        },
        {
          "text": "leafes",
          "feedback": "Leaf changes its f to v: leaves."
        }
      ]
    },
    {
      "id": "plurals.p-tap-plurals",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two plurals that are spelt wrongly.",
      "text": "The [babys] played with their [toies] all morning.",
      "explanation": "Baby (consonant + y) → babies; toy (vowel + y) → toys.",
      "form": "tap"
    },
    {
      "id": "plurals.p-sort-rules",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "How does each word make its plural?",
      "columns": [
        "add -s",
        "add -es",
        "-y → -ies",
        "-f → -ves"
      ],
      "rows": [
        {
          "label": "dog",
          "answer": [
            0
          ]
        },
        {
          "label": "church",
          "answer": [
            1
          ]
        },
        {
          "label": "city",
          "answer": [
            2
          ]
        },
        {
          "label": "wolf",
          "answer": [
            3
          ]
        },
        {
          "label": "toy",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "dogs, churches, cities, wolves, toys (vowel + y just adds -s).",
      "form": "table"
    },
    {
      "id": "plurals.p-sort-plural-types",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "How does each word make its plural?",
      "columns": [
        "add -s",
        "add -es",
        "changes the word",
        "no change"
      ],
      "rows": [
        {
          "label": "piano",
          "answer": [
            0
          ]
        },
        {
          "label": "potato",
          "answer": [
            1
          ]
        },
        {
          "label": "tooth",
          "answer": [
            2
          ]
        },
        {
          "label": "sheep",
          "answer": [
            3
          ]
        },
        {
          "label": "crisis",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "pianos, potatoes, teeth, sheep, crises (a Greek plural: the word itself changes).",
      "form": "table"
    },
    {
      "id": "plurals.p-fix-foxes",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the plurals: \"Two foxs ran past the bushs.\"",
      "fields": [
        {
          "answers": [
            "Two foxes ran past the bushes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fox and bush end in x and sh, so they add -es.",
      "form": "fix"
    },
    {
      "id": "plurals.p-fix-thieves",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Correct the three plurals: \"The thiefs took the knifes and the potatos.\"",
      "fields": [
        {
          "answers": [
            "The thieves took the knives and the potatoes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Thief → thieves and knife → knives (-f/-fe → -ves); potato → potatoes.",
      "form": "fix"
    },
    {
      "id": "plurals.p-short-churches",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why the plural of *church* is \"churches\", not \"churchs\". [2]",
      "modelAnswer": "Church ends in ch.\nWords ending in s, ss, sh, ch, x or z add -es, because the plural has an extra syllable (church-es).",
      "form": "short"
    },
    {
      "id": "plurals.p-st-farm",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the passage.\n\"The farmer counted his sheep, three calfs and a dozen goats. Two foxs had been seen near the fence.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "plurals.p-st-farm-1",
          "question": "Tap the two plurals that are spelt wrongly.",
          "text": "The farmer counted his sheep, three [calfs] and a dozen goats. Two [foxs] had been seen near the fence.",
          "explanation": "Calf → calves (-f → -ves); fox → foxes (ends in x).",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "plurals.p-st-farm-2",
          "question": "Write the correct plural of *calf*.",
          "fields": [
            {
              "answers": [
                "calves"
              ],
              "format": "text"
            }
          ],
          "explanation": "Calf follows the -f → -ves pattern: calves.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "plurals.p-st-farm-3",
          "question": "Why is *sheep* not changed in the passage?",
          "options": [
            {
              "text": "Sheep is the same in the singular and the plural",
              "correct": true,
              "feedback": "Yes. One sheep, two sheep (like deer and fish)."
            },
            {
              "text": "The farmer has only one sheep",
              "feedback": "It could be many: sheep doesn't change."
            },
            {
              "text": "It should be sheeps",
              "feedback": "Sheeps isn't a word."
            },
            {
              "text": "It should be sheepes",
              "feedback": "Sheep has no plural ending."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
