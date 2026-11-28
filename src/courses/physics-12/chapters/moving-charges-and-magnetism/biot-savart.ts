import type { Topic } from "../../schema";
import { ar } from "../shared";

export const biotSavart: Topic = {
  id: "biot-savart",
  title: "The Biot–Savart law",
  summary: "Every tiny piece of a current-carrying wire makes its own small magnetic field. Add them up and you get the field of any shape of wire.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Coulomb's law gives the electric field of a point charge. But there's no such thing as an isolated bit of current."],
      question: {
        kind: "mcq",
        id: "biot-savart.element",
        question: "How can we find the magnetic field of a current of any shape?",
        options: [
          {
            text: "Split the wire into tiny current elements I dl, find each one's field, and add them up",
            correct: true,
            feedback: "Yes. The Biot–Savart law gives the field of one element.",
          },
          { text: "Treat the whole wire as one point charge", feedback: "A current is spread along the wire and the charges are moving." },
          { text: "It can only be measured, never calculated", feedback: "The Biot–Savart law lets us calculate it." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Biot–Savart law",
      statement:
        "A current element I dl produces at a point at displacement r from it a field dB perpendicular to both dl and r. Its magnitude is (μ₀/4π) I dl sin θ/r², where θ is the angle between dl and r, and μ₀ = 4π × 10⁻⁷ T m A⁻¹ is the **permeability of free space**.",
      formula: "d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l \\times \\vec r}{r^3}",
    },
    {
      type: "chat",
      messages: [
        "Compare it with Coulomb's law. Both fall off as 1/r², both are long-range, and both add up by superposition.",
        "The differences: the electric field is produced by a scalar source (charge) and points along r. The magnetic field comes from a vector source (I dl) and is **perpendicular** to r. It's also zero along the line of the element itself, where sin θ = 0.",
      ],
    },
    {
      type: "derivation",
      title: "Field at the centre of a circular loop",
      steps: [
        "Take a loop of radius R carrying current I. Every element dl is at distance R from the centre and perpendicular to the line joining it to the centre (θ = 90°).",
        "Each element gives $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{R^2}$, all pointing the same way, along the axis.",
        "Adding them up: $B = \\frac{\\mu_0 I}{4\\pi R^2}\\oint dl = \\frac{\\mu_0 I}{4\\pi R^2} \\times 2\\pi R$.",
        "For N turns, multiply by N.",
      ],
      result: "B = \\frac{\\mu_0 I}{2R}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "biot-savart.line",
        question: "What field does a current element produce at a point straight ahead of it, along its own line?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. θ = 0°, so sin θ = 0." },
          { text: "Its largest value", feedback: "The largest field is at θ = 90°." },
          { text: "Half its largest value", feedback: "sin 0° = 0." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A loop carries a current that flows anticlockwise as you look at it."],
      question: {
        kind: "mcq",
        id: "biot-savart.direction",
        question: "Which way does the field at its centre point?",
        options: [
          {
            text: "Towards you, out of the loop: curl the fingers of your right hand along the current and your thumb gives B",
            correct: true,
            feedback: "Yes. The right-hand thumb rule.",
          },
          { text: "Away from you", feedback: "That's for a clockwise current." },
          { text: "In the plane of the loop", feedback: "At the centre it's along the axis." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A circular coil of 100 turns and radius 10 cm carries 5 A. Find the field at its centre. (μ₀ = 4π × 10⁻⁷ T m A⁻¹)",
      steps: [
        "$B = \\frac{\\mu_0 NI}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 100 \\times 5}{2 \\times 0.1}$.",
        "$B = \\pi \\times 10^{-3}$ $\\approx 3.1 \\times 10^{-3}$ T.",
      ],
      answer: "About 3.1 × 10⁻³ T, along the axis.",
    },
    {
      type: "explain-it",
      id: "biot-savart.explain",
      prompt: "State the Biot–Savart law and compare it with Coulomb's law.",
      modelAnswer:
        "The Biot–Savart law states that the magnetic field dB produced by a current element I dl at a point at displacement r from it is dB = (μ₀/4π) I dl × r/r³, with magnitude (μ₀/4π) I dl sin θ/r². Like Coulomb's law, it is an inverse square law, long-range, and obeys superposition. But the electric field is produced by a scalar source, charge, and points along r, while the magnetic field is produced by a vector source, the current element, and is perpendicular to both dl and r. The magnetic field is zero along the line of the element, where θ = 0.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "biot-savart.exam-mu",
          question: "Write the value and SI unit of μ₀.",
          modelAnswer: "μ₀ = 4π × 10⁻⁷ T m A⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "biot-savart.exam-ar-axis",
          question:
            "**Assertion (A):** A current element produces no magnetic field at points on its own axis.\n**Reason (R):** The field of a current element is proportional to sin θ, where θ is the angle between dl and r.",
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
          id: "biot-savart.exam-loop",
          question: "A single loop of radius 5 cm carries 2 A. Find the field at its centre.",
          modelAnswer: "B = μ₀I/2R = 4π × 10⁻⁷ × 2/(2 × 0.05).\nB = 8π × 10⁻⁶ ≈ 2.5 × 10⁻⁵ T.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "biot-savart.exam-semicircle",
          question: "A wire bent into a semicircle of radius R carries current I. The field at the centre due to the semicircle is:",
          options: [
            { text: "μ₀I/4R", correct: true, feedback: "Yes. Half the loop gives half of μ₀I/2R." },
            { text: "μ₀I/2R", feedback: "That's a full loop." },
            { text: "μ₀I/2πR", feedback: "That's a long straight wire." },
            { text: "zero", feedback: "All the elements add in the same direction." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}", note: "Biot–Savart law." },
        { tex: "B = \\frac{\\mu_0 NI}{2R}", note: "Centre of a circular coil." },
        { tex: "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T m A}^{-1}", note: "Permeability of free space." },
      ],
      points: [
        "dB ⊥ both dl and r; zero along the element's line.",
        "Like Coulomb: inverse square, superposition. Unlike: vector source, field ⊥ r.",
        "Right-hand thumb rule: fingers along current, thumb gives B at the centre.",
      ],
      mistakes: ["A fraction of a loop gives that fraction of μ₀I/2R."],
      examTips: ["Multiply by N for a coil of N turns."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "biot-savart.p-coil-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A circular coil of 50 turns and radius 10 cm carries 2 A. Find the field at its centre.",
      "modelAnswer": "B = μ₀NI/2R = 4π × 10⁻⁷ × 50 × 2/(2 × 0.1).\nB ≈ 6.3 × 10⁻⁴ T, along the axis of the coil."
    },
    {
      "id": "biot-savart.p-cancel-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "To cancel the horizontal component of the Earth's field (3.5 × 10⁻⁵ T) at a point, a student places a flat circular coil of 20 turns and radius 10 cm there, with its axis along that component, so the point is at the coil's centre.",
      "parts": [
        {
          "kind": "mcq",
          "id": "biot-savart.p-cancel-m-1",
          "question": "The field at the centre of the coil, for current I, is",
          "options": [
            {
              "text": "μ₀NI/2R",
              "correct": true,
              "feedback": "N times the single-loop value."
            },
            {
              "text": "μ₀nI",
              "feedback": "That's a long solenoid."
            },
            {
              "text": "μ₀NI/2πR",
              "feedback": "That's a straight wire's form."
            },
            {
              "text": "μ₀I/2R",
              "feedback": "There are 20 turns."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "biot-savart.p-cancel-m-2",
          "question": "The current needed is about",
          "options": [
            {
              "text": "0.028 A",
              "feedback": "I = 7 × 10⁻⁶/2.5 × 10⁻⁵."
            },
            {
              "text": "2.8 A",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "5.6 A",
              "feedback": "Include all 20 turns."
            },
            {
              "text": "0.28 A",
              "correct": true,
              "feedback": "I = 2RB/μ₀N."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "biot-savart.p-cancel-m-3",
          "question": "For the fields to cancel, the coil's field at the centre must",
          "options": [
            {
              "text": "point along the Earth's horizontal field",
              "feedback": "That doubles it."
            },
            {
              "text": "be perpendicular to the Earth's field",
              "feedback": "Then they wouldn't cancel."
            },
            {
              "text": "be vertical",
              "feedback": "It must be along the same line, opposite."
            },
            {
              "text": "point opposite to the Earth's horizontal field",
              "correct": true,
              "feedback": "Equal and opposite."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "biot-savart.p-cancel-m-4",
          "question": "At a point on the axis 10 cm from the centre, the coil's field is",
          "options": [
            {
              "text": "zero",
              "feedback": "It's weaker, not zero."
            },
            {
              "text": "about 0.35 of its value at the centre, so cancellation fails there",
              "correct": true,
              "feedback": "1/(2√2)."
            },
            {
              "text": "twice as large",
              "feedback": "It weakens with distance."
            },
            {
              "text": "the same as at the centre",
              "feedback": "It falls along the axis."
            }
          ]
        }
      ]
    },
    {
      "id": "biot-savart.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State the Biot–Savart law in vector form and compare it with Coulomb's law. Use it to derive the field at the centre of a circular coil of N turns. Find the field at the centre of a semicircular wire of radius 5 cm carrying 4 A.",
      "modelAnswer": "The Biot–Savart law: a current element I dl produces at displacement r a field dB = (μ₀/4π) I dl × r/r³, of magnitude (μ₀/4π) I dl sin θ/r².\nLike Coulomb's law, it is an inverse square law obeying superposition; unlike it, the source I dl is a vector and dB is perpendicular to both dl and r.\nAt the centre of a loop of radius R, every element is at distance R with dl ⊥ r, so each gives μ₀I dl/4πR² along the axis; adding over 2πR gives B = μ₀I/2R, or μ₀NI/2R for N turns.\nA semicircle is half of a loop, so its field at the centre is μ₀I/4R (the straight leads, if along the diameter, add nothing).\nB = 4π × 10⁻⁷ × 4/(4 × 0.05) ≈ 2.5 × 10⁻⁵ T."
    },
  ],
  // practice-bank:end
};
