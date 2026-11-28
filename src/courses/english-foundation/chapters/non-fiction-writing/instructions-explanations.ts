import type { Topic } from "../../schema";

export const instructionsExplanations: Topic = {
  id: "instructions-explanations",
  title: "Instructions and explanations",
  summary: "Writing instructions a reader can actually follow (goal, materials, numbered steps, commands) and explanations that show how or why something happens.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Instructions for making tea: \"Do the tea. Then the water. Then the cup. Done.\""],
      question: {
        kind: "mcq",
        id: "instructions-explanations.hook",
        question: "What's wrong?",
        options: [
          { text: "The steps are vague and in the wrong order", correct: true, feedback: "Yes. Instructions must be precise and in the order you do them." },
          { text: "They're too long", feedback: "If anything, too short." },
          { text: "Nothing", feedback: "You couldn't follow them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Instructions and explanations",
      statement: "Instructions tell the reader how to do something: goal, materials, numbered steps with commands, in order. Explanations show how or why something happens, using cause-and-effect connectives and the present tense.",
    },
    {
      type: "chat",
      messages: [
        "**Instructions:** a title saying the goal (How to Make Mint Tea), a list of what you need, numbered steps that each start with a command verb (Boil, Pour, Leave), time connectives (first, next, after five minutes) and precise details (how much, how long).",
        "**Explanations:** a title (often a question: How Do Volcanoes Erupt?), an opening statement, steps in a logical order with cause-and-effect connectives (because, so, this causes, as a result), technical words explained, and present tense.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "instructions-explanations.step",
        question: "Which is the best instruction step?",
        options: [
          { text: "Pour 250 ml of boiling water over the leaves.", correct: true, feedback: "Yes. A command verb and precise detail." },
          { text: "Some water goes on the leaves at some point.", feedback: "Vague and passive." },
          { text: "I like pouring water.", feedback: "Personal and not an instruction." },
          { text: "Water.", feedback: "Not a step." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An explanation of rainbows: \"Rainbows happen. They are colourful. Then they go away.\""],
      question: {
        kind: "mcq",
        id: "instructions-explanations.explain",
        question: "What's missing?",
        options: [
          { text: "The how and why: cause and effect (sunlight is split by raindrops into colours)", correct: true, feedback: "Yes. An explanation must show the process, using connectives like because and so." },
          { text: "Command verbs", feedback: "Explanations don't instruct the reader." },
          { text: "A headline", feedback: "The main issue is no explanation of cause." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write instructions for washing your hands properly.",
      steps: [
        "Title (goal) and what you need: soap, water, a towel.",
        "Numbered steps with commands, in order, with details: wet, soap, rub for 20 seconds, rinse, dry.",
        "Add a tip if useful.",
      ],
      answer: "How to Wash Your Hands\nYou need: soap, warm water, a clean towel.\n1. Wet your hands under warm water.\n2. Apply soap.\n3. Rub your palms, backs of hands and between your fingers for 20 seconds.\n4. Rinse thoroughly.\n5. Dry your hands on a clean towel.",
    },
    {
      type: "explain-it",
      id: "instructions-explanations.teach",
      prompt: "Teach it: what is the difference between instructions and an explanation?",
      modelAnswer:
        "Instructions tell the reader how to do something, step by step, using command verbs, numbered steps in order and precise details, like a recipe. An explanation tells the reader how or why something happens, using cause-and-effect connectives (because, so, as a result) and the present tense, like how bees make honey; it doesn't tell the reader to do anything.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "instructions-explanations.exam-sort",
          question: "Instruction or explanation?",
          columns: ["Instruction", "Explanation"],
          rows: [
            { label: "Stir the mixture for two minutes.", answer: [0] },
            { label: "The mixture thickens because the flour absorbs the liquid.", answer: [1] },
            { label: "Preheat the oven to 180 °C.", answer: [0] },
            { label: "Ice floats because it is less dense than water.", answer: [1] },
          ],
          explanation: "Commands instruct; because-sentences explain.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "instructions-explanations.exam-fix",
          question: "Rewrite as a clear instruction starting with a command verb: \"The plant should be given some water.\"",
          fields: [{ answers: ["Water the plant.", "Give the plant some water.", "Water the plant every day.", "Give the plant water."], format: "sentence" }],
          explanation: "Start with the command verb: Water the plant.",
        },
        {
          format: "writing",
          kind: "written",
          id: "instructions-explanations.exam-write",
          question: "Write a short explanation (3–4 sentences) of why we have day and night. [4]",
          modelAnswer: "Opens with a clear statement of what is being explained.\nExplains that the Earth spins (rotates) on its axis.\nExplains that the side facing the Sun has day and the side facing away has night, using cause-and-effect connectives.\nUses the present tense and a clear, logical order.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Instructions", meaning: "How to do something: goal, materials, numbered command steps." },
        { term: "Explanation", meaning: "How or why something happens: cause and effect." },
      ],
      points: [
        "Instructions: title, \"You need\" list, numbered steps, command verbs, precise details, time connectives.",
        "Explanations: question title, cause-and-effect connectives, present tense, technical words explained.",
      ],
      mistakes: ["Don't give vague or out-of-order steps.", "Don't describe without explaining why."],
      examTips: ["Test instructions in your head: could someone follow them without asking you anything?"],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "instructions-explanations.p-command",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an instruction?",
      "options": [
        {
          "text": "Flour is white.",
          "feedback": "Fact."
        },
        {
          "text": "I like flour.",
          "feedback": "Opinion."
        },
        {
          "text": "Mix the flour and water.",
          "correct": true,
          "feedback": "Yes: a command."
        },
        {
          "text": "The flour mixes with the water.",
          "feedback": "Describes."
        }
      ]
    },
    {
      "id": "instructions-explanations.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence belongs in an explanation?",
      "options": [
        {
          "text": "Ice? Nice!",
          "feedback": "Not an explanation."
        },
        {
          "text": "Ice is fun.",
          "feedback": "Opinion."
        },
        {
          "text": "Put the ice in the glass.",
          "feedback": "Instruction."
        },
        {
          "text": "Ice floats because it is less dense than water.",
          "correct": true,
          "feedback": "Yes: cause and effect."
        }
      ]
    },
    {
      "id": "instructions-explanations.p-sort-type",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Instruction or explanation?",
      "columns": [
        "Instruction",
        "Explanation"
      ],
      "rows": [
        {
          "label": "Press the red button.",
          "answer": [
            0
          ]
        },
        {
          "label": "The light turns on because the circuit is complete.",
          "answer": [
            1
          ]
        },
        {
          "label": "Wait two minutes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Plants need light because they make food from it.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Command vs cause.",
      "form": "table"
    },
    {
      "id": "instructions-explanations.p-fix-command",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite as a command: \"The oven should be preheated.\"",
      "fields": [
        {
          "answers": [
            "Preheat the oven.",
            "Preheat the oven first."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Start with the command verb.",
      "form": "fix"
    },
    {
      "id": "instructions-explanations.p-write-instructions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write instructions (title, list, 4 numbered steps) for planting a seed. [3]",
      "modelAnswer": "Includes a title and a list of what you need.\nGives four numbered steps in the right order.\nEach step starts with a command verb and is precise.",
      "form": "writing"
    },
    {
      "id": "instructions-explanations.p-st-explain",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the explanation.\n\"Rainbows. They're colourful. They appear sometimes. Then they go.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "instructions-explanations.p-st-explain-1",
          "question": "What's missing?",
          "options": [
            {
              "text": "A dream ending",
              "feedback": "No."
            },
            {
              "text": "Dialogue",
              "feedback": "No."
            },
            {
              "text": "Commands",
              "feedback": "Explanations don't instruct."
            },
            {
              "text": "How and why rainbows form (cause and effect)",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "instructions-explanations.p-st-explain-2",
          "question": "Tap the word that should be replaced by a question title such as \"How Do Rainbows Form?\".",
          "text": "[Rainbows]. They're colourful.",
          "explanation": "A question title signals an explanation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "instructions-explanations.p-st-explain-3",
          "question": "Write a better explanation (2–3 sentences).",
          "modelAnswer": "Explains that sunlight passes through raindrops.\nExplains the light bends/splits into colours.\nUses cause-and-effect connectives and the present tense.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
