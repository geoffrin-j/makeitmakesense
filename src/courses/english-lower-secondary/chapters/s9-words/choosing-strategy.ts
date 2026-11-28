import type { Topic } from "../../schema";

export const choosingStrategy: Topic = {
  id: "choosing-strategy",
  title: "Choosing a spelling strategy",
  summary: "Becoming an independent speller: diagnosing why you got a word wrong, choosing the strategy that fixes that kind of error, proofreading your own work for your personal error patterns, and using spellcheckers critically.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student's spelling log: *recieve*, *beleive*, *acheive*. A second log: *seperate*, *definate*, *desparate*."],
      question: {
        kind: "mcq",
        id: "choosing-strategy.hook",
        question: "What do the two logs show?",
        options: [
          { text: "Each student has a pattern of error, so each needs a different strategy", correct: true, feedback: "Yes. The first mixes up ie/ei; the second mishears unstressed vowels." },
          { text: "Both need the same strategy", feedback: "The errors are different kinds." },
          { text: "Spelling is random", feedback: "Errors usually follow patterns." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Diagnose the error:** Is it a **sound** problem (unstressed vowel: *seperate*)? A **rule** problem (doubling, -ie/-ei, dropping e)? A **morpheme** problem (*dissappear*)? A **homophone** confusion (*their/there*)? Or a **one-off** irregular word?",
        "**Match the strategy:** unstressed vowels → find a related word (*separation*). Rules → learn the rule and its exceptions. Morphemes → split the word. Homophones → a meaning test. Irregular words → a mnemonic or look-cover-write-check.",
      ],
    },
    {
      type: "name-it",
      term: "Independent spelling",
      statement: "Independent spellers diagnose why a word went wrong (sound, rule, morpheme, homophone or irregular), choose a strategy that fixes that type of error, track their personal patterns, and proofread their own writing for those patterns.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "choosing-strategy.ie",
        question: "\"i before e except after c\" helps with *receive*. Which word breaks the rule?",
        options: [
          { text: "weird", correct: true, feedback: "Yes. Weird is an exception: learn it separately." },
          { text: "believe", feedback: "That follows the rule." },
          { text: "ceiling", feedback: "That follows the rule (after c)." },
          { text: "field", feedback: "That follows the rule." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Spellcheckers** catch many errors but miss correctly spelt wrong words: *their/there*, *form/from*, *affect/effect*. They can also suggest American spellings (*color*). Proofread anyway.",
        "**Personal proofreading:** know your own weak spots and check for them specifically at the end of every piece.",
      ],
    },
    {
      type: "trap",
      messages: ["A student types \"The weather will effect the match\" and the spellchecker shows no error."],
      question: {
        kind: "mcq",
        id: "choosing-strategy.spellcheck",
        question: "Why didn't the spellchecker help?",
        options: [
          { text: "Effect is a real word, so a spellchecker may not flag it; the meaning needs affect", correct: true, feedback: "Yes. Spellcheckers don't fully understand meaning." },
          { text: "The sentence is correct", feedback: "It should be affect (verb)." },
          { text: "Spellcheckers are never useful", feedback: "They're useful but not enough." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Diagnose and choose a strategy: *acommodate*, *definately*, *there* (for their).",
      steps: [
        "Acommodate: a doubling problem: two c's and two m's. Mnemonic: it accommodates two cots and two mattresses.",
        "Definately: an unstressed vowel. Related word: finite → definite.",
        "There for their: a homophone. Meaning test: their = belonging to them (contains heir).",
      ],
      answer: "accommodate (mnemonic for doubles); definitely (related word finite); their (homophone meaning test).",
    },
    {
      type: "explain-it",
      id: "choosing-strategy.teach",
      prompt: "Teach it: how can you become an independent speller?",
      modelAnswer:
        "Look at your errors and work out what kind they are: sound, rule, morpheme, homophone or irregular word. Choose a strategy that fits: related words for unstressed vowels, rules for patterns, splitting words into parts, meaning tests for homophones, and mnemonics for irregular words. Keep track of your personal patterns and proofread for them, rather than relying only on a spellchecker.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "choosing-strategy.exam-sort",
          question: "Which kind of error is each?",
          columns: ["Unstressed vowel", "Homophone", "Morpheme"],
          rows: [
            { label: "dissappear", answer: [2] },
            { label: "seperate", answer: [0] },
            { label: "there coats (for their)", answer: [1] },
          ],
          explanation: "Diagnose before choosing a strategy.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "choosing-strategy.exam-fix",
          question: "Correct the two errors a spellchecker might miss: \"Their going too the cinema.\"",
          fields: [{ answers: ["They're going to the cinema."], format: "sentence" }],
          explanation: "They're (they are); to (direction).",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "choosing-strategy.exam-tap",
          question: "Tap the misspelt word.",
          text: "I was so [embarassed] when I tripped on stage.",
          explanation: "Embarrassed: double r, double s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Error pattern", meaning: "A type of spelling mistake you make repeatedly." }],
      points: [
        "Diagnose: sound, rule, morpheme, homophone, irregular.",
        "Match: related word, rule, split, meaning test, mnemonic.",
        "Spellcheckers miss real-word errors and may use American spelling.",
        "Proofread for your own patterns.",
      ],
      mistakes: ["Don't trust a spellchecker alone."],
      examTips: ["In exams, leave time to proofread for your personal error patterns."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "choosing-strategy.p-diagnose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Seperate* is spelt wrongly because of an unstressed vowel. Which strategy helps most?",
      "options": [
        {
          "text": "Add -ing",
          "feedback": "No."
        },
        {
          "text": "Use a related word where the vowel is heard: separation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ignore it",
          "feedback": "No."
        },
        {
          "text": "Double the last letter",
          "feedback": "Not relevant."
        }
      ]
    },
    {
      "id": "choosing-strategy.p-spellcheck",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which error is a spellchecker most likely to miss?",
      "options": [
        {
          "text": "\"definately\"",
          "feedback": "Usually flagged."
        },
        {
          "text": "\"recieve\"",
          "feedback": "Usually flagged."
        },
        {
          "text": "\"enviroment\"",
          "feedback": "Usually flagged."
        },
        {
          "text": "\"Their going home\" (for they're)",
          "correct": true,
          "feedback": "Yes. Their is a real word."
        }
      ]
    },
    {
      "id": "choosing-strategy.p-pattern",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student writes *embarass*, *accomodate* and *neccessary*. What is their error pattern?",
      "options": [
        {
          "text": "Prefixes",
          "feedback": "Not mainly."
        },
        {
          "text": "Homophones",
          "feedback": "These aren't homophones."
        },
        {
          "text": "Single and double letters",
          "correct": true,
          "feedback": "Yes. Each needs a double: embarrass, accommodate, necessary (one c, two s)."
        },
        {
          "text": "Unstressed vowels",
          "feedback": "Not mainly."
        }
      ]
    },
    {
      "id": "choosing-strategy.p-tap-homophone",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words a spellchecker might miss.",
      "text": "[There] dog barked when it saw [are] car.",
      "explanation": "Their dog; our car.",
      "form": "tap"
    },
    {
      "id": "choosing-strategy.p-sort-type",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which kind of error is each?",
      "columns": [
        "Homophone",
        "Doubling",
        "Unstressed vowel"
      ],
      "rows": [
        {
          "label": "tommorrow",
          "answer": [
            1
          ]
        },
        {
          "label": "definate",
          "answer": [
            2
          ]
        },
        {
          "label": "whose/who's mix-up",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Diagnose before fixing.",
      "form": "table"
    },
    {
      "id": "choosing-strategy.p-sort-strategy",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which strategy suits each error?",
      "columns": [
        "Related word",
        "Meaning test",
        "Mnemonic"
      ],
      "rows": [
        {
          "label": "libary → library (think librarian)",
          "answer": [
            0
          ]
        },
        {
          "label": "affect/effect",
          "answer": [
            1
          ]
        },
        {
          "label": "rhythm (Rhythm Helps Your Two Hips Move)",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Match strategy to error.",
      "form": "table"
    },
    {
      "id": "choosing-strategy.p-fix-two",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the two errors: \"I was so embarased I couldn't beleive it.\"",
      "fields": [
        {
          "answers": [
            "I was so embarrassed I couldn't believe it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Embarrassed (rr, ss); believe (i before e).",
      "form": "fix"
    },
    {
      "id": "choosing-strategy.p-short-spellcheck",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two reasons not to rely only on a spellchecker. [2]",
      "modelAnswer": "It misses real-word errors such as their/there or form/from.\nIt may suggest American spellings or the wrong word.",
      "form": "short"
    },
    {
      "id": "choosing-strategy.p-short-diagnose",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student keeps writing *definately*, *seperate* and *desparate*. Diagnose the pattern and suggest a strategy, with an example. [3]",
      "modelAnswer": "The pattern: unstressed vowels that are hard to hear.\nStrategy: find a related word where the vowel is clear.\nExample, e.g. finite → definite, separation → separate, desperation → desperate.",
      "form": "short"
    },
    {
      "id": "choosing-strategy.p-write-guide",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short guide (4 sentences) explaining how to diagnose a spelling error and choose a strategy. [4]",
      "modelAnswer": "Explains looking at why the word went wrong.\nNames at least two types of error.\nMatches each to a suitable strategy.\nIs clear and organised.",
      "form": "writing"
    },
    {
      "id": "choosing-strategy.p-st-log",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the spelling log.\n\"recieve, beleive, peice\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "choosing-strategy.p-st-log-1",
          "question": "What is the pattern?",
          "options": [
            {
              "text": "Homophones",
              "feedback": "No."
            },
            {
              "text": "Doubling",
              "feedback": "No."
            },
            {
              "text": "Prefixes",
              "feedback": "No."
            },
            {
              "text": "ie/ei confusion",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "choosing-strategy.p-st-log-2",
          "question": "Tap the word that follows \"after c\" in the rule.",
          "text": "[receive], believe, piece",
          "explanation": "After c, e comes before i.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "choosing-strategy.p-st-log-3",
          "question": "Correct all three words. [2]",
          "modelAnswer": "receive, believe, piece.\nAll three spelt correctly.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
