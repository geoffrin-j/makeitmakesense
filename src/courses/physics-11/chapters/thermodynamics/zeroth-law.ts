import type { Topic } from "../../schema";
import { ar } from "../shared";

export const zerothLaw: Topic = {
  id: "zeroth-law",
  title: "Thermal equilibrium and the zeroth law",
  summary: "Why does a thermometer tell you anything about a patient it isn't the patient? A law so basic it was named last.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["A doctor puts a thermometer under your tongue, waits a minute, and reads 37 °C. Then she says your body is at 37 °C."],
      question: {
        kind: "mcq",
        id: "zeroth-law.thermometer",
        question: "What is she assuming?",
        options: [
          {
            text: "That the thermometer, after waiting, is at the same temperature as your body",
            correct: true,
            feedback: "Yes. Waiting lets them reach thermal equilibrium. Then the thermometer's reading is your temperature too.",
          },
          { text: "That the thermometer heats your body to 37 °C", feedback: "The thermometer is far too small to change your temperature. It's the one that changes, until it matches you." },
          { text: "Nothing: thermometers measure body heat directly", feedback: "A thermometer only knows its own temperature. It's useful because it comes into equilibrium with you." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Thermodynamics describes systems by big-picture (macroscopic) variables: pressure, volume, temperature. A system is in **equilibrium** when these stop changing.",
        "Put two gases side by side. An **adiabatic** wall (an insulator) lets no heat through, so each keeps its own state. A **diathermic** wall (a conductor) lets heat flow until their states stop changing: **thermal equilibrium**.",
      ],
    },
    {
      type: "name-it",
      term: "Zeroth law of thermodynamics",
      statement:
        "Two systems that are each in thermal equilibrium with a third system are in thermal equilibrium with each other. The quantity they then share is **temperature**.",
    },
    {
      type: "predict",
      messages: ["System A is in thermal equilibrium with C, and B is in thermal equilibrium with C. Now A and B are put in contact through a conducting wall."],
      question: {
        kind: "mcq",
        id: "zeroth-law.abc",
        question: "What happens?",
        options: [
          { text: "Nothing changes: no heat flows between them", correct: true, feedback: "Yes. They're already in equilibrium with each other: $T_A = T_C = T_B$." },
          { text: "Heat flows from A to B", feedback: "Heat flows only if their temperatures differ, and both equal C's." },
          { text: "It depends on their sizes", feedback: "Size doesn't matter. Equal temperatures, no heat flow." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "zeroth-law.name",
        question: "Why is it called the zeroth law, not the third or fourth?",
        options: [
          {
            text: "It was stated after the first and second laws but is more basic, so it was put before them",
            correct: true,
            feedback: "Yes. R.H. Fowler formulated it in 1931. Since temperature itself rests on it, it was numbered zero.",
          },
          { text: "It's less important than the others", feedback: "It's the foundation: without it, temperature isn't well defined." },
          { text: "It applies only at absolute zero", feedback: "It applies at all temperatures. The name is about its place in the logic." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "zeroth-law.explain-temperature",
      prompt: "How does the zeroth law lead to the idea of temperature?",
      modelAnswer:
        "The zeroth law says that if A and B are each in thermal equilibrium with C, they're in equilibrium with each other. So there must be some property that has the same value for all systems in thermal equilibrium with one another. That property is temperature: two systems are in thermal equilibrium exactly when their temperatures are equal. It also justifies thermometers: C can be a thermometer.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "zeroth-law.exam-walls",
          question: "Distinguish between an adiabatic wall and a diathermic wall.",
          modelAnswer: "An adiabatic wall is insulating and allows no heat flow; a diathermic wall is conducting and allows heat to flow.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "zeroth-law.exam-ar-thermometer",
          question:
            "**Assertion (A):** A thermometer can be used to compare the temperatures of two bodies without bringing them into contact.\n**Reason (R):** Two bodies each in thermal equilibrium with a third body are in thermal equilibrium with each other.",
          options: ar(0, [
            "Correct. The thermometer is the 'third body' of the zeroth law.",
            "R is exactly why the thermometer comparison works, so it does explain A.",
            "R is true: it's the zeroth law.",
            "A is true: that's what thermometers are for.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "zeroth-law.exam-equilibrium",
          question: "What is meant by a system being in thermodynamic equilibrium? Give one example of a system that is not.",
          modelAnswer:
            "Its macroscopic variables (pressure, volume, temperature, composition) have fixed values that don't change with time.\nNot in equilibrium: a gas expanding freely into a vacuum, or a petrol–air mixture exploding; their pressure and temperature aren't uniform.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "zeroth-law.exam-insulated",
          question: "Two gases are in rigid containers separated by an adiabatic wall. Which statement is correct?",
          options: [
            {
              text: "Any pair of states can coexist; neither gas affects the other's temperature",
              correct: true,
              feedback: "Yes. An adiabatic wall blocks heat, so there's no tendency towards equal temperatures.",
            },
            { text: "Their temperatures slowly become equal", feedback: "That needs a diathermic (conducting) wall." },
            { text: "Their pressures become equal", feedback: "The containers are rigid and separate; nothing makes the pressures match." },
            { text: "The hotter gas cools to absolute zero", feedback: "Nothing at all flows across an adiabatic wall." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Thermal equilibrium", meaning: "State in which no heat flows between systems in thermal contact; their temperatures are equal." },
        { term: "Zeroth law", meaning: "If A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other." },
      ],
      points: [
        "Adiabatic wall: insulating, no heat flow. Diathermic wall: conducting.",
        "The zeroth law defines temperature and justifies thermometers.",
        "Equilibrium: macroscopic variables don't change with time.",
      ],
      mistakes: [
        "Don't say heat flows across an adiabatic wall.",
        "Don't confuse thermal equilibrium with equal heat content.",
      ],
      examTips: [
        "State the law with A, B, C.",
        "Named 'zeroth' because it underlies the first and second laws.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "zeroth-law.p-leads-to",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The zeroth law of thermodynamics leads to the concept of",
      "options": [
        {
          "text": "work",
          "feedback": "Work isn't what the zeroth law defines."
        },
        {
          "text": "temperature",
          "correct": true,
          "feedback": "Bodies in thermal equilibrium share a common property, temperature."
        },
        {
          "text": "entropy",
          "feedback": "Entropy comes with the second law."
        },
        {
          "text": "internal energy",
          "feedback": "Internal energy comes from the first law."
        }
      ]
    },
    {
      "id": "zeroth-law.p-state-z",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the zeroth law of thermodynamics and explain its importance.",
      "modelAnswer": "If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other.\nIt shows that bodies in thermal equilibrium share a common property, temperature, and it is the basis of measuring temperature with a thermometer."
    },
    {
      "id": "zeroth-law.p-ar-thermometer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A thermometer can measure the temperature of a body.\n**Reason (R):** When two bodies are each in thermal equilibrium with a third, they are in thermal equilibrium with each other.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The zeroth law is the basis of thermometers."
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
