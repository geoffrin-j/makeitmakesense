import type { Topic } from "../../schema";
import { ar } from "../shared";

export const peSystem: Topic = {
  id: "pe-system",
  title: "Potential energy of a system of charges",
  summary: "Assembling charges takes work: bring them in one at a time from far away and add up what it cost. That total is stored as potential energy.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two protons are pushed together from far apart to 1 fm. Two separated electrons and protons, though, attract and come together on their own."],
      question: {
        kind: "mcq",
        id: "pe-system.sign",
        question: "What is the sign of the potential energy of a pair of opposite charges?",
        options: [
          {
            text: "Negative: energy is released as they come together",
            correct: true,
            feedback: "Yes. U = kq₁q₂/r with q₁q₂ < 0. To pull them apart you must supply energy.",
          },
          { text: "Positive, like any stored energy", feedback: "For attraction, the system has less energy than when far apart: negative U." },
          { text: "Zero", feedback: "Zero only when infinitely far apart." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Potential energy of two point charges",
      steps: [
        "Bring q₁ from infinity to its position: no work, since there's no field yet.",
        "Bring q₂ from infinity to a point at distance r₁₂ from q₁. It moves in q₁'s potential, $V_1 = \\frac{q_1}{4\\pi\\varepsilon_0 r_{12}}$, so the work needed is $q_2V_1$.",
        "This work is stored as potential energy: $U = \\frac{q_1q_2}{4\\pi\\varepsilon_0 r_{12}}$.",
        "The result doesn't depend on the order in which they are brought in, or the paths taken, because the force is conservative.",
      ],
      result: "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r_{12}}",
    },
    {
      type: "name-it",
      term: "Potential energy of three or more charges",
      statement:
        "Add a term for **every pair** of charges. For three charges:",
      formula: "U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1q_2}{r_{12}} + \\frac{q_1q_3}{r_{13}} + \\frac{q_2q_3}{r_{23}}\\right)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pe-system.four",
        question: "How many pair terms are there for four charges?",
        options: [
          { text: "6", correct: true, feedback: "Yes. 4 × 3/2 = 6 pairs." },
          { text: "4", feedback: "Count every distinct pair." },
          { text: "12", feedback: "Each pair counted once: 6." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Three equal charges +q sit at the corners of an equilateral triangle of side a. A student writes U = kq²/a."],
      question: {
        kind: "mcq",
        id: "pe-system.triangle",
        question: "What's wrong?",
        options: [
          { text: "There are three pairs: U = 3kq²/a", correct: true, feedback: "Yes. Every pair contributes kq²/a." },
          { text: "It should be zero by symmetry", feedback: "All pairs repel: positive energy, not zero." },
          { text: "It should be kq/a", feedback: "Potential energy has q₁q₂." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Charges of +2 μC, −2 μC and +3 μC are placed at the corners of an equilateral triangle of side 30 cm. Find the potential energy of the system.",
      steps: [
        "Pairs: (+2)(−2) = −4, (+2)(+3) = +6, (−2)(+3) = −6; sum = −4 μC².",
        "$U = \\frac{9 \\times 10^9 \\times (-4 \\times 10^{-12})}{0.30}$ $= -0.12$ J.",
      ],
      answer: "U = −0.12 J: the system is bound (energy needed to separate it).",
    },
    {
      type: "explain-it",
      id: "pe-system.explain",
      prompt: "Explain what the potential energy of a system of charges means, and why it does not depend on the order in which the charges are assembled.",
      modelAnswer:
        "The potential energy of a system of charges is the total work done by an external agent in bringing the charges from infinity, where they are far apart and don't interact, to their positions, without acceleration. It is the sum of kq_iq_j/r_ij over every pair. Because the electrostatic force is conservative, the work done depends only on the initial and final positions of the charges, not on the paths or the order in which they are brought in.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pe-system.exam-two",
          question: "Write the potential energy of two point charges q₁ and q₂ a distance r apart.",
          modelAnswer: "U = q₁q₂/(4πε₀r).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pe-system.exam-ar-negative",
          question:
            "**Assertion (A):** The potential energy of a system of two unlike charges is negative.\n**Reason (R):** Work must be done by an external agent to separate two unlike charges.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pe-system.exam-separate",
          question: "How much work is needed to separate charges of +5 μC and −5 μC from 10 cm apart to infinity?",
          modelAnswer: "Initial U = k q₁q₂/r = 9 × 10⁹ × (−25 × 10⁻¹²)/0.1 = −2.25 J; final U = 0.\nWork needed = 0 − (−2.25) = 2.25 J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pe-system.exam-square",
          question: "Four charges +q sit at the corners of a square of side a. The potential energy of the system is:",
          options: [
            { text: "(kq²/a)(4 + √2)", correct: true, feedback: "Yes. 4 sides give 4kq²/a; 2 diagonals give 2kq²/(√2a) = √2 kq²/a." },
            { text: "4kq²/a", feedback: "Don't forget the two diagonal pairs." },
            { text: "6kq²/a", feedback: "The diagonals are longer: √2a." },
            { text: "zero", feedback: "All pairs repel." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r_{12}}", note: "Two charges." },
        { tex: "U = \\sum_{\\text{pairs}}\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_iq_j}{r_{ij}}", note: "n charges: n(n − 1)/2 pairs." },
      ],
      points: [
        "Like charges: U > 0; unlike: U < 0 (bound).",
        "Independent of order and path (conservative force).",
        "Work to separate = final U − initial U.",
      ],
      mistakes: ["Don't miss pairs (e.g. square diagonals).", "Don't drop the signs of charges."],
      examTips: ["List all pairs with their distances before adding."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pe-system.p-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Charges of +2 μC and −3 μC are 0.3 m apart. The potential energy of the system is (k = 9 × 10⁹ N m² C⁻²)",
      "options": [
        {
          "text": "+0.18 J",
          "feedback": "Unlike charges: negative energy."
        },
        {
          "text": "−0.6 J",
          "feedback": "Divide by r, not r²."
        },
        {
          "text": "−0.054 J",
          "feedback": "Divide by r."
        },
        {
          "text": "−0.18 J",
          "correct": true,
          "feedback": "kq₁q₂/r = 9 × 10⁹ × (−6 × 10⁻¹²)/0.3."
        }
      ]
    },
    {
      "id": "pe-system.p-triangle-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Three charges of 1 μC each are at the corners of an equilateral triangle of side 10 cm. Find the potential energy of the system and the work needed to assemble it. (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "There are three pairs, each separated by 0.1 m, so U = 3 × kq²/a.\nU = 3 × 9 × 10⁹ × (10⁻⁶)²/0.1 = 0.27 J.\nThe work needed to bring the charges together from infinity equals this potential energy, 0.27 J."
    },
    {
      "id": "pe-system.p-derive-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the potential energy of a system of two point charges. Charges of +2 μC and +3 μC are 0.5 m apart. Find the energy of the system and the work needed to bring them to 0.25 m apart. (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "Bringing q₁ from infinity needs no work, as there is no field yet.\nBringing q₂ to a distance r from q₁ needs work q₂ × kq₁/r, so the potential energy of the system is U = kq₁q₂/r.\nAt 0.5 m, U = 9 × 10⁹ × 6 × 10⁻¹²/0.5 = 0.108 J.\nAt 0.25 m, U = 9 × 10⁹ × 6 × 10⁻¹²/0.25 = 0.216 J.\nThe work needed to push them closer is the increase in energy, 0.216 − 0.108 = 0.108 J."
    },
    {
      "id": "pe-system.p-assemble-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Charges of +1 μC, +2 μC and −3 μC are placed at the corners of an equilateral triangle of side 0.3 m. (k = 9 × 10⁹ N m² C⁻²)",
      "parts": [
        {
          "kind": "mcq",
          "id": "pe-system.p-assemble-d-1",
          "question": "The potential energy of the system is",
          "options": [
            {
              "text": "zero",
              "feedback": "The charges add to zero, but the pair energies don't."
            },
            {
              "text": "−0.21 J",
              "correct": true,
              "feedback": "k(2 − 6 − 3) × 10⁻¹²/0.3."
            },
            {
              "text": "−0.33 J",
              "feedback": "Use all three pairs with signs."
            },
            {
              "text": "+0.21 J",
              "feedback": "Add the three products with their signs: −7 × 10⁻¹²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-system.p-assemble-d-2",
          "question": "The work needed to separate all three to infinity is",
          "options": [
            {
              "text": "−0.21 J",
              "feedback": "Separating a bound system needs positive work."
            },
            {
              "text": "0.42 J",
              "feedback": "It's −U."
            },
            {
              "text": "zero",
              "feedback": "U isn't zero."
            },
            {
              "text": "+0.21 J",
              "correct": true,
              "feedback": "−U."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-system.p-assemble-d-3",
          "question": "The potential at the centre of the triangle is",
          "options": [
            {
              "text": "infinite",
              "feedback": "No charge is at the centre."
            },
            {
              "text": "negative",
              "feedback": "Total charge is zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "All are equidistant and the charges add to zero."
            },
            {
              "text": "positive",
              "feedback": "Total charge is zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-system.p-assemble-d-4",
          "question": "The field at the centre is",
          "options": [
            {
              "text": "infinite",
              "feedback": "It's finite."
            },
            {
              "text": "not zero",
              "correct": true,
              "feedback": "Fields are vectors and don't cancel here."
            },
            {
              "text": "zero, because the charges add to zero",
              "feedback": "Unequal charges: the vectors don't cancel."
            },
            {
              "text": "zero, because V is zero",
              "feedback": "V = 0 doesn't mean E = 0."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
