import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hessLaw: Topic = {
  id: "hess-law",
  title: "Hess's law and enthalpy of combustion",
  summary: "How to find the enthalpy of a reaction nobody can carry out cleanly.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Burn carbon in limited oxygen to make carbon monoxide, and some $\\ce{CO2}$ always forms too. You can never get pure CO.",
        "So the heat you measure is a mix of two reactions.",
      ],
      question: {
        kind: "mcq",
        id: "hess-law.co",
        question: "How can anyone know $\\Delta H$ for $\\ce{C(graphite) + 1/2O2(g) -> CO(g)}$?",
        options: [
          {
            text: "Build a special calorimeter that stops $\\ce{CO2}$ forming",
            feedback: "Nobody has managed that. There's a cleverer way that needs no new equipment.",
          },
          {
            text: "Combine other reactions that can be measured",
            correct: true,
            feedback: "Yes. Enthalpy changes can be added and subtracted like equations.",
          },
          { text: "It can't be known", feedback: "It can, and it's in every data table: −110.5 kJ mol⁻¹. Let's see how." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Enthalpy is a state function. So $\\Delta H$ depends only on where you start and where you end, not on the route.",
        "If a reaction can happen in one step or in several steps, the total $\\Delta H$ is the same either way.",
      ],
    },
    {
      type: "name-it",
      term: "Hess's law",
      statement:
        "**Hess's law of constant heat summation:** if a reaction takes place in several steps, its standard reaction enthalpy is the sum of the standard enthalpies of the intermediate reactions into which it can be divided, at the same temperature.",
      formula: "\\Delta_r H = \\Delta_r H_1 + \\Delta_r H_2 + \\Delta_r H_3 + \\cdots",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "hess-law.two-routes",
        question: "Going from A to C directly releases 100 kJ. Going A → B releases 60 kJ. What is $\\Delta H$ for B → C?",
        options: [
          { text: "−40 kJ", correct: true, feedback: "Yes. Both routes must total −100 kJ: −60 + ΔH = −100, so ΔH = −40 kJ." },
          { text: "+40 kJ", feedback: "The total of the two steps must equal −100 kJ: −60 + (−40) = −100. So it's −40 kJ." },
          { text: "−160 kJ", feedback: "That adds the two values. Instead the steps must add up to the direct route: −60 + ΔH = −100." },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "Two reactions we **can** measure:",
        "(1) $\\ce{C(graphite) + O2(g) -> CO2(g)}$, $\\Delta H_1 = -393.5$ kJ mol⁻¹\n(2) $\\ce{CO(g) + 1/2O2(g) -> CO2(g)}$, $\\Delta H_2 = -283.0$ kJ mol⁻¹",
      ],
      question: {
        kind: "mcq",
        id: "hess-law.combine",
        question: "To get $\\ce{C + 1/2O2 -> CO}$, what do you do with equation (2)?",
        options: [
          { text: "Add it to (1)", feedback: "Adding would put CO on the left. You want CO as a product." },
          {
            text: "Reverse it, then add it to (1)",
            correct: true,
            feedback: "Yes. Reversed, CO is a product and $\\Delta H$ becomes +283.0.",
          },
          { text: "Multiply it by 2", feedback: "The coefficients already match. The issue is which side CO is on." },
        ],
      },
      after: [
        "(1) + reversed (2), cancelling what appears on both sides, gives $\\ce{C + 1/2O2 -> CO}$ with $\\Delta H = -393.5 + 283.0 = -110.5$ kJ mol⁻¹. Found without ever making pure CO.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Combustion reactions are the easiest to measure, so they're the building blocks for Hess's law. The **standard enthalpy of combustion**, $\\Delta_c H^\\ominus$, is the enthalpy change per mole of a substance burnt completely in oxygen, everything in standard states.",
        "It's always negative. Butane in LPG cylinders: −2658 kJ mol⁻¹. Glucose in your cells: −2802 kJ mol⁻¹.",
      ],
    },
    {
      type: "trap",
      messages: ["Look again at $\\ce{C(graphite) + O2(g) -> CO2(g)}$, $\\Delta H^\\ominus = -393.5$ kJ mol⁻¹."],
      question: {
        kind: "mcq",
        id: "hess-law.both",
        question: "This value is:",
        options: [
          {
            text: "Only the enthalpy of combustion of graphite",
            feedback: "It is that. But look at the product too: 1 mol of $\\ce{CO2}$ from elements in their reference states.",
          },
          {
            text: "Only the enthalpy of formation of $\\ce{CO2}$",
            feedback: "It is that. But it's also 1 mol of graphite burnt completely.",
          },
          {
            text: "Both",
            correct: true,
            feedback: "Yes. The same equation fits both definitions, so $\\Delta_c H^\\ominus$(graphite) = $\\Delta_f H^\\ominus(\\ce{CO2})$.",
          },
        ],
      },
      after: ["Same for hydrogen: $\\Delta_c H^\\ominus(\\ce{H2})$ equals $\\Delta_f H^\\ominus(\\ce{H2O(l)})$ = −285.8 kJ mol⁻¹."],
    },
    {
      type: "worked",
      problem: "Methane can't be made directly from carbon and hydrogen in a calorimeter. Find its $\\Delta_f H^\\ominus$ from combustion data (kJ mol⁻¹): C(graphite) −393.5, $\\ce{H2}$ −285.8, $\\ce{CH4}$ −890.3.",
      steps: [
        "Target: $\\ce{C(graphite) + 2H2(g) -> CH4(g)}$.",
        "Burn the elements: C → $\\ce{CO2}$ (−393.5) and 2 $\\ce{H2}$ → 2 $\\ce{H2O}$ (2 × −285.8 = −571.6).",
        "Then run methane's combustion **backwards**: $\\ce{CO2 + 2H2O -> CH4 + 2O2}$, +890.3.",
        "Add: −393.5 − 571.6 + 890.3 = −74.8 kJ mol⁻¹. $\\ce{CO2}$, $\\ce{H2O}$ and $\\ce{O2}$ cancel.",
      ],
      answer: "$\\Delta_f H^\\ominus(\\ce{CH4})$ = −74.8 kJ mol⁻¹.",
    },
    {
      type: "explain-it",
      id: "hess-law.explain-why",
      prompt: "Explain why Hess's law works, using the idea of a state function.",
      modelAnswer:
        "Enthalpy is a state function: its value depends only on the state of the system. So the enthalpy change between reactants and products depends only on the initial and final states, not on the route. Whether the reaction happens in one step or many, the total ΔH must be the same, so the steps' ΔH values add up to the overall ΔH.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hess-law.exam-state",
          question: "State Hess's law of constant heat summation.",
          modelAnswer:
            "If a reaction takes place in several steps, its standard reaction enthalpy is the sum of the standard enthalpies of the intermediate reactions, at the same temperature.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hess-law.exam-ar-combustion",
          question:
            "**Assertion (A):** Standard enthalpy of combustion is always negative.\n**Reason (R):** Combustion reactions are exothermic.",
          options: ar(0, [
            "Correct. Exothermic means $\\Delta H < 0$.",
            "R explains A directly: heat released means negative $\\Delta H$.",
            "R is true. Burning releases heat.",
            "A is true. Every combustion releases heat.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hess-law.exam-methane",
          question:
            "Find $\\Delta_f H^\\ominus$ of $\\ce{CH4(g)}$. $\\Delta_c H^\\ominus$ (kJ mol⁻¹): C(graphite) −393.5, $\\ce{H2(g)}$ −285.8, $\\ce{CH4(g)}$ −890.3.",
          modelAnswer:
            "Target: $\\ce{C(graphite) + 2H2(g) -> CH4(g)}$.\nBurn C and 2 $\\ce{H2}$, then reverse the combustion of $\\ce{CH4}$:\n$\\Delta_f H^\\ominus = -393.5 + 2(-285.8) - (-890.3) = -74.8$ kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hess-law.exam-cycle",
          question: "A → B, $\\Delta H = +40$ kJ. B → C, $\\Delta H = -110$ kJ. What is $\\Delta H$ for C → A?",
          options: [
            { text: "+70 kJ", correct: true, feedback: "Yes. A → C is $40 - 110 = -70$ kJ, so C → A is +70 kJ." },
            { text: "−70 kJ", feedback: "That's A → C. The question asks for the reverse." },
            { text: "+150 kJ", feedback: "Add the steps with their signs: $+40 + (-110)$." },
            { text: "−150 kJ", feedback: "Keep the signs: A → C is $+40 - 110 = -70$ kJ, then reverse it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Hess's law",
          meaning: "If a reaction takes place in several steps, its standard reaction enthalpy is the sum of the standard enthalpies of the intermediate steps, at the same temperature.",
        },
        {
          term: "Standard enthalpy of combustion ($\\Delta_c H^\\ominus$)",
          meaning: "Enthalpy change per mole of a substance when it burns completely in oxygen, all species in their standard states.",
        },
      ],
      formulas: [
        { tex: "\\Delta_r H = \\sum \\Delta_r H_{\\text{steps}}", note: "Hess's law.", units: "kJ mol⁻¹" },
        {
          tex: "\\Delta_r H^\\ominus = \\sum \\Delta_c H^\\ominus_{\\text{reactants}} - \\sum \\Delta_c H^\\ominus_{\\text{products}}",
          note: "From combustion data (note: reactants first, the opposite of formation data).",
          units: "kJ mol⁻¹",
        },
      ],
      points: [
        "Hess's law works because enthalpy is a state function.",
        "$\\Delta_c H^\\ominus$ is always negative.",
        "$\\Delta_c H^\\ominus$(graphite) $= \\Delta_f H^\\ominus(\\ce{CO2}) = -393.5$ kJ mol⁻¹; $\\Delta_c H^\\ominus(\\ce{H2}) = \\Delta_f H^\\ominus(\\ce{H2O(l)}) = -285.8$ kJ mol⁻¹.",
        "Classic result: $\\Delta_f H^\\ominus(\\ce{CO}) = -110.5$ kJ mol⁻¹, found by Hess's law.",
      ],
      mistakes: [
        "Don't forget to change the sign when reversing an equation.",
        "Don't scale the equation without scaling $\\Delta H$.",
      ],
      examTips: [
        "Write the target equation first, then arrange the given equations to match it: reverse (change sign) or multiply (scale $\\Delta H$).",
        "Cancel species that appear on both sides, and check every species in the target is accounted for.",
        "With combustion data, it's reactants minus products. With formation data, products minus reactants.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hess-law.p-state",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Hess's law. Show how it applies to carbon burning to carbon dioxide directly, or first to carbon monoxide and then to carbon dioxide.",
      "modelAnswer": "Hess's law: the total enthalpy change of a reaction is the same whether it takes place in one step or in several steps.\nCarbon can form $\\ce{CO2}$ directly, or form CO first and then burn the CO to $\\ce{CO2}$.\nBy Hess's law, $\\Delta H(\\ce{C -> CO2})$ equals $\\Delta H(\\ce{C -> CO}) + \\Delta H(\\ce{CO -> CO2})$, because enthalpy is a state function."
    },
    {
      "id": "hess-law.p-reverse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For $\\ce{A -> B}$, $\\Delta H = -40$ kJ. For $\\ce{2B -> 2A}$, $\\Delta H$ is",
      "options": [
        {
          "text": "−80 kJ",
          "feedback": "Reversing changes the sign."
        },
        {
          "text": "+40 kJ",
          "feedback": "There are two moles."
        },
        {
          "text": "−40 kJ",
          "feedback": "Reverse and double."
        },
        {
          "text": "+80 kJ",
          "correct": true,
          "feedback": "Reverse the sign and double it."
        }
      ]
    },
    {
      "id": "hess-law.p-ar-state-fn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The enthalpy change of a reaction is the same whether it happens in one step or several.\n**Reason (R):** Enthalpy is a state function.",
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
      "id": "hess-law.p-ch4-formation",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The enthalpies of combustion of methane, carbon (graphite) and hydrogen are −890, −393.5 and −285.8 kJ mol⁻¹. Find the standard enthalpy of formation of methane.",
      "modelAnswer": "We want $\\ce{C(graphite) + 2H2(g) -> CH4(g)}$, built from the three combustion equations by Hess's law.\nAdd the combustion of carbon and twice that of hydrogen, then subtract the combustion of methane: $\\Delta_fH = -393.5 + 2(-285.8) - (-890)$.\nSo the standard enthalpy of formation of methane is about −75.1 kJ mol⁻¹."
    },
    {
      "id": "hess-law.p-case-diamond",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Graphite and diamond both burn to carbon dioxide: $\\ce{C(graphite) + O2 -> CO2}$, ΔH = −393.5 kJ mol⁻¹; $\\ce{C(diamond) + O2 -> CO2}$, ΔH = −395.4 kJ mol⁻¹. The direct change from graphite to diamond can't be measured.",
      "parts": [
        {
          "kind": "mcq",
          "id": "hess-law.p-case-diamond-1",
          "question": "ΔH for $\\ce{C(graphite) -> C(diamond)}$ is",
          "options": [
            {
              "text": "0",
              "feedback": "The two burn with different enthalpies."
            },
            {
              "text": "−1.9 kJ mol⁻¹",
              "feedback": "Subtract the diamond equation from the graphite one."
            },
            {
              "text": "−788.9 kJ mol⁻¹",
              "feedback": "Subtract, don't add."
            },
            {
              "text": "+1.9 kJ mol⁻¹",
              "correct": true,
              "feedback": "−393.5 − (−395.4)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hess-law.p-case-diamond-2",
          "question": "This calculation uses",
          "options": [
            {
              "text": "the zeroth law",
              "feedback": "It's Hess's law."
            },
            {
              "text": "Hess's law",
              "correct": true,
              "feedback": "Combining equations to find an unmeasurable ΔH."
            },
            {
              "text": "the second law",
              "feedback": "It's about enthalpy sums."
            },
            {
              "text": "Le Chatelier's principle",
              "feedback": "That's for equilibria."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hess-law.p-case-diamond-3",
          "question": "Which form of carbon is more stable?",
          "options": [
            {
              "text": "Both equally",
              "feedback": "Their enthalpies differ."
            },
            {
              "text": "Graphite",
              "correct": true,
              "feedback": "It has lower enthalpy."
            },
            {
              "text": "Diamond",
              "feedback": "Diamond has higher enthalpy."
            },
            {
              "text": "Neither",
              "feedback": "Graphite is more stable."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hess-law.p-case-diamond-4",
          "question": "Hess's law works because enthalpy is",
          "options": [
            {
              "text": "a path function",
              "feedback": "It's a state function."
            },
            {
              "text": "a state function",
              "correct": true,
              "feedback": "It depends only on start and end."
            },
            {
              "text": "always negative",
              "feedback": "Not always."
            },
            {
              "text": "measured at constant volume",
              "feedback": "It's because it's a state function."
            }
          ]
        }
      ]
    },
    {
      "id": "hess-law.p-sublimation",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The enthalpy of fusion of ice is 6.0 kJ mol⁻¹ and the enthalpy of vaporisation of water is 44.0 kJ mol⁻¹ (both taken at about the same temperature). Estimate the enthalpy of sublimation of ice.",
      "modelAnswer": "Sublimation (solid to gas) can be done in two steps, melting and then vaporising, so by Hess's law $\\Delta_{sub}H = \\Delta_{fus}H + \\Delta_{vap}H$.\nSo the enthalpy of sublimation is about $6.0 + 44.0 = 50.0$ kJ mol⁻¹."
    },
    {
      "id": "hess-law.p-acetylene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) State Hess's law. (b) The enthalpies of combustion of ethyne ($\\ce{C2H2}$), carbon (graphite) and hydrogen are −1300, −393.5 and −285.8 kJ mol⁻¹. Find the standard enthalpy of formation of ethyne. (c) What does its sign tell you? (d) Why is Hess's law needed here?",
      "modelAnswer": "(a) The enthalpy change for a reaction is the same whether it occurs in one step or in several steps.\n(b) The target is $\\ce{2C(graphite) + H2(g) -> C2H2(g)}$: combine two carbon combustions and one hydrogen combustion, then reverse the ethyne combustion.\nAdding these up, $\\Delta_fH = 2(-393.5) + (-285.8) - (-1300)$, so the enthalpy of formation of ethyne is +227.2 kJ mol⁻¹.\n(c) The positive sign shows ethyne is endothermic: it has more energy than its elements, which is why it releases so much heat on burning.\n(d) Carbon and hydrogen don't combine directly to give only ethyne, so its enthalpy of formation can't be measured directly."
    },
  ],
  // practice-bank:end
};
