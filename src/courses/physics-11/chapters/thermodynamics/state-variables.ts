import type { Topic } from "../../schema";
import { ar } from "../shared";

export const stateVariables: Topic = {
  id: "state-variables",
  title: "State variables and quasi-static processes",
  summary: "Cut a room's air in half with a curtain. Which numbers halve, and which stay the same?",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["Imagine drawing a thin curtain through the middle of a still room, splitting its air into two equal halves."],
      question: {
        kind: "mcq",
        id: "state-variables.curtain",
        question: "Which of these is the same in each half as in the whole room?",
        options: [
          { text: "Temperature", correct: true, feedback: "Yes. Each half is still at the same temperature. Volume, mass and internal energy all halve." },
          { text: "Volume", feedback: "Each half has half the volume." },
          { text: "Internal energy", feedback: "Half the molecules, half the internal energy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Some properties are the same in every part of the air, like its temperature and pressure. Others add up over the parts, like its volume and mass.",
      ],
    },
    {
      type: "name-it",
      term: "State variables",
      statement:
        "Macroscopic quantities that describe an equilibrium state: $P$, $V$, $T$, $U$, mass. **Extensive** variables scale with the size of the system ($V$, $U$, mass); **intensive** ones don't ($P$, $T$, density). The relation between them is the **equation of state**, e.g. $PV = \\mu RT$ for an ideal gas.",
    },
    {
      type: "trap",
      messages: ["In $\\Delta Q = \\Delta U + P\\Delta V$, $P$ is intensive and $\\Delta V$ extensive."],
      question: {
        kind: "mcq",
        id: "state-variables.product",
        question: "What kind of quantity is $P\\Delta V$?",
        options: [
          { text: "Extensive", correct: true, feedback: "Yes. Intensive × extensive is extensive, matching $\\Delta Q$ and $\\Delta U$: a useful check that an equation makes sense." },
          { text: "Intensive", feedback: "Double the system and $\\Delta V$ doubles while $P$ stays the same, so $P\\Delta V$ doubles: extensive." },
          { text: "Neither", feedback: "It scales with the system's size, so it's extensive." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "State variables only describe **equilibrium** states. A gas rushing into a vacuum has no single pressure or temperature while it's rushing.",
        "So to follow a gas through a process with $P$, $V$ and $T$ at every step, we imagine changing things infinitely slowly, so the gas is always in equilibrium. That's a **quasi-static** process.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "state-variables.quasi",
        question: "Which is closest to a quasi-static process?",
        options: [
          { text: "Removing grains of sand one by one from a piston so the gas expands very slowly", correct: true, feedback: "Yes. Each tiny step leaves the gas almost exactly in equilibrium." },
          { text: "Bursting a balloon", feedback: "Far too fast: the gas is wildly out of equilibrium." },
          { text: "Igniting petrol vapour in an engine cylinder", feedback: "An explosion: pressure and temperature are not uniform." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "state-variables.explain-free",
      prompt: "Why can't a gas undergoing free expansion into a vacuum be shown as a curve on a PV diagram?",
      modelAnswer:
        "A point on a PV diagram represents an equilibrium state with a single pressure and volume. During free expansion the gas rushes out and is not in equilibrium: its pressure and temperature vary from place to place and moment to moment. So the intermediate states have no single $P$ or $V$, and only the start and end states can be plotted.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "state-variables.exam-classify",
          question: "Classify as extensive or intensive: volume, pressure, internal energy, density.",
          modelAnswer: "Extensive: volume, internal energy. Intensive: pressure, density.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "state-variables.exam-ar-equation",
          question:
            "**Assertion (A):** For a fixed amount of an ideal gas, only two of $P$, $V$, $T$ are independent.\n**Reason (R):** They are linked by the equation of state $PV = \\mu RT$.",
          options: ar(0, [
            "Correct. Choose any two; the equation fixes the third.",
            "R is why only two are free, so it does explain A.",
            "R is true: the ideal gas equation of state.",
            "A is true: e.g. P and V determine T.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "state-variables.exam-quasi",
          question: "What is a quasi-static process? Why is it an idealisation?",
          modelAnswer:
            "A process carried out so slowly that the system stays in equilibrium (thermal and mechanical) with its surroundings at every stage, with only infinitesimal differences in pressure and temperature.\nIt's an idealisation because real processes take finite time and involve finite differences, so they're never perfectly in equilibrium.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "state-variables.exam-isotherm",
          question: "What name is given to the PV curve of a fixed amount of gas at constant temperature?",
          options: [
            { text: "An isotherm", correct: true, feedback: "Yes. For an ideal gas it's a hyperbola, $PV$ = constant." },
            { text: "An adiabat", feedback: "That's a curve with no heat exchange, steeper than an isotherm." },
            { text: "An isobar", feedback: "An isobar is at constant pressure: a horizontal line on a PV diagram." },
            { text: "An isochore", feedback: "That's at constant volume: a vertical line." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "State variables", meaning: "Macroscopic quantities ($P$, $V$, $T$, $U$, mass) describing an equilibrium state." },
        { term: "Quasi-static process", meaning: "Infinitely slow process, so the system is always in equilibrium." },
      ],
      points: [
        "Extensive: $V$, $U$, mass (scale with size). Intensive: $P$, $T$, density.",
        "Equation of state links the variables: $PV = \\mu RT$.",
        "Free expansion and explosions are not equilibrium processes and can't be drawn on a PV diagram.",
      ],
      mistakes: [
        "Don't call pressure or temperature extensive.",
        "Don't draw a free expansion as a PV curve.",
      ],
      examTips: [
        "Test by halving the system: what halves is extensive.",
        "Both sides of a physics equation must be of the same kind (both extensive).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "state-variables.p-extensive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which of these is an extensive variable?",
      "options": [
        {
          "text": "Volume",
          "correct": true,
          "feedback": "It doubles if you double the size of the system."
        },
        {
          "text": "Density",
          "feedback": "Density is intensive: mass and volume both double."
        },
        {
          "text": "Temperature",
          "feedback": "Temperature doesn't change if you join two identical systems; it is intensive."
        },
        {
          "text": "Pressure",
          "feedback": "Pressure is intensive."
        }
      ]
    },
    {
      "id": "state-variables.p-variables",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are thermodynamic state variables? What is an equation of state? Distinguish between intensive and extensive variables, with examples.",
      "modelAnswer": "State variables, such as pressure, volume and temperature, describe the state of a system in equilibrium, whatever its history.\nAn equation of state links the state variables; for an ideal gas it is $PV = \\mu RT$.\nIntensive variables, like pressure and temperature, do not depend on the size of the system, while extensive variables, like volume, mass and internal energy, are proportional to it."
    },
    {
      "id": "state-variables.p-ar-intensive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Temperature is an intensive variable.\n**Reason (R):** Temperature doubles when two identical systems are joined.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: temperature stays the same."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
