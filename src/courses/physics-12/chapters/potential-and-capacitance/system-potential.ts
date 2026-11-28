import type { Topic } from "../../schema";
import { ar } from "../shared";

export const systemPotential: Topic = {
  id: "system-potential",
  title: "Potential due to a system of charges",
  summary: "Potentials just add up as numbers, with signs. No angles, no vectors: that's why potential is so convenient.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Four equal charges +q sit at the corners of a square. You need the potential at the centre."],
      question: {
        kind: "mcq",
        id: "system-potential.square",
        question: "What do you do?",
        options: [
          {
            text: "Add the four potentials, kq/r each: 4kq/r",
            correct: true,
            feedback: "Yes. Potential is a scalar: just add. (The field at the centre is zero, but the potential isn't.)",
          },
          { text: "They cancel, so V = 0", feedback: "That's the field (a vector). Positive potentials add." },
          { text: "Resolve each into components first", feedback: "No components for a scalar: just add them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Superposition of potentials",
      statement:
        "The potential at a point due to several charges is the **algebraic sum** of the potentials due to each charge:",
      formula: "V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1}{r_{1P}} + \\frac{q_2}{r_{2P}} + \\dots + \\frac{q_n}{r_{nP}}\\right)",
    },
    {
      type: "chat",
      messages: [
        "For a continuous distribution, divide it into small elements and add (integrate) their potentials.",
        "A useful result: outside a uniformly charged spherical shell, V = kq/r, as if all the charge were at the centre. Inside, the field is zero, so the potential is constant, equal to its value at the surface: kq/R.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "system-potential.null-point",
        question: "Charges +3 nC and −1 nC are 40 cm apart. Where between them is the potential zero?",
        options: [
          { text: "30 cm from the +3 nC charge", correct: true, feedback: "Yes. 3/x = 1/(0.4 − x) gives x = 0.3 m." },
          { text: "At the midpoint", feedback: "Unequal charges: the zero is nearer the smaller one." },
          { text: "Nowhere between them", feedback: "Between unlike charges there's always a zero of potential." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Inside a charged hollow sphere, the field is zero."],
      question: {
        kind: "mcq",
        id: "system-potential.inside",
        question: "So the potential inside is:",
        options: [
          { text: "constant, equal to the surface value kq/R", correct: true, feedback: "Yes. Zero field means V doesn't change: it's the same everywhere inside." },
          { text: "zero", feedback: "Zero field means constant V, not zero V." },
          { text: "kq/r, rising towards the centre", feedback: "No field inside, so no change in V." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Charges +2 μC, −3 μC and +4 μC are placed at three corners of a square of side 10 cm, with the −3 μC charge at the corner diagonally opposite the empty fourth corner. Find the potential at the fourth corner.",
      steps: [
        "Distances: the two adjacent corners are 0.1 m away; the diagonal corner is $0.1\\sqrt2 \\approx 0.1414$ m away.",
        "$V = k\\left(\\frac{q_1}{r_1} + \\frac{q_2}{r_2} + \\frac{q_3}{r_3}\\right)$, with $\\frac{q_1}{r_1} = \\frac{2 \\times 10^{-6}}{0.1}$, $\\frac{q_2}{r_2} = \\frac{4 \\times 10^{-6}}{0.1}$ and $\\frac{q_3}{r_3} = \\frac{-3 \\times 10^{-6}}{0.1414}$.",
        "The sum is $2 \\times 10^{-5} + 4 \\times 10^{-5} - 2.12 \\times 10^{-5}$ $= 3.88 \\times 10^{-5}$ C m⁻¹, so $V = 9 \\times 10^9 \\times 3.88 \\times 10^{-5}$ $\\approx 3.5 \\times 10^5$ V.",
      ],
      answer: "About 3.5 × 10⁵ V.",
    },
    {
      type: "explain-it",
      id: "system-potential.explain",
      prompt: "Why is it usually easier to find the potential due to a system of charges than the field?",
      modelAnswer:
        "Potential is a scalar, so the total potential is just the algebraic sum of the potentials of the individual charges, taking their signs into account; distances are all that's needed. The field is a vector, so each contribution has a direction, and the fields must be resolved into components and added as vectors. Once the potential is known, the field can be found from how the potential changes with position.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "system-potential.exam-shell",
          question: "What is the potential inside a uniformly charged spherical shell of radius R and charge q?",
          modelAnswer: "Constant, equal to the surface value q/(4πε₀R).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "system-potential.exam-ar-centre",
          question:
            "**Assertion (A):** At the centre of a square with equal positive charges at its corners, the field is zero but the potential is not.\n**Reason (R):** Fields add as vectors, while potentials add as scalars.",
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
          id: "system-potential.exam-zero",
          question: "Charges +5 nC and −2 nC are 70 cm apart. Find the point between them where the potential is zero.",
          modelAnswer: "At x from the +5 nC charge, 5/x = 2/(0.7 − x), so 3.5 − 5x = 2x.\nx = 0.5 m: 50 cm from the +5 nC charge (20 cm from the −2 nC charge).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "system-potential.exam-hexagon",
          question: "Six equal charges q are at the corners of a regular hexagon of side a. The potential at its centre is:",
          options: [
            { text: "6kq/a", correct: true, feedback: "Yes. Each corner is a from the centre." },
            { text: "zero", feedback: "That's the field." },
            { text: "kq/a", feedback: "Add all six." },
            { text: "6kq/a²", feedback: "Potential uses 1/r." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "V = \\sum_i \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_i}{r_i}", note: "Algebraic sum." },
        { tex: "V = \\frac{q}{4\\pi\\varepsilon_0 r}\\ (r \\ge R)", note: "Charged spherical shell, outside." },
        { tex: "V = \\frac{q}{4\\pi\\varepsilon_0 R}\\ (r < R)", note: "Charged spherical shell, inside: same as the surface." },
      ],
      points: [
        "No vectors: include signs, use distances.",
        "Between unlike charges there's a point of zero potential, nearer the smaller charge.",
        "Zero field ⇒ constant potential.",
      ],
      mistakes: ["Don't add potentials as vectors.", "Don't say V = 0 wherever E = 0."],
      examTips: ["Write each term with its sign before adding."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "system-potential.p-square",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Charges +q, +q, −q and −q are placed at the corners of a square. The potential at its centre is",
      "options": [
        {
          "text": "it depends on the order of the charges",
          "feedback": "Potential adds as scalars: the order doesn't matter."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "All four are the same distance away and the charges add to zero."
        },
        {
          "text": "2kq/r",
          "feedback": "Add with signs."
        },
        {
          "text": "4kq/r",
          "feedback": "Two charges are negative."
        }
      ]
    },
    {
      "id": "system-potential.p-ar-mid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The potential at the midpoint between two equal positive charges is zero.\n**Reason (R):** The electric field at the midpoint between two equal positive charges is not zero.",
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
          "feedback": "A is false: V = 2kq/r there."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. V = 2kq/r ≠ 0, and the two fields cancel, so E = 0."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "system-potential.p-zero-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Charges of +4 nC and −2 nC are at points A and B, 0.6 m apart. Find the potential at the midpoint of AB, and the point between A and B where the potential is zero. (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "At the midpoint, each charge is 0.3 m away, so V = 9 × 10⁹ × (4 − 2) × 10⁻⁹/0.3 = 60 V.\nAt a point x from A between the charges, the potential is zero when 4/x = 2/(0.6 − x).\nThis gives 2.4 − 4x = 2x, so x = 0.4 m from A (0.2 m from B)."
    },
    {
      "id": "system-potential.p-square-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Charges of +1 μC, +1 μC, +1 μC and −1 μC are placed at the corners of a square of side 0.2 m. Find the potential at the centre and the work needed to bring a charge of +1 μC from infinity to the centre. (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "Each corner is a distance 0.2/√2 = 0.141 m from the centre, and the charges add to +2 μC.\nSo the potential at the centre is V = 9 × 10⁹ × 2 × 10⁻⁶/0.141 = 1.27 × 10⁵ V.\nThe work needed is W = qV = 10⁻⁶ × 1.27 × 10⁵ = 0.127 J."
    },
  ],
  // practice-bank:end
};
