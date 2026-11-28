import type { Topic } from "../../schema";
import { ar } from "../shared";

export const loopAxis: Topic = {
  id: "loop-axis",
  title: "Field on the axis of a circular loop",
  summary: "Move along the axis of a current loop and the field weakens, slowly at first, then as 1/x³ far away, just like the field of a dipole.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You know the field at the centre of a loop is μ₀I/2R. Now move a compass along the loop's axis, away from the centre."],
      question: {
        kind: "mcq",
        id: "loop-axis.direction",
        question: "Which way does the field on the axis point?",
        options: [
          {
            text: "Along the axis everywhere: the sideways parts from opposite elements cancel",
            correct: true,
            feedback: "Yes. Elements on opposite sides of the loop have equal and opposite perpendicular components.",
          },
          { text: "Radially outwards from the axis", feedback: "Those components cancel in pairs." },
          { text: "Round the axis in circles", feedback: "Circles are for a straight wire, not on the axis of a loop." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Field at a point on the axis",
      steps: [
        "Take a loop of radius R carrying current I, and a point P on its axis at distance x from the centre. Every element dl is at distance $r = \\sqrt{x^2 + R^2}$ from P and is perpendicular to r.",
        "Biot–Savart: $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{x^2 + R^2}$, at right angles to r.",
        "Split dB into a part along the axis and a part perpendicular to it. The perpendicular parts cancel in pairs from opposite elements.",
        "The axial part is $dB\\cos\\theta$, with $\\cos\\theta = \\frac{R}{\\sqrt{x^2 + R^2}}$. Adding over the loop ($\\oint dl = 2\\pi R$): $B = \\frac{\\mu_0 I}{4\\pi}\\frac{2\\pi R \\cdot R}{(x^2 + R^2)^{3/2}}$.",
      ],
      result: "B = \\frac{\\mu_0 IR^2}{2(x^2 + R^2)^{3/2}}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "loop-axis.centre",
        question: "Put x = 0 into this result. What do you get?",
        options: [
          { text: "μ₀I/2R, the field at the centre", correct: true, feedback: "Yes. It agrees with the earlier result." },
          { text: "Zero", feedback: "At x = 0, (x² + R²)^{3/2} = R³." },
          { text: "μ₀I/2πR", feedback: "That's a straight wire." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Far away (x ≫ R), x² + R² ≈ x², so B ≈ μ₀IR²/2x³. Writing the loop's area as A = πR², this is B ≈ (μ₀/4π)(2IA/x³).",
        "That's exactly the form of the field on the axis of an electric dipole, 2p/(4πε₀x³). A current loop behaves like a **magnetic dipole** with moment IA.",
        "The field lines of a loop form closed curves through it. The right-hand thumb rule gives the direction: curl your fingers along the current, and your thumb points along B through the loop.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says the field on the axis falls as 1/x², like a point charge's."],
      question: {
        kind: "mcq",
        id: "loop-axis.falloff",
        question: "How does it actually fall far from the loop?",
        options: [
          { text: "As 1/x³", correct: true, feedback: "Yes. It's a dipole field." },
          { text: "As 1/x²", feedback: "The loop is a dipole, not a single pole." },
          { text: "As 1/x", feedback: "That's a long straight wire." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A single loop of radius 10 cm carries 5 A. Find the field at its centre and on its axis 10 cm from the centre.",
      steps: [
        "Centre: $B_0 = \\frac{\\mu_0 I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 5}{0.2}$ $\\approx 3.14 \\times 10^{-5}$ T.",
        "At x = R: $B = \\frac{\\mu_0 IR^2}{2(2R^2)^{3/2}} = \\frac{B_0}{2\\sqrt2}$.",
        "$B \\approx 0.354 \\times 3.14 \\times 10^{-5}$ $\\approx 1.1 \\times 10^{-5}$ T.",
      ],
      answer: "3.1 × 10⁻⁵ T at the centre; 1.1 × 10⁻⁵ T at 10 cm along the axis.",
    },
    {
      type: "explain-it",
      id: "loop-axis.explain",
      prompt: "Derive the magnetic field on the axis of a circular current loop. What does it reduce to at the centre and far away?",
      modelAnswer:
        "Each element dl of a loop of radius R is at distance √(x² + R²) from a point P on the axis, and is perpendicular to the line joining it to P. By the Biot–Savart law, its field is dB = (μ₀/4π) I dl/(x² + R²). The components perpendicular to the axis cancel in pairs from diametrically opposite elements, leaving the axial components dB cos θ, where cos θ = R/√(x² + R²). Adding over the loop gives B = μ₀IR²/2(x² + R²)^{3/2}, along the axis. At the centre (x = 0) this becomes μ₀I/2R. Far away (x ≫ R), it becomes μ₀IR²/2x³, a dipole field.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "loop-axis.exam-formula",
          question: "Write the magnetic field on the axis of a circular loop of radius R at distance x from its centre.",
          modelAnswer: "B = μ₀IR²/2(x² + R²)^{3/2}, along the axis.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "loop-axis.exam-ar-dipole",
          question:
            "**Assertion (A):** Far from a current loop, the field on its axis varies as 1/x³.\n**Reason (R):** A current loop behaves like a magnetic dipole.",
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
          id: "loop-axis.exam-ratio",
          question: "Find the ratio of the field on the axis of a loop at distance x = R√3 to the field at its centre.",
          modelAnswer: "B/B₀ = R³/(x² + R²)^{3/2} = R³/(4R²)^{3/2}.\nSo B/B₀ = R³/8R³ = 1/8.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "loop-axis.exam-two",
          question: "Two identical coaxial loops carry equal currents in the same direction. At the midpoint between them on the axis, the field is:",
          options: [
            { text: "twice the field of one loop at that point, along the axis", correct: true, feedback: "Yes. Both fields point the same way and add." },
            { text: "zero", feedback: "That's if the currents are opposite." },
            { text: "the same as one loop's field", feedback: "Both contribute equally." },
            { text: "perpendicular to the axis", feedback: "On the axis, each field is along it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "B = \\frac{\\mu_0 IR^2}{2(x^2 + R^2)^{3/2}}", note: "On the axis, distance x." },
        { tex: "B \\approx \\frac{\\mu_0 IR^2}{2x^3}", note: "Far away: dipole field." },
      ],
      points: [
        "Perpendicular components cancel; B is along the axis.",
        "x = 0 gives μ₀I/2R.",
        "A loop is a magnetic dipole of moment IA.",
      ],
      mistakes: ["The power in the denominator is 3/2."],
      examTips: ["At x = R, B = B₀/(2√2)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "loop-axis.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The field on the axis of a circular loop at a distance equal to its radius from the centre, compared with the field at the centre, is",
      "options": [
        {
          "text": "the same",
          "feedback": "It falls along the axis."
        },
        {
          "text": "1/(2√2) times",
          "correct": true,
          "feedback": "R³/(2R²)^{3/2}."
        },
        {
          "text": "1/4 times",
          "feedback": "The power is 3/2, not 2."
        },
        {
          "text": "1/2 times",
          "feedback": "Work out (x² + R²)^{3/2} at x = R."
        }
      ]
    },
    {
      "id": "loop-axis.p-axis-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A circular loop of radius 4 cm carries 3 A. Find the field on its axis 3 cm from its centre.",
      "modelAnswer": "Here x² + R² = 0.0009 + 0.0016 = 0.0025 m², so (x² + R²)^{3/2} = 0.05³ = 1.25 × 10⁻⁴ m³.\nB = μ₀IR²/2(x² + R²)^{3/2} = 4π × 10⁻⁷ × 3 × 0.0016/(2 × 1.25 × 10⁻⁴) ≈ 2.4 × 10⁻⁵ T."
    },
    {
      "id": "loop-axis.p-derive-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using the Biot–Savart law, derive the magnetic field at a point on the axis of a circular current loop. Find the field at the centre and show that far away it behaves like a dipole field.",
      "modelAnswer": "Each element dl of a loop of radius R is at distance √(x² + R²) from a point P on the axis, and dl is perpendicular to the line joining it to P.\nBy the Biot–Savart law, each element gives dB = μ₀I dl/4π(x² + R²), at right angles to that line.\nThe components perpendicular to the axis cancel for opposite elements; the axial components dB × R/√(x² + R²) add, giving B = μ₀IR²/2(x² + R²)^{3/2}.\nAt the centre (x = 0), this gives B = μ₀I/2R.\nFor x ≫ R, B ≈ μ₀IR²/2x³ = (μ₀/4π)(2m/x³) with m = IπR², the same form as an electric dipole's axial field, so the loop is a magnetic dipole."
    },
  ],
  // practice-bank:end
};
