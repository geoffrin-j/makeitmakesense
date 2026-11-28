import type { Topic } from "../../schema";

export const tracingViewpoints: Topic = {
  id: "tracing-viewpoints",
  title: "Tracing ideas and viewpoints",
  summary: "Following how a writer's argument and viewpoint develop through a text: the opening position, turning points and concessions, how evidence builds, shifts in tone, and where the writer ends up.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An article begins: \"I used to think zoos were cruel.\" It ends: \"Now I believe the best zoos may be some animals' last hope.\""],
      question: {
        kind: "mcq",
        id: "tracing-viewpoints.hook",
        question: "What does a reader need to trace?",
        options: [
          { text: "How and why the writer's view changes across the article", correct: true, feedback: "Yes. The journey of the argument is as important as the conclusion." },
          { text: "Only the final opinion", feedback: "The development matters." },
          { text: "Only the first sentence", feedback: "That's the starting point, not the whole argument." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Track the argument:** What's the opening position? What reasons and evidence are given, in what order? Where does the writer concede a point? Where does the tone shift (from doubtful to confident, from angry to hopeful)? Where do they end up?",
        "**Signposts** reveal turns: *however*, *at first*, *but then*, *what changed my mind*, *admittedly*.",
      ],
    },
    {
      type: "name-it",
      term: "Tracing an argument",
      statement: "Tracing an argument means following how a writer's ideas and viewpoint develop through a text: the opening position, how reasons and evidence build, concessions and turning points, shifts in tone, and the final position. Write about it as a journey, using the text's order.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "tracing-viewpoints.turn",
        question: "Which sentence most likely marks a turning point in an argument?",
        options: [
          { text: "But then I visited a conservation centre, and everything I believed was challenged.", correct: true, feedback: "Yes. But then signals a change in the writer's thinking." },
          { text: "Zoos have existed for centuries.", feedback: "Background, not a turn." },
          { text: "In conclusion, zoos are complicated.", feedback: "That's the end, not the turn." },
          { text: "Lions are large cats.", feedback: "A fact." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Write it as a journey:** *At first, the writer… Then, after describing…, the tone shifts to… By the end, the writer…*",
        "**Comment on method:** why does the writer use a personal story at the turning point? (It makes the change believable and invites readers to change too.)",
      ],
    },
    {
      type: "trap",
      messages: ["Asked how the writer's views develop, a student describes only the conclusion."],
      question: {
        kind: "mcq",
        id: "tracing-viewpoints.end-only",
        question: "What's missing?",
        options: [
          { text: "The development: the starting position, the turning point and how the view changes", correct: true, feedback: "Yes. \"Develop\" means show the journey." },
          { text: "More about the conclusion", feedback: "The conclusion is only one stage." },
          { text: "Nothing", feedback: "The question asks how the views develop." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Trace the viewpoint: an article opens angrily about a new phone ban, admits halfway that lunchtimes have become livelier, and ends calling for a compromise.",
      steps: [
        "Start: angry opposition to the ban.",
        "Turning point: a concession that the ban has had a benefit; the tone softens.",
        "End: a balanced, reasonable position (compromise).",
      ],
      answer: "The writer begins in angry opposition to the ban, but halfway through concedes that lunchtimes have become livelier, and the tone softens. By the end, they have moved to a balanced position, calling for a compromise, which makes them seem fair-minded and more persuasive.",
    },
    {
      type: "explain-it",
      id: "tracing-viewpoints.teach",
      prompt: "Teach it: how do you write about how a writer's viewpoint develops through a text?",
      modelAnswer:
        "Follow the text in order: identify the writer's opening position, then how reasons and evidence build, where they concede or reach a turning point, and how the tone shifts. Finish with their final position. Write about it as a journey with words like 'at first', 'then' and 'by the end', and comment on why the writer develops the argument this way.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "tracing-viewpoints.exam-sort",
          question: "Which stage of the argument is each sentence?",
          columns: ["Opening position", "Turning point", "Final position"],
          rows: [
            { label: "\"I was sure the new bypass would ruin our town.\"", answer: [0] },
            { label: "\"Then I saw the high street without the lorries.\"", answer: [1] },
            { label: "\"Perhaps the bypass has given our town back to its people.\"", answer: [2] },
          ],
          explanation: "Trace the journey.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "tracing-viewpoints.exam-tap",
          question: "Tap the phrase that signals the writer is changing their mind.",
          text: "I hated the idea. [What changed my mind] was a single conversation.",
          explanation: "It signals a turning point.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "tracing-viewpoints.exam-short",
          question: "Why might a writer describe changing their own mind in a persuasive article? [2]",
          modelAnswer: "It makes the writer seem open-minded and fair, so readers trust them.\nReaders who hold the writer's original view may be more willing to change their minds too.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Turning point", meaning: "The moment where a writer's argument or view shifts." }],
      points: [
        "Trace: opening position → evidence → concession/turn → tone shift → final position.",
        "Signposts: however, at first, but then, admittedly.",
        "Write it as a journey: at first… then… by the end….",
        "Comment on why the writer develops it this way.",
      ],
      mistakes: ["Don't describe only the conclusion."],
      examTips: ["IGCSE reading questions often ask how a writer's views or feelings change."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "tracing-viewpoints.p-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase most clearly signals a turning point in an argument?",
      "options": [
        {
          "text": "\"But then I visited the farm myself.\"",
          "correct": true,
          "feedback": "Yes. But then signals a change."
        },
        {
          "text": "\"Firstly…\"",
          "feedback": "That's the start of a sequence."
        },
        {
          "text": "\"Farms are in the countryside.\"",
          "feedback": "Background."
        },
        {
          "text": "\"In conclusion…\"",
          "feedback": "That's the end."
        }
      ]
    },
    {
      "id": "tracing-viewpoints.p-why-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why might a writer describe changing their own mind?",
      "options": [
        {
          "text": "To confuse readers",
          "feedback": "No."
        },
        {
          "text": "It makes them seem fair and invites readers who hold the old view to change too",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because they forgot their view",
          "feedback": "It's deliberate."
        },
        {
          "text": "To make the article shorter",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "tracing-viewpoints.p-tap-change",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that shows the writer's view changed.",
      "text": "I was against the plan. [What changed my mind] was the evidence.",
      "explanation": "It signals the turning point.",
      "form": "tap"
    },
    {
      "id": "tracing-viewpoints.p-sort-stage",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which stage of the argument?",
      "columns": [
        "Opening position",
        "Turning point",
        "Final position"
      ],
      "rows": [
        {
          "label": "\"I thought zoos were cruel.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Then I met a keeper who had saved a species.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Good zoos may be some animals' last hope.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Trace the journey.",
      "form": "table"
    },
    {
      "id": "tracing-viewpoints.p-short-trace",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "An article opens angrily against a curfew, concedes it reduced crime, and ends calling for a compromise. Trace the viewpoint in two sentences. [2]",
      "modelAnswer": "At first the writer strongly opposes the curfew.\nAfter conceding a benefit, they move to a more balanced position, calling for compromise.",
      "form": "short"
    },
    {
      "id": "tracing-viewpoints.p-write-turn",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short opinion piece (5–6 sentences) in which your view changes, with a clear turning point. [5]",
      "modelAnswer": "States a clear opening position.\nGives a reason for that position.\nIncludes a clear turning point, signalled by a phrase.\nEnds with a new or modified position.\nThe change is believable and well organised.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
