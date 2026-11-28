import type { Topic } from "../../schema";
import { ar } from "../shared";

export const specificHeatTheory: Topic = {
  id: "specific-heat-theory",
  title: "Predicting specific heats from kinetic theory",
  summary: "Count the ways a molecule can store energy and you can predict its gas's specific heat, often to within a percent.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Measured $C_v$ for helium is 12.5 J mol⁻¹ K⁻¹; for nitrogen, 20.8."],
      question: {
        kind: "mcq",
        id: "specific-heat-theory.why-more",
        question: "Why does nitrogen need more heat per mole per kelvin?",
        options: [
          {
            text: "Each N₂ molecule also stores energy in rotation, so more heat goes into each degree of warming",
            correct: true,
            feedback: "Yes. Heat goes into every degree of freedom equally; nitrogen has 5, helium only 3.",
          },
          { text: "Nitrogen molecules are heavier", feedback: "Molar heat capacity is per mole, and mass doesn't appear in it. It's about degrees of freedom." },
          { text: "Nitrogen is closer to liquefying", feedback: "At room temperature both are far from liquefying. The extra rotations make the difference." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Monatomic gas: $U = \\frac{3}{2}RT$ per mole, so $C_v = dU/dT = \\frac{3}{2}R$. Then $C_p = C_v + R = \\frac{5}{2}R$.",
        "Rigid diatomic: $U = \\frac{5}{2}RT$, so $C_v = \\frac{5}{2}R$ and $C_p = \\frac{7}{2}R$.",
      ],
    },
    {
      type: "name-it",
      term: "Specific heats of ideal gases",
      statement:
        "With $f$ degrees of freedom (each $\\frac{1}{2}R$ per mole): monatomic $\\gamma = 5/3 \\approx 1.67$; rigid diatomic $\\gamma = 7/5 = 1.40$; diatomic with vibration $C_v = \\frac{7}{2}R$, $\\gamma = 9/7$; polyatomic $C_v = (3 + f)R$ with $f$ vibrational modes. Solids: $C \\approx 3R$.",
      formula: "C_v = \\frac{f}{2}R, \\qquad C_p = \\left(\\frac{f}{2} + 1\\right)R, \\qquad \\gamma = 1 + \\frac{2}{f}",
    },
    {
      type: "derivation",
      title: "Specific heats from equipartition",
      steps: [
        "Each translational or rotational degree of freedom has average energy $\\tfrac12 k_BT$. A vibration has $k_BT$ (half kinetic, half potential). For a mole, $k_BT \\to RT$, and $C_v = \\frac{dU}{dT}$, $C_p = C_v + R$.",
        "Monatomic: 3 translational. $U = \\tfrac32 RT$, so $C_v = \\tfrac32 R$, $C_p = \\tfrac52 R$, $\\gamma = \\tfrac53$.",
        "Rigid diatomic: 3 translational + 2 rotational. $U = \\tfrac52 RT$, so $C_v = \\tfrac52 R$, $C_p = \\tfrac72 R$, $\\gamma = \\tfrac75$.",
        "Diatomic that also vibrates: add $k_BT$ per molecule. $C_v = \\tfrac72 R$, $C_p = \\tfrac92 R$, $\\gamma = \\tfrac97$.",
        "Polyatomic with $f$ vibrational modes: 3 translational + 3 rotational + $f$ vibrations. $C_v = (3 + f)R$, $C_p = (4 + f)R$.",
        "Solid: each atom vibrates in 3 directions, $3k_BT$ per atom. $U = 3RT$, so $C = 3R$.",
      ],
    },
    {
      type: "predict",
      messages: ["Argon is monatomic."],
      question: {
        kind: "mcq",
        id: "specific-heat-theory.argon",
        question: "What does theory predict for its $\\gamma$?",
        options: [
          { text: "5/3 ≈ 1.67", correct: true, feedback: "Yes. $C_p/C_v = \\frac{5}{2}R/\\frac{3}{2}R$. Measured: 1.67." },
          { text: "7/5 = 1.40", feedback: "That's for a rigid diatomic gas." },
          { text: "1", feedback: "$C_p$ is always larger than $C_v$, so $\\gamma > 1$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The rigid-dumbbell model predicts $C_v = \\frac{5}{2}R = 20.8$ J mol⁻¹ K⁻¹ for chlorine (Cl₂). The measured value is about 25.7."],
      question: {
        kind: "mcq",
        id: "specific-heat-theory.chlorine",
        question: "What best explains the extra?",
        options: [
          {
            text: "Cl₂ molecules also vibrate at room temperature, adding energy modes",
            correct: true,
            feedback: "Yes. Including vibration (another $R$ per mole) brings the prediction close to experiment.",
          },
          { text: "Equipartition doesn't apply to chlorine", feedback: "It applies; the rigid model just leaves out vibration." },
          { text: "Chlorine is a liquid at room temperature", feedback: "Chlorine is a gas at room temperature. Its molecules vibrate." },
        ],
      },
      after: ["At very low temperatures, measured specific heats drop below these predictions: some modes 'freeze out'. Explaining that needed quantum mechanics."],
    },
    {
      type: "worked",
      problem: "How much heat is needed to warm 3.0 mol of argon by 10 K at constant volume? And 3.0 mol of nitrogen? ($R = 8.31$ J mol⁻¹ K⁻¹)",
      steps: [
        "Argon is monatomic: $C_v = \\tfrac32 R \\approx 12.5$ J mol⁻¹ K⁻¹. $Q = 3.0 \\times 12.5 \\times 10 \\approx 374$ J.",
        "Nitrogen is a rigid diatomic at room temperature: $C_v = \\tfrac52 R \\approx 20.8$ J mol⁻¹ K⁻¹. $Q = 3.0 \\times 20.8 \\times 10 \\approx 623$ J.",
        "Nitrogen needs more because part of the heat goes into rotation.",
      ],
      answer: "About 370 J for argon; about 620 J for nitrogen.",
    },
    {
      type: "explain-it",
      id: "specific-heat-theory.explain-solid",
      prompt: "Use equipartition to show that the molar heat capacity of a solid is about $3R$.",
      modelAnswer:
        "Each atom in a solid vibrates about its fixed position in three dimensions, like three oscillators. Each oscillator has kinetic and potential energy, so it averages $k_BT$; three of them give $3k_BT$ per atom. For a mole, $U = 3k_BTN_A = 3RT$. A solid barely expands, so $\\Delta Q \\approx \\Delta U$, and $C = dU/dT = 3R \\approx 25$ J mol⁻¹ K⁻¹.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "specific-heat-theory.exam-gamma",
          question: "Write the values of $C_v$, $C_p$ and $\\gamma$ for a monatomic ideal gas.",
          modelAnswer: "$C_v = \\frac{3}{2}R$, $C_p = \\frac{5}{2}R$, $\\gamma = \\frac{5}{3}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "specific-heat-theory.exam-ar-gamma",
          question:
            "**Assertion (A):** $\\gamma$ is smaller for diatomic gases than for monatomic gases.\n**Reason (R):** $\\gamma = 1 + 2/f$, and diatomic molecules have more degrees of freedom.",
          options: ar(0, [
            "Correct. More degrees of freedom, smaller $2/f$.",
            "R gives the formula that makes A true, so it does explain it.",
            "R is true: $f = 3$ gives 5/3, $f = 5$ gives 7/5.",
            "A is true: 1.40 < 1.67.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "specific-heat-theory.exam-helium",
          question: "A rigid 22.4 L cylinder holds helium at STP. How much heat raises its temperature by 20 K? ($R = 8.31$ J mol⁻¹ K⁻¹)",
          modelAnswer: "22.4 L at STP is 1 mol. Rigid, so constant volume: $Q = \\mu C_v\\Delta T$ $= 1 \\times \\frac{3}{2}(8.31) \\times 20$ $\\approx 249$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "specific-heat-theory.exam-mixture",
          question: "1 mol of helium is mixed with 1 mol of nitrogen (rigid diatomic). What is $\\gamma$ for the mixture?",
          options: [
            { text: "1.5", correct: true, feedback: "Yes. $C_v = \\frac{1}{2}(\\frac{3}{2} + \\frac{5}{2})R = 2R$, $C_p = 3R$, so $\\gamma = 1.5$." },
            { text: "1.53, the average of 1.67 and 1.40", feedback: "Don't average the $\\gamma$s. Average the heat capacities, then divide." },
            { text: "1.40", feedback: "That's nitrogen alone. Helium raises it." },
            { text: "1.67", feedback: "That's helium alone." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Degrees of freedom", meaning: "The number of independent ways in which a molecule can move and store energy (translation, rotation, vibration)." },
        { term: "Law of equipartition of energy", meaning: "In thermal equilibrium, the energy of a molecule is shared equally among its degrees of freedom: $\\tfrac{1}{2}k_BT$ for each translational and rotational degree, $k_BT$ for each vibrational mode." },
      ],
      formulas: [
        { tex: "C_v = \\frac{f}{2}R,\\quad C_p = \\left(\\frac{f}{2} + 1\\right)R,\\quad \\gamma = 1 + \\frac{2}{f}", note: "$f$ = degrees of freedom.", units: "J mol⁻¹ K⁻¹" },
      ],
      points: [
        "Monatomic: $C_v = \\frac{3}{2}R$, $\\gamma = 1.67$.",
        "Rigid diatomic: $C_v = \\frac{5}{2}R$, $\\gamma = 1.40$; with vibration $\\frac{7}{2}R$, $\\gamma = 9/7$.",
        "Solids: $3R$ (each atom a 3D oscillator).",
        "Low-temperature deviations need quantum theory.",
      ],
      mistakes: [
        "Don't average $\\gamma$ values for a mixture; average $C_v$ and $C_p$.",
        "Don't forget $C_p - C_v = R$ for every ideal gas.",
      ],
      examTips: [
        "Mixtures: average the heat capacities (by moles), then find $\\gamma$.",
        "Constant volume (rigid cylinder) means use $C_v$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "specific-heat-theory.p-gamma-mono",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For a monatomic ideal gas, $\\gamma = C_p/C_v$ is",
      "options": [
        {
          "text": "4/3",
          "feedback": "That's a non-linear polyatomic gas."
        },
        {
          "text": "9/7",
          "feedback": "That's a diatomic gas with vibration."
        },
        {
          "text": "7/5",
          "feedback": "That's a rigid diatomic gas."
        },
        {
          "text": "5/3",
          "correct": true,
          "feedback": "$C_p/C_v = \\tfrac52 R / \\tfrac32 R$."
        }
      ]
    },
    {
      "id": "specific-heat-theory.p-diatomic",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Use equipartition to find $C_v$ for a rigid diatomic gas. How does it change if the molecules also vibrate? ($R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "A rigid diatomic molecule has 5 degrees of freedom (3 translational, 2 rotational), so $U = \\tfrac52 RT$ per mole and $C_v = \\tfrac52 R \\approx 20.8$ J mol⁻¹ K⁻¹.\nA vibrating molecule gains $k_BT$ per molecule for its vibrational mode, so $C_v = \\tfrac72 R \\approx 29.1$ J mol⁻¹ K⁻¹."
    },
    {
      "id": "specific-heat-theory.p-mono-cv",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Use the law of equipartition to find $C_v$, $C_p$ and $\\gamma$ for a monatomic ideal gas.",
      "modelAnswer": "A monatomic molecule has 3 degrees of freedom, so its average energy is $\\tfrac32 k_BT$, and 1 mol has internal energy $U = \\tfrac32 RT$.\nSo $C_v = dU/dT = \\tfrac32 R$, and by Mayer's relation $C_p = C_v + R = \\tfrac52 R$.\nThe ratio of specific heats is $\\gamma = C_p/C_v = 5/3 \\approx 1.67$."
    },
    {
      "id": "specific-heat-theory.p-cv-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Use equipartition to predict $C_v$, $C_p$ and $\\gamma$ for (a) a monatomic gas, (b) a rigid diatomic gas, (c) a diatomic gas whose molecules also vibrate. (d) What does the theory predict for solids?",
      "modelAnswer": "(a) A monatomic gas has $C_v = \\tfrac32 R$, $C_p = \\tfrac52 R$ and $\\gamma = 5/3 \\approx 1.67$.\n(b) A rigid diatomic gas has $C_v = \\tfrac52 R$, $C_p = \\tfrac72 R$ and $\\gamma = 7/5 = 1.4$.\n(c) With vibration, each molecule gains $k_BT$ more, so $C_v = \\tfrac72 R$, $C_p = \\tfrac92 R$ and $\\gamma = 9/7 \\approx 1.29$.\n(d) In a solid, each atom oscillates in three directions, with $k_BT$ of energy per direction, so the energy per mole is $3RT$.\nSo the molar specific heat of a solid is predicted to be $3R \\approx 25$ J mol⁻¹ K⁻¹, which matches many solids at room temperature."
    },
    {
      "id": "specific-heat-theory.p-mix",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A mixture contains 1 mol of helium and 1 mol of oxygen (treated as rigid diatomic). Find (a) $C_v$ of the mixture per mole, (b) $C_p$, (c) $\\gamma$, (d) the total internal energy at 300 K. ($R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "(a) The mixture's $C_v$ is the mole-weighted average: $\\dfrac{1 \\times \\tfrac32 R + 1 \\times \\tfrac52 R}{2} = 2R \\approx 16.6$ J mol⁻¹ K⁻¹.\n(b) Mayer's relation still holds for the mixture, so $C_p = C_v + R = 3R$.\n(c) So the ratio of specific heats is $\\gamma = 3R/2R = 1.5$, between the values for the two gases.\n(d) The internal energy is $U = \\tfrac32 RT + \\tfrac52 RT = 4RT$ for the two moles together.\nSo at 300 K the total internal energy is $4 \\times 8.31 \\times 300 \\approx 9970$ J."
    },
    {
      "id": "specific-heat-theory.p-ar-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The molar specific heat of many solids at room temperature is about $3R$.\n**Reason (R):** Each atom in a solid behaves like a 3-D oscillator with $k_BT$ of energy per direction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. $3k_BT$ per atom gives $3R$ per mole."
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
      "id": "specific-heat-theory.p-case-cv",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Using equipartition, $C_v = \\tfrac{f}{2}R$, $C_p = C_v + R$ and $\\gamma = 1 + 2/f$, where $f$ is the number of degrees of freedom.",
      "parts": [
        {
          "kind": "mcq",
          "id": "specific-heat-theory.p-case-cv-1",
          "question": "For a rigid diatomic gas ($f = 5$), $\\gamma$ is",
          "options": [
            {
              "text": "1.29",
              "feedback": "That's with vibration."
            },
            {
              "text": "2.5",
              "feedback": "That's $C_v/R$."
            },
            {
              "text": "1.67",
              "feedback": "That's monatomic."
            },
            {
              "text": "1.4",
              "correct": true,
              "feedback": "1 + 2/5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "specific-heat-theory.p-case-cv-2",
          "question": "For a monatomic gas, $C_v$ is about",
          "options": [
            {
              "text": "12.5 J mol⁻¹ K⁻¹",
              "correct": true,
              "feedback": "1.5 × 8.3."
            },
            {
              "text": "24.9 J mol⁻¹ K⁻¹",
              "feedback": "That's 3R."
            },
            {
              "text": "8.3 J mol⁻¹ K⁻¹",
              "feedback": "That's R."
            },
            {
              "text": "20.8 J mol⁻¹ K⁻¹",
              "feedback": "That's diatomic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "specific-heat-theory.p-case-cv-3",
          "question": "If diatomic molecules also vibrate, $C_v$ becomes",
          "options": [
            {
              "text": "$\\tfrac92 R$",
              "feedback": "That's $C_p$."
            },
            {
              "text": "$\\tfrac72 R$",
              "correct": true,
              "feedback": "Vibration adds R per mole."
            },
            {
              "text": "$\\tfrac52 R$",
              "feedback": "That's rigid."
            },
            {
              "text": "$3R$",
              "feedback": "It's 7/2 R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "specific-heat-theory.p-case-cv-4",
          "question": "For solids, kinetic theory predicts a molar specific heat of about",
          "options": [
            {
              "text": "zero",
              "feedback": "Solids store heat."
            },
            {
              "text": "$\\tfrac52 R$",
              "feedback": "That's diatomic gas."
            },
            {
              "text": "$\\tfrac32 R$",
              "feedback": "Solids also have potential energy."
            },
            {
              "text": "$3R$",
              "correct": true,
              "feedback": "Each atom: 3 oscillation directions × $k_BT$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
