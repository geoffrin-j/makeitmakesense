import type { Topic } from "../../schema";

export const planningMethods: Topic = {
  id: "planning-methods",
  title: "Planning methods",
  summary: "Spider diagrams, lists, tables and story mountains: quick ways to gather and order ideas before you write, and why five minutes of planning saves marks.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two students get the same task: \"Write about your favourite place.\" One starts writing immediately. The other spends five minutes jotting ideas and putting them in order."],
      question: {
        kind: "mcq",
        id: "planning-methods.hook",
        question: "Whose writing is likely to be better organised?",
        options: [
          { text: "The one who planned", correct: true, feedback: "Yes. A plan gives you ideas to draw on and an order to follow, so you don't run dry or ramble." },
          { text: "The one who started straight away", feedback: "They have more writing time, but often lose direction halfway." },
          { text: "No difference", feedback: "Planning usually shows in clearer structure." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Planning",
      statement: "Planning means gathering ideas and deciding their order before writing. Common methods: a spider diagram (mind map), a list, a table (for and against), a story mountain, or a paragraph plan.",
    },
    {
      type: "chat",
      messages: [
        "**Spider diagram:** the topic in the middle, ideas branching out. Good for brainstorming description and information.",
        "**Table:** two columns, for and against. Good for arguments and balanced writing.",
        "**Story mountain:** opening, build-up, problem, climax, resolution. Good for narratives.",
        "**Paragraph plan:** one line per paragraph (the topic sentence), in order. Turns any brainstorm into a structure.",
      ],
    },
    {
      type: "visual",
      visual: "story-mountain",
      caption: "A story mountain is one of the quickest ways to plan a narrative.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "planning-methods.which",
        question: "Which plan best suits \"Should school uniforms be scrapped? Discuss.\"?",
        options: [
          { text: "A for-and-against table", correct: true, feedback: "Yes. It sorts arguments on both sides before you write." },
          { text: "A story mountain", feedback: "That's for stories." },
          { text: "A list of adjectives", feedback: "Useful for description, not for an argument." },
          { text: "No plan", feedback: "Arguments especially need planning." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student spends 25 minutes of a 40-minute task writing a beautiful, detailed plan."],
      question: {
        kind: "mcq",
        id: "planning-methods.too-long",
        question: "What's the problem?",
        options: [
          { text: "Too much time planning leaves too little for writing; a plan should be quick notes", correct: true, feedback: "Yes. Aim for about a tenth of the time: notes and arrows, not sentences." },
          { text: "Plans should be longer", feedback: "A plan is a tool, not the final piece." },
          { text: "Nothing", feedback: "Only the final writing is marked." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a paragraph-by-paragraph outline for: \"Describe a busy market.\"",
      steps: [
        "Brainstorm quickly (spider): sounds (traders shouting), smells (spices, fish), sights (colours, crowds), feelings.",
        "Choose an order: arrive at the edge → into the noisy centre → a quiet corner → leaving.",
        "Write one line per paragraph to follow.",
      ],
      answer: "P1 arriving: first sounds and smells. P2 the centre: crowds, colours, shouting. P3 a calm stall: an old woman weaving. P4 leaving: the noise fading behind.",
    },
    {
      type: "explain-it",
      id: "planning-methods.teach",
      prompt: "Teach it: describe two planning methods and the kind of writing each suits.",
      modelAnswer:
        "A spider diagram puts the topic in the middle with ideas branching out, which suits descriptive or informative writing where you need to gather lots of details. A for-and-against table lists points on each side, which suits argument or discursive writing. A story mountain suits narratives, and any brainstorm can be turned into a paragraph plan to set the order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "planning-methods.exam-sort",
          question: "Which planning method suits each task best?",
          columns: ["Spider diagram", "For/against table", "Story mountain"],
          rows: [
            { label: "Write a story called \"The Storm\".", answer: [2] },
            { label: "Describe your ideal bedroom.", answer: [0] },
            { label: "Should phones be banned in schools?", answer: [1] },
          ],
          explanation: "Narrative = story mountain; description = spider; argument = table.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "planning-methods.exam-time",
          question: "In a 45-minute writing task, about how long should you plan?",
          options: [
            { text: "About 5 minutes", correct: true, feedback: "Yes. Quick notes, then write, then leave a few minutes to check." },
            { text: "30 minutes", feedback: "Far too long." },
            { text: "No time at all", feedback: "A short plan improves structure." },
            { text: "The whole time", feedback: "You need to write the piece." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "planning-methods.exam-plan",
          question: "Write a four-line paragraph plan for an article titled \"Why Every Teenager Should Learn to Cook\". [3]",
          modelAnswer: "Gives four planned paragraphs in a logical order (e.g. introduction, health, money/independence, conclusion).\nEach line states the main point of that paragraph.\nThe points are relevant to the title and don't repeat each other.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Paragraph plan", meaning: "One line per paragraph, in order, stating its main point." }],
      points: [
        "Spider diagram: description, information. Table: argument. Story mountain: narrative.",
        "Turn any brainstorm into a paragraph plan.",
        "Spend about a tenth of the time planning: notes, not sentences.",
      ],
      mistakes: ["Don't skip planning, but don't over-plan either."],
      examTips: ["Tick off each planned point as you write it: you'll always know what comes next."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "planning-methods.p-story",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which plan suits a story?",
      "options": [
        {
          "text": "A story mountain",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A for/against table",
          "feedback": "That's for arguments."
        },
        {
          "text": "No plan",
          "feedback": "Stories benefit from planning."
        },
        {
          "text": "A shopping list",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "planning-methods.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a 40-minute task, how long should planning take?",
      "options": [
        {
          "text": "About 4–5 minutes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "20 minutes",
          "feedback": "Too long."
        },
        {
          "text": "None",
          "feedback": "A quick plan helps."
        },
        {
          "text": "35 minutes",
          "feedback": "No time to write."
        }
      ]
    },
    {
      "id": "planning-methods.p-argument",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which plan suits \"Should cars be banned from city centres? Discuss.\"?",
      "options": [
        {
          "text": "A for-and-against table",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A timeline of your day",
          "feedback": "No."
        },
        {
          "text": "A story mountain",
          "feedback": "No."
        },
        {
          "text": "A list of adjectives",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "planning-methods.p-sort-plan",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which plan?",
      "columns": [
        "Spider diagram",
        "Table",
        "Story mountain"
      ],
      "rows": [
        {
          "label": "Describe a forest",
          "answer": [
            0
          ]
        },
        {
          "label": "Write a mystery story",
          "answer": [
            2
          ]
        },
        {
          "label": "Discuss school uniforms",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match plan to task.",
      "form": "table"
    },
    {
      "id": "planning-methods.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the name of a plan with the topic in the middle and ideas branching out (two words: ___ diagram).",
      "fields": [
        {
          "answers": [
            "spider"
          ],
          "format": "text"
        }
      ],
      "explanation": "A spider diagram.",
      "form": "fix"
    },
    {
      "id": "planning-methods.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two reasons to plan before writing. [2]",
      "modelAnswer": "Planning gathers ideas so you don't run out halfway.\nIt sets an order, so the writing is organised and easy to follow.",
      "form": "short"
    },
    {
      "id": "planning-methods.p-write-plan",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a four-line paragraph plan for a description titled \"The Night Market\". [3]",
      "modelAnswer": "Gives four planned paragraphs in a clear order (e.g. by space or time).\nEach line states a focus for that paragraph.\nThe plan suits a description (senses, details).",
      "form": "writing"
    },
    {
      "id": "planning-methods.p-write-table",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Make a for-and-against plan (two points each side and a conclusion) for \"Should phones be allowed at lunchtime?\" [4]",
      "modelAnswer": "Gives two clear arguments for.\nGives two clear arguments against.\nPoints are relevant and don't repeat each other.\nIncludes a brief planned conclusion.",
      "form": "writing"
    },
    {
      "id": "planning-methods.p-st-plan",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the student's plan.\n\"Title: My Favourite Place. P1: the beach at sunrise. P2: the market at noon. P3: the beach at sunset.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "planning-methods.p-st-plan-1",
          "question": "How is this plan structured?",
          "options": [
            {
              "text": "Randomly",
              "feedback": "There's a clear order."
            },
            {
              "text": "By zooming in",
              "feedback": "It moves through the day."
            },
            {
              "text": "For and against",
              "feedback": "No."
            },
            {
              "text": "Through time (sunrise → noon → sunset)",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "planning-methods.p-st-plan-2",
          "question": "Tap the word that shows the plan ends where it began.",
          "text": "P3: the [beach] at sunset.",
          "explanation": "Returning to the beach makes it circular.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "planning-methods.p-st-plan-3",
          "question": "Suggest one improvement to this plan.",
          "modelAnswer": "A specific improvement, e.g. add sensory details or a focus for each paragraph.\nA reason it helps, e.g. so each paragraph has something vivid to develop.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
