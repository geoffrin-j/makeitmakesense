import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dipolePotential: Topic = {
  id: "dipole-potential",
  title: "Potential due to a dipole",
  summary: "Along the middle line of a dipole, the + and − contributions cancel exactly: the potential is zero everywhere on it.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A point P lies on the perpendicular bisector of a dipole, equally far from +q and −q."],
      question: {
        kind: "mcq",
        id: "dipole-potential.equatorial",
        question: "What is the potential at P?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. kq/r + k(−q)/r = 0. (The field there is not zero, though.)" },
          { text: "2kq/r", feedback: "One charge is negative: the contributions cancel." },
          { text: "kp/r²", feedback: "That's the value on the axis." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Potential of a dipole at a general point",
      steps: [
        "Charges +q and −q are at distance a either side of the centre O; P is at distance r from O, with OP at angle θ to $\\vec p$.",
        "$V = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$, where $r_1$ and $r_2$ are the distances from +q and −q.",
        "For r ≫ a: $r_1 \\approx r - a\\cos\\theta$ and $r_2 \\approx r + a\\cos\\theta$.",
        "$\\frac{1}{r_1} - \\frac{1}{r_2} \\approx \\frac{2a\\cos\\theta}{r^2}$ (neglecting $a^2\\cos^2\\theta$ beside $r^2$).",
        "So $V = \\frac{q \\times 2a\\cos\\theta}{4\\pi\\varepsilon_0 r^2} = \\frac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}$.",
      ],
      result: "V = \\frac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2} = \\frac{\\vec p\\cdot\\hat r}{4\\pi\\varepsilon_0 r^2}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dipole-potential.axis",
        question: "On the axis (θ = 0), the potential is:",
        options: [
          { text: "p/(4πε₀r²)", correct: true, feedback: "Yes. cos 0 = 1. (At θ = 180° it is −p/(4πε₀r²).)" },
          { text: "zero", feedback: "That's the equatorial line, θ = 90°." },
          { text: "2p/(4πε₀r³)", feedback: "That's the axial field, not the potential." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Notice: a point charge's potential falls as 1/r, a dipole's as **1/r²**. And the dipole's potential depends on the **angle** θ, not just on r: it isn't spherically symmetric.",
      ],
    },
    {
      type: "trap",
      messages: ["A charge is moved along the perpendicular bisector of a dipole, from very far away to the centre."],
      question: {
        kind: "mcq",
        id: "dipole-potential.work",
        question: "How much work is done?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. V = 0 everywhere on the equatorial line, so there's no potential difference." },
          { text: "Positive, since the field isn't zero there", feedback: "The field is perpendicular to the path: no work. V stays zero." },
          { text: "It depends on the charge's sign", feedback: "Zero for any charge: ΔV = 0." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A dipole of moment 4 × 10⁻⁹ C m is centred at the origin. Find the potential 20 cm away (a) on its axis, on the +q side, (b) at 60° to its axis.",
      steps: [
        "(a) $V = \\frac{kp}{r^2} = \\frac{9 \\times 10^9 \\times 4 \\times 10^{-9}}{0.04}$ $= 900$ V.",
        "(b) $V = \\frac{kp\\cos 60°}{r^2} = 900 \\times 0.5$ $= 450$ V.",
      ],
      answer: "900 V on the axis; 450 V at 60°.",
    },
    {
      type: "explain-it",
      id: "dipole-potential.explain",
      prompt: "Compare the potential due to a dipole with that due to a single point charge.",
      modelAnswer:
        "The potential of a single point charge, kq/r, depends only on the distance r and falls off as 1/r, with the same value in every direction. The potential of a dipole, kp cos θ/r², falls off faster, as 1/r², because the contributions of +q and −q nearly cancel far away. It also depends on the angle θ between the position vector and the dipole moment: it is maximum along the axis, zero everywhere on the equatorial line, and negative on the −q side.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dipole-potential.exam-eq",
          question: "What is the potential at any point on the equatorial line of a dipole?",
          modelAnswer: "Zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dipole-potential.exam-ar-field",
          question:
            "**Assertion (A):** On the equatorial line of a dipole, the potential is zero but the field is not.\n**Reason (R):** The potentials of +q and −q cancel there, but their fields add as vectors to give a field parallel to the axis.",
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
          id: "dipole-potential.exam-derive",
          question: "Derive the potential due to a dipole on its axis at a large distance r.",
          modelAnswer: "On the axis, on the +q side, V = kq/(r − a) − kq/(r + a) = kq × 2a/(r² − a²).\nFor r ≫ a, V = k(2qa)/r² = p/(4πε₀r²).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dipole-potential.exam-dist",
          question: "Doubling the distance from a dipole (same direction) changes its potential by a factor of:",
          options: [
            { text: "1/4", correct: true, feedback: "Yes. V ∝ 1/r²." },
            { text: "1/2", feedback: "That's a point charge." },
            { text: "1/8", feedback: "That's the dipole's field (1/r³)." },
            { text: "1", feedback: "It depends on r." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "V = \\frac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}", note: "Dipole, r ≫ a." },
      ],
      points: [
        "Axis: V = kp/r² (θ = 0); equatorial line: V = 0.",
        "Dipole potential ∝ 1/r²; point charge ∝ 1/r.",
        "Not spherically symmetric: depends on θ.",
        "No work to move a charge along the equatorial line.",
      ],
      mistakes: ["Don't confuse V on the axis (kp/r²) with E on the axis (2kp/r³)."],
      examTips: ["Use cos θ: θ measured from the dipole moment."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dipole-potential.p-equator",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The potential at any point on the equatorial line of an electric dipole is",
      "options": [
        {
          "text": "maximum",
          "feedback": "It's zero."
        },
        {
          "text": "kp/r²",
          "feedback": "That's on the axis."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "The two charges are equidistant, so their potentials cancel."
        },
        {
          "text": "2kp/r³",
          "feedback": "That's an axial field."
        }
      ]
    },
    {
      "id": "dipole-potential.p-axial-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A short dipole has dipole moment 2 × 10⁻⁹ C m. Find the potential at 0.2 m from its centre (a) on its axis, (b) on its equatorial line.",
      "modelAnswer": "On the axis, V = kp/r² = 9 × 10⁹ × 2 × 10⁻⁹/0.04 = 450 V.\nOn the equatorial line, the potential is zero, because the two charges are equidistant and cancel."
    },
    {
      "id": "dipole-potential.p-derive-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive an expression for the potential due to an electric dipole at a point at distance r from its centre, at angle θ to its axis (r much larger than the dipole length). Deduce the potential on the axis and on the equatorial line.",
      "modelAnswer": "Let charges −q and +q be 2a apart; the distances from them to the point are r₁ and r₂, so V = kq(1/r₂ − 1/r₁).\nFor r ≫ a, r₂ ≈ r − a cos θ and r₁ ≈ r + a cos θ.\nThen 1/r₂ − 1/r₁ ≈ 2a cos θ/r², so V = k(2qa) cos θ/r² = p cos θ/(4πε₀r²).\nOn the axis, θ = 0°, so V = p/(4πε₀r²), which falls as 1/r² (not 1/r as for a point charge).\nOn the equatorial line, θ = 90°, so V = 0 at every point."
    },
  ],
  // practice-bank:end
};
