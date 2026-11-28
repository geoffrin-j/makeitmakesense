import type { Topic } from "../../schema";
import { ar } from "../shared";

export const physicalEquilibrium: Topic = {
  id: "physical-equilibrium",
  title: "Equilibrium in physical processes",
  summary: "Water in a sealed bottle stops drying up, but evaporation never stops. Equilibrium is busy, not still.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Leave some water in an open glass on a hot day and it slowly disappears.",
        "Seal the same water in a closed bottle: the level drops a little, then stays constant for weeks.",
      ],
      question: {
        kind: "mcq",
        id: "physical-equilibrium.bottle",
        question: "In the sealed bottle, has evaporation stopped?",
        options: [
          { text: "Yes, the water has stopped evaporating", feedback: "Molecules still escape the surface; they don't know the bottle is sealed." },
          {
            text: "No, vapour condenses back just as fast as water evaporates",
            correct: true,
            feedback: "Yes. The two opposite processes happen at the same rate, so nothing seems to change.",
          },
          { text: "The air in the bottle stops it", feedback: "Evaporation continues. What changes is that condensation catches up with it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Think of a busy metro station at a steady time of day. Every minute, as many people walk in as walk out. The crowd stays the same size, but nobody stands still.",
        "That's the bottle: molecules leave the water and return to it at the same rate. In the open glass, vapour escapes and never returns, so equilibrium can't be reached. It needs a **closed system**.",
      ],
    },
    {
      type: "name-it",
      term: "Equilibrium",
      statement:
        "A state in which two opposing processes occur at the **same rate**, so that measurable properties (amounts, pressure, concentration) stay constant. Equilibrium is **dynamic**: both processes keep going. It can only be set up in a **closed system** at a given temperature.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "physical-equilibrium.which-closed",
        question: "Which of these can reach equilibrium?",
        options: [
          { text: "Water in a sealed bottle at constant temperature", correct: true, feedback: "Yes. It's closed, so vapour can't escape, and at a fixed temperature evaporation and condensation reach equal rates." },
          { text: "Water boiling in an open pan", feedback: "Steam escapes into the room and never returns, so the two rates can't balance. Equilibrium needs a closed system." },
          { text: "A wet towel drying on a line", feedback: "Water vapour drifts away, so condensation back onto the towel can't keep up. It's an open system." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Solid–liquid:** ice and water at 273 K and 1 atm. Ice melts and water freezes at the same rate. This temperature is the **normal melting point**.",
        "**Liquid–vapour:** at a given temperature, the pressure of vapour above a liquid becomes constant: the **vapour pressure**. Water's vapour pressure equals 1.013 bar at 100 °C, its **normal boiling point**.",
        "**Solid–vapour:** iodine, camphor and ammonium chloride sublime. In a closed vessel, solid and vapour reach equilibrium too.",
      ],
    },
    {
      type: "predict",
      messages: [
        "Soda is bottled with $\\ce{CO2}$ under high pressure. $\\ce{CO2(g) <=> CO2(aq)}$. The amount of gas dissolved depends on the pressure above the liquid (**Henry's law**).",
      ],
      question: {
        kind: "mcq",
        id: "physical-equilibrium.soda",
        question: "Why does soda fizz when you open the bottle?",
        options: [
          {
            text: "The pressure drops, so less CO₂ can stay dissolved and it escapes",
            correct: true,
            feedback: "Yes. A new equilibrium is set up at a lower pressure, with less dissolved CO₂.",
          },
          { text: "Air rushes in and reacts with the soda", feedback: "Nothing reacts. It's the pressure drop that lowers CO₂'s solubility." },
          { text: "The soda warms up instantly", feedback: "Temperature hardly changes when you open it. Pressure does." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Ice and water at 0 °C in a perfectly insulated flask."],
      question: {
        kind: "mcq",
        id: "physical-equilibrium.ice",
        question: "Which is true?",
        options: [
          { text: "No melting or freezing happens at all", feedback: "Both continue, at the same rate. That's what makes it dynamic." },
          { text: "Melting and freezing both continue at equal rates", correct: true, feedback: "Yes. The amounts stay constant because the rates balance." },
          { text: "Ice slowly melts completely", feedback: "At 0 °C and 1 atm, with no heat entering, the amounts of ice and water stay constant." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every physical equilibrium shares four features: it needs a closed system at a fixed temperature; the opposing processes run at equal rates; measurable properties stay constant; and the constant value of some quantity (vapour pressure, solubility) tells you how far the process goes.",
        "That last point leads straight to chemical equilibrium, where a single number, the equilibrium constant, does the same job.",
      ],
    },
    {
      type: "explain-it",
      id: "physical-equilibrium.explain-dynamic",
      prompt: "Explain why equilibrium is called dynamic, using water and its vapour in a sealed container.",
      modelAnswer:
        "In a sealed container, water molecules keep evaporating from the liquid, and vapour molecules keep condensing back. At equilibrium these two opposite processes happen at the same rate, so the amount of liquid and the vapour pressure stay constant. Since both processes are still occurring, the equilibrium is dynamic, not static.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "physical-equilibrium.exam-nbp",
          question: "Define the normal boiling point of a liquid.",
          modelAnswer: "The temperature at which the vapour pressure of the liquid equals 1 atm (1.013 bar). For water it is 100 °C (373 K).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "physical-equilibrium.exam-ar-dynamic",
          question:
            "**Assertion (A):** At equilibrium in a closed vessel containing water, evaporation does not stop.\n**Reason (R):** Equilibrium is dynamic: the rate of evaporation equals the rate of condensation.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "physical-equilibrium.exam-features",
          question: "State three general characteristics of equilibria in physical processes.",
          modelAnswer:
            "(1) Equilibrium is possible only in a closed system at a given temperature. (2) Both opposing processes occur at the same rate (dynamic). (3) All measurable properties of the system remain constant. (Also: the value of the constant property, e.g. vapour pressure, characterises the equilibrium at that temperature.)",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "physical-equilibrium.exam-henry",
          question: "According to Henry's law, the mass of a gas dissolved in a given mass of solvent at a given temperature is proportional to:",
          options: [
            { text: "The pressure of the gas above the solvent", correct: true, feedback: "Yes. That's why soda is bottled under pressure." },
            { text: "The volume of the solvent", feedback: "The solvent mass is fixed in the statement. It's about pressure." },
            { text: "The temperature", feedback: "Gas solubility actually falls as temperature rises. Henry's law links it to pressure." },
            { text: "The molar mass of the gas", feedback: "Henry's law is about the gas's pressure above the solution." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Equilibrium", meaning: "A state in which the rates of two opposing processes are equal, so measurable properties remain constant." },
        { term: "Normal melting point", meaning: "Temperature at which solid and liquid are in equilibrium at 1 atm." },
        { term: "Vapour pressure", meaning: "Pressure exerted by vapour in equilibrium with its liquid at a given temperature." },
        { term: "Normal boiling point", meaning: "Temperature at which vapour pressure equals 1.013 bar (1 atm)." },
        { term: "Henry's law", meaning: "The mass of a gas dissolved in a given mass of solvent at a given temperature is proportional to the gas pressure above it." },
      ],
      points: [
        "Equilibrium needs a closed system at a fixed temperature.",
        "Equilibrium is dynamic: both processes continue.",
        "Examples: ice ⇌ water (273 K), water ⇌ vapour, I₂(s) ⇌ I₂(g), CO₂(g) ⇌ CO₂(aq).",
        "Sublimes: iodine, camphor, NH₄Cl.",
      ],
      mistakes: [
        "Don't say processes stop at equilibrium; both directions continue at equal rates.",
        "Don't forget equilibrium needs a closed system.",
      ],
      examTips: [
        "Always use the word 'dynamic' and mention equal rates.",
        "Soda fizzing is the standard Henry's law example.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "physical-equilibrium.p-rates",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Water and its vapour are at equilibrium in a closed flask at constant temperature. Which is true?",
      "options": [
        {
          "text": "The rate of evaporation equals the rate of condensation",
          "correct": true,
          "feedback": "Both go on, at the same rate."
        },
        {
          "text": "Evaporation has stopped",
          "feedback": "Equilibrium is dynamic: both processes continue."
        },
        {
          "text": "All the water has evaporated",
          "feedback": "Liquid and vapour are both present."
        },
        {
          "text": "Condensation is faster than evaporation",
          "feedback": "Then the vapour pressure would be falling."
        }
      ]
    },
    {
      "id": "physical-equilibrium.p-features",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two characteristics of physical equilibrium, using a liquid and its vapour in a closed vessel as the example.",
      "modelAnswer": "Equilibrium is reached only in a closed system at constant temperature, and both evaporation and condensation keep going at equal rates.\nAt equilibrium, measurable properties such as the vapour pressure stay constant at a value that depends only on the temperature."
    },
    {
      "id": "physical-equilibrium.p-case-vapour",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Some water is placed in a sealed flask at 25 °C. At first the pressure of the water vapour rises; after a while it stays constant at 3.17 kPa, the vapour pressure of water at 25 °C. Water is still evaporating and vapour is still condensing.",
      "parts": [
        {
          "kind": "mcq",
          "id": "physical-equilibrium.p-case-vapour-1",
          "question": "The pressure stops rising because",
          "options": [
            {
              "text": "evaporation has stopped",
              "feedback": "It continues."
            },
            {
              "text": "the flask is full of air",
              "feedback": "It's because the rates are equal."
            },
            {
              "text": "evaporation and condensation now go at equal rates",
              "correct": true,
              "feedback": "That's dynamic equilibrium."
            },
            {
              "text": "all the water has evaporated",
              "feedback": "Liquid is still present."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "physical-equilibrium.p-case-vapour-2",
          "question": "If the flask is warmed to 40 °C, the equilibrium vapour pressure",
          "options": [
            {
              "text": "becomes zero",
              "feedback": "It increases."
            },
            {
              "text": "increases",
              "correct": true,
              "feedback": "More molecules have enough energy to escape."
            },
            {
              "text": "decreases",
              "feedback": "Warming increases evaporation."
            },
            {
              "text": "stays at 3.17 kPa",
              "feedback": "Vapour pressure depends on temperature."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "physical-equilibrium.p-case-vapour-3",
          "question": "If the flask is opened to the air",
          "options": [
            {
              "text": "nothing changes",
              "feedback": "The system is no longer closed."
            },
            {
              "text": "the water freezes",
              "feedback": "It evaporates."
            },
            {
              "text": "the vapour pressure rises",
              "feedback": "Vapour escapes."
            },
            {
              "text": "equilibrium is lost and the water slowly evaporates away",
              "correct": true,
              "feedback": "Equilibrium needs a closed system."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "physical-equilibrium.p-case-vapour-4",
          "question": "Equilibrium between a liquid and its vapour is an example of",
          "options": [
            {
              "text": "solubility equilibrium",
              "feedback": "It's liquid–vapour."
            },
            {
              "text": "ionic equilibrium",
              "feedback": "No ions are involved."
            },
            {
              "text": "chemical equilibrium",
              "feedback": "No new substance forms."
            },
            {
              "text": "physical equilibrium",
              "correct": true,
              "feedback": "No chemical change takes place."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
