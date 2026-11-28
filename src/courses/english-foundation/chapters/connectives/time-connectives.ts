import type { Topic } from "../../schema";

export const timeConnectives: Topic = {
  id: "time-connectives",
  title: "Time and sequence",
  summary: "First, next, meanwhile, eventually: connectives that order events in stories, instructions and reports, and how to vary them beyond \"and then\".",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["\"We got up and then we had breakfast and then we went to the beach and then it rained.\""],
      question: {
        kind: "mcq",
        id: "time-connectives.hook",
        question: "What would improve it most?",
        options: [
          { text: "Varying the time connectives and splitting the sentences", correct: true, feedback: "Yes. \"After breakfast, we headed to the beach. Within an hour, however, it began to rain.\" Clearer and more interesting." },
          { text: "Adding more \"and then\"", feedback: "That would make it even more monotonous." },
          { text: "Removing all the time words", feedback: "The reader would lose track of the order." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Time connectives",
      statement: "Time (sequence) connectives show when things happen and in what order: first, next, then, after that, meanwhile, later, eventually, finally.",
    },
    {
      type: "chat",
      messages: [
        "**Order:** first, secondly, next, then, after that, finally.\n**Same time:** meanwhile, at the same time, while.\n**Gaps in time:** later, the following day, a week later, eventually.\n**Suddenness:** suddenly, all at once, without warning.",
        "Instructions and recipes use them to make the order of steps clear. Stories use them to move through time and build pace.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "time-connectives.meanwhile",
        question: "\"Tara searched the garden. ___, her brother was hiding in the attic.\"",
        options: [
          { text: "Meanwhile", correct: true, feedback: "Yes. Meanwhile shows the two actions happen at the same time." },
          { text: "Finally", feedback: "Finally shows the last step, not something at the same time." },
          { text: "Firstly", feedback: "Firstly starts a sequence." },
          { text: "Therefore", feedback: "Therefore shows a result, not time." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A recipe: \"Bake the cake. First, mix the flour and eggs. Finally, preheat the oven.\""],
      question: {
        kind: "mcq",
        id: "time-connectives.order",
        question: "What's wrong?",
        options: [
          { text: "The connectives don't match the real order of the steps", correct: true, feedback: "Yes. Connectives must match the actual sequence: First, preheat the oven. Next, mix… Finally, bake." },
          { text: "Recipes shouldn't use connectives", feedback: "They should: they make the order clear." },
          { text: "Nothing", feedback: "You'd be preheating the oven after baking." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve: \"I woke up. I got ready. I missed the bus. I walked. I got to school late.\"",
      steps: [
        "Combine and order with connectives: As soon as I woke up, I got ready.",
        "Add a twist with suddenness or contrast: Unfortunately, I still missed the bus.",
        "Show the passing of time: After a long walk, I eventually arrived at school, late.",
      ],
      answer: "As soon as I woke up, I got ready. Unfortunately, I still missed the bus, so I had to walk. After forty minutes, I eventually arrived at school, late.",
    },
    {
      type: "explain-it",
      id: "time-connectives.teach",
      prompt: "Teach it: why are time connectives important in instructions?",
      modelAnswer:
        "Instructions only work if the steps are done in the right order. Time connectives such as first, next, after that and finally show the reader exactly which step comes when, so they don't miss or swap steps, for example preheating the oven before baking rather than after.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "time-connectives.exam-sort",
          question: "What does each connective show?",
          columns: ["Order", "Same time", "Gap in time", "Suddenness"],
          rows: [
            { label: "Next, …", answer: [0] },
            { label: "Meanwhile, …", answer: [1] },
            { label: "Three weeks later, …", answer: [2] },
            { label: "Without warning, …", answer: [3] },
          ],
          explanation: "Each connective tells the reader how the events relate in time.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "time-connectives.exam-tap",
          question: "Tap the connective that is in the wrong place for the order of events.",
          text: "[Finally], pour the water into the pan. Next, add the rice. After that, simmer for twenty minutes.",
          explanation: "Pouring the water is the first step: First, pour… Finally belongs at the end.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "time-connectives.exam-eventually",
          question: "\"After hours of searching, they ___ found the cave.\" Which word best shows a long wait?",
          options: [
            { text: "eventually", correct: true, feedback: "Yes. Eventually suggests it happened after a long time or much effort." },
            { text: "suddenly", feedback: "Suddenly suggests no wait at all." },
            { text: "meanwhile", feedback: "Meanwhile shows things happening at the same time." },
            { text: "firstly", feedback: "Firstly starts a list." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Time connective", meaning: "A word or phrase showing when or in what order things happen." }],
      points: [
        "Order: first, secondly, next, then, after that, finally.",
        "Same time: meanwhile, at the same time, while.",
        "Gaps: later, the following day, eventually.",
        "Suddenness: suddenly, all at once, without warning.",
      ],
      mistakes: ["Don't overuse \"and then\".", "Don't let connectives contradict the real order."],
      examTips: ["In narratives, a well-placed \"Suddenly\" or \"Without warning\" can change the pace: use it once, at the key moment."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "time-connectives.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which connective starts a sequence?",
      "options": [
        {
          "text": "Finally",
          "feedback": "That ends a sequence."
        },
        {
          "text": "Meanwhile",
          "feedback": "That shows things at the same time."
        },
        {
          "text": "First",
          "correct": true,
          "feedback": "Yes. It shows the first step."
        },
        {
          "text": "However",
          "feedback": "That shows contrast."
        }
      ]
    },
    {
      "id": "time-connectives.p-meanwhile",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Sam cooked dinner. ___, Ana laid the table.\" (Both at once.)",
      "options": [
        {
          "text": "Eventually",
          "feedback": "That suggests a long wait."
        },
        {
          "text": "Finally",
          "feedback": "That suggests the last step."
        },
        {
          "text": "Meanwhile",
          "correct": true,
          "feedback": "Yes. Two actions at the same time."
        },
        {
          "text": "Firstly",
          "feedback": "That begins a list."
        }
      ]
    },
    {
      "id": "time-connectives.p-eventually",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word best shows that something happened after a long time?",
      "options": [
        {
          "text": "meanwhile",
          "feedback": "That means at the same time."
        },
        {
          "text": "immediately",
          "feedback": "That means at once."
        },
        {
          "text": "eventually",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "suddenly",
          "feedback": "That means without warning."
        }
      ]
    },
    {
      "id": "time-connectives.p-tap-order",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the connective in the wrong place.",
      "text": "[Finally], wash the vegetables. Next, chop them. Then, fry them gently.",
      "explanation": "Washing is the first step: First, wash…",
      "form": "tap"
    },
    {
      "id": "time-connectives.p-sort-time",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What does each connective show?",
      "columns": [
        "Order",
        "Same time",
        "Gap",
        "Suddenness"
      ],
      "rows": [
        {
          "label": "Secondly",
          "answer": [
            0
          ]
        },
        {
          "label": "Meanwhile",
          "answer": [
            1
          ]
        },
        {
          "label": "A year later",
          "answer": [
            2
          ]
        },
        {
          "label": "All at once",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Each shows a different time relationship.",
      "form": "table"
    },
    {
      "id": "time-connectives.p-fix-and-then",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace *and then* with *After that,* to start a new sentence: \"We ate lunch and then we went to the museum.\"",
      "fields": [
        {
          "answers": [
            "We ate lunch. After that, we went to the museum."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Split into two sentences with a time connective.",
      "form": "fix"
    },
    {
      "id": "time-connectives.p-short-instructions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why time connectives matter in instructions. [2]",
      "modelAnswer": "They show the order in which the steps must be done.\nWithout them, the reader might do steps in the wrong order and the task could fail.",
      "form": "short"
    },
    {
      "id": "time-connectives.p-write-recipe",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write instructions (4 steps) for making a sandwich, using a different time connective for each step. [3]",
      "modelAnswer": "Writes four steps in a logical order.\nUses four different time connectives (e.g. First, Next, After that, Finally).\nUses commands for each step.",
      "form": "writing"
    },
    {
      "id": "time-connectives.p-write-story",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short story paragraph (5–6 sentences) covering a whole day, using time connectives to show order, a gap in time, and a sudden event. [5]",
      "modelAnswer": "Covers events across a day in a clear order.\nUses connectives showing order (e.g. First, Next).\nUses a connective showing a gap in time (e.g. Hours later).\nUses a connective showing suddenness (e.g. Without warning).\nVaries the connectives, avoiding repeated \"and then\".",
      "form": "writing"
    },
    {
      "id": "time-connectives.p-st-recipe",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the recipe.\n\"Finally, boil the water. Next, add the pasta. First, drain it and add sauce.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "time-connectives.p-st-recipe-1",
          "question": "What is wrong with the recipe?",
          "options": [
            {
              "text": "The connectives don't match the real order",
              "correct": true,
              "feedback": "Yes. Boiling comes first and draining last."
            },
            {
              "text": "It's too long",
              "feedback": "Length isn't the issue."
            },
            {
              "text": "It has no verbs",
              "feedback": "Each step has a command verb."
            },
            {
              "text": "Nothing",
              "feedback": "The order is muddled."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "time-connectives.p-st-recipe-2",
          "question": "Which connective should each step have?",
          "columns": [
            "First",
            "Next",
            "Finally"
          ],
          "rows": [
            {
              "label": "boil the water",
              "answer": [
                0
              ]
            },
            {
              "label": "add the pasta",
              "answer": [
                1
              ]
            },
            {
              "label": "drain it and add sauce",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "The real order: boil, add, drain.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "time-connectives.p-st-recipe-3",
          "question": "Explain why the order of time connectives matters here.",
          "modelAnswer": "The steps only work in the right order, so the connectives must match the real sequence.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
