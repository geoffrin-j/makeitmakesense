import type { Topic } from "../../schema";

export const prefixes: Topic = {
  id: "prefixes",
  title: "Prefixes",
  summary: "Un-, dis-, mis-, re-, pre- and more: the word starts that change meaning, which one makes a word negative, and why dissatisfied has two s's but disappear has one.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Look at these words: preview, prehistoric, prepare, predict. They all start the same way, and that start means the same thing each time."],
      question: {
        kind: "mcq",
        id: "prefixes.hook",
        question: "What does *pre-* mean?",
        options: [
          { text: "Before", correct: true, feedback: "Yes. A preview comes before the show; prehistoric means before written history; to predict is to say before it happens." },
          { text: "Again", feedback: "That's re- (replay, rewrite). A preview isn't seeing something again." },
          { text: "Not", feedback: "Un-, dis- and in- mean not. Prehistoric doesn't mean \"not historic\"." },
          { text: "After", feedback: "That's post- (postpone, post-war). Pre- is its opposite." },
        ],
      },
      after: ["Learn what a few beginnings mean and you can work out hundreds of words you've never met."],
    },
    {
      type: "chat",
      messages: [
        "A **prefix** is a group of letters added to the start of a word to change its meaning: **un**happy, **re**build, **mis**understand.",
        "The word you start with is the **root** (or base). The prefix changes the meaning, but the root's spelling doesn't change: un + do = undo, over + sleep = oversleep.",
      ],
    },
    {
      type: "name-it",
      term: "Prefix",
      statement: "A prefix is added to the start of a word to make a new word with a different meaning. The spelling of the root word stays the same.",
    },
    {
      type: "chat",
      messages: [
        "The most useful prefixes, with their meanings:\n**re-** again (reheat) · **pre-** before (preview) · **mis-** wrongly (misread) · **over-** too much (overcook) · **sub-** under (submarine) · **inter-** between (international) · **anti-** against (antivirus) · **auto-** self (autopilot) · **co-** together (co-author) · **trans-** across (transatlantic) · **ex-** out or former (exit, ex-captain)",
        "Several prefixes mean **not**: un-, dis-, in-, im-, il- and ir-. Which one a word takes is mostly something you learn, but there's a pattern for the last three.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "prefixes.not",
        question: "Which is the correct word for \"not legal\"?",
        options: [
          { text: "illegal", correct: true, feedback: "Yes. Before a root starting with l, in- becomes il-: illegal, illogical, illiterate." },
          { text: "unlegal", feedback: "Un- is the most common \"not\", but this word takes il-." },
          { text: "dislegal", feedback: "Dis- often means not (dishonest), but this word takes il-." },
          { text: "inlegal", feedback: "Close: it is the in- prefix, but it changes to il- before an l." },
        ],
      },
      after: ["The pattern: **im-** before b, m or p (imbalance, immature, impossible); **il-** before l (illegal); **ir-** before r (irregular). Say them aloud: in- changes so it's easier to say."],
    },
    {
      type: "trap",
      messages: ["Dis + satisfied makes dissatisfied, with a double s. So what is dis + appear?"],
      question: {
        kind: "mcq",
        id: "prefixes.disappear",
        question: "How is it spelt?",
        options: [
          { text: "disappear", correct: true, feedback: "Yes. Dis + appear: the root starts with a, so there's only one s. Neither part changes." },
          { text: "dissappear", feedback: "This is the classic mistake. The double s in dissatisfied comes from dis + satisfied (the root starts with s). Appear doesn't." },
          { text: "disapear", feedback: "The root is appear, with two p's, and a prefix never changes the root." },
          { text: "dissapear", feedback: "Two changes to the parts: an extra s and a missing p. Just join dis + appear." },
        ],
      },
      after: ["The same logic gives **misspell** (mis + spell), **unnecessary** (un + necessary) and **immature** (im + mature). Spot the join and you'll never miss a double letter."],
    },
    {
      type: "worked",
      problem: "Work out the meaning of: interconnected, misinterpret, irreplaceable.",
      steps: [
        "Interconnected = inter (between) + connected: connected with each other.",
        "Misinterpret = mis (wrongly) + interpret (understand or explain): to understand wrongly.",
        "Irreplaceable = ir (not) + replace + able: not able to be replaced, so very precious. (Notice re- is hiding inside too: replace means place again.)",
      ],
      answer: "Split the word into prefix + root (+ ending), then join the meanings.",
    },
    {
      type: "explain-it",
      id: "prefixes.teach",
      prompt: "Teach it: why does *unnecessary* have a double n but *unusual* has only one? Explain the rule.",
      modelAnswer:
        "A prefix is added to the root without changing either spelling. Unnecessary is un + necessary, and necessary starts with n, so the two n's meet. Unusual is un + usual, and usual starts with u, so there's only the one n from the prefix. Find where the prefix joins the root and you'll know whether the letter doubles.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "prefixes.exam-tap",
          question: "Tap the three words that have a prefix meaning \"not\".",
          text: "It was [impossible] to finish on time, and the [unfriendly] manager called the delay [irresponsible].",
          explanation: "Im-possible, un-friendly and ir-responsible all mean \"not\". Finish, time and manager have no prefix.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "prefixes.exam-fix",
          question: "Correct the spelling mistakes: \"I was dissapointed that he mispelled my name.\"",
          fields: [{ answers: ["I was disappointed that he misspelled my name.", "I was disappointed that he misspelt my name."], format: "sentence" }],
          explanation: "Dis + appointed = disappointed (one s); mis + spelled = misspelled (two s's). Misspelt is also correct.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "prefixes.exam-sub",
          question: "A *subway* runs under a road. What does *submerge* most likely mean?",
          options: [
            { text: "To go under the surface of water", correct: true, feedback: "Yes. Sub- means under; a submarine submerges." },
            { text: "To come up to the surface", feedback: "That's the opposite: emerge. Sub- means under." },
            { text: "To join two things together", feedback: "That's merge on its own. Sub- adds \"under\"." },
            { text: "To float on top", feedback: "Sub- points downwards: under." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Prefix", meaning: "Letters added to the start of a word to change its meaning (un-, re-, mis-)." },
        { term: "Root (base) word", meaning: "The word a prefix or suffix is added to (happy in unhappy)." },
      ],
      points: [
        "re- again · pre- before · post- after · mis- wrongly · over- too much · sub- under · inter- between · anti- against · auto- self · co- together · trans- across · ex- out or former.",
        "\"Not\": un-, dis-, in-, and im- (before b, m, p), il- (before l), ir- (before r).",
        "Adding a prefix never changes the root's spelling: dis + appear = disappear, dis + satisfied = dissatisfied.",
      ],
      mistakes: ["Don't double a letter that isn't there: disappear, disappoint (one s).", "Don't drop a letter that is: misspell, unnecessary, immature."],
      examTips: ["Meet an unfamiliar long word in a reading text? Peel off the prefix and suffix and look at what's left."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "prefixes.p-re",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does *re-* mean in *rewrite* and *rebuild*?",
      "options": [
        {
          "text": "before",
          "feedback": "That's pre- (preview)."
        },
        {
          "text": "again",
          "correct": true,
          "feedback": "Yes. To rewrite is to write again."
        },
        {
          "text": "under",
          "feedback": "That's sub- (subway)."
        },
        {
          "text": "not",
          "feedback": "That's un-, dis- or in-."
        }
      ]
    },
    {
      "id": "prefixes.p-irregular",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word is spelt correctly?",
      "options": [
        {
          "text": "irregular",
          "correct": true,
          "feedback": "Yes. Before r, the \"not\" prefix in- becomes ir-, so you get a double r."
        },
        {
          "text": "unregular",
          "feedback": "This word takes the ir- form of in-, not un-."
        },
        {
          "text": "iregular",
          "feedback": "Ir + regular keeps both r's."
        },
        {
          "text": "inregular",
          "feedback": "In- changes to ir- before an r."
        }
      ]
    },
    {
      "id": "prefixes.p-tap-again",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words with a prefix meaning \"again\".",
      "text": "She had to [rewrite] her essay and [restart] her laptop twice.",
      "explanation": "Rewrite and restart both use re- (again). Laptop is a compound word, with no prefix.",
      "form": "tap"
    },
    {
      "id": "prefixes.p-sort-meanings",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What does the prefix mean in each word?",
      "columns": [
        "not",
        "again",
        "before",
        "wrongly"
      ],
      "rows": [
        {
          "label": "unkind",
          "answer": [
            0
          ]
        },
        {
          "label": "replay",
          "answer": [
            1
          ]
        },
        {
          "label": "preheat",
          "answer": [
            2
          ]
        },
        {
          "label": "misread",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Un- not, re- again, pre- before, mis- wrongly.",
      "form": "table"
    },
    {
      "id": "prefixes.p-sort-negative",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Which prefix makes each word mean \"not\"?",
      "columns": [
        "im-",
        "il-",
        "ir-",
        "un-"
      ],
      "rows": [
        {
          "label": "___possible",
          "answer": [
            0
          ]
        },
        {
          "label": "___logical",
          "answer": [
            1
          ]
        },
        {
          "label": "___relevant",
          "answer": [
            2
          ]
        },
        {
          "label": "___afraid",
          "answer": [
            3
          ]
        },
        {
          "label": "___mature",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Im- before p and m (impossible, immature), il- before l (illogical), ir- before r (irrelevant); afraid takes un-.",
      "form": "table"
    },
    {
      "id": "prefixes.p-fix-unnecessary",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling mistake: \"We had to rewrite the unnecesary paragraph.\"",
      "fields": [
        {
          "answers": [
            "We had to rewrite the unnecessary paragraph."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Un + necessary keeps every letter of the root: unnecessary (one c, double s).",
      "form": "fix"
    },
    {
      "id": "prefixes.p-fix-il-ir",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the two spelling mistakes: \"The answer was inlogical and iresponsible.\"",
      "fields": [
        {
          "answers": [
            "The answer was illogical and irresponsible."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "In- becomes il- before l and ir- before r, keeping the root whole: illogical, irresponsible.",
      "form": "fix"
    },
    {
      "id": "prefixes.p-fix-disagree",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two spelling mistakes: \"He dissagreed about the mispelled sign.\"",
      "fields": [
        {
          "answers": [
            "He disagreed about the misspelled sign."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "He disagreed about the misspelt sign."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Dis + agreed = disagreed (one s); mis + spelled = misspelled (two s's).",
      "form": "fix"
    },
    {
      "id": "prefixes.p-short-prefix",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what a prefix is, and give an example of a prefix that means \"not\". [2]",
      "modelAnswer": "A prefix is a group of letters added to the start of a word to change its meaning.\nA correct example of a \"not\" prefix in a word, e.g. un- in unkind (or dis-, in-, im-, il-, ir-).",
      "form": "short"
    },
    {
      "id": "prefixes.p-write-mistake",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short paragraph (4–5 sentences) about a time you made a mistake and put it right. Use at least four words with prefixes (for example mis-, re-, un-, dis-). [4]",
      "modelAnswer": "Writes 4–5 connected sentences telling what happened and how it was put right.\nUses at least four words with prefixes correctly.\nThe prefixes are spelt correctly, keeping the root whole (for example misspell, disappear).\nThe paragraph is in a clear order (what went wrong, then the fix).",
      "form": "writing"
    },
    {
      "id": "prefixes.p-st-mira",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the passage.\n\"Mira was unhappy. She had misread the timetable and missed the bus. She decided to rewrite her plan so it would never happen again.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "prefixes.p-st-mira-1",
          "question": "Tap the three words with a prefix.",
          "text": "Mira was [unhappy]. She had [misread] the timetable and missed the bus. She decided to [rewrite] her plan.",
          "explanation": "Un-happy, mis-read and re-write. Missed is a verb in the past tense, not a prefix word.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "prefixes.p-st-mira-2",
          "question": "What does *misread* mean?",
          "options": [
            {
              "text": "Read wrongly",
              "correct": true,
              "feedback": "Yes. Mis- means wrongly."
            },
            {
              "text": "Didn't read at all",
              "feedback": "She did read it; she read it wrongly."
            },
            {
              "text": "Read again",
              "feedback": "That would be reread."
            },
            {
              "text": "Read before",
              "feedback": "That would be pre-read."
            }
          ]
        },
        {
          "kind": "written",
          "id": "prefixes.p-st-mira-3",
          "question": "Explain how the prefix changes the meaning of *happy* in the first sentence.",
          "modelAnswer": "The prefix un- means not.\nSo unhappy means not happy: Mira was sad or upset.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
