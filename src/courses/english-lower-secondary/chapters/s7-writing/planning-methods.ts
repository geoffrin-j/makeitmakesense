import type { Topic } from "../../schema";

export const planningMethods: Topic = {
  id: "planning-methods",
  title: "Planning methods",
  summary: "Choosing a plan that suits the task: spider diagrams for ideas, flow charts and story arcs for narratives, tables for arguments, and a quick paragraph plan under time pressure.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a 45-minute writing exam, one student starts writing at once. Another spends five minutes planning."],
      question: {
        kind: "mcq",
        id: "planning-methods.hook",
        question: "Who is more likely to write a well-organised piece?",
        options: [
          { text: "The planner: five minutes saves wandering, repetition and a rushed ending", correct: true, feedback: "Yes. A short plan is the best use of time in any writing task." },
          { text: "The student who starts at once", feedback: "They may run out of ideas or lose structure." },
          { text: "No difference", feedback: "Planning usually shows clearly in the final piece." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Decode the task first:** form (letter? article?), audience, purpose, and any bullet points you must cover.",
        "**Generating ideas:** a **spider diagram** for brainstorming; **free writing** for two minutes; asking **5 Ws + H**.",
        "**Organising ideas:** a **story arc** or flow chart for narrative; a **for/against table** for argument; a **numbered paragraph plan** for anything.",
      ],
    },
    {
      type: "name-it",
      term: "Planning",
      statement: "Planning means decoding the task (form, audience, purpose), generating ideas, and organising them into an order before writing. Choose a method that fits the task: spider diagrams to generate, story arcs or flow charts for narrative, tables for argument, and paragraph plans for structure.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "planning-methods.which",
        question: "Task: \"Write an article arguing for or against a four-day school week.\" Which plan fits best?",
        options: [
          { text: "A for/against table, then a numbered paragraph plan ending with a conclusion", correct: true, feedback: "Yes. It weighs both sides and orders the argument." },
          { text: "A story arc", feedback: "That's for narratives." },
          { text: "A storyboard", feedback: "That's for visual sequences or narratives." },
          { text: "No plan", feedback: "Arguments especially need structure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A quick exam plan** (about 5 minutes): one line for the opening idea, one line per paragraph, one for the ending. Key words only.",
        "**Plans can change.** If a better idea arrives while you're writing, adjust the plan, but keep the overall shape.",
      ],
    },
    {
      type: "trap",
      messages: ["A student's plan for a story is a full page of description of the main character's appearance, and nothing about what happens."],
      question: {
        kind: "mcq",
        id: "planning-methods.no-plot",
        question: "What's missing from the plan?",
        options: [
          { text: "The structure: what happens in the opening, problem, climax and ending", correct: true, feedback: "Yes. A plan should map the shape of the piece, not just one detail." },
          { text: "More description", feedback: "There's already too much on one thing." },
          { text: "Nothing", feedback: "Without a plot, there's no story." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make a 5-line plan for: \"Write a speech to your class persuading them to take part in a sponsored walk for charity.\"",
      steps: [
        "Decode: form = speech; audience = classmates; purpose = persuade.",
        "Order the paragraphs: hook, why the charity matters, why the walk is fun, answering a worry, call to action.",
        "Key words only.",
      ],
      answer: "1. Hook: question \"What could 10 km change?\"\n2. Charity: what the money does\n3. Fun: friends, music, prizes\n4. Worry (\"too far\"): rest stops, any pace\n5. Call to action: sign up by Friday",
    },
    {
      type: "explain-it",
      id: "planning-methods.teach",
      prompt: "Teach it: why should you plan before writing, and how do you choose a planning method?",
      modelAnswer:
        "Planning gives your writing a clear structure, stops you running out of ideas or repeating yourself, and makes sure you cover the task. First decode the form, audience and purpose. Then choose a method that suits the task: a spider diagram to generate ideas, a story arc for a narrative, a for-and-against table for an argument, and a numbered paragraph plan to put it in order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "planning-methods.exam-sort",
          question: "Which planning method suits each task?",
          columns: ["Story arc", "For/against table", "Spider diagram"],
          rows: [
            { label: "A discursive essay on zoos", answer: [1] },
            { label: "A short story called \"The Return\"", answer: [0] },
            { label: "Brainstorming ideas for a description of a market", answer: [2] },
          ],
          explanation: "Match the method to the job.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "planning-methods.exam-tap",
          question: "Tap the word in the task that tells you the form.",
          text: "Write a [letter] to your head teacher suggesting improvements to the canteen.",
          explanation: "The form is a letter.",
        },
        {
          format: "writing",
          kind: "written",
          id: "planning-methods.exam-write",
          question: "Write a paragraph plan (5 numbered lines, key words only) for a story titled \"The Locked Door\". [4]",
          modelAnswer: "Has a clear opening idea (setting or hook).\nIntroduces a problem or mystery linked to the locked door.\nBuilds to a climax.\nHas a clear ending, using key words rather than full sentences.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Paragraph plan", meaning: "A numbered list of what each paragraph will do, in key words." }],
      points: [
        "Decode: form, audience, purpose, bullet points.",
        "Generate: spider diagram, free writing, 5 Ws + H.",
        "Organise: story arc/flow chart (narrative), table (argument), paragraph plan (all).",
        "In exams: about 5 minutes, key words only.",
      ],
      mistakes: ["Don't skip planning under time pressure.", "Don't plan only one detail."],
      examTips: ["Tick off each bullet point of the task in your plan."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "planning-methods.p-decode",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before planning, what should you decode in a task?",
      "options": [
        {
          "text": "The examiner's name",
          "feedback": "No."
        },
        {
          "text": "The word count only",
          "feedback": "Important, but not enough."
        },
        {
          "text": "The font",
          "feedback": "Not relevant."
        },
        {
          "text": "Form, audience and purpose",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "planning-methods.p-argument-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which planning method best suits a discursive essay?",
      "options": [
        {
          "text": "No plan",
          "feedback": "Arguments need structure."
        },
        {
          "text": "A for-and-against table",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A story arc",
          "feedback": "That's for narrative."
        },
        {
          "text": "A haiku",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "planning-methods.p-tap-audience",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that tells you the audience.",
      "text": "Write a speech for your [classmates] about saving energy.",
      "explanation": "The audience is your classmates.",
      "form": "tap"
    },
    {
      "id": "planning-methods.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two reasons to spend five minutes planning in a writing exam. [2]",
      "modelAnswer": "It gives the writing a clear structure and order.\nIt stops you running out of ideas, repeating yourself or missing parts of the task.",
      "form": "short"
    },
    {
      "id": "planning-methods.p-write-plan",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a five-line paragraph plan for an article titled \"Why Every School Needs a Library\". [3]",
      "modelAnswer": "An opening idea or hook.\nThree body points, one per line, in a logical order.\nA conclusion, all in key words.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
