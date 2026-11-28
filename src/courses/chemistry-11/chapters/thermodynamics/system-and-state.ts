import type { Topic } from "../../schema";
import { ar } from "../shared";

export const systemAndState: Topic = {
  id: "system-and-state",
  title: "System, surroundings and state",
  summary: "Chai in an open pan, a pressure cooker and a thermos: three very different boundaries.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "You're boiling chai in an open pan. Steam is curling up from it.",
        "Think of the chai as the thing you're studying, and the pan's rim as its edge.",
      ],
      question: {
        kind: "mcq",
        id: "system-and-state.open-pan",
        question: "What crosses that edge while the chai boils?",
        options: [
          {
            text: "Only heat, from the flame",
            feedback: "Heat does come in. But look at the steam: that's water molecules leaving. Matter is crossing too.",
          },
          {
            text: "Heat and matter (steam)",
            correct: true,
            feedback: "Yes. Heat flows in, and water escapes as steam.",
          },
          { text: "Nothing crosses", feedback: "The chai gets hotter and the level drops. Both heat and matter are crossing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In thermodynamics, the part you study is the **system**. Everything else is the **surroundings**.",
        "The wall or edge between them is the **boundary**. It can be real, like the walls of a flask, or imaginary.",
        "What can cross the boundary decides what kind of system you have.",
      ],
    },
    {
      type: "predict",
      messages: ["Now the pressure cooker on the stove, lid locked, before the first whistle."],
      question: {
        kind: "mcq",
        id: "system-and-state.cooker",
        question: "What crosses its boundary?",
        options: [
          {
            text: "Heat, but no matter",
            correct: true,
            feedback: "Right. The flame heats it, but the sealed lid keeps the steam in (until it whistles).",
          },
          { text: "Heat and matter", feedback: "Before the whistle, the lid is sealed. No steam gets out." },
          {
            text: "Neither",
            feedback: "The metal conducts heat in from the flame, so energy is definitely crossing.",
          },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Three kinds of boundary, three kinds of system.",
      term: "Types of system",
      statement:
        "**Open:** both matter and energy can be exchanged with the surroundings.\n**Closed:** energy can be exchanged, but not matter.\n**Isolated:** neither matter nor energy is exchanged.",
    },
    {
      type: "visual",
      visual: "system-types",
      caption: "A beaker of hot water is open, a stoppered flask is closed, and an ideal thermos flask is isolated.",
    },
    {
      type: "chat",
      messages: [
        "To describe a system, you give its **state**: pressure, volume, temperature and amount. These are **state variables**.",
        "Some quantities depend only on the state you're in, not on how you got there. Those are **state functions**.",
        "Climbing a hill: your gain in height is the same by the steps or the winding road. The distance you walk is not.",
      ],
    },
    {
      type: "trap",
      messages: ["So height is like a state function, and distance walked is not."],
      question: {
        kind: "mcq",
        id: "system-and-state.not-state-function",
        question: "Which of these is NOT a state function?",
        options: [
          { text: "Internal energy, $U$", feedback: "$U$ depends only on the state. It's a state function." },
          { text: "Temperature, $T$", feedback: "Temperature is part of the state itself, so it's a state function." },
          {
            text: "Work, $w$",
            correct: true,
            feedback: "Yes. The work done depends on the path taken, like the distance walked up the hill.",
          },
          { text: "Enthalpy, $H$", feedback: "$H$ is built from state functions ($U$, $p$, $V$), so it's one too." },
        ],
      },
      after: [
        "Heat $q$ is also a path function. You'll see in the next topic that $q + w$ together behave like a state function.",
      ],
    },
    {
      type: "explain-it",
      id: "system-and-state.explain-thermos",
      prompt: "Explain why hot tea in a well-sealed thermos flask is (nearly) an isolated system, but hot tea in a steel tumbler with a lid is a closed system.",
      modelAnswer:
        "The thermos has a vacuum and insulated walls, so almost no heat passes through, and the sealed lid stops vapour leaving. Neither energy nor matter crosses, so it's isolated. The steel tumbler's lid stops vapour escaping, but steel conducts heat, so the tea cools. Energy crosses but matter doesn't, so it's closed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "short-answer",
          kind: "written",
          id: "system-and-state.exam-state-function",
          question: "What is a state function? Give two examples of state functions and one quantity that is not a state function.",
          modelAnswer: "A state function is a property whose value depends only on the present state of the system, not on the path by which that state was reached.\nExamples: internal energy (U), enthalpy (H), pressure, volume, temperature.\nHeat (q) and work (w) are not state functions: their values depend on the path followed.",
        },
        {
          format: "1-mark",
          kind: "written",
          id: "system-and-state.exam-examples",
          question: "Give one example each of an open, a closed and an isolated system.",
          modelAnswer:
            "Open: water boiling in an open beaker. Closed: water in a sealed steel container being heated. Isolated: hot coffee in an ideal (perfectly insulated, sealed) thermos flask.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "system-and-state.exam-ar-work",
          question:
            "**Assertion (A):** Work is not a state function.\n**Reason (R):** The work done between two states depends on the path followed.",
          options: ar(0, [
            "Correct. Path dependence is exactly what stops work being a state function.",
            "R is the explanation: a state function can't depend on the path.",
            "R is true. The same start and end can involve different amounts of work.",
            "A is true. Work depends on how the change happens.",
          ]),
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "system-and-state.exam-pair",
          question: "Which pair contains only state functions?",
          options: [
            { text: "$q$ and $w$", feedback: "Both heat and work depend on the path." },
            { text: "$U$ and $H$", correct: true, feedback: "Yes. Internal energy and enthalpy depend only on the state." },
            { text: "$q + w$ and $w$", feedback: "$q + w$ equals $\\Delta U$, a state function, but $w$ alone is not." },
            { text: "$w$ and $H$", feedback: "$H$ is a state function; $w$ is not." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "System", meaning: "The part of the universe chosen for study." },
        { term: "Surroundings", meaning: "Everything in the universe other than the system." },
        { term: "Open system", meaning: "Exchanges both matter and energy with the surroundings." },
        { term: "Closed system", meaning: "Exchanges energy but not matter with the surroundings." },
        { term: "Isolated system", meaning: "Exchanges neither matter nor energy with the surroundings." },
        {
          term: "State function",
          meaning: "A property whose value depends only on the state of the system, not on the path by which that state was reached.",
        },
      ],
      points: [
        "State variables: pressure, volume, temperature, amount ($p$, $V$, $T$, $n$).",
        "State functions: $U$, $H$, $S$, $G$, $p$, $V$, $T$.",
        "Path functions: heat $q$ and work $w$.",
        "$q + w = \\Delta U$, so their sum is path-independent even though each alone is not.",
      ],
      mistakes: [
        "Don't call heat or work state functions.",
        "Don't call a real thermos perfectly isolated.",
      ],
      examTips: [
        "Examples are commonly asked: open beaker (open), sealed vessel (closed), ideal thermos (isolated).",
        "\"Thermos flask\" answers should say **ideal** or **perfectly insulated**; real ones leak a little heat.",
        "If asked why work is not a state function, mention that it depends on the path between the same initial and final states.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "system-and-state.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A system that can exchange both energy and matter with its surroundings is",
      "options": [
        {
          "text": "an isolated system",
          "feedback": "An isolated system exchanges neither."
        },
        {
          "text": "an open system",
          "correct": true,
          "feedback": "Like an open beaker of hot water."
        },
        {
          "text": "a closed system",
          "feedback": "A closed system exchanges energy only."
        },
        {
          "text": "an adiabatic system",
          "feedback": "Adiabatic means no heat exchange."
        }
      ]
    },
    {
      "id": "system-and-state.p-state-fn",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a state function?",
      "options": [
        {
          "text": "Work",
          "feedback": "Work depends on the path."
        },
        {
          "text": "Internal energy",
          "correct": true,
          "feedback": "It depends only on the state, not the path."
        },
        {
          "text": "Heat",
          "feedback": "Heat depends on the path."
        },
        {
          "text": "Distance travelled",
          "feedback": "That depends on the path."
        }
      ]
    },
    {
      "id": "system-and-state.p-ar-flask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Hot tea in a closed thermos flask is close to an isolated system.\n**Reason (R):** An isolated system exchanges neither energy nor matter with its surroundings.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "system-and-state.p-types",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between open, closed and isolated systems, giving one example of each.",
      "modelAnswer": "An open system exchanges both energy and matter with its surroundings (an open beaker of water); a closed system exchanges energy but not matter (a sealed flask being heated).\nAn isolated system exchanges neither energy nor matter (hot tea in a perfectly insulated, closed flask)."
    },
  ],
  // practice-bank:end
};
