import type { Topic } from "../../schema";
import { ar } from "../shared";

export const matter: Topic = {
  id: "matter",
  title: "Matter: mixtures and pure substances",
  summary: "Air feels like one thing, yet it's a mixture. Water looks simple, yet it's a compound.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: [
        "Chemistry is the study of matter: what it's made of, its properties, and how it changes. Medicines, fertilisers, fuels and plastics all come from it.",
        "Start with the air you're breathing: mostly nitrogen and oxygen, plus a little argon, carbon dioxide and water vapour.",
      ],
      question: {
        kind: "mcq",
        id: "matter.air",
        question: "Is air a compound or a mixture?",
        options: [
          {
            text: "A mixture",
            correct: true,
            feedback: "Yes. Its gases aren't chemically combined, and their proportions vary from place to place.",
          },
          { text: "A compound", feedback: "In a compound, elements are chemically combined in a fixed ratio. Air's composition varies, and its gases keep their own properties." },
          { text: "An element", feedback: "Air contains several different substances, so it can't be an element." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Matter exists in three states. **Solids** have a definite shape and volume. **Liquids** have a definite volume but take the shape of their container. **Gases** have neither.",
        "Changing temperature and pressure moves matter between states: ice → water → steam.",
      ],
    },
    {
      type: "name-it",
      term: "Classification of matter",
      statement:
        "**Mixtures** contain two or more substances in any ratio, and can be separated by physical methods: **homogeneous** (uniform throughout, e.g. sugar solution, air, brass) or **heterogeneous** (not uniform, e.g. sand and salt). **Pure substances** have fixed composition: **elements** contain one kind of atom (Na, Cu, $\\ce{O2}$); **compounds** contain two or more elements combined in a fixed ratio by mass, and can only be separated by chemical methods.",
    },
    {
      type: "predict",
      messages: ["You stir a spoonful of sugar into water until it disappears."],
      question: {
        kind: "mcq",
        id: "matter.sugar",
        question: "What is the result?",
        options: [
          { text: "A homogeneous mixture", correct: true, feedback: "Yes. It's uniform throughout, and evaporating the water gets the sugar back." },
          { text: "A heterogeneous mixture", feedback: "You can't see separate parts: the sugar is spread evenly. That's homogeneous." },
          { text: "A new compound", feedback: "The sugar hasn't reacted with the water; evaporation recovers it unchanged." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Hydrogen burns, and oxygen helps things burn. Yet water, made from both, puts fires out."],
      question: {
        kind: "mcq",
        id: "matter.compound",
        question: "Which of these is a compound?",
        options: [
          { text: "Ozone, $\\ce{O3}$", feedback: "Ozone contains only oxygen atoms. It's an element (a form of oxygen), not a compound." },
          { text: "Brass", feedback: "Brass is an alloy of copper and zinc: a homogeneous mixture, with variable composition." },
          { text: "Carbon dioxide, $\\ce{CO2}$", correct: true, feedback: "Yes. Two elements, chemically combined in a fixed ratio." },
          { text: "Air", feedback: "Air is a mixture of gases." },
        ],
      },
      after: ["A compound's properties are completely different from those of its elements. That's how you can tell it apart from a mixture."],
    },
    {
      type: "chat",
      messages: [
        "Every substance has two kinds of properties. **Physical properties** can be observed or measured without turning it into something else: colour, smell, melting point, boiling point, density.",
        "**Chemical properties** only show when the substance changes into a new one: whether it burns, how it reacts with acids, water or air. Iron rusting tells you something about iron's chemical properties.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "matter.milk-property",
        question: "Which of these is a **chemical** property of milk?",
        options: [
          { text: "It turns sour and curdles if left out", correct: true, feedback: "Yes. Souring makes new substances (lactic acid forms from the milk sugar), so it's a chemical change." },
          { text: "It is white", feedback: "Colour can be seen without changing the milk. That's a physical property." },
          { text: "It boils at a little above 100 °C", feedback: "Boiling point is measured without making a new substance. It's a physical property." },
          { text: "It is slightly denser than water", feedback: "Density is mass ÷ volume, measured without changing the milk: a physical property." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "matter.explain-mixture",
      prompt: "Give two differences between a mixture and a compound.",
      modelAnswer:
        "(1) A compound has a fixed composition by mass; a mixture can have its components in any ratio. (2) A compound's properties are different from those of its constituent elements, while a mixture keeps the properties of its components. Also, mixtures can be separated by physical methods (filtration, evaporation), while compounds need chemical methods.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "matter.exam-homo",
          question: "Differentiate between a homogeneous and a heterogeneous mixture, with one example of each.",
          modelAnswer:
            "Homogeneous: uniform composition throughout (sugar solution, air). Heterogeneous: composition not uniform, components can often be seen (sand and salt mixture).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "matter.exam-ar-water",
          question:
            "**Assertion (A):** Water is a compound.\n**Reason (R):** Water always contains hydrogen and oxygen combined in a fixed ratio.",
          options: ar(0, [
            "Correct. Fixed composition is what makes it a compound.",
            "R explains A.",
            "R is true: H and O are always 1 : 8 by mass in water.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "matter.exam-classify",
          question: "Classify as element, compound, homogeneous mixture or heterogeneous mixture: mercury, glucose, brass, sand in water, air.",
          modelAnswer: "Element: mercury. Compound: glucose. Homogeneous mixture: brass, air. Heterogeneous mixture: sand in water.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "matter.exam-separate",
          question: "Which can be separated into its components by a physical method?",
          options: [
            { text: "Salt solution", correct: true, feedback: "Yes. Evaporating the water leaves the salt behind." },
            { text: "Water", feedback: "Water is a compound; splitting it needs a chemical method (like electrolysis)." },
            { text: "Sodium chloride", feedback: "NaCl is a compound; its elements can't be separated physically." },
            { text: "Copper", feedback: "Copper is an element. There's nothing to separate." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Matter", meaning: "Anything that has mass and occupies space." },
        { term: "Mixture", meaning: "Two or more substances present in any ratio; separable by physical methods." },
        { term: "Homogeneous mixture", meaning: "A mixture with uniform composition throughout (solution, air, brass)." },
        { term: "Heterogeneous mixture", meaning: "A mixture whose composition is not uniform (sand and salt)." },
        { term: "Element", meaning: "A pure substance made of only one kind of atom (Na, Cu, $\\ce{O2}$, $\\ce{O3}$)." },
        { term: "Compound", meaning: "A pure substance of two or more elements combined chemically in a fixed ratio; separable only by chemical methods." },
      ],
      points: [
        "Solid: definite shape and volume. Liquid: definite volume. Gas: neither.",
        "A compound's properties differ from its elements' (water vs H₂ and O₂).",
        "Molecules of an element can contain more than one atom ($\\ce{O2}$, $\\ce{O3}$, $\\ce{P4}$).",
      ],
      mistakes: [
        "Don't call air or brass a compound.",
        "Don't say mixtures have fixed composition.",
        "Don't confuse homogeneous mixtures with pure substances.",
      ],
      examTips: [
        "Alloys (brass, bronze) and air are homogeneous mixtures, not compounds.",
        "Always give an example with each definition.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "matter.p-homog",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a homogeneous mixture?",
      "options": [
        {
          "text": "Sand in water",
          "feedback": "The sand settles: you can see two parts, so it's heterogeneous."
        },
        {
          "text": "Iron filings with sulphur powder",
          "feedback": "You can see the two kinds of particles: heterogeneous."
        },
        {
          "text": "Oil and water",
          "feedback": "They form separate layers: heterogeneous."
        },
        {
          "text": "Air",
          "correct": true,
          "feedback": "Its gases are mixed evenly throughout."
        }
      ]
    },
    {
      "id": "matter.p-case-classify",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Matter can be classified as elements, compounds or mixtures. Compounds have fixed composition and can be split only by chemical methods; mixtures have variable composition and can be separated physically. Measurements are written in SI units, using prefixes such as milli ($10^{-3}$) and micro ($10^{-6}$).",
      "parts": [
        {
          "kind": "mcq",
          "id": "matter.p-case-classify-1",
          "question": "A sugar solution is",
          "options": [
            {
              "text": "a compound",
              "feedback": "Its composition isn't fixed."
            },
            {
              "text": "an element",
              "feedback": "It contains several substances."
            },
            {
              "text": "a homogeneous mixture",
              "correct": true,
              "feedback": "Its composition is uniform but can vary."
            },
            {
              "text": "a heterogeneous mixture",
              "feedback": "It looks the same throughout."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "matter.p-case-classify-2",
          "question": "Sodium chloride is",
          "options": [
            {
              "text": "a mixture",
              "feedback": "Its composition is fixed."
            },
            {
              "text": "an element",
              "feedback": "It contains two elements."
            },
            {
              "text": "a homogeneous mixture",
              "feedback": "It's a compound."
            },
            {
              "text": "a compound",
              "correct": true,
              "feedback": "Fixed composition: Na and Cl in a 1 : 1 ratio."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "matter.p-case-classify-3",
          "question": "The SI unit of amount of substance is the",
          "options": [
            {
              "text": "mole",
              "correct": true,
              "feedback": "Symbol mol."
            },
            {
              "text": "litre",
              "feedback": "That's volume."
            },
            {
              "text": "kilogram",
              "feedback": "That's mass."
            },
            {
              "text": "gram",
              "feedback": "That's mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "matter.p-case-classify-4",
          "question": "5 mL is the same as",
          "options": [
            {
              "text": "$5 \\times 10^{-6}$ L",
              "feedback": "That's micro."
            },
            {
              "text": "$5 \\times 10^{3}$ L",
              "feedback": "milli means one-thousandth."
            },
            {
              "text": "0.5 L",
              "feedback": "5 ÷ 1000 = 0.005 L."
            },
            {
              "text": "$5 \\times 10^{-3}$ L",
              "correct": true,
              "feedback": "milli = 10⁻³."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
