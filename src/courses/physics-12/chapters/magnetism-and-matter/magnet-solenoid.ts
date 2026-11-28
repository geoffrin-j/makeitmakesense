import type { Topic } from "../../schema";
import { ar } from "../shared";

export const magnetSolenoid: Topic = {
  id: "magnet-solenoid",
  title: "A bar magnet as an equivalent solenoid",
  summary: "A bar magnet and a short solenoid make the same field far away. So we can give a bar magnet a magnetic moment, just as we did a current loop.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Ampère suggested that every magnet is really full of tiny circulating currents."],
      question: {
        kind: "mcq",
        id: "magnet-solenoid.idea",
        question: "What would that predict about a bar magnet's field?",
        options: [
          {
            text: "It should look just like the field of a solenoid of the same shape",
            correct: true,
            feedback: "Yes. Many tiny current loops side by side add up to a solenoid.",
          },
          { text: "It should be zero outside the magnet", feedback: "A finite solenoid has a field outside, like a magnet." },
          { text: "It should come from magnetic charges at the ends", feedback: "Ampère's idea replaces poles with currents." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each turn of a solenoid is a current loop, a magnetic dipole of moment IA. A solenoid of N turns has a total moment m = NIA, pointing along its axis.",
        "Far away along its axis, a finite solenoid's field works out to the dipole form. A bar magnet gives the same field, measured experimentally. So we give the bar magnet a **magnetic moment** m equal to that of the equivalent solenoid.",
      ],
    },
    {
      type: "name-it",
      term: "Axial field of a bar magnet (far away)",
      statement:
        "At a distance r along the axis of a bar magnet (or solenoid) of magnetic moment m, much larger than its length, the field points along m and has magnitude:",
      formula: "B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "magnet-solenoid.double",
        question: "At twice the distance along the axis, the field of a bar magnet becomes:",
        options: [
          { text: "one eighth as strong", correct: true, feedback: "Yes. B ∝ 1/r³ for a dipole." },
          { text: "one quarter as strong", feedback: "That's 1/r². A dipole field falls as 1/r³." },
          { text: "half as strong", feedback: "It falls much faster than 1/r." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A bar magnet of moment m is cut in half across its length."],
      question: {
        kind: "mcq",
        id: "magnet-solenoid.cut",
        question: "What is the magnetic moment of each piece?",
        options: [
          { text: "m/2", correct: true, feedback: "Yes. Like cutting a solenoid in half: each piece has half the turns." },
          { text: "m", feedback: "Each piece has only half the 'turns'." },
          { text: "2m", feedback: "Cutting can't increase the moment." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A short solenoid has 500 turns of area 2 cm² and carries 1 A. Find its magnetic moment and the field on its axis 20 cm from its centre.",
      steps: [
        "$m = NIA = 500 \\times 1 \\times 2 \\times 10^{-4}$ $= 0.1$ A m².",
        "$B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3} = 10^{-7} \\times \\frac{2 \\times 0.1}{0.2^3}$.",
        "$B = 10^{-7} \\times 25$ $= 2.5 \\times 10^{-6}$ T.",
      ],
      answer: "0.1 A m²; 2.5 × 10⁻⁶ T.",
    },
    {
      type: "explain-it",
      id: "magnet-solenoid.explain",
      prompt: "Explain why a bar magnet can be thought of as an equivalent solenoid.",
      modelAnswer:
        "Inside a magnetic material, circulating currents (from the motion of electrons in atoms) act like many small current loops. Side by side, these add up like the turns of a solenoid. The field pattern of a bar magnet is almost identical to that of a finite solenoid of the same shape: field lines emerge from one end and enter the other, and a compass deflects in the same way near both. Far along the axis, both fields have the dipole form (μ₀/4π)(2m/r³). So a bar magnet has a magnetic moment equal to that of the equivalent solenoid, and cutting it is like cutting a solenoid into two shorter ones.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "magnet-solenoid.exam-formula",
          question: "Write the field at a point far along the axis of a bar magnet of moment m.",
          modelAnswer: "B = (μ₀/4π)(2m/r³), along m.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "magnet-solenoid.exam-ar-same",
          question:
            "**Assertion (A):** A current-carrying solenoid behaves like a bar magnet.\n**Reason (R):** The field lines of a finite solenoid emerge from one end and enter the other, as for a bar magnet.",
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
          id: "magnet-solenoid.exam-find-m",
          question: "The field 10 cm along the axis of a short bar magnet is 4 × 10⁻⁵ T. Find its magnetic moment.",
          modelAnswer: "From B = (μ₀/4π)(2m/r³), m = Br³/(2 × 10⁻⁷).\nm = 4 × 10⁻⁵ × 10⁻³/(2 × 10⁻⁷) = 0.2 A m².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "magnet-solenoid.exam-lengthwise",
          question: "A bar magnet of moment m is cut into two equal halves along its length. Each half has magnetic moment:",
          options: [
            { text: "m/2", correct: true, feedback: "Yes. The same length, but half the cross-section: half the 'current loops'." },
            { text: "m", feedback: "Each piece has half the area." },
            { text: "m/4", feedback: "Only the area halves." },
            { text: "2m", feedback: "It can't increase." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "m = NIA", note: "Moment of a solenoid; equal to its equivalent bar magnet's." },
        { tex: "B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}", note: "Far along the axis." },
      ],
      points: [
        "A bar magnet ≈ a solenoid of tiny atomic currents.",
        "Cutting in half (either way) halves the moment.",
        "Dipole field: falls as 1/r³.",
      ],
      mistakes: ["μ₀/4π = 10⁻⁷ T m A⁻¹: don't forget the 4π."],
      examTips: ["Unit of m: A m² (= J T⁻¹)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnet-solenoid.p-solenoid-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A short solenoid has 200 turns of area 10 cm² and carries 0.5 A. Find its magnetic moment and the field on its axis 50 cm away.",
      "modelAnswer": "m = NIA = 200 × 0.5 × 10⁻³ = 0.1 A m².\nB = (μ₀/4π)(2m/r³) = 10⁻⁷ × 0.2/0.125 = 1.6 × 10⁻⁷ T."
    },
    {
      "id": "magnet-solenoid.p-lengthwise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A bar magnet of moment m is cut into two equal halves along its length. Each half has moment",
      "options": [
        {
          "text": "m/4",
          "feedback": "Only the area halves."
        },
        {
          "text": "m/2",
          "correct": true,
          "feedback": "Same length, half the cross-section."
        },
        {
          "text": "m",
          "feedback": "Each half has half the 'current loops'."
        },
        {
          "text": "2m",
          "feedback": "It can't increase."
        }
      ]
    },
    {
      "id": "magnet-solenoid.p-ar-monopole",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The magnetic field of a bar magnet, far along its axis, varies as 1/r².\n**Reason (R):** Far away, a bar magnet behaves like a single magnetic pole.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: it varies as 1/r³."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. It's a dipole field (1/r³), and there are no single poles."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "magnet-solenoid.p-equivalent-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student wants to replace a bar magnet in an experiment with a short solenoid. The solenoid has 1000 turns, each of area 1 cm², and carries 2 A.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnet-solenoid.p-equivalent-m-1",
          "question": "The solenoid's magnetic moment is",
          "options": [
            {
              "text": "0.002 A m²",
              "feedback": "Include all 1000 turns."
            },
            {
              "text": "2000 A m²",
              "feedback": "Convert cm² to m²."
            },
            {
              "text": "0.2 A m²",
              "correct": true,
              "feedback": "NIA = 1000 × 2 × 10⁻⁴."
            },
            {
              "text": "20 A m²",
              "feedback": "1 cm² = 10⁻⁴ m²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-solenoid.p-equivalent-m-2",
          "question": "Its field on its axis 1 m away is",
          "options": [
            {
              "text": "4 × 10⁻⁷ T",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "2 × 10⁻⁸ T",
              "feedback": "That's the equatorial value."
            },
            {
              "text": "4 × 10⁻⁸ T",
              "correct": true,
              "feedback": "10⁻⁷ × 2 × 0.2/1³."
            },
            {
              "text": "2.5 × 10⁻⁴ T",
              "feedback": "Use the dipole formula."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-solenoid.p-equivalent-m-3",
          "question": "Looking at one end, the current flows anticlockwise. That end behaves as",
          "options": [
            {
              "text": "both",
              "feedback": "Each end is one pole."
            },
            {
              "text": "neither",
              "feedback": "It acts like a pole."
            },
            {
              "text": "a north pole",
              "correct": true,
              "feedback": "Field lines come out towards you."
            },
            {
              "text": "a south pole",
              "feedback": "Clockwise would be south."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-solenoid.p-equivalent-m-4",
          "question": "If the solenoid is replaced by one with half the turns (same current and area), its moment becomes",
          "options": [
            {
              "text": "0.2 A m²",
              "feedback": "m = NIA depends on N."
            },
            {
              "text": "0.4 A m²",
              "feedback": "Fewer turns, smaller moment."
            },
            {
              "text": "0.05 A m²",
              "feedback": "It halves."
            },
            {
              "text": "0.1 A m²",
              "correct": true,
              "feedback": "m ∝ N."
            }
          ]
        }
      ]
    },
    {
      "id": "magnet-solenoid.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain how a bar magnet can be regarded as an equivalent solenoid. Write the axial field of a bar magnet at a large distance. A short solenoid of 400 turns, area 5 cm², carries 1 A: find its magnetic moment and its axial field 20 cm away.",
      "modelAnswer": "Atoms in a magnet contain circulating electron currents, which act like tiny current loops; side by side, they behave like the turns of a solenoid.\nObservations confirm this: the field pattern of a bar magnet matches that of a finite solenoid, and a compass deflects in the same way near both.\nFar along the axis, both fields have the dipole form B = (μ₀/4π)(2m/r³), so the bar magnet has the same moment as its equivalent solenoid.\nHere m = NIA = 400 × 1 × 5 × 10⁻⁴ = 0.2 A m².\nB = 10⁻⁷ × 2 × 0.2/(0.2)³ = 10⁻⁷ × 0.4/0.008 = 5 × 10⁻⁶ T."
    },
  ],
  // practice-bank:end
};
