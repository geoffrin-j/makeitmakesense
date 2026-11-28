import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gasSpecificHeats: Topic = {
  id: "gas-specific-heats",
  title: "Specific heats of gases: Cp − Cv = R",
  summary: "Heat a gas in a sealed tin, then in a balloon. The balloon needs more heat for the same warming. Why?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You heat one mole of air by 10 K twice: once in a rigid sealed tin, once in a balloon that expands freely at constant pressure."],
      question: {
        kind: "mcq",
        id: "gas-specific-heats.balloon",
        question: "Which needs more heat?",
        options: [
          {
            text: "The balloon",
            correct: true,
            feedback: "Yes. In the balloon the gas also expands and does work on the air outside, so it needs extra heat for that.",
          },
          { text: "The sealed tin", feedback: "In the tin all the heat goes into internal energy. The balloon needs that plus the work of expanding." },
          { text: "Both need the same: same gas, same warming", feedback: "The warming is the same, but the balloon's gas also does work as it expands." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Molar specific heats of a gas",
      statement:
        "$C_v$: heat per mole per kelvin at constant volume. $C_p$: at constant pressure. For an ideal gas they differ by exactly $R$ (Mayer's relation). Their ratio is $\\gamma = C_p/C_v$.",
      formula: "C_p - C_v = R, \\qquad \\gamma = \\frac{C_p}{C_v}",
    },
    {
      type: "derivation",
      title: "Mayer's relation $C_p - C_v = R$",
      steps: [
        "Take one mole of an ideal gas. At constant volume no work is done, so all the heat raises the internal energy: $C_v = \\frac{\\Delta U}{\\Delta T}$.",
        "At constant pressure the heat also does work $P\\Delta V$: $C_p = \\frac{\\Delta U}{\\Delta T} + P\\frac{\\Delta V}{\\Delta T}$.",
        "An ideal gas's $U$ depends only on $T$, so $\\frac{\\Delta U}{\\Delta T}$ is the same in both cases: it's $C_v$.",
        "From $PV = RT$ at constant $P$: $P\\Delta V = R\\Delta T$. So $C_p = C_v + R$.",
      ],
      result: "C_p - C_v = R",
    },
    {
      type: "chat",
      messages: [
        "Why exactly $R$? At constant volume, $\\Delta W = 0$, so all the heat raises $U$: $C_v = \\Delta U/\\Delta T$.",
        "At constant pressure, $\\Delta Q = \\Delta U + P\\Delta V$, and for one mole $P\\Delta V = R\\Delta T$. So $C_p = C_v + R$. (For an ideal gas $U$ depends only on $T$, so $\\Delta U$ is the same both times.)",
      ],
    },
    {
      type: "predict",
      messages: ["For helium, $C_p = 20.8$ J mol⁻¹ K⁻¹ and $C_v = 12.5$ J mol⁻¹ K⁻¹."],
      question: {
        kind: "mcq",
        id: "gas-specific-heats.helium",
        question: "What are $C_p - C_v$ and $\\gamma$?",
        options: [
          { text: "8.3 J mol⁻¹ K⁻¹ and about 1.67", correct: true, feedback: "Yes. $C_p - C_v \\approx R = 8.31$; $\\gamma = 20.8/12.5 \\approx 1.66$, as expected for a monatomic gas." },
          { text: "33.3 J mol⁻¹ K⁻¹ and about 0.60", feedback: "Subtract, don't add; and $\\gamma = C_p/C_v$, which is more than 1." },
          { text: "8.3 J mol⁻¹ K⁻¹ and about 0.60", feedback: "The difference is right. $\\gamma$ is $C_p/C_v$, so it's greater than 1." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Nitrogen has $C_v = 20.8$ J mol⁻¹ K⁻¹. You heat 2 mol by 10 K at constant pressure."],
      question: {
        kind: "mcq",
        id: "gas-specific-heats.nitrogen",
        question: "How much of the heat goes into work?",
        options: [
          { text: "About 166 J", correct: true, feedback: "Yes. $W = \\mu R\\Delta T = 2 \\times 8.31 \\times 10$. Total heat $= \\mu C_p\\Delta T = 2 \\times 29.1 \\times 10 = 582$ J; the other 416 J raises $U$." },
          { text: "About 582 J", feedback: "That's the total heat. Only $\\mu R\\Delta T$ of it is work." },
          { text: "None: work is done only when you push a piston", feedback: "The gas itself pushes its surroundings as it expands: $W = P\\Delta V = \\mu R\\Delta T$." },
        ],
      },
      after: ["Solids barely expand, so for them one heat capacity is enough. Treating each atom as a 3D oscillator predicts $C = 3R \\approx 25$ J mol⁻¹ K⁻¹, which matches most solids at room temperature."],
    },
    {
      type: "worked",
      problem: "How much heat raises the temperature of 2.0 mol of oxygen by 20 K (a) at constant volume, (b) at constant pressure? ($C_v = 20.8$ J mol⁻¹ K⁻¹, $R = 8.3$ J mol⁻¹ K⁻¹)",
      steps: [
        "(a) $Q_v = \\mu C_v\\Delta T = 2.0 \\times 20.8 \\times 20$ $\\approx 830$ J.",
        "(b) $C_p = C_v + R = 29.1$ J mol⁻¹ K⁻¹, so $Q_p = 2.0 \\times 29.1 \\times 20$ $\\approx 1160$ J.",
        "The extra 330 J at constant pressure is the work the gas does pushing outwards: $\\mu R\\Delta T = 2.0 \\times 8.3 \\times 20$.",
      ],
      answer: "About 830 J at constant volume; about 1160 J at constant pressure.",
    },
    {
      type: "explain-it",
      id: "gas-specific-heats.explain-mayer",
      prompt: "Derive $C_p - C_v = R$ for one mole of an ideal gas.",
      modelAnswer:
        "First law: $\\Delta Q = \\Delta U + P\\Delta V$. At constant volume, $\\Delta V = 0$, so $C_v = \\Delta U/\\Delta T$. At constant pressure, $C_p = \\Delta U/\\Delta T + P\\Delta V/\\Delta T$. For an ideal gas $U$ depends only on $T$, so the first term equals $C_v$. From $PV = RT$ at constant $P$, $P\\Delta V = R\\Delta T$, so the second term is $R$. Hence $C_p = C_v + R$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gas-specific-heats.exam-why-bigger",
          question: "Why is $C_p$ greater than $C_v$ for a gas?",
          modelAnswer: "At constant pressure the gas expands and does work, so extra heat is needed for the same temperature rise.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gas-specific-heats.exam-ar-solid",
          question:
            "**Assertion (A):** For solids, the difference between $C_p$ and $C_v$ is usually ignored.\n**Reason (R):** Solids expand very little on heating, so the work done against atmospheric pressure is negligible.",
          options: ar(0, [
            "Correct. Tiny $\\Delta V$ means tiny $P\\Delta V$, so $C_p \\approx C_v$.",
            "R is the reason, so it does explain A.",
            "R is true: thermal expansion of solids is small.",
            "A is true: one molar heat capacity, about $3R$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gas-specific-heats.exam-n2",
          question: "How much heat is needed to raise the temperature of 14 g of nitrogen by 20 K at constant pressure? ($C_p = 29.1$ J mol⁻¹ K⁻¹, molar mass 28 g mol⁻¹)",
          modelAnswer: "$\\mu = 14/28 = 0.50$ mol.\n$Q = \\mu C_p\\Delta T$ $= 0.50 \\times 29.1 \\times 20$ $\\approx 291$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gas-specific-heats.exam-calorie",
          question: "One calorie is defined as the heat that raises 1 g of water from 14.5 °C to 15.5 °C. Why was a specific interval chosen?",
          options: [
            {
              text: "Water's specific heat varies slightly with temperature",
              correct: true,
              feedback: "Yes. It changes a little between 0 and 100 °C, so a precise definition needs a precise interval. (1 cal ≈ 4.186 J.)",
            },
            { text: "Water boils at 15 °C at low pressure", feedback: "That's not it. Water's specific heat isn't quite constant." },
            { text: "Thermometers are only accurate near 15 °C", feedback: "It's about water's specific heat changing slightly with temperature." },
            { text: "It's arbitrary; any interval gives the same", feedback: "Not exactly: specific heat varies slightly with temperature." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Molar specific heat at constant volume ($C_v$)", meaning: "The heat needed to raise the temperature of 1 mol of a gas by 1 K at constant volume." },
        { term: "Molar specific heat at constant pressure ($C_p$)", meaning: "The heat needed to raise the temperature of 1 mol of a gas by 1 K at constant pressure." },
      ],
      formulas: [
        { tex: "C_p - C_v = R", note: "Mayer's relation, ideal gas.", units: "J mol⁻¹ K⁻¹" },
        { tex: "\\gamma = \\frac{C_p}{C_v}", note: "Ratio of specific heats.", units: "no unit" },
      ],
      points: [
        "$C_p > C_v$: at constant pressure the gas also does work.",
        "He: $C_v = 12.5$, $C_p = 20.8$ J mol⁻¹ K⁻¹. N₂: 20.8 and 29.1.",
        "Solids: $C \\approx 3R$ (about 25 J mol⁻¹ K⁻¹).",
        "1 cal = 4.186 J.",
      ],
      mistakes: [
        "Don't say $C_v > C_p$.",
        "Don't use $C_p$ for a rigid (constant-volume) container.",
      ],
      examTips: [
        "Derive $C_p - C_v = R$ from the first law and $PV = RT$.",
        "At constant pressure, work done $= \\mu R\\Delta T$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gas-specific-heats.p-cp-cv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For an ideal gas, $C_p$ is greater than $C_v$ because, at constant pressure,",
      "options": [
        {
          "text": "the molecules move faster",
          "feedback": "At the same temperature the molecular speeds are the same."
        },
        {
          "text": "the gas loses heat to the surroundings",
          "feedback": "The difference is the work of expansion, $R$ per mole per kelvin."
        },
        {
          "text": "the gas also does work as it expands",
          "correct": true,
          "feedback": "Extra heat is needed for this work, on top of raising the internal energy."
        },
        {
          "text": "the internal energy rises more",
          "feedback": "For the same temperature rise, $\\Delta U$ is the same in both cases."
        }
      ]
    },
    {
      "id": "gas-specific-heats.p-mayer-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "For nitrogen, $C_v = 20.8$ J mol⁻¹ K⁻¹. Find $C_p$ and $\\gamma$. Take $R = 8.31$ J mol⁻¹ K⁻¹.",
      "modelAnswer": "By Mayer's relation, $C_p = C_v + R = 20.8 + 8.31 \\approx 29.1$ J mol⁻¹ K⁻¹.\nThe ratio of specific heats is $\\gamma = C_p/C_v = 29.1/20.8 \\approx 1.40$, as expected for a diatomic gas."
    },
    {
      "id": "gas-specific-heats.p-mayer-derive",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Derive Mayer's relation $C_p - C_v = R$ for an ideal gas.",
      "modelAnswer": "At constant volume no work is done, so the heat needed to raise 1 mol by $\\Delta T$ is all internal energy: $C_v\\Delta T = \\Delta U$.\nAt constant pressure the gas also does work $P\\Delta V = R\\Delta T$ (from $PV = RT$), so $C_p\\Delta T = \\Delta U + R\\Delta T$.\nThe internal energy of an ideal gas depends only on temperature, so $\\Delta U$ is the same in both cases, which gives $C_p - C_v = R$."
    },
    {
      "id": "gas-specific-heats.p-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define the molar specific heats $C_v$ and $C_p$. (b) Why is $C_p$ greater than $C_v$? (c) Derive $C_p - C_v = R$. (d) Give the value of $\\gamma$ for monatomic and diatomic gases.",
      "modelAnswer": "(a) $C_v$ is the heat needed to raise the temperature of 1 mol of gas by 1 K at constant volume, and $C_p$ is the same at constant pressure.\n(b) At constant pressure the gas expands and does work, so extra heat is needed on top of the rise in internal energy.\n(c) At constant volume $C_v\\Delta T = \\Delta U$, and at constant pressure $C_p\\Delta T = \\Delta U + P\\Delta V$.\nFor 1 mol of ideal gas $P\\Delta V = R\\Delta T$, and $\\Delta U$ is the same in both cases, so $C_p - C_v = R$.\n(d) For a monatomic gas $\\gamma = 5/3 \\approx 1.67$, and for a diatomic gas $\\gamma = 7/5 = 1.4$."
    },
    {
      "id": "gas-specific-heats.p-ar-cp-cv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $C_p$ is greater than $C_v$ for an ideal gas.\n**Reason (R):** At constant pressure, the gas also does work as it expands.",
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "gas-specific-heats.p-case-specific",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For an ideal gas, $C_p - C_v = R$ (Mayer's relation) and $\\gamma = C_p/C_v$. Take $R = 8.3$ J mol⁻¹ K⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gas-specific-heats.p-case-specific-1",
          "question": "For a monatomic gas, $C_v = \\tfrac32 R$. Its $C_p$ is",
          "options": [
            {
              "text": "$3R$",
              "feedback": "$\\tfrac32 R + R$."
            },
            {
              "text": "$\\tfrac12 R$",
              "feedback": "Add, don't subtract."
            },
            {
              "text": "$\\tfrac52 R$",
              "correct": true,
              "feedback": "Add R."
            },
            {
              "text": "$\\tfrac72 R$",
              "feedback": "That's diatomic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-specific-heats.p-case-specific-2",
          "question": "Its $\\gamma$ is",
          "options": [
            {
              "text": "7/5",
              "feedback": "That's diatomic."
            },
            {
              "text": "3/5",
              "feedback": "It's $C_p/C_v$."
            },
            {
              "text": "5/3",
              "correct": true,
              "feedback": "$\\tfrac52 / \\tfrac32$."
            },
            {
              "text": "1",
              "feedback": "$C_p > C_v$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-specific-heats.p-case-specific-3",
          "question": "The heat needed to raise 2 mol of a monatomic gas by 10 K at constant volume is about",
          "options": [
            {
              "text": "83 J",
              "feedback": "Multiply by 2 mol."
            },
            {
              "text": "415 J",
              "feedback": "That's at constant pressure."
            },
            {
              "text": "166 J",
              "feedback": "Use $C_v = 1.5R$."
            },
            {
              "text": "249 J",
              "correct": true,
              "feedback": "$2 \\times 1.5 \\times 8.3 \\times 10$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-specific-heats.p-case-specific-4",
          "question": "At constant pressure, the same heating needs about",
          "options": [
            {
              "text": "415 J",
              "correct": true,
              "feedback": "$2 \\times 2.5 \\times 8.3 \\times 10$."
            },
            {
              "text": "830 J",
              "feedback": "2 × 2.5 × 83 = 415."
            },
            {
              "text": "249 J",
              "feedback": "At constant pressure the gas also does work."
            },
            {
              "text": "166 J",
              "feedback": "Use $C_p = 2.5R$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
