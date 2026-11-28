import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ampereLaw: Topic = {
  id: "ampere-law",
  title: "Ampere's circuital law",
  summary: "Walk round any closed loop, adding up B along your path. The total depends only on the current threading the loop. With symmetry, that gives fields in one line.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Iron filings sprinkled around a long straight wire carrying a current form circles around it."],
      question: {
        kind: "mcq",
        id: "ampere-law.circles",
        question: "Along one of these circles, how does the size of B vary?",
        options: [
          { text: "It's the same all the way round, by symmetry", correct: true, feedback: "Yes. Every point on the circle is equally far from the wire." },
          { text: "It's largest on the side nearest the battery", feedback: "A long straight wire looks the same from every direction." },
          { text: "It's zero on the circle", feedback: "The filings show a field along it." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ampere's circuital law",
      statement:
        "For any closed loop, the line integral of B around it equals μ₀ times the total current passing through any surface bounded by the loop. Currents outside the loop add nothing to the integral. The sign of each current comes from the right-hand rule: curl your fingers along the direction you go round the loop; currents along your thumb count as positive.",
      formula: "\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}",
    },
    {
      type: "chat",
      messages: [
        "Ampere's law plays the role for magnetism that Gauss's law plays for electrostatics. It's always true, but it's only useful when symmetry lets you pick a loop on which B is constant and along the path (or perpendicular to it).",
        "Then the integral becomes simply B × (length of the loop), and B drops out.",
      ],
    },
    {
      type: "derivation",
      title: "Field of a long straight wire",
      steps: [
        "By symmetry, the field lines are circles centred on the wire, and B has the same size everywhere on a circle of radius r.",
        "Choose that circle as the loop. B is along dl everywhere, so $\\oint \\vec B \\cdot d\\vec l = B \\times 2\\pi r$.",
        "The current enclosed is I, so $B \\times 2\\pi r = \\mu_0 I$.",
      ],
      result: "B = \\frac{\\mu_0 I}{2\\pi r}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ampere-law.double",
        question: "At twice the distance from a long straight wire, the field is:",
        options: [
          { text: "half as strong", correct: true, feedback: "Yes. B ∝ 1/r." },
          { text: "a quarter as strong", feedback: "That's 1/r². A long wire gives 1/r." },
          { text: "the same", feedback: "It falls with distance." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A closed loop is drawn near, but not around, a long wire carrying 5 A."],
      question: {
        kind: "mcq",
        id: "ampere-law.outside",
        question: "What is ∮B·dl around this loop?",
        options: [
          {
            text: "Zero, though B itself isn't zero on the loop",
            correct: true,
            feedback: "Yes. No current threads the loop, so the contributions cancel round it.",
          },
          { text: "5μ₀", feedback: "The wire must pass through the loop to count." },
          { text: "It can't be found", feedback: "Ampere's law gives it at once: zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A long straight wire carries 10 A. Find the magnetic field 5 cm from it.",
      steps: [
        "$B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times 10}{2\\pi \\times 0.05}$.",
        "$B = \\frac{2 \\times 10^{-6}}{0.05}$ $= 4 \\times 10^{-5}$ T.",
      ],
      answer: "4 × 10⁻⁵ T, in circles around the wire.",
    },
    {
      type: "explain-it",
      id: "ampere-law.explain",
      prompt: "State Ampere's circuital law and use it to find the magnetic field of a long straight wire.",
      modelAnswer:
        "Ampere's circuital law states that the line integral of the magnetic field around any closed loop equals μ₀ times the net current threading the loop: ∮B·dl = μ₀I. For a long straight wire carrying current I, symmetry shows that the field lines are circles centred on the wire, with B the same at all points of a circle of radius r and directed along it. Taking this circle as the loop, ∮B·dl = B × 2πr. The current enclosed is I, so B × 2πr = μ₀I, giving B = μ₀I/2πr.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ampere-law.exam-state",
          question: "State Ampere's circuital law.",
          modelAnswer: "The line integral of B around a closed loop equals μ₀ times the current threading the loop: ∮B·dl = μ₀I.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ampere-law.exam-ar-gauss",
          question:
            "**Assertion (A):** Ampere's law is most useful for calculating fields when the current distribution is highly symmetric.\n**Reason (R):** With symmetry, a loop can be chosen on which B is constant and tangential, so B comes out of the integral.",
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
          id: "ampere-law.exam-num",
          question: "At what distance from a long straight wire carrying 15 A is the field 3 × 10⁻⁵ T?",
          modelAnswer: "From B = μ₀I/2πr, r = μ₀I/2πB = 2 × 10⁻⁷ × 15/(3 × 10⁻⁵).\nSo r = 0.1 m = 10 cm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ampere-law.exam-inside",
          question: "A long straight wire of radius a carries a current I spread uniformly over its cross-section. The field inside it at distance r (< a) from the axis is:",
          options: [
            { text: "μ₀Ir/2πa²", correct: true, feedback: "Yes. The loop encloses I r²/a², so B × 2πr = μ₀Ir²/a²." },
            { text: "μ₀I/2πr", feedback: "Inside, only part of the current is enclosed." },
            { text: "zero", feedback: "Some current is enclosed." },
            { text: "μ₀I/2πa", feedback: "That's at the surface." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}", note: "Ampere's circuital law." },
        { tex: "B = \\frac{\\mu_0 I}{2\\pi r}", note: "Long straight wire." },
        { tex: "B = \\frac{\\mu_0 Ir}{2\\pi a^2}\\ (r < a)", note: "Inside a thick wire with uniform current." },
      ],
      points: [
        "Only currents threading the loop count.",
        "Right-hand rule fixes the sign of each current.",
        "Useful only with symmetry: circles round a wire, rectangles in a solenoid.",
      ],
      mistakes: ["∮B·dl = 0 doesn't mean B = 0 on the loop."],
      examTips: ["μ₀/2π = 2 × 10⁻⁷ T m A⁻¹."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ampere-law.p-ar-radial",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The magnetic field of a long straight wire falls off as 1/r.\n**Reason (R):** The magnetic field of a long straight wire points radially away from the wire.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the field lines are circles round the wire."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false (the field is circular, not radial)."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ampere-law.p-wire-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A long straight wire carries 20 A. Find the field 4 cm from it, and the distance at which the field is half as strong.",
      "modelAnswer": "B = μ₀I/2πr = 2 × 10⁻⁷ × 20/0.04 = 1 × 10⁻⁴ T.\nSince B ∝ 1/r, the field is half as strong at twice the distance, 8 cm."
    },
    {
      "id": "ampere-law.p-half-radius",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A long wire of radius a carries a current spread uniformly over its cross-section. The field at r = a/2 is",
      "options": [
        {
          "text": "half the field at the surface",
          "correct": true,
          "feedback": "Inside, B ∝ r."
        },
        {
          "text": "twice the field at the surface",
          "feedback": "Inside, B rises from zero at the axis."
        },
        {
          "text": "the same as at the surface",
          "feedback": "B ∝ r inside."
        },
        {
          "text": "zero",
          "feedback": "Only at the axis."
        }
      ]
    },
    {
      "id": "ampere-law.p-thick-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A long wire of radius 2 cm carries 10 A spread uniformly over its cross-section. Find the field at 1 cm, 2 cm and 4 cm from the axis.",
      "modelAnswer": "Inside, B = μ₀Ir/2πa², so at 1 cm B = 2 × 10⁻⁷ × 10 × 0.01/0.0004 = 5 × 10⁻⁵ T.\nAt the surface (2 cm), B = μ₀I/2πa = 2 × 10⁻⁷ × 10/0.02 = 1 × 10⁻⁴ T.\nOutside, at 4 cm, B = μ₀I/2πr = 2 × 10⁻⁷ × 10/0.04 = 5 × 10⁻⁵ T."
    },
  ],
  // practice-bank:end
};
