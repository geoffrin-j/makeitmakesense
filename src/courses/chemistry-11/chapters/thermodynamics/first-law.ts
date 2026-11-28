import type { Topic } from "../../schema";
import { ar } from "../shared";

export const firstLaw: Topic = {
  id: "first-law",
  title: "Internal energy and the first law",
  summary: "Rub your palms and they warm up, with no flame anywhere. Where did the energy come from?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "On a cold morning, you rub your palms together hard. In a few seconds they're warm.",
        "No flame, no hot water. Nothing hotter touched them.",
      ],
      question: {
        kind: "mcq",
        id: "first-law.palms",
        question: "How did your palms gain energy?",
        options: [
          {
            text: "Heat flowed into them from something hotter",
            feedback: "Heat flows only because of a temperature difference. Nothing hotter touched your palms here.",
          },
          {
            text: "You did work on them by rubbing",
            correct: true,
            feedback: "Yes. Mechanical work raised the energy stored in your palms.",
          },
          {
            text: "They didn't gain energy; it's just a feeling",
            feedback: "A thermometer would show a real temperature rise. They really did gain energy.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every system stores energy inside it: the motion of its particles, the attractions between them, the energy in its bonds.",
        "The total is called **internal energy**, $U$. We can't measure $U$ itself, only how much it changes: $\\Delta U$.",
        "There are just two ways to change it: **heat** ($q$), which flows because of a temperature difference, and **work** ($w$).",
      ],
    },
    {
      type: "predict",
      messages: [
        "Now the sign rule. NCERT counts energy from the system's point of view. You push the handle of a cycle pump down, squeezing the air inside. The surroundings (you) do work on the air.",
      ],
      question: {
        kind: "mcq",
        id: "first-law.sign",
        question: "Is $w$ positive or negative for the air?",
        options: [
          {
            text: "Positive",
            correct: true,
            feedback: "Yes. Work done **on** the system adds energy to it, so $w$ is positive.",
          },
          {
            text: "Negative",
            feedback: "You're doing the work, but the air is the system. It receives energy, so $w$ is positive for it.",
          },
        ],
      },
      after: [
        "The rule: anything that **adds** energy to the system is positive. Heat absorbed: $q > 0$. Work done on it: $w > 0$.",
        "Heat given out or work done **by** the system: negative.",
      ],
    },
    {
      type: "name-it",
      intro: "Put heat and work together and you get the most important rule in the chapter.",
      term: "First law of thermodynamics",
      statement:
        "Energy can neither be created nor destroyed; the energy of an isolated system is constant. The change in internal energy equals the heat added plus the work done on the system.",
      formula: "\\Delta U = q + w",
    },
    {
      type: "trap",
      messages: ["Try one. Watch the signs."],
      question: {
        kind: "mcq",
        id: "first-law.sign-trap",
        question: "A gas absorbs 300 J of heat and does 200 J of work on its surroundings. What is $\\Delta U$?",
        options: [
          {
            text: "+500 J",
            feedback: "The gas **did** work, so it lost that energy: $w = -200$ J. Then $\\Delta U = 300 + (-200)$.",
          },
          {
            text: "+100 J",
            correct: true,
            feedback: "Yes. $q = +300$ J (absorbed), $w = -200$ J (done by the gas). $\\Delta U = +100$ J.",
          },
          { text: "−100 J", feedback: "Heat absorbed is positive: $q = +300$ J. Only the work is negative." },
          { text: "+300 J", feedback: "The work done by the gas also changes its energy. Include $w = -200$ J." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two special cases come up again and again.",
        "**Adiabatic** process: no heat crosses ($q = 0$), so $\\Delta U = w_{ad}$.",
        "**Isolated** system: no heat and no work cross, so $\\Delta U = 0$.",
      ],
    },
    {
      type: "worked",
      problem: "You push a bicycle pump: 250 J of work is done on the air inside, and 100 J of heat escapes through the pump's walls. Find $\\Delta U$ for the air.",
      steps: [
        "Work done **on** the system adds energy: $w$ = +250 J.",
        "Heat **lost** by the system: $q$ = −100 J.",
        "$\\Delta U = q + w$ = −100 + 250 = +150 J.",
      ],
      answer: "$\\Delta U$ = +150 J: the air's internal energy rises, which is why the pump gets warm.",
    },
    {
      type: "explain-it",
      id: "first-law.explain-isolated",
      prompt: "Use the first law to explain why the internal energy of an isolated system cannot change.",
      modelAnswer:
        "In an isolated system, no heat and no work cross the boundary, so q = 0 and w = 0. By the first law, ΔU = q + w = 0. The energy can change form inside the system, but the total stays the same.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "first-law.exam-state",
          question: "State the first law of thermodynamics and write its mathematical form.",
          modelAnswer:
            "Energy can neither be created nor destroyed; the energy of an isolated system is constant. $\\Delta U = q + w$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "first-law.exam-ar-adiabatic",
          question:
            "**Assertion (A):** In an adiabatic process, $\\Delta U = w$.\n**Reason (R):** No heat is exchanged between the system and the surroundings in an adiabatic process.",
          options: ar(0, [
            "Correct. With $q = 0$, the first law gives $\\Delta U = w$.",
            "R is the explanation: put $q = 0$ into $\\Delta U = q + w$.",
            "R is true. That's the definition of adiabatic.",
            "A is true. It follows directly from $q = 0$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "first-law.exam-numerical",
          question: "1.0 kJ of heat is supplied to a system and 400 J of work is done on it. Find $\\Delta U$.",
          modelAnswer:
            "$q = +1000$ J (supplied), $w = +400$ J (done on the system).\n$\\Delta U = q + w = 1000 + 400 = +1400$ J = +1.4 kJ.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "first-law.exam-challenge",
          question: "In a process, a system absorbs 850 J of heat and does 350 J of work. The change in its internal energy is:",
          options: [
            { text: "+1200 J", feedback: "Work done **by** the system is negative: $w = -350$ J." },
            { text: "+500 J", correct: true, feedback: "Yes. $\\Delta U = 850 + (-350) = +500$ J." },
            { text: "−500 J", feedback: "Heat absorbed is positive, and it's bigger than the work done, so $\\Delta U$ is positive." },
            { text: "−1200 J", feedback: "Heat absorbed adds energy: $q = +850$ J." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Internal energy ($U$)",
          meaning: "The total energy stored in a system: kinetic and potential energy of its particles, including chemical (bond) energy. A state function; only $\\Delta U$ can be measured.",
        },
        { term: "Heat ($q$)", meaning: "Energy transferred because of a temperature difference between system and surroundings." },
        { term: "Adiabatic process", meaning: "A process in which no heat is exchanged between system and surroundings ($q = 0$)." },
        {
          term: "First law",
          meaning: "Energy can neither be created nor destroyed; the energy of an isolated system is constant.",
        },
      ],
      formulas: [
        { tex: "\\Delta U = q + w", note: "First law (NCERT / IUPAC sign convention).", units: "J" },
        { tex: "\\Delta U = w_{ad}", note: "Adiabatic process ($q = 0$)." },
        { tex: "\\Delta U = 0", note: "Isolated system ($q = 0$, $w = 0$)." },
      ],
      points: [
        "Heat absorbed by the system: $q > 0$. Heat released: $q < 0$.",
        "Work done **on** the system: $w > 0$. Work done **by** the system: $w < 0$.",
        "$\\Delta U$ is a state function even though $q$ and $w$ are not.",
      ],
      mistakes: [
        "Don't mix up chemistry's $w$ (on the system) with physics' $W$ (by the system).",
        "Don't forget $\\Delta U = 0$ only for isothermal ideal-gas processes.",
      ],
      examTips: [
        "Write the sign of each quantity before substituting. Most lost marks in numericals are sign errors.",
        "Some older books use $\\Delta U = q - w$ (work done by the system positive). NCERT uses $\\Delta U = q + w$.",
        "Always give units in the final answer (J or kJ).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "first-law.p-sign-q",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the IUPAC sign convention, heat absorbed by a system is",
      "options": [
        {
          "text": "always equal to work",
          "feedback": "Not in general."
        },
        {
          "text": "negative",
          "feedback": "Heat given out is negative."
        },
        {
          "text": "positive",
          "correct": true,
          "feedback": "It increases the system's internal energy."
        },
        {
          "text": "zero",
          "feedback": "It's positive when absorbed."
        }
      ]
    },
    {
      "id": "first-law.p-ar-isolated",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The internal energy of an isolated system stays constant.\n**Reason (R):** For an isolated system, $q = 0$ and $w = 0$, so $\\Delta U = q + w = 0$.",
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
      "id": "first-law.p-calc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A system absorbs 600 J of heat and does 250 J of work on its surroundings. Find the change in its internal energy.",
      "modelAnswer": "Using $\\Delta U = q + w$, heat absorbed is $q = +600$ J and work done by the system is $w = -250$ J.\nSo the internal energy increases by $\\Delta U = 600 - 250 = +350$ J."
    },
    {
      "id": "first-law.p-case-first",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The first law of thermodynamics is $\\Delta U = q + w$. By IUPAC convention, heat absorbed by the system and work done on the system are positive.",
      "parts": [
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-1",
          "question": "When a gas expands and pushes back the surroundings, $w$ is",
          "options": [
            {
              "text": "zero",
              "feedback": "Expansion against a pressure does work."
            },
            {
              "text": "equal to q",
              "feedback": "Not necessarily."
            },
            {
              "text": "positive",
              "feedback": "Work done on the system is positive."
            },
            {
              "text": "negative",
              "correct": true,
              "feedback": "Work is done by the system."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-2",
          "question": "A system absorbs 500 J of heat and does 200 J of work. $\\Delta U$ is",
          "options": [
            {
              "text": "+700 J",
              "feedback": "Work done by the system is subtracted."
            },
            {
              "text": "−300 J",
              "feedback": "It's positive."
            },
            {
              "text": "+200 J",
              "feedback": "500 − 200 = 300."
            },
            {
              "text": "+300 J",
              "correct": true,
              "feedback": "500 − 200."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-3",
          "question": "For an adiabatic process",
          "options": [
            {
              "text": "$\\Delta U = 0$",
              "feedback": "That's for an isolated or cyclic process."
            },
            {
              "text": "$w = 0$",
              "feedback": "Work can be done."
            },
            {
              "text": "$q = 0$",
              "correct": true,
              "feedback": "No heat is exchanged."
            },
            {
              "text": "$\\Delta T = 0$",
              "feedback": "That's isothermal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-4",
          "question": "The first law is a statement of",
          "options": [
            {
              "text": "conservation of mass",
              "feedback": "It's about energy."
            },
            {
              "text": "increase of entropy",
              "feedback": "That's the second law."
            },
            {
              "text": "conservation of energy",
              "correct": true,
              "feedback": "Energy is neither created nor destroyed."
            },
            {
              "text": "Hess's law",
              "feedback": "It's the law of conservation of energy."
            }
          ]
        }
      ]
    },
    {
      "id": "first-law.p-first-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the first law of thermodynamics and write it mathematically. (b) Explain the sign conventions for q and w. (c) Apply it to (i) an isolated system, (ii) an adiabatic process, (iii) a cyclic process.",
      "modelAnswer": "(a) Energy can neither be created nor destroyed; the energy of an isolated system is constant, and for any change $\\Delta U = q + w$.\n(b) Heat absorbed by the system and work done on the system are positive; heat released and work done by the system are negative.\n(c)(i) An isolated system exchanges no heat and no work, so its internal energy doesn't change: $\\Delta U = 0$.\n(ii) In an adiabatic process $q = 0$, so $\\Delta U = w$: work done on the system raises its internal energy.\n(iii) In a cyclic process the system returns to its initial state, so $\\Delta U = 0$ and $q = -w$."
    },
    {
      "id": "first-law.p-cycle",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A gas is taken round a cycle and absorbs 200 J of heat in total. Find the change in internal energy and the work done. Who does the work, the gas or the surroundings?",
      "modelAnswer": "In a cyclic process the gas returns to its initial state, and internal energy is a state function, so $\\Delta U = 0$.\nBy the first law, $0 = q + w$, so the work is $w = -200$ J.\nThe negative sign means the gas does 200 J of work on the surroundings."
    },
  ],
  // practice-bank:end
};
