import type { Topic } from "../../schema";
import { ar } from "../shared";

export const loopTorque: Topic = {
  id: "loop-torque",
  title: "Torque on a current loop",
  summary: "In a uniform field, the forces on a current loop cancel, but they don't line up: they twist it. This twist drives every electric motor and meter.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A rectangular loop carrying a current is placed in a uniform magnetic field, with the field in the plane of the loop."],
      question: {
        kind: "mcq",
        id: "loop-torque.what",
        question: "What does the field do to the loop?",
        options: [
          {
            text: "It turns it: the forces on opposite sides are equal and opposite but act along different lines",
            correct: true,
            feedback: "Yes. Zero net force, but a torque, like a couple on a steering wheel.",
          },
          { text: "It pushes the whole loop sideways", feedback: "In a uniform field, the net force on a closed loop is zero." },
          { text: "Nothing at all", feedback: "The forces form a couple, so there's a torque." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Torque when the field is in the plane of the loop",
      steps: [
        "Take a rectangle with sides a and b carrying current I, in a field B parallel to the sides of length a. The sides of length a carry current along or against B: no force on them.",
        "Each side of length b is perpendicular to B and feels a force $F = IbB$, one into the page and one out.",
        "These two forces form a couple with arm a, so the torque is $\\tau = IbB \\times a = IAB$, where A = ab is the area.",
      ],
      result: "\\tau = IAB",
    },
    {
      type: "derivation",
      title: "Torque at any angle",
      steps: [
        "Now let the normal to the loop make an angle θ with B. The forces on sides b are still IbB, but the perpendicular distance between their lines of action is a sin θ.",
        "So $\\tau = IbB \\times a\\sin\\theta = IAB\\sin\\theta$.",
        "For N turns, the torque is N times larger. Define the **magnetic moment** $\\vec m = NI\\vec A$, with $\\vec A$ along the normal given by the right-hand rule.",
        "Then $\\vec\\tau = \\vec m \\times \\vec B$.",
      ],
      result: "\\vec\\tau = \\vec m \\times \\vec B,\\quad \\tau = NIAB\\sin\\theta",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "loop-torque.zero",
        question: "When is the torque on the loop zero?",
        options: [
          {
            text: "When the plane of the loop is perpendicular to B (m parallel or antiparallel to B)",
            correct: true,
            feedback: "Yes. θ = 0° (stable) or 180° (unstable).",
          },
          { text: "When the plane of the loop is parallel to B", feedback: "That's when the torque is largest." },
          { text: "Never", feedback: "At θ = 0° and 180°, sin θ = 0." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A loop's normal is at 90° to B, so the torque is largest. A student concludes the loop will settle there."],
      question: {
        kind: "mcq",
        id: "loop-torque.settle",
        question: "Where will it actually settle?",
        options: [
          {
            text: "With m along B (θ = 0°), where the torque is zero and the equilibrium is stable",
            correct: true,
            feedback: "Yes. The torque turns m towards B, like a compass needle.",
          },
          { text: "At θ = 90°, where the torque is greatest", feedback: "A large torque means it keeps turning, not resting." },
          { text: "At θ = 180°", feedback: "That equilibrium is unstable." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A coil of 50 turns, 4 cm × 5 cm, carries 2 A in a field of 0.5 T. Find its magnetic moment, the largest torque on it, and the torque when its normal is at 30° to B.",
      steps: [
        "$A = 0.04 \\times 0.05 = 2 \\times 10^{-3}$ m², so $m = NIA = 50 \\times 2 \\times 2 \\times 10^{-3}$ $= 0.2$ A m².",
        "Largest torque (θ = 90°): $\\tau = mB = 0.2 \\times 0.5$ $= 0.1$ N m.",
        "At 30°: $\\tau = mB\\sin 30°$ $= 0.05$ N m.",
      ],
      answer: "0.2 A m²; 0.1 N m; 0.05 N m.",
    },
    {
      type: "explain-it",
      id: "loop-torque.explain",
      prompt: "Derive the torque on a rectangular current loop in a uniform magnetic field, and write it in vector form.",
      modelAnswer:
        "Consider a rectangular loop with sides a and b carrying current I in a uniform field B, with its normal at angle θ to B. The forces on the two sides of length a are equal and opposite and act along the same line, so they cancel. The forces on the sides of length b are each IbB, equal and opposite, but separated by a perpendicular distance a sin θ, so they form a couple of torque τ = IbB × a sin θ = IAB sin θ. For N turns, τ = NIAB sin θ. Defining the magnetic moment m = NIA along the normal, τ = m × B. The net force on the loop is zero.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "loop-torque.exam-max",
          question: "At what orientation is the torque on a current loop in a uniform field greatest?",
          modelAnswer: "When the plane of the loop is parallel to the field (normal at 90° to B).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "loop-torque.exam-ar-force",
          question:
            "**Assertion (A):** A current loop in a uniform magnetic field experiences a torque but no net force.\n**Reason (R):** The forces on opposite sides of the loop are equal and opposite, but they need not act along the same line.",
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
          id: "loop-torque.exam-circle",
          question: "A circular coil of 20 turns and radius 5 cm carries 1.5 A. Find the largest torque on it in a field of 0.4 T.",
          modelAnswer: "m = NIπr² = 20 × 1.5 × π × 0.05² ≈ 0.236 A m².\nτ_max = mB ≈ 0.236 × 0.4 ≈ 0.094 N m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "loop-torque.exam-shape",
          question: "A given length of wire carrying a fixed current is bent into a loop. For the largest possible torque in a given field, it should be bent into:",
          options: [
            { text: "a single circular turn", correct: true, feedback: "Yes. τ ∝ NA; for wire length L, NA = L²/(4πN), largest for N = 1, and a circle has the most area." },
            { text: "a square of many turns", feedback: "More turns means much less area per turn." },
            { text: "a long thin rectangle", feedback: "That has little area." },
            { text: "the shape doesn't matter", feedback: "τ depends on NA." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Magnetic moment of a coil", meaning: "m = NIA, along the normal by the right-hand rule; unit A m²." }],
      formulas: [
        { tex: "\\vec\\tau = \\vec m \\times \\vec B", note: "Torque on a loop." },
        { tex: "\\tau = NIAB\\sin\\theta", note: "θ between the normal and B." },
      ],
      points: [
        "Net force zero in a uniform field; torque generally not.",
        "τ max when the plane is parallel to B; zero when perpendicular.",
        "m along B: stable equilibrium; m opposite to B: unstable.",
      ],
      mistakes: ["θ is measured from the normal, not from the plane."],
      examTips: ["For a fixed length of wire, one circular turn gives the largest m."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "loop-torque.p-coil-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A coil of 100 turns and area 50 cm² carries 1 A in a field of 0.2 T. Find its magnetic moment, the largest torque on it, and the torque when its normal is at 60° to the field.",
      "modelAnswer": "The magnetic moment is m = NIA = 100 × 1 × 5 × 10⁻³ = 0.5 A m².\nThe largest torque, with the normal at 90° to B, is mB = 0.5 × 0.2 = 0.1 N m.\nAt 60°, τ = mB sin 60° ≈ 0.087 N m."
    },
    {
      "id": "loop-torque.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive an expression for the torque on a rectangular current loop in a uniform magnetic field. Express it in vector form and describe the positions of equilibrium.",
      "modelAnswer": "Take a rectangular loop with sides a and b carrying current I, with its normal at angle θ to a uniform field B.\nThe forces on the two sides of length a are equal, opposite and along the same line, so they cancel; the forces on the sides of length b are each IbB, equal and opposite.\nThese form a couple with perpendicular separation a sin θ, so the torque is τ = IbB × a sin θ = IAB sin θ, or NIAB sin θ for N turns.\nWith the magnetic moment m = NIA along the normal, τ = m × B, and the net force on the loop is zero.\nThe torque is zero when m is parallel to B (stable equilibrium) or antiparallel to it (unstable equilibrium)."
    },
    {
      "id": "loop-torque.p-ar-stable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A current loop in a uniform field is in stable equilibrium when its magnetic moment is parallel to the field.\n**Reason (R):** In that position the torque is zero, and a small rotation produces a torque that turns it back.",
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
      "id": "loop-torque.p-spring-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A coil of 50 turns and area 10 cm² carries 0.5 A in a radial field of 0.2 T. It is attached to a spring of torsion constant 0.01 N m rad⁻¹. Find the torque on it and the angle through which it turns.",
      "modelAnswer": "In a radial field, the plane of the coil is always parallel to B, so the torque is NIAB = 50 × 0.5 × 10⁻³ × 0.2 = 5 × 10⁻³ N m.\nAt equilibrium, this equals the spring's restoring torque kφ.\nSo φ = 5 × 10⁻³/0.01 = 0.5 rad, about 29°."
    },
  ],
  // practice-bank:end
};
