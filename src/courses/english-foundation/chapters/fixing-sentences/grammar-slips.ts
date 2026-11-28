import type { Topic } from "../../schema";

export const grammarSlips: Topic = {
  id: "grammar-slips",
  title: "Common grammar slips",
  summary: "The errors that are fine in casual speech but cost marks in writing: double negatives, could of, less and fewer, there's with plurals, and between you and I.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"I didn't do nothing wrong.\""],
      question: {
        kind: "mcq",
        id: "grammar-slips.hook",
        question: "In standard written English, what does it literally say?",
        options: [
          { text: "That the speaker did do something wrong", correct: true, feedback: "Yes. Two negatives (didn't + nothing) cancel out. Standard English: \"I didn't do anything wrong\" or \"I did nothing wrong.\"" },
          { text: "That the speaker did nothing wrong", feedback: "That's what's meant, and in many dialects it's normal speech. But in standard written English, the two negatives cancel." },
          { text: "Nothing: it's meaningless", feedback: "It has a meaning; the problem is that two negatives clash in standard English." },
        ],
      },
      after: ["Many dialects use double negatives naturally. In formal writing, though, standard English is expected, so use one negative."],
    },
    {
      type: "name-it",
      term: "Standard English",
      statement: "Standard English is the form of English expected in formal writing and exams. Some forms common in speech or dialect (double negatives, could of, we was) are non-standard, so avoid them in formal writing.",
    },
    {
      type: "chat",
      messages: [
        "**Double negatives:** one negative only. \"We haven't got **any** milk\", not \"we haven't got no milk\".",
        "**Could of / should of / would of:** always have. \"I **could have** won.\"",
        "**Fewer and less:** fewer for things you can count (fewer people, fewer mistakes); less for amounts you can't (less time, less water).",
        "**There's with plurals:** there's = there is, so only for one thing. \"There **are** three reasons\", not \"there's three reasons\".",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "grammar-slips.fewer",
        question: "\"This queue has ___ people than that one.\"",
        options: [
          { text: "fewer", correct: true, feedback: "Yes. People can be counted, so fewer." },
          { text: "less", feedback: "Less is for amounts you can't count (less noise). People can be counted." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Between you and me**, not \"between you and I\": after a preposition (between, with, for, to), use me, him, her, us, them. Test it: \"between us\", not \"between we\".",
        "**We were, they were, you were**, not \"we was\". **I did it**, not \"I done it\" (done needs have: I have done it).",
      ],
    },
    {
      type: "trap",
      messages: ["Which sentence is standard English?"],
      question: {
        kind: "mcq",
        id: "grammar-slips.between",
        question: "Choose one.",
        options: [
          { text: "Keep this between you and me.", correct: true, feedback: "Yes. Between is a preposition, so me." },
          { text: "Keep this between you and I.", feedback: "It sounds formal, but after between use me (test: between us)." },
          { text: "Keep this between you and myself.", feedback: "Myself is only for actions you do to yourself." },
          { text: "Keep this between I and you.", feedback: "After between, use me." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in standard English: \"There's loads of reasons we was late, we could of left earlier but we didn't have no alarm.\"",
      steps: [
        "There's + plural: There are (and loads of is informal: many).",
        "We was → we were. Could of → could have.",
        "The comma splice: start a new sentence. Didn't have no → didn't have an (one negative).",
      ],
      answer: "There are many reasons why we were late. We could have left earlier, but we didn't have an alarm.",
    },
    {
      type: "explain-it",
      id: "grammar-slips.teach",
      prompt: "Teach it: explain when to use *fewer* and when to use *less*, with an example of each.",
      modelAnswer:
        "Use fewer with things you can count, which are usually plural nouns: \"fewer cars on the road\", \"fewer mistakes\". Use less with amounts you can't count, which are usually singular: \"less traffic\", \"less sugar\". A quick test: if you could put a number in front (three cars), use fewer.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "grammar-slips.exam-tap",
          question: "Tap the three non-standard words.",
          text: "We [was] tired because there [was] two matches, and I should [of] rested more.",
          explanation: "We were tired; there were two matches; I should have rested more.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "grammar-slips.exam-fix",
          question: "Correct the sentence: \"I haven't got no time, so I'll make less mistakes if I slow down.\"",
          fields: [{ answers: ["I haven't got any time, so I'll make fewer mistakes if I slow down.", "I have no time, so I'll make fewer mistakes if I slow down."], format: "sentence" }],
          explanation: "One negative (haven't got any) and fewer for countable mistakes.",
          marks: 2,
        },
        {
          format: "sort",
          kind: "grid",
          id: "grammar-slips.exam-sort",
          question: "Fewer or less?",
          columns: ["fewer", "less"],
          rows: [
            { label: "___ homework", answer: [1] },
            { label: "___ students", answer: [0] },
            { label: "___ sugar", answer: [1] },
            { label: "___ chances", answer: [0] },
          ],
          explanation: "Students and chances can be counted (fewer); homework and sugar can't (less).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Standard English", meaning: "The form of English expected in formal writing and exams." }],
      points: [
        "One negative: I didn't do anything / I did nothing.",
        "Could have, should have, would have (never of).",
        "Fewer + countable (fewer people); less + uncountable (less time).",
        "There's (there is) for one; there are for more than one.",
        "After between, with, for, to: me, him, her, us, them (between you and me).",
        "We were / they were; I did / I have done.",
      ],
      mistakes: ["Don't let speech habits (we was, could of, there's three) slip into formal writing."],
      examTips: ["In dialogue, characters can speak non-standard English: it shows voice. Everywhere else, use standard English."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "grammar-slips.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is standard English?",
      "options": [
        {
          "text": "We is late.",
          "feedback": "We takes are or were."
        },
        {
          "text": "We were late.",
          "correct": true,
          "feedback": "Yes. We takes were."
        },
        {
          "text": "We was late.",
          "feedback": "Non-standard: we were."
        },
        {
          "text": "We been late.",
          "feedback": "Non-standard: we were (or we have been)."
        }
      ]
    },
    {
      "id": "grammar-slips.p-less",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "There's less cars today.",
          "feedback": "Two problems: there's with a plural, and less with cars."
        },
        {
          "text": "There is fewer traffic today.",
          "feedback": "Traffic can't be counted: less."
        },
        {
          "text": "There is less traffic today.",
          "correct": true,
          "feedback": "Yes. Traffic can't be counted, so less."
        },
        {
          "text": "There are less cars today.",
          "feedback": "Cars can be counted: fewer cars."
        }
      ]
    },
    {
      "id": "grammar-slips.p-tap-negative",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that makes a double negative.",
      "text": "I didn't see [nobody] at the park.",
      "explanation": "Didn't + nobody = two negatives. Standard: I didn't see anybody (or I saw nobody).",
      "form": "tap"
    },
    {
      "id": "grammar-slips.p-tap-slips",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three non-standard words.",
      "text": "There's [loads] of reasons why I [done] badly, but I should [of] studied.",
      "explanation": "Loads is informal (many); done needs have (I did badly); should of → should have.",
      "form": "tap"
    },
    {
      "id": "grammar-slips.p-sort-fewer-less",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Fewer or less?",
      "columns": [
        "fewer",
        "less"
      ],
      "rows": [
        {
          "label": "___ money",
          "answer": [
            1
          ]
        },
        {
          "label": "___ coins",
          "answer": [
            0
          ]
        },
        {
          "label": "___ information",
          "answer": [
            1
          ]
        },
        {
          "label": "___ facts",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Coins and facts can be counted; money and information can't.",
      "form": "table"
    },
    {
      "id": "grammar-slips.p-fix-could",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the sentence: \"We could of won.\"",
      "fields": [
        {
          "answers": [
            "We could have won."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "We could've won."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Could have (could've), never could of.",
      "form": "fix"
    },
    {
      "id": "grammar-slips.p-fix-there-are",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence: \"There's three things I want to say.\"",
      "fields": [
        {
          "answers": [
            "There are three things I want to say."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Three things is plural: there are.",
      "form": "fix"
    },
    {
      "id": "grammar-slips.p-fix-two",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two mistakes: \"Between you and I, we haven't got no chance.\"",
      "fields": [
        {
          "answers": [
            "Between you and me, we haven't got any chance."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "Between you and me, we have no chance."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "Between you and me, we haven't got a chance."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After between, use me; and use one negative.",
      "form": "fix"
    },
    {
      "id": "grammar-slips.p-short-standard",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A character in a story says, \"I ain't done nothing.\" Explain why this is acceptable in dialogue but not in a formal essay. [3]",
      "modelAnswer": "It is non-standard English (ain't, done without have, and a double negative).\nIn dialogue, non-standard English can show how a character really speaks (their voice or background).\nIn a formal essay, standard English is expected, so it would be marked as an error.",
      "form": "short"
    },
    {
      "id": "grammar-slips.p-write-formal",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Rewrite this message as a formal email to a teacher, in standard English: \"hi miss, we was gonna hand it in but there's loads of problems, I could of finished it but I didn't have no time\" [5]",
      "modelAnswer": "Uses a formal greeting and sign-off (e.g. Dear Ms … / Yours sincerely).\nCorrects we was → we were and could of → could have.\nCorrects there's loads of problems → there are several problems (or similar) and removes the double negative.\nReplaces informal words (gonna, loads) with formal ones.\nUses correct capital letters and punctuation in complete sentences.",
      "form": "writing"
    },
    {
      "id": "grammar-slips.p-st-review",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the restaurant review.\n\"The service was slow and there was less waiters than tables. Between you and I, the soup was cold. I shouldn't of ordered it. It wasn't nothing special.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "grammar-slips.p-st-review-1",
          "question": "Tap the four non-standard words.",
          "text": "The service was slow and there [was] [less] waiters than tables. Between you and [I], the soup was cold. I shouldn't [of] ordered it.",
          "explanation": "There were; fewer waiters; between you and me; shouldn't have.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "grammar-slips.p-st-review-2",
          "question": "How should \"It wasn't nothing special\" be written in standard English?",
          "options": [
            {
              "text": "It was nothing not special.",
              "feedback": "Two negatives again."
            },
            {
              "text": "It wasn't nothing specially.",
              "feedback": "Still a double negative."
            },
            {
              "text": "It wasn't anything special.",
              "correct": true,
              "feedback": "Yes. One negative only."
            },
            {
              "text": "It weren't anything special.",
              "feedback": "It takes was."
            }
          ]
        },
        {
          "kind": "written",
          "id": "grammar-slips.p-st-review-3",
          "question": "Explain why non-standard English weakens a review like this.",
          "modelAnswer": "Errors make the writer seem careless or less knowledgeable.\nSo readers may trust the opinion less, even if the criticism is fair.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
