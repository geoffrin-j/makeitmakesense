import type { Topic } from "../../schema";

export const commasClauses: Topic = {
  id: "commas-clauses",
  title: "Commas with clauses",
  summary: "Commas before and, but and so; after a fronted subordinate clause; in pairs around extra information; and the one place a comma must never go: between a subject and its verb.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"The boy in the red jacket, ran across the road.\""],
      question: {
        kind: "mcq",
        id: "commas-clauses.hook",
        question: "What's wrong with the comma?",
        options: [
          { text: "It splits the subject from its verb", correct: true, feedback: "Yes. \"The boy in the red jacket\" is the subject and \"ran\" is its verb. A single comma must never come between them." },
          { text: "Nothing: it shows a pause", feedback: "You might pause when reading aloud, but grammatically the subject and verb belong together." },
          { text: "It should be a full stop", feedback: "A full stop would make a fragment. Just remove the comma." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Commas with clauses",
      statement: "Use a comma before a coordinating conjunction joining two main clauses, after a subordinate clause that comes first, and in pairs around extra information. Never put a single comma between a subject and its verb.",
    },
    {
      type: "chat",
      messages: [
        "**Two main clauses + FANBOYS:** comma before the conjunction: \"The shop was closed, so we went home.\" (Not before and joining two verbs with one subject: \"We shopped and went home.\")",
        "**Subordinate clause first:** comma after it: \"Because the shop was closed, we went home.\" Second: usually none: \"We went home because the shop was closed.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "commas-clauses.two-verbs",
        question: "Which is correct?",
        options: [
          { text: "She opened the box and gasped.", correct: true, feedback: "Yes. One subject (she) with two verbs: no comma before and." },
          { text: "She opened the box, and gasped.", feedback: "\"Gasped\" isn't a main clause on its own (no subject), so no comma is needed." },
          { text: "She opened the box, she gasped.", feedback: "That's a comma splice." },
          { text: "She, opened the box and gasped.", feedback: "Never a comma between the subject and its verb." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Pairs of commas** mark off extra information in the middle of a sentence, like brackets: \"My brother, **a keen cyclist**, rode to Accra.\" \"The museum, **which opened in 1950**, is free.\"",
        "Test: remove the part between the commas. If the sentence still works, the pair is right. Forgetting the second comma is a very common slip.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Our teacher, Ms Banda is from Malawi.\""],
      question: {
        kind: "mcq",
        id: "commas-clauses.pair",
        question: "What's missing?",
        options: [
          { text: "A second comma after Banda", correct: true, feedback: "Yes. \"Ms Banda\" is extra information, so it needs commas on both sides: Our teacher, Ms Banda, is from Malawi." },
          { text: "Nothing", feedback: "As written, the comma splits the subject from is. Extra information needs a pair." },
          { text: "A comma after Malawi", feedback: "That's the end of the sentence: it needs a full stop." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate: \"When the storm finally passed the villagers who had sheltered in the school came out and they began to clear the roads.\"",
      steps: [
        "Fronted subordinate clause: comma after \"passed\".",
        "\"who had sheltered in the school\" is extra information about the villagers: a pair of commas around it.",
        "\"and they began…\" joins a second main clause (with its own subject, they): comma before and.",
      ],
      answer: "When the storm finally passed, the villagers, who had sheltered in the school, came out, and they began to clear the roads.",
    },
    {
      type: "explain-it",
      id: "commas-clauses.teach",
      prompt: "Teach it: how can you check whether a pair of commas around part of a sentence is right?",
      modelAnswer:
        "Take out the words between the two commas and read the sentence again. If it still makes complete sense, the words are extra information, so the pair of commas is right: \"My aunt, a pilot, lives in Dubai\" still works as \"My aunt lives in Dubai\". If removing them breaks the sentence, or if there's only one comma, the punctuation needs fixing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "commas-clauses.exam-tap",
          question: "Tap the comma that splits a subject from its verb.",
          text: "The tallest player in the team[,] scored twice, and the crowd went wild.",
          explanation: "\"The tallest player in the team\" is the subject of scored, so no comma between them. The comma before and is correct: it joins two main clauses.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "commas-clauses.exam-fix",
          question: "Add the missing comma: \"Lagos, the largest city in Nigeria is on the coast.\"",
          fields: [{ answers: ["Lagos, the largest city in Nigeria, is on the coast."], format: "sentence" }],
          explanation: "The extra information needs a pair of commas: Lagos, the largest city in Nigeria, is on the coast.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "commas-clauses.exam-sort",
          question: "Is each comma correct?",
          columns: ["Correct", "Wrong"],
          rows: [
            { label: "If you're cold, close the window.", answer: [0] },
            { label: "The man next door, fixed our gate.", answer: [1] },
            { label: "It was late, but nobody wanted to leave.", answer: [0] },
            { label: "We ate, and then washed up.", answer: [1] },
          ],
          explanation: "After a fronted if clause: correct. Between subject and verb: wrong. Before but joining two main clauses: correct. \"and then washed up\" has no subject, so no comma.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Parenthesis", meaning: "Extra information inserted in a sentence, marked by a pair of commas, brackets or dashes." }],
      points: [
        "Comma before FANBOYS when it joins two main clauses (each with its own subject).",
        "Comma after a subordinate clause that comes first.",
        "A pair of commas around extra information: test by removing it.",
        "Never one comma between a subject and its verb.",
      ],
      mistakes: ["Don't split subject and verb with a comma.", "Don't forget the closing comma of a pair.", "Don't use a comma alone to join main clauses."],
      examTips: ["Long subjects tempt a comma before the verb: check every long subject when proofreading."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "commas-clauses.p-subject-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is punctuated correctly?",
      "options": [
        {
          "text": "The old woman, at the bus stop smiled at me.",
          "feedback": "A single comma breaks up the subject."
        },
        {
          "text": "The old woman at the bus stop, smiled at me.",
          "feedback": "The comma splits the subject from smiled."
        },
        {
          "text": "The old woman at the bus stop smiled, at me.",
          "feedback": "No comma between the verb and the rest."
        },
        {
          "text": "The old woman at the bus stop smiled at me.",
          "correct": true,
          "feedback": "Yes. No comma between the subject and its verb."
        }
      ]
    },
    {
      "id": "commas-clauses.p-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses a pair of commas correctly?",
      "options": [
        {
          "text": "Mount Kilimanjaro the highest mountain, in Africa, is in Tanzania.",
          "feedback": "The commas must surround the whole extra part."
        },
        {
          "text": "Mount Kilimanjaro, the highest mountain in Africa is in Tanzania.",
          "feedback": "The second comma is missing."
        },
        {
          "text": "Mount Kilimanjaro, the highest mountain in Africa, is, in Tanzania.",
          "feedback": "No comma between is and in Tanzania."
        },
        {
          "text": "Mount Kilimanjaro, the highest mountain in Africa, is in Tanzania.",
          "correct": true,
          "feedback": "Yes. Take out the middle part and the sentence still works."
        }
      ]
    },
    {
      "id": "commas-clauses.p-tap-split",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that splits a subject from its verb.",
      "text": "Everyone in the school hall[,] stood up when the head walked in, and the music stopped.",
      "explanation": "\"Everyone in the school hall\" is the subject of stood: no comma between them. The comma before and joins two main clauses, so it's correct.",
      "form": "tap"
    },
    {
      "id": "commas-clauses.p-tap-missing-pair",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word after which the second comma of the pair is missing.",
      "text": "My sister, who works in Nairobi as a [nurse] is visiting next week.",
      "explanation": "The extra information is \"who works in Nairobi as a nurse\", so a comma goes after nurse: My sister, who works in Nairobi as a nurse, is visiting.",
      "form": "tap"
    },
    {
      "id": "commas-clauses.p-sort-commas",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Is the comma correct?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "When we arrived, the doors were locked.",
          "answer": [
            0
          ]
        },
        {
          "label": "The doors were locked, when we arrived.",
          "answer": [
            1
          ]
        },
        {
          "label": "She laughed, and then left.",
          "answer": [
            1
          ]
        },
        {
          "label": "It rained, but we played on.",
          "answer": [
            0
          ]
        },
        {
          "label": "My friend, a chef, cooked dinner.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Fronted subordinate clause: comma. Subordinate clause second: usually none. One subject with two verbs: no comma. Two main clauses + but: comma. A pair around extra information: correct.",
      "form": "table"
    },
    {
      "id": "commas-clauses.p-fix-fronted",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the missing comma: \"As soon as the whistle blew the players ran onto the pitch.\"",
      "fields": [
        {
          "answers": [
            "As soon as the whistle blew, the players ran onto the pitch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The subordinate clause comes first, so a comma after it.",
      "form": "fix"
    },
    {
      "id": "commas-clauses.p-fix-subject-comma",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the wrong comma: \"The girl with the green umbrella, waved at us.\"",
      "fields": [
        {
          "answers": [
            "The girl with the green umbrella waved at us."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Don't split the subject (the girl with the green umbrella) from its verb (waved).",
      "form": "fix"
    },
    {
      "id": "commas-clauses.p-fix-pair",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add the missing comma: \"Our coach, who played for Ghana knows every trick.\"",
      "fields": [
        {
          "answers": [
            "Our coach, who played for Ghana, knows every trick."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Extra information needs a pair of commas.",
      "form": "fix"
    },
    {
      "id": "commas-clauses.p-short-pair-test",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The library, which was built in 1920 is closing.\" Explain the mistake, how to test for it, and correct it. [3]",
      "modelAnswer": "The extra information (which was built in 1920) needs a pair of commas, but the closing comma is missing.\nTest: take out the part between the commas; the sentence should still make sense (The library is closing).\nCorrect version: The library, which was built in 1920, is closing.",
      "form": "short"
    },
    {
      "id": "commas-clauses.p-write-profile",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short profile (4–5 sentences) of a person you admire. Use a fronted subordinate clause, a pair of commas around extra information, and two main clauses joined with a conjunction. Avoid commas between subjects and verbs. [5]",
      "modelAnswer": "Gives a clear profile of one person.\nUses a fronted subordinate clause followed by a comma.\nUses a pair of commas around extra information (e.g. a relative clause or a description).\nJoins two main clauses with a comma and a coordinating conjunction.\nNo comma splits a subject from its verb, and there are no comma splices.",
      "form": "writing"
    },
    {
      "id": "commas-clauses.p-st-report",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the report.\n\"The new sports centre which opened last month, has a pool and a climbing wall. Although it is popular the opening hours are short and the prices, are high.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "commas-clauses.p-st-report-1",
          "question": "Tap the two commas that are wrong.",
          "text": "The new sports centre which opened last month[,] has a pool and a climbing wall. Although it is popular the opening hours are short and the prices[,] are high.",
          "explanation": "The first comma is the closing half of a pair whose opening comma (after centre) is missing; as it stands, it splits the subject from has. The second splits the prices from are.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "commas-clauses.p-st-report-2",
          "question": "Rewrite the first sentence correctly.",
          "fields": [
            {
              "answers": [
                "The new sports centre, which opened last month, has a pool and a climbing wall."
              ],
              "format": "sentence"
            }
          ],
          "explanation": "The relative clause is extra information, so it needs a pair of commas.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "commas-clauses.p-st-report-3",
          "question": "Explain where a comma is missing in the second sentence and why.",
          "modelAnswer": "A comma is needed after popular: \"Although it is popular, the opening hours are short…\".\nThe subordinate clause (Although it is popular) comes first, so a comma separates it from the main clause.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
