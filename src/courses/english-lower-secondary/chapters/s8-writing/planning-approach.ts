import type { Topic } from "../../schema";

export const planningApproach: Topic = {
  id: "planning-approach",
  title: "Choosing a planning approach",
  summary: "Planning that fits the task and the time: quick exam plans versus extended plans, planning backwards from an ending, planning for effect (where the climax, the strongest point or the twist goes), and adapting a plan while writing.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student always plans with a spider diagram, whether writing a story, a speech or a report, and their stories often have no clear ending."],
      question: {
        kind: "mcq",
        id: "planning-approach.hook",
        question: "What would help their stories?",
        options: [
          { text: "A plan that shows sequence and shape, such as planning backwards from the ending", correct: true, feedback: "Yes. Spider diagrams gather ideas but don't show order; stories need shape." },
          { text: "A bigger spider diagram", feedback: "More ideas won't create an ending." },
          { text: "No plan at all", feedback: "That usually makes endings worse." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Match the method to the task:** narratives need sequence and a turning point (story arc, or plan backwards from the ending); arguments need order of points and a counter-argument (numbered plan); descriptions need a structure of focus (zoom in, move through time or space).",
        "**Plan backwards:** decide your ending or final line first, then plan the steps that lead there. Endings become satisfying because they're set up.",
      ],
    },
    {
      type: "name-it",
      term: "Strategic planning",
      statement: "Strategic planning means choosing a planning method that fits the form and the time available, planning for effect (where the climax, strongest point or reveal goes), and planning backwards from the ending when the ending matters. A plan is a guide that can be adapted as you write.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "planning-approach.descriptive",
        question: "Which plan suits a descriptive piece about a city waking up?",
        options: [
          { text: "Structure by time: 5 a.m. silence → 6 a.m. first sounds → 8 a.m. rush hour", correct: true, feedback: "Yes. A clear structure of focus gives description shape." },
          { text: "For and against table", feedback: "That's for argument." },
          { text: "A list of characters", feedback: "Description doesn't need a cast." },
          { text: "No structure: just adjectives", feedback: "Description still needs shape." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Under time pressure:** 5 minutes for a 45-minute task: key words for an opening, one line per paragraph, the ending.",
        "**Extended tasks:** draft, get feedback, revise the plan. Your plan can include notes on techniques: *P3: short sentences; reveal the letter.*",
      ],
    },
    {
      type: "trap",
      messages: ["Halfway through, a student thinks of a much better twist that doesn't fit their plan, so they ignore it."],
      question: {
        kind: "mcq",
        id: "planning-approach.adapt",
        question: "What's a better approach?",
        options: [
          { text: "Quickly adjust the remaining plan to use the better idea, if there's time to set it up", correct: true, feedback: "Yes. Plans are tools, not rules." },
          { text: "Always ignore new ideas", feedback: "A better idea can improve the piece." },
          { text: "Start again from scratch", feedback: "Usually there isn't time." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan backwards for a story titled \"The Key\" whose last line is: \"It opened the door she had been afraid of all her life.\"",
      steps: [
        "Ending: she finally faces a feared place or memory.",
        "Climax: she finds the key; does she dare use it?",
        "Earlier: establish the fear (a locked room in Grandma's house), then the discovery.",
      ],
      answer: "1. Opening: the locked room at Grandma's that she always avoided. 2. Grandma's death; clearing the house. 3. Finding the key in an old coat. 4. Standing at the door, hesitating. 5. Final line.",
    },
    {
      type: "explain-it",
      id: "planning-approach.teach",
      prompt: "Teach it: how do you choose a good planning approach for a writing task?",
      modelAnswer:
        "Consider the form and the time available. Narratives need a plan that shows sequence and a turning point, and planning backwards from the ending helps make it satisfying. Arguments need an ordered list of points with a counter-argument, and descriptions need a structure of focus, such as moving through time. Plan where the strongest moment goes, keep exam plans brief, and adapt the plan if a better idea arrives.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "planning-approach.exam-sort",
          question: "Which plan structure suits each task?",
          columns: ["Plan backwards from the ending", "Numbered argument plan", "Structure by time or space"],
          rows: [
            { label: "A story with a twist", answer: [0] },
            { label: "A description of a beach from dawn to dusk", answer: [2] },
            { label: "A speech for or against school uniform", answer: [1] },
          ],
          explanation: "Match the plan to the form.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "planning-approach.exam-tap",
          question: "Tap the part of the plan that sets up the ending.",
          text: "1. A girl finds an old compass. 2. [It always points to the same house]. 3. She follows it. 4. The house is her mother's childhood home.",
          explanation: "Point 2 sets up the reveal in point 4.",
        },
        {
          format: "writing",
          kind: "written",
          id: "planning-approach.exam-write",
          question: "Write a five-point plan, planned backwards from this last line: \"And that was the last time anyone saw the lighthouse keeper.\" [4]",
          modelAnswer: "Has five clear points in order.\nThe ending is set up by earlier points (mystery or foreshadowing).\nIncludes a turning point or climax.\nUses key words rather than full sentences.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Planning backwards", meaning: "Deciding the ending first and planning the steps that lead to it." }],
      points: [
        "Narrative: story arc or plan backwards.",
        "Argument: numbered points + counter-argument.",
        "Description: structure by time or space.",
        "Plan where the strongest moment goes.",
        "Adapt the plan if a better idea arrives.",
      ],
      mistakes: ["Don't use one planning method for every task."],
      examTips: ["Twists and endings work best when planned first."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "planning-approach.p-backwards",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does planning backwards mean?",
      "options": [
        {
          "text": "Starting with the title only",
          "feedback": "No."
        },
        {
          "text": "Deciding the ending first, then planning the steps to it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Not planning",
          "feedback": "No."
        },
        {
          "text": "Writing the story backwards",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "planning-approach.p-description",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which plan suits a description of a market from dawn to dusk?",
      "options": [
        {
          "text": "For-and-against table",
          "feedback": "That's for argument."
        },
        {
          "text": "A structure that moves through time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A list of characters",
          "feedback": "No."
        },
        {
          "text": "No plan",
          "feedback": "Description needs shape."
        }
      ]
    },
    {
      "id": "planning-approach.p-short-match",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might a spider diagram be a poor plan for a story? [2]",
      "modelAnswer": "It gathers ideas but doesn't show their order or sequence.\nStories need a shape with a turning point and ending, so a story arc or backwards plan suits better.",
      "form": "short"
    },
    {
      "id": "planning-approach.p-short-adapt-plan",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Halfway through writing, you think of a better twist. Explain how to decide whether to use it and how to adjust your plan. [3]",
      "modelAnswer": "Check whether there's enough time and space to set up the twist properly.\nCheck it fits the characters and story so far, or can be foreshadowed with a small change.\nIf so, quickly rewrite the remaining plan points to build towards it; if not, keep the original.",
      "form": "short"
    },
    {
      "id": "planning-approach.p-st-plan",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the student's story plan.\n\"1. Boy finds a map. 2. He goes on holiday. 3. He eats lunch. 4. He goes home.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "planning-approach.p-st-plan-1",
          "question": "What is the main weakness?",
          "options": [
            {
              "text": "It's too exciting",
              "feedback": "The opposite."
            },
            {
              "text": "It has too many points",
              "feedback": "The problem is shape."
            },
            {
              "text": "It uses numbers",
              "feedback": "Numbering is fine."
            },
            {
              "text": "There's no turning point or climax, and the map leads nowhere",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "planning-approach.p-st-plan-2",
          "question": "Tap the detail that could become a motif or set up an ending.",
          "text": "1. Boy finds a [map].",
          "explanation": "The map could lead to a climax and return at the end.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "planning-approach.p-st-plan-3",
          "question": "Rewrite points 3 and 4 so the plan builds to a climax and links back to the map. [2]",
          "modelAnswer": "Point 3 builds tension linked to the map (e.g. following it to a hidden place).\nPoint 4 is a climax or ending that pays off the map (e.g. discovering what it leads to).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
