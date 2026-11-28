import type { Topic } from "../../schema";

export const manipulatingConventions: Topic = {
  id: "manipulating-conventions",
  title: "Manipulating conventions",
  summary: "Knowing the rules of a form well enough to bend them: subverting genre expectations, blending forms (a story told as a recipe, a poem as a list of instructions), and breaking a convention deliberately for effect.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A poem about grief is written as a set of instructions: \"Step 1: Set the table for two. Step 2: Remove one plate.\""],
      question: {
        kind: "mcq",
        id: "manipulating-conventions.hook",
        question: "Why is this form powerful?",
        options: [
          { text: "The cold, practical form of instructions clashes with the emotion, making the grief feel raw", correct: true, feedback: "Yes. Borrowing an unexpected form creates contrast and impact." },
          { text: "Instructions are always sad", feedback: "Not usually: that's the point." },
          { text: "It's a mistake", feedback: "It's a deliberate choice." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Conventions** are the expected features of a genre or form: a fairy tale's \"once upon a time\", a detective story's final reveal, a recipe's numbered steps.",
        "**Ways to manipulate them:** **subvert** (the fairy tale's princess rescues herself; the detective is the culprit); **blend** forms (a story told through a recipe, a poem as a job advert); **break** one rule on purpose (a sonnet with a missing final line).",
      ],
    },
    {
      type: "name-it",
      term: "Manipulating conventions",
      statement: "Manipulating conventions means using the expected features of a genre or form in unexpected ways (subverting, blending or deliberately breaking them) to surprise readers, create contrast or make a point. It works only when the writer clearly knows the conventions and the change has a purpose.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "manipulating-conventions.subvert",
        question: "A fairy tale opens: \"Once upon a time, a dragon was terrified of a knight.\" What's happening?",
        options: [
          { text: "The writer subverts a convention: the usual roles are reversed", correct: true, feedback: "Yes. Readers' expectations are turned upside down." },
          { text: "It's a normal fairy tale", feedback: "Dragons are usually the threat." },
          { text: "It's a recipe", feedback: "No." },
          { text: "It's a news report", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Purpose first:** humour (a villain's complaint letter to a superhero), social comment (a job advert for a carer that reveals how undervalued the work is), or emotion (instructions for grief).",
        "**In exams:** a blended form must still meet the task. If the task is a speech, a speech it must be, though it could open in an unexpected way.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to write a formal letter, a student writes a poem because it's \"more creative\"."],
      question: {
        kind: "mcq",
        id: "manipulating-conventions.task",
        question: "What's the problem?",
        options: [
          { text: "The task's form is required: manipulation must work within the task, not replace it", correct: true, feedback: "Yes. Be creative inside the form you're given." },
          { text: "Poems are always better", feedback: "Not when a letter is asked for." },
          { text: "Nothing", feedback: "It doesn't answer the task." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a short piece that blends forms: a story about friendship told as a school report card.",
      steps: [
        "Form conventions: subject headings, grades, teacher comments.",
        "Content: subjects become memories (\"Sharing lunch: A*\"; \"Saying sorry: needs improvement\").",
        "Effect: the formal, judging form clashes with personal feelings, creating humour and then emotion at the end.",
      ],
      answer: "A report card on a friendship: headings like \"Keeping secrets: A\" and \"Turning up when it matters: A*\", with \"teacher\" comments revealing the story. The final comment (\"Moved away. Will be missed.\") turns the playful form into something moving.",
    },
    {
      type: "explain-it",
      id: "manipulating-conventions.teach",
      prompt: "Teach it: how can a writer manipulate conventions, and when does it work?",
      modelAnswer:
        "A writer can subvert a genre's expectations, such as a princess rescuing herself, blend one form with another, such as telling a story through a recipe, or deliberately break a rule of a form. It works when the writer clearly knows the conventions and the change has a purpose, such as humour, contrast or a point about society, and in exams it must still meet the form the task requires.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "manipulating-conventions.exam-sort",
          question: "Subvert, blend or break?",
          columns: ["Subvert", "Blend", "Break"],
          rows: [
            { label: "A detective story where the detective is the murderer", answer: [0] },
            { label: "A breakup told as a weather forecast", answer: [1] },
            { label: "A sonnet with only thirteen lines", answer: [2] },
          ],
          explanation: "Three ways to play with conventions.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "manipulating-conventions.exam-tap",
          question: "Tap the phrase that subverts a fairy-tale convention.",
          text: "Once upon a time, [the princess rode out to rescue the prince].",
          explanation: "The usual roles are reversed.",
        },
        {
          format: "writing",
          kind: "written",
          id: "manipulating-conventions.exam-write",
          question: "Write the opening (5–6 lines) of a story told in the form of a set of instructions, a list or a recipe. [5]",
          modelAnswer: "Uses the conventions of the chosen form (numbered steps, list items or ingredients).\nTells or hints at a story through the form.\nThe clash between form and content creates an effect (humour, tension or emotion).\nShows clear control of the form.\nThe writing is accurate and engaging."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Convention", meaning: "An expected feature of a genre or form." },
        { term: "Subvert", meaning: "Use a convention in a way that overturns expectations." },
      ],
      points: [
        "Subvert, blend or break conventions.",
        "Know the rules before bending them.",
        "Have a purpose: humour, contrast, comment, emotion.",
        "In exams, stay within the required form.",
      ],
      mistakes: ["Don't abandon the task's form in the name of creativity."],
      examTips: ["A clever twist on a familiar form can make composition writing memorable."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "manipulating-conventions.p-subvert",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A fairy tale where the princess rescues the prince:",
      "options": [
        {
          "text": "follows every convention",
          "feedback": "It reverses one."
        },
        {
          "text": "is a news report",
          "feedback": "No."
        },
        {
          "text": "subverts a convention",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "has no characters",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "manipulating-conventions.p-task",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Asked to write a speech, a student writes a sonnet instead. What's the problem?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "It doesn't meet the task."
        },
        {
          "text": "Speeches can't be creative",
          "feedback": "They can."
        },
        {
          "text": "Sonnets are too short",
          "feedback": "Not the point."
        },
        {
          "text": "Creativity must work within the required form",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "manipulating-conventions.p-tap-blend",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that shows two forms are blended.",
      "text": "Grief: [Step 1: set the table for two].",
      "explanation": "Instructions are borrowed for an emotional subject.",
      "form": "tap"
    },
    {
      "id": "manipulating-conventions.p-sort-conv",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Subvert, blend or break?",
      "columns": [
        "Subvert",
        "Blend",
        "Break"
      ],
      "rows": [
        {
          "label": "The detective is the culprit",
          "answer": [
            0
          ]
        },
        {
          "label": "A breakup told as a weather forecast",
          "answer": [
            1
          ]
        },
        {
          "label": "A sonnet with thirteen lines",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Playing with conventions.",
      "form": "table"
    },
    {
      "id": "manipulating-conventions.p-short-purpose",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two purposes for blending forms (e.g. a story told as a recipe). [2]",
      "modelAnswer": "To create humour through the unexpected form.\nTo create contrast or emotion, e.g. a cold form for a painful subject.",
      "form": "short"
    },
    {
      "id": "manipulating-conventions.p-st-form",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the opening.\n\"Ingredients: one new school, two hundred strangers, a pinch of courage. Method: Step 1. Walk in. Step 2. Don't run out.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "manipulating-conventions.p-st-form-1",
          "question": "What has the writer done?",
          "options": [
            {
              "text": "Blended a recipe form with a personal story",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Written a news report",
              "feedback": "No."
            },
            {
              "text": "Written a real recipe",
              "feedback": "It's about school."
            },
            {
              "text": "Broken every rule randomly",
              "feedback": "It's controlled."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "manipulating-conventions.p-st-form-2",
          "question": "Tap the ingredient that reveals the writer's feeling.",
          "text": "two hundred strangers, a pinch of [courage]",
          "explanation": "Courage hints at nerves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "manipulating-conventions.p-st-form-3",
          "question": "What effect does the recipe form create? [2]",
          "modelAnswer": "The practical form creates humour and lightness.\nIt also contrasts with the nervousness underneath, making the feeling relatable.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
