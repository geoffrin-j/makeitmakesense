import type { Topic } from "../../schema";

export const complexIdeas: Topic = {
  id: "complex-ideas",
  title: "Expressing complex ideas",
  summary: "Explaining difficult ideas clearly in speech: breaking them into steps, analogies and examples, defining terms, checking understanding, and using precise vocabulary and qualifiers to express nuanced opinions.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Explaining how the internet sends data, one student says: \"It's like posting a long letter in many small envelopes. Each takes its own route, and they're put back in order when they arrive.\""],
      question: {
        kind: "mcq",
        id: "complex-ideas.hook",
        question: "Why does this explanation work?",
        options: [
          { text: "It uses an analogy with something familiar to make an abstract process easy to picture", correct: true, feedback: "Yes. Analogies bridge from the known to the unknown." },
          { text: "It uses lots of technical terms", feedback: "It uses almost none." },
          { text: "It's very long", feedback: "It's short and clear." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Break it down:** split a complex idea into steps or parts, and give them in order.",
        "**Analogies and examples:** compare to something familiar (*an immune system is like a security team*), then give a real example.",
        "**Define key terms** the first time you use them, briefly: *Photosynthesis, the way plants make food from sunlight, …*",
      ],
    },
    {
      type: "name-it",
      term: "Explaining complex ideas",
      statement: "To express a complex idea clearly, break it into steps, define key terms, use an analogy and an example, check the listener's understanding, and choose precise vocabulary. For nuanced opinions, use qualifiers (partly, in some cases) and distinctions (on one level… but on another…).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "complex-ideas.nuance",
        question: "Which statement expresses a nuanced opinion?",
        options: [
          { text: "\"Social media can connect people, but it can also make some feel more isolated, depending on how it's used.\"", correct: true, feedback: "Yes. It holds two sides and a condition." },
          { text: "\"Social media is evil.\"", feedback: "Absolute and simplistic." },
          { text: "\"Social media is perfect.\"", feedback: "Absolute in the other direction." },
          { text: "\"I don't know.\"", feedback: "No view expressed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Check understanding:** watch faces; ask *Does that make sense?* or *Shall I give another example?*; rephrase if needed.",
        "**Nuance phrases:** *to some extent*, *it depends on*, *on one level… but on another*, *the evidence suggests*, *arguably*.",
      ],
    },
    {
      type: "trap",
      messages: ["A student explains climate change to younger pupils using terms like \"anthropogenic forcing\" without defining them."],
      question: {
        kind: "mcq",
        id: "complex-ideas.jargon",
        question: "What's the problem?",
        options: [
          { text: "Undefined jargon loses the audience: use plain words, define terms and add an analogy", correct: true, feedback: "Yes. Precision means being exact and understood." },
          { text: "It's too simple", feedback: "The opposite." },
          { text: "Nothing: technical words impress", feedback: "Only if the audience understands them." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain *inflation* to a classmate in three spoken sentences.",
      steps: [
        "Plain definition: prices rising over time.",
        "Analogy or example: what a snack cost before vs now.",
        "Effect: the same money buys less.",
      ],
      answer: "\"Inflation means prices going up over time. A snack that cost one coin a few years ago might cost two now. So the same money buys you less than it used to.\"",
    },
    {
      type: "explain-it",
      id: "complex-ideas.teach",
      prompt: "Teach it: give advice on explaining a complex idea to an audience.",
      modelAnswer:
        "Break the idea into clear steps and give them in order. Define any key terms briefly the first time you use them, and use an analogy with something familiar plus a concrete example. Watch your audience and check they understand, rephrasing if needed. When giving a view on a complex issue, use qualifiers and show more than one side.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "complex-ideas.exam-sort",
          question: "Which technique is used?",
          columns: ["Analogy", "Definition", "Qualifier"],
          rows: [
            { label: "\"A virus is a bit like a pirate taking over a ship.\"", answer: [0] },
            { label: "\"Erosion, the wearing away of rock, …\"", answer: [1] },
            { label: "\"To some extent, the plan worked.\"", answer: [2] },
          ],
          explanation: "Tools for clear, nuanced speech.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "complex-ideas.exam-tap",
          question: "Tap the phrase that makes the opinion nuanced.",
          text: "Homework helps learning, [depending on] how much is set.",
          explanation: "Depending on adds a condition.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "complex-ideas.exam-short",
          question: "Explain how gravity works to a seven-year-old in two spoken sentences, using an example. [2]",
          modelAnswer: "Uses simple words to say gravity pulls things towards the Earth.\nGives a familiar example, e.g. a ball always falling back down when you throw it up.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Analogy", meaning: "A comparison with something familiar to explain something unfamiliar." },
        { term: "Nuance", meaning: "Subtle distinctions that avoid oversimplifying." },
      ],
      points: [
        "Break into steps; define terms; analogy + example.",
        "Check understanding and rephrase.",
        "Nuance: to some extent, depending on, arguably, on one level… but….",
      ],
      mistakes: ["Don't use undefined jargon.", "Don't flatten complex issues into absolutes."],
      examTips: ["The IGCSE speaking test rewards developing and explaining ideas clearly."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-ideas.p-analogy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The heart is like a pump.\" What technique is this?",
      "options": [
        {
          "text": "A definition",
          "feedback": "It compares rather than defines."
        },
        {
          "text": "A qualifier",
          "feedback": "No."
        },
        {
          "text": "A recap",
          "feedback": "No."
        },
        {
          "text": "An analogy",
          "correct": true,
          "feedback": "Yes. It compares something unfamiliar to something familiar."
        }
      ]
    },
    {
      "id": "complex-ideas.p-nuance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which statement is most nuanced?",
      "options": [
        {
          "text": "\"Screen time can help learning, though too much may harm sleep, depending on the age.\"",
          "correct": true,
          "feedback": "Yes. Two sides and a condition."
        },
        {
          "text": "\"Screens exist.\"",
          "feedback": "No view."
        },
        {
          "text": "\"Screens are terrible.\"",
          "feedback": "Absolute."
        },
        {
          "text": "\"Screens are perfect.\"",
          "feedback": "Absolute."
        }
      ]
    },
    {
      "id": "complex-ideas.p-fix-qualify",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add *some* to make the claim less absolute: \"Students find maths difficult.\"",
      "fields": [
        {
          "answers": [
            "Some students find maths difficult."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A qualifier makes the claim fair.",
      "form": "fix"
    },
    {
      "id": "complex-ideas.p-fix-define",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a short definition between commas: \"Photosynthesis lets plants grow.\" (the way plants make food from sunlight)",
      "fields": [
        {
          "answers": [
            "Photosynthesis, the way plants make food from sunlight, lets plants grow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Define a term briefly the first time you use it.",
      "form": "fix"
    },
    {
      "id": "complex-ideas.p-short-explain",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what a battery does to an eight-year-old in two spoken sentences. [2]",
      "modelAnswer": "Uses simple words (e.g. a battery stores energy).\nGives a familiar analogy or example (e.g. like a lunchbox of energy for a torch).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
