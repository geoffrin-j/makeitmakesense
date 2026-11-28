import type { Topic } from "../../schema";
import { ar } from "../shared";

export const loopDipole: Topic = {
  id: "loop-dipole",
  title: "A current loop as a magnetic dipole",
  summary: "A small current loop has a north face and a south face, makes a dipole field, and lines up with a magnetic field, all exactly like a tiny bar magnet.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You look at a loop and the current flows anticlockwise."],
      question: {
        kind: "mcq",
        id: "loop-dipole.face",
        question: "Is the face towards you a north or a south pole?",
        options: [
          { text: "North: field lines come out of it, towards you", correct: true, feedback: "Yes. Anticlockwise face is north; clockwise face is south." },
          { text: "South", feedback: "Use the right-hand rule: the thumb points out of an anticlockwise face." },
          { text: "Neither: a loop has no poles", feedback: "It behaves exactly like a magnet with poles on its faces." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Magnetic dipole moment of a loop",
      statement:
        "A loop of N turns, area A, carrying current I has magnetic moment m = NIA. Its direction is along the normal to the loop, given by the right-hand thumb rule (fingers along the current). Its SI unit is A m².",
      formula: "\\vec m = NI\\vec A",
    },
    {
      type: "chat",
      messages: [
        "We found the field far along the axis of a loop: B = μ₀IR²/2x³. With m = IπR², this is B = (μ₀/4π)(2m/x³).",
        "Compare the electric dipole: E = (1/4πε₀)(2p/x³). Swap 1/ε₀ for μ₀ and p for m and they match. The same is true on the equatorial line and at any other point far away.",
        "So a current loop is a **magnetic dipole**. In a field it feels τ = m × B, just as an electric dipole feels τ = p × E.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "loop-dipole.monopole",
        question: "Can you cut a current loop (or a bar magnet) to get an isolated north pole?",
        options: [
          {
            text: "No: magnetic monopoles have never been found; every piece is still a dipole",
            correct: true,
            feedback: "Yes. This is the key difference from electric dipoles, whose charges can be separated.",
          },
          { text: "Yes, by cutting it in half", feedback: "Each half becomes a smaller dipole." },
          { text: "Yes, but only for loops", feedback: "No isolated magnetic poles exist." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: “Since a loop is a dipole, it must contain two magnetic charges, one on each face.”"],
      question: {
        kind: "mcq",
        id: "loop-dipole.charges",
        question: "What's wrong with this?",
        options: [
          {
            text: "The loop's dipole field comes entirely from a circulating current, not from magnetic charges",
            correct: true,
            feedback: "Yes. The simplest magnetic element is a current loop, not a pair of poles.",
          },
          { text: "Nothing: the faces carry magnetic charge", feedback: "No magnetic charges are involved." },
          { text: "It has only one magnetic charge", feedback: "There are no magnetic charges at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A coil of 100 turns and radius 5 cm carries 1 A. Find its magnetic moment, and the field on its axis 50 cm away.",
      steps: [
        "$m = NI\\pi R^2 = 100 \\times 1 \\times \\pi \\times 0.05^2$ $\\approx 0.785$ A m².",
        "Since 50 cm ≫ 5 cm, use the dipole field: $B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{x^3}$ $= 10^{-7} \\times \\frac{2 \\times 0.785}{0.125}$.",
        "$B \\approx 1.26 \\times 10^{-6}$ T.",
      ],
      answer: "0.785 A m²; about 1.3 × 10⁻⁶ T.",
    },
    {
      type: "explain-it",
      id: "loop-dipole.explain",
      prompt: "Show that a current loop behaves as a magnetic dipole. Give one similarity and one difference between electric and magnetic dipoles.",
      modelAnswer:
        "The field on the axis of a loop of radius R carrying current I, far away, is B = μ₀IR²/2x³. Writing the magnetic moment as m = IπR², this becomes B = (μ₀/4π)(2m/x³), which has exactly the same form as the axial field of an electric dipole, (1/4πε₀)(2p/x³). So a current loop acts as a magnetic dipole of moment m = IA. Similarity: both feel a torque in a uniform field, τ = m × B and τ = p × E. Difference: an electric dipole is made of two separate charges, but there are no isolated magnetic poles; the magnetic dipole comes from a circulating current.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "loop-dipole.exam-unit",
          question: "State the SI unit of magnetic dipole moment.",
          modelAnswer: "A m² (equivalently J T⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "loop-dipole.exam-ar-clockwise",
          question:
            "**Assertion (A):** The face of a loop in which the current appears clockwise behaves as a south pole.\n**Reason (R):** The magnetic moment of the loop points into that face.",
          options: ar(0, [
            "Correct. Field lines enter a south pole.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "loop-dipole.exam-num",
          question: "A square loop of side 10 cm, with 50 turns, carries 2 A. Find its magnetic moment.",
          modelAnswer: "A = 0.1 × 0.1 = 0.01 m².\nm = NIA = 50 × 2 × 0.01 = 1 A m².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "loop-dipole.exam-orbit",
          question: "An electron moves at speed v in a circular orbit of radius r. The magnetic moment of this orbiting electron is:",
          options: [
            { text: "evr/2", correct: true, feedback: "Yes. I = e/T = ev/2πr, and m = Iπr² = evr/2." },
            { text: "evr", feedback: "Work out I = ev/2πr first." },
            { text: "ev/2πr", feedback: "That's the current." },
            { text: "eπr²", feedback: "Multiply the area by the current, not the charge." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\vec m = NI\\vec A", note: "Magnetic moment of a loop." },
        { tex: "B_{axis} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{x^3}", note: "Far along the axis." },
        { tex: "\\vec\\tau = \\vec m \\times \\vec B", note: "Torque in a uniform field." },
      ],
      points: [
        "Anticlockwise face: north; clockwise face: south.",
        "Electric ↔ magnetic dipole: p ↔ m, 1/ε₀ ↔ μ₀.",
        "No magnetic monopoles: the basic magnetic element is a current loop.",
      ],
      mistakes: ["A loop has no magnetic charges on its faces."],
      examTips: ["Orbiting charge: I = qv/2πr, so m = qvr/2."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "loop-dipole.p-ar-charges",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A current loop behaves like a magnetic dipole.\n**Reason (R):** A current loop carries a north magnetic charge on one face and a south magnetic charge on the other.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: there are no magnetic charges; the dipole comes from the circulating current."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "loop-dipole.p-orbit-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "In a hydrogen atom, the electron moves in a circle of radius 0.53 × 10⁻¹⁰ m at 2.2 × 10⁶ m s⁻¹. Find the equivalent current and the magnetic moment of the orbit.",
      "modelAnswer": "The electron goes round v/2πr times per second, so the current is I = ev/2πr.\nI = 1.6 × 10⁻¹⁹ × 2.2 × 10⁶/(2π × 0.53 × 10⁻¹⁰) ≈ 1.1 × 10⁻³ A.\nThe magnetic moment is m = Iπr² = evr/2 = 1.6 × 10⁻¹⁹ × 2.2 × 10⁶ × 0.53 × 10⁻¹⁰/2 ≈ 9.3 × 10⁻²⁴ A m²."
    },
    {
      "id": "loop-dipole.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Show that a current loop behaves as a magnetic dipole. Derive the magnetic moment of an electron moving at speed v in a circular orbit of radius r. State one important difference between electric and magnetic dipoles.",
      "modelAnswer": "Far along its axis, a loop of radius R carrying current I produces B = μ₀IR²/2x³ = (μ₀/4π)(2m/x³), where m = IπR² = IA.\nThis has the same form as the axial field of an electric dipole, and the loop also feels a torque m × B in a uniform field, so it behaves as a magnetic dipole of moment m = IA.\nAn electron in an orbit of radius r at speed v goes round v/2πr times per second, so it is equivalent to a current I = ev/2πr.\nIts magnetic moment is m = Iπr² = (ev/2πr) × πr² = evr/2, directed opposite to its angular momentum since its charge is negative.\nDifference: an electric dipole is two separate charges, but isolated magnetic poles don't exist; magnetic dipoles arise from currents."
    },
  ],
  // practice-bank:end
};
