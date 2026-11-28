import type { Topic } from "../../schema";
import { ar } from "../shared";

export const solenoid: Topic = {
  id: "solenoid",
  title: "The solenoid",
  summary: "Wind a wire into a long tight coil and you get a strong, uniform field inside and almost none outside: the heart of every electromagnet and MRI scanner.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A long coil of wire, tightly wound, carries a steady current."],
      question: {
        kind: "mcq",
        id: "solenoid.inside",
        question: "What is the field like well inside it, away from the ends?",
        options: [
          {
            text: "Strong, uniform and along the axis",
            correct: true,
            feedback: "Yes. The fields of neighbouring turns add inside and cancel outside.",
          },
          { text: "Zero, because the turns cancel", feedback: "They reinforce inside; it's outside that they nearly cancel." },
          { text: "Strongest near the wire, weak on the axis", feedback: "Inside a long solenoid it's the same across the cross-section." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each turn is like a circular loop. Between neighbouring turns, their fields cancel; inside, they all point along the axis and add up.",
        "For an ideal long solenoid, the field inside is uniform and parallel to the axis, and the field outside is practically zero. The field lines look like a bar magnet's: one end acts as a north pole and the other as a south pole.",
      ],
    },
    {
      type: "derivation",
      title: "Field inside a long solenoid",
      steps: [
        "Let the solenoid have n turns per unit length, each carrying current I. Take a rectangular loop abcd with side ab of length h inside, along the axis, and cd outside.",
        "Along ab, B is uniform and along the path: contribution Bh. Along the short sides bc and da, B is perpendicular to the path (or zero outside): no contribution. Along cd outside, B ≈ 0.",
        "So $\\oint \\vec B \\cdot d\\vec l = Bh$. The loop is threaded by nh turns, each carrying I: $I_{enc} = nhI$.",
        "Ampere's law: $Bh = \\mu_0 nhI$.",
      ],
      result: "B = \\mu_0 nI",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "solenoid.radius",
        question: "Does the field inside a long solenoid depend on its radius?",
        options: [
          { text: "No: B = μ₀nI depends only on turns per unit length and current", correct: true, feedback: "Yes. A fatter solenoid with the same n and I has the same B." },
          { text: "Yes: a bigger radius gives a weaker field", feedback: "That's a single loop. The long solenoid result has no radius." },
          { text: "Yes: a bigger radius gives a stronger field", feedback: "R doesn't appear in B = μ₀nI." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A solenoid has 500 turns over 50 cm. A student uses n = 500 in B = μ₀nI."],
      question: {
        kind: "mcq",
        id: "solenoid.n",
        question: "What should n be?",
        options: [
          { text: "1000 turns per metre", correct: true, feedback: "Yes. n is turns per unit length: 500/0.5 m." },
          { text: "500", feedback: "That's the total number of turns." },
          { text: "250 per metre", feedback: "Divide turns by length in metres: 500/0.5." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A solenoid 0.5 m long has 500 turns and carries 2 A. Find the field inside it. What happens if an iron core of relative permeability 400 is placed inside? (Take B = μ₀μᵣnI.)",
      steps: [
        "$n = \\frac{500}{0.5} = 1000$ m⁻¹.",
        "$B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 1000 \\times 2$ $\\approx 2.5 \\times 10^{-3}$ T.",
        "With the iron core: $B \\approx 400 \\times 2.5 \\times 10^{-3}$ $\\approx 1.0$ T.",
      ],
      answer: "About 2.5 mT; about 1 T with the iron core.",
    },
    {
      type: "explain-it",
      id: "solenoid.explain",
      prompt: "Using Ampere's circuital law, derive the magnetic field inside a long solenoid.",
      modelAnswer:
        "Inside a long solenoid with n turns per unit length carrying current I, the field is uniform and along the axis, and outside it is practically zero. Take a rectangular loop with one side of length h inside, parallel to the axis, and the opposite side outside. The inside side contributes Bh to ∮B·dl; the two short sides contribute nothing, because B is perpendicular to them or zero; the outside side contributes nothing because B is zero there. The loop is threaded by nh turns, so the current enclosed is nhI. Ampere's law gives Bh = μ₀nhI, so B = μ₀nI.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "solenoid.exam-formula",
          question: "Write the magnetic field inside a long solenoid.",
          modelAnswer: "B = μ₀nI, where n is the number of turns per unit length.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "solenoid.exam-ar-outside",
          question:
            "**Assertion (A):** The field outside a long, tightly wound solenoid is nearly zero.\n**Reason (R):** Outside the solenoid, the fields of neighbouring turns nearly cancel.",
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
          id: "solenoid.exam-current",
          question: "A solenoid with 2000 turns per metre must produce a field of 5 × 10⁻³ T. What current is needed?",
          modelAnswer: "From B = μ₀nI, I = B/(μ₀n) = 5 × 10⁻³/(4π × 10⁻⁷ × 2000).\nI ≈ 2.0 A.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "solenoid.exam-end",
          question: "At the ends of a long solenoid, on its axis, the field is about:",
          options: [
            { text: "half the field inside", correct: true, feedback: "Yes. Only one side of the end has turns: ½μ₀nI." },
            { text: "equal to the field inside", feedback: "The turns only extend in one direction from an end." },
            { text: "zero", feedback: "Half the turns still contribute." },
            { text: "twice the field inside", feedback: "It's weaker at the ends." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "B = \\mu_0 nI", note: "Inside a long solenoid; n = turns per metre." },
        { tex: "B_{end} \\approx \\frac12\\mu_0 nI", note: "At the ends, on the axis." },
      ],
      points: [
        "Field inside: uniform, along the axis. Outside: nearly zero.",
        "Doesn't depend on radius or length (for a long solenoid).",
        "Field lines like a bar magnet's; an iron core strengthens it greatly.",
      ],
      mistakes: ["n is per metre, not the total number of turns."],
      examTips: ["Draw the rectangular Ampere loop and explain each side's contribution."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "solenoid.p-formula",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The magnetic field inside a long solenoid with n turns per unit length carrying current I is",
      "options": [
        {
          "text": "μ₀nI/2",
          "feedback": "That's at the ends."
        },
        {
          "text": "μ₀I/2πr",
          "feedback": "That's a long straight wire."
        },
        {
          "text": "μ₀nI",
          "correct": true,
          "feedback": "From Ampere's law."
        },
        {
          "text": "μ₀I/2R",
          "feedback": "That's the centre of a loop."
        }
      ]
    },
    {
      "id": "solenoid.p-mri-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A laboratory electromagnet is a long solenoid 1.5 m long with 3000 turns of wire, carrying a current of 50 A. Well inside it, the field is uniform.",
      "parts": [
        {
          "kind": "mcq",
          "id": "solenoid.p-mri-e-1",
          "question": "The number of turns per metre is",
          "options": [
            {
              "text": "1500",
              "feedback": "3000/1.5 = 2000."
            },
            {
              "text": "3000",
              "feedback": "That's the total; divide by the length."
            },
            {
              "text": "4500",
              "feedback": "Divide, don't multiply."
            },
            {
              "text": "2000",
              "correct": true,
              "feedback": "3000/1.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solenoid.p-mri-e-2",
          "question": "The field inside is about",
          "options": [
            {
              "text": "1.3 T",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "0.19 T",
              "feedback": "Use n = 2000, not 3000."
            },
            {
              "text": "0.13 T",
              "correct": true,
              "feedback": "μ₀nI = 4π × 10⁻⁷ × 2000 × 50."
            },
            {
              "text": "0.063 T",
              "feedback": "That's at the ends (half)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solenoid.p-mri-e-3",
          "question": "If the current is doubled, the field inside",
          "options": [
            {
              "text": "stays the same",
              "feedback": "B depends on I."
            },
            {
              "text": "doubles",
              "correct": true,
              "feedback": "B ∝ I."
            },
            {
              "text": "halves",
              "feedback": "More current, more field."
            },
            {
              "text": "quadruples",
              "feedback": "B ∝ I, not I²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solenoid.p-mri-e-4",
          "question": "The field just outside the middle of the solenoid is",
          "options": [
            {
              "text": "nearly zero",
              "correct": true,
              "feedback": "Fields of neighbouring turns cancel outside."
            },
            {
              "text": "twice the field inside",
              "feedback": "It's much weaker."
            },
            {
              "text": "equal to the field inside",
              "feedback": "It's almost zero outside."
            },
            {
              "text": "half the field inside",
              "feedback": "That's at the ends, on the axis."
            }
          ]
        }
      ]
    },
    {
      "id": "solenoid.p-ampere-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State Ampere's circuital law. Use it to derive the magnetic field (a) of a long straight wire, (b) inside a long solenoid.",
      "modelAnswer": "Ampere's law: the line integral of B around any closed loop equals μ₀ times the total current threading the loop, ∮B·dl = μ₀I.\n(a) For a long straight wire, the field lines are circles centred on the wire, with B constant along each; taking a circle of radius r, B × 2πr = μ₀I, so B = μ₀I/2πr.\n(b) For a long solenoid, the field inside is uniform and along the axis and the field outside is nearly zero; take a rectangle with one side of length h inside.\nOnly the inside side contributes to the integral, giving Bh, and the rectangle is threaded by nh turns, so the enclosed current is nhI.\nSo Bh = μ₀nhI, giving B = μ₀nI inside the solenoid."
    },
    {
      "id": "solenoid.p-ar-radius",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The field inside a long solenoid does not depend on its radius.\n**Reason (R):** By Ampere's law, B = μ₀nI, which contains only the turns per unit length and the current.",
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
      "id": "solenoid.p-turns-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A solenoid 60 cm long must give a field of 8 × 10⁻³ T inside it with a current of 4 A. How many turns does it need?",
      "modelAnswer": "From B = μ₀nI, n = B/(μ₀I) = 8 × 10⁻³/(4π × 10⁻⁷ × 4) ≈ 1590 turns per metre.\nSo the total number of turns is about 1590 × 0.6 ≈ 955."
    },
  ],
  // practice-bank:end
};
