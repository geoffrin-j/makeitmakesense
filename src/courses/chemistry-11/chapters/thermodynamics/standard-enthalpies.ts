import type { Topic } from "../../schema";
import { ar } from "../shared";

export const standardEnthalpies: Topic = {
  id: "standard-enthalpies",
  title: "Standard enthalpies and formation",
  summary: "Why ice cools your nimbu pani far more than ice-cold water would, and how reaction enthalpies are tabulated.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "You make nimbu pani. One glass gets ice cubes at 0 °C. Another gets the same mass of water at 0 °C.",
      ],
      question: {
        kind: "mcq",
        id: "standard-enthalpies.ice",
        question: "Which glass ends up colder?",
        options: [
          {
            text: "The one with ice",
            correct: true,
            feedback: "Yes. Melting the ice absorbs a lot of heat from the drink, without the ice getting any warmer.",
          },
          {
            text: "Both the same, since both start at 0 °C",
            feedback: "Same temperature, but the ice still has to melt, and melting absorbs heat from the drink.",
          },
          { text: "The one with water", feedback: "Ice absorbs extra heat to melt, so it cools the drink more." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Changing phase takes energy even at a fixed temperature. For water: melting needs $\\Delta_{fus}H^\\ominus = 6.00$ kJ mol⁻¹.",
        "Boiling needs far more: $\\Delta_{vap}H^\\ominus = 40.79$ kJ mol⁻¹ at 373 K. That's why steam burns are so bad.",
        "Some solids skip the liquid: camphor and naphthalene balls **sublime**. $\\Delta_{sub}H = \\Delta_{fus}H + \\Delta_{vap}H$.",
      ],
    },
    {
      type: "chat",
      messages: [
        "To compare reactions fairly, everyone agrees on standard conditions. The **standard state** of a substance is its pure form at 1 bar, usually quoted at 298 K. The symbol $^\\ominus$ means standard: $\\Delta_r H^\\ominus$ is the enthalpy change when all reactants and products are in their standard states.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "standard-enthalpies.carbon-ref",
        question: "Carbon exists as graphite, diamond and more. Which is its reference state at 1 bar and 298 K?",
        options: [
          { text: "Graphite", correct: true, feedback: "Yes. Graphite is carbon's most stable form at 1 bar, so its ΔfH⊖ is zero. Diamond's is +1.9 kJ mol⁻¹." },
          { text: "Diamond", feedback: "Diamond is slightly less stable than graphite at 1 bar (ΔfH⊖ = +1.9 kJ mol⁻¹). The reference state is graphite." },
          { text: "Carbon gas atoms, C(g)", feedback: "Gaseous carbon atoms are very high in energy. The reference state is the most stable form: graphite." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The most useful standard value of all.",
      term: "Standard enthalpy of formation",
      statement:
        "$\\Delta_f H^\\ominus$ is the standard enthalpy change for the formation of **one mole** of a compound from its elements in their most stable states (reference states). For an element in its reference state, $\\Delta_f H^\\ominus = 0$.",
      formula: "\\Delta_r H^\\ominus = \\sum a_i\\,\\Delta_f H^\\ominus(\\text{products}) - \\sum b_i\\,\\Delta_f H^\\ominus(\\text{reactants})",
    },
    {
      type: "trap",
      messages: ["Spot the right equation. This trips up a lot of students."],
      question: {
        kind: "mcq",
        id: "standard-enthalpies.which-equation",
        question: "Which equation's $\\Delta H^\\ominus$ is the standard enthalpy of formation of liquid water?",
        options: [
          {
            text: "$\\ce{2H2(g) + O2(g) -> 2H2O(l)}$",
            feedback: "This forms **2** mol of water. Formation is defined for exactly 1 mol of the compound.",
          },
          {
            text: "$\\ce{H2(g) + 1/2O2(g) -> H2O(l)}$",
            correct: true,
            feedback: "Yes. One mole of product, from elements in their reference states.",
          },
          {
            text: "$\\ce{H2(g) + O(g) -> H2O(l)}$",
            feedback: "Oxygen's reference state is $\\ce{O2(g)}$, not single O atoms.",
          },
          {
            text: "$\\ce{2H(g) + O(g) -> H2O(g)}$",
            feedback: "Atoms aren't reference states, and the water should be liquid.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now the payoff. To make lime for whitewash, limestone is heated: $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$.",
        "From tables: $\\Delta_f H^\\ominus$ of $\\ce{CaO}$ = −635.1, $\\ce{CO2}$ = −393.5, $\\ce{CaCO3}$ = −1206.9 kJ mol⁻¹.",
        "$\\Delta_r H^\\ominus = (-635.1 - 393.5) - (-1206.9) = +178.3$ kJ mol⁻¹. Endothermic, which is why kilns are so hot.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Equations written with states and $\\Delta H$ are **thermochemical equations**. Two rules: multiply the equation by a number, and $\\Delta H$ is multiplied by the same number. Reverse it, and $\\Delta H$ changes sign.",
      ],
    },
    {
      type: "worked",
      problem: "Find the standard enthalpy of combustion of methane, $\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$. $\\Delta_f H^\\ominus$ (kJ mol⁻¹): $\\ce{CH4}$ −74.8, $\\ce{CO2}$ −393.5, $\\ce{H2O(l)}$ −285.8.",
      steps: [
        "Use products minus reactants, each multiplied by its coefficient.",
        "Products: −393.5 + 2 × (−285.8) = −965.1 kJ.",
        "Reactants: −74.8 + 2 × 0 = −74.8 kJ ($\\ce{O2}$ is an element in its reference state).",
        "$\\Delta_c H^\\ominus$ = −965.1 − (−74.8) = −890.3 kJ mol⁻¹.",
      ],
      answer: "$\\Delta_c H^\\ominus$(CH₄) = −890.3 kJ mol⁻¹, the heat your gas stove gets from each mole of natural gas.",
    },
    {
      type: "explain-it",
      id: "standard-enthalpies.explain-ozone",
      prompt: "Why is ΔfH⊖ of O₂(g) zero, while ΔfH⊖ of O₃(g) is not?",
      modelAnswer:
        "ΔfH⊖ is zero for an element in its reference state, its most stable form at 1 bar. For oxygen, that's O₂(g). Ozone, O₃(g), is a less stable form of oxygen; making it from O₂ needs energy, so its ΔfH⊖ is not zero (it's positive).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "standard-enthalpies.exam-define",
          question: "Define standard enthalpy of formation.",
          modelAnswer:
            "The standard enthalpy change for the formation of one mole of a compound from its elements in their most stable states of aggregation (reference states).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "standard-enthalpies.exam-ar-diamond",
          question:
            "**Assertion (A):** The standard enthalpy of formation of diamond is not zero.\n**Reason (R):** Graphite, not diamond, is the reference state of carbon.",
          options: ar(0, [
            "Correct. Only the reference state (graphite) has $\\Delta_f H^\\ominus = 0$.",
            "R is the explanation: diamond isn't carbon's reference state.",
            "R is true. Graphite is the most stable form of carbon at 1 bar and 298 K.",
            "A is true. Diamond has $\\Delta_f H^\\ominus = +1.9$ kJ mol⁻¹.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "standard-enthalpies.exam-methane",
          question:
            "Calculate $\\Delta_r H^\\ominus$ for $\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$. $\\Delta_f H^\\ominus$ (kJ mol⁻¹): $\\ce{CH4(g)}$ −74.8, $\\ce{CO2(g)}$ −393.5, $\\ce{H2O(l)}$ −285.8.",
          modelAnswer:
            "$\\Delta_r H^\\ominus = [-393.5 + 2(-285.8)] - [-74.8 + 2(0)]$\n$= -965.1 + 74.8 = -890.3$ kJ mol⁻¹.\n($\\ce{O2}$ is an element in its reference state, so its $\\Delta_f H^\\ominus = 0$.)",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "standard-enthalpies.exam-reverse",
          question:
            "$\\ce{H2(g) + 1/2O2(g) -> H2O(l)}$; $\\Delta H^\\ominus = -285.8$ kJ mol⁻¹. What is $\\Delta H^\\ominus$ for $\\ce{2H2O(l) -> 2H2(g) + O2(g)}$?",
          options: [
            { text: "+571.6 kJ", correct: true, feedback: "Yes. Reverse (change sign) and double: $+2 \\times 285.8$." },
            { text: "−571.6 kJ", feedback: "Doubling is right, but reversing the equation flips the sign too." },
            { text: "+285.8 kJ", feedback: "Reversed correctly, but the equation is also doubled." },
            { text: "+142.9 kJ", feedback: "Doubling the equation doubles $\\Delta H$; it doesn't halve it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Standard state",
          meaning: "The pure form of a substance at 1 bar pressure (and a stated temperature, usually 298 K).",
        },
        {
          term: "Standard enthalpy of reaction ($\\Delta_r H^\\ominus$)",
          meaning: "Enthalpy change for a reaction when all reactants and products are in their standard states.",
        },
        {
          term: "Standard enthalpy of formation ($\\Delta_f H^\\ominus$)",
          meaning: "Standard enthalpy change for the formation of one mole of a compound from its elements in their most stable states.",
        },
        { term: "Enthalpy of fusion / vaporisation", meaning: "Enthalpy change for melting / vaporising one mole of a substance at constant temperature and 1 bar." },
        { term: "Enthalpy of sublimation", meaning: "Enthalpy change for converting one mole of a solid directly into vapour." },
      ],
      formulas: [
        {
          tex: "\\Delta_r H^\\ominus = \\sum a_i\\,\\Delta_f H^\\ominus_{\\text{products}} - \\sum b_i\\,\\Delta_f H^\\ominus_{\\text{reactants}}",
          note: "$a_i$, $b_i$ are the stoichiometric coefficients.",
          units: "kJ mol⁻¹",
        },
        { tex: "\\Delta_{sub}H = \\Delta_{fus}H + \\Delta_{vap}H", note: "Sublimation in terms of melting and vaporising.", units: "kJ mol⁻¹" },
      ],
      points: [
        "Water: $\\Delta_{fus}H^\\ominus = 6.00$ kJ mol⁻¹; $\\Delta_{vap}H^\\ominus = 40.79$ kJ mol⁻¹ (373 K).",
        "$\\Delta_f H^\\ominus = 0$ for elements in their reference states: $\\ce{H2(g)}$, $\\ce{O2(g)}$, $\\ce{C}$(graphite), $\\ce{Na(s)}$.",
        "Multiply an equation by $n$ → multiply $\\Delta H$ by $n$. Reverse it → change the sign of $\\Delta H$.",
        "Always write physical states in thermochemical equations: $\\Delta H$ depends on them.",
      ],
      mistakes: [
        "Don't give elements in their standard states a non-zero $\\Delta_f H^\\ominus$.",
        "Don't forget stoichiometric coefficients.",
      ],
      examTips: [
        "In formation questions, check: exactly 1 mol of product, elements in reference states.",
        "Don't forget the coefficients when using $\\Delta_f H^\\ominus$ values (2 × water, etc.).",
        "State that $\\Delta_f H^\\ominus$ of $\\ce{O2}$ is zero when you use it in a numerical.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standard-enthalpies.p-formation-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define standard enthalpy of formation. What is its value for an element in its standard state?",
      "modelAnswer": "The standard enthalpy of formation is the enthalpy change when one mole of a compound is formed from its elements in their most stable states, at 1 bar and the stated temperature.\nFor an element in its standard state (for example $\\ce{O2(g)}$ or graphite), it is zero by definition."
    },
    {
      "id": "standard-enthalpies.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Enthalpy changes are named by the process: formation (compound from elements), combustion (complete burning in oxygen), atomisation (breaking into gaseous atoms), fusion (melting) and vaporisation (boiling).",
      "parts": [
        {
          "kind": "mcq",
          "id": "standard-enthalpies.p-case-types-1",
          "question": "$\\ce{C(graphite) + 2H2(g) -> CH4(g)}$ represents enthalpy of",
          "options": [
            {
              "text": "atomisation",
              "feedback": "No gaseous atoms form."
            },
            {
              "text": "formation",
              "correct": true,
              "feedback": "One mole of compound from its elements."
            },
            {
              "text": "vaporisation",
              "feedback": "No change of state only."
            },
            {
              "text": "combustion",
              "feedback": "No oxygen is involved."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standard-enthalpies.p-case-types-2",
          "question": "$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$ represents enthalpy of",
          "options": [
            {
              "text": "solution",
              "feedback": "Nothing dissolves."
            },
            {
              "text": "formation",
              "feedback": "CH₄ isn't an element."
            },
            {
              "text": "combustion",
              "correct": true,
              "feedback": "Complete burning in oxygen."
            },
            {
              "text": "fusion",
              "feedback": "It's a reaction, not melting."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standard-enthalpies.p-case-types-3",
          "question": "$\\ce{H2O(l) -> H2O(g)}$ represents enthalpy of",
          "options": [
            {
              "text": "formation",
              "feedback": "It's a change of state."
            },
            {
              "text": "fusion",
              "feedback": "That's solid to liquid."
            },
            {
              "text": "sublimation",
              "feedback": "That's solid to gas."
            },
            {
              "text": "vaporisation",
              "correct": true,
              "feedback": "Liquid to gas."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standard-enthalpies.p-case-types-4",
          "question": "Enthalpies of combustion are always",
          "options": [
            {
              "text": "equal to formation enthalpies",
              "feedback": "They're different."
            },
            {
              "text": "negative",
              "correct": true,
              "feedback": "Burning releases heat."
            },
            {
              "text": "zero",
              "feedback": "They release heat."
            },
            {
              "text": "positive",
              "feedback": "Combustion is exothermic."
            }
          ]
        }
      ]
    },
    {
      "id": "standard-enthalpies.p-enthalpy-types",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define the following, with one example of each: (a) standard enthalpy of formation, (b) enthalpy of combustion, (c) enthalpy of atomisation, (d) enthalpy of fusion, (e) enthalpy of vaporisation.",
      "modelAnswer": "(a) Standard enthalpy of formation: enthalpy change when one mole of a compound forms from its elements in their standard states, e.g. $\\ce{C(graphite) + O2(g) -> CO2(g)}$.\n(b) Enthalpy of combustion: enthalpy change when one mole of a substance burns completely in oxygen, e.g. burning methane to $\\ce{CO2}$ and water.\n(c) Enthalpy of atomisation: enthalpy change when one mole of bonds is broken completely to give gaseous atoms, e.g. $\\ce{H2(g) -> 2H(g)}$.\n(d) Enthalpy of fusion: enthalpy change when one mole of a solid melts at its melting point, e.g. ice to water (6.0 kJ mol⁻¹).\n(e) Enthalpy of vaporisation: enthalpy change when one mole of a liquid turns to vapour at its boiling point, e.g. water to steam (40.7 kJ mol⁻¹)."
    },
    {
      "id": "standard-enthalpies.p-ethane-comb",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using standard enthalpies of formation ($\\ce{C2H6}$: −84.7, $\\ce{CO2}$: −393.5, $\\ce{H2O(l)}$: −285.8 kJ mol⁻¹), find the enthalpy of combustion of ethane.",
      "modelAnswer": "The reaction is $\\ce{C2H6 + 7/2 O2 -> 2CO2 + 3H2O(l)}$, and $\\Delta_cH = \\sum\\Delta_fH(\\text{products}) - \\sum\\Delta_fH(\\text{reactants})$.\nProducts: $2(-393.5) + 3(-285.8) = -1644.4$ kJ; reactants: −84.7 kJ (oxygen is zero).\nSo the enthalpy of combustion of ethane is about −1559.7 kJ mol⁻¹."
    },
    {
      "id": "standard-enthalpies.p-ar-ozone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The standard enthalpy of formation of ozone is zero.\n**Reason (R):** The standard enthalpy of formation of an element in its standard state is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: O₂, not O₃, is oxygen's standard state."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "standard-enthalpies.p-solution",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The lattice enthalpy of NaCl is +788 kJ mol⁻¹ and its enthalpy of hydration is −784 kJ mol⁻¹. Find its enthalpy of solution and explain why NaCl still dissolves readily.",
      "modelAnswer": "Dissolving can be pictured as separating the lattice into gaseous ions and then hydrating them, so $\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H$.\nSo $\\Delta_{sol}H = 788 + (-784) = +4$ kJ mol⁻¹, slightly endothermic.\nNaCl still dissolves because the entropy increases a lot as the ions spread through the water, making ΔG negative."
    },
  ],
  // practice-bank:end
};
