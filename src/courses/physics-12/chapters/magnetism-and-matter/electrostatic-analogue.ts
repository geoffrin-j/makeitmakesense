import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electrostaticAnalogue: Topic = {
  id: "electrostatic-analogue",
  title: "The electrostatic analogue",
  summary: "Every result for an electric dipole has a magnetic twin. Swap p for m and 1/ε₀ for μ₀ and the formulas carry straight across.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You remember that the field on the equatorial line of an electric dipole is p/(4πε₀r³), opposite to p."],
      question: {
        kind: "mcq",
        id: "electrostatic-analogue.guess",
        question: "What would you guess for the field on the equatorial line of a bar magnet?",
        options: [
          { text: "(μ₀/4π)(m/r³), opposite to m", correct: true, feedback: "Yes. Replace 1/ε₀ by μ₀ and p by m." },
          { text: "(μ₀/4π)(2m/r³), along m", feedback: "That's the axial field." },
          { text: "Zero", feedback: "The equatorial field of a dipole isn't zero." },
        ],
      },
    },
    {
      type: "name-it",
      term: "The dipole analogy",
      statement:
        "Electric dipole p ↔ magnetic dipole m; 1/ε₀ ↔ μ₀; E ↔ B. Axial field: 2p/(4πε₀r³) ↔ μ₀2m/(4πr³). Equatorial field: −p/(4πε₀r³) ↔ −μ₀m/(4πr³). Torque: p × E ↔ m × B. Energy: −p·E ↔ −m·B.",
    },
    {
      type: "chat",
      messages: [
        "The analogy works for the fields far from the dipole, and for torque and energy in a uniform field.",
        "It breaks down at the source. An electric dipole is made of two real charges; a magnetic dipole is a current loop, with no magnetic charges. That's why magnetic field lines are closed loops but electric ones aren't.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electrostatic-analogue.ratio",
        question: "At the same distance r from a short bar magnet, how does the axial field compare with the equatorial field?",
        options: [
          { text: "It's twice as large", correct: true, feedback: "Yes. 2m against m, as for an electric dipole." },
          { text: "It's the same", feedback: "The axial field has a factor 2." },
          { text: "It's half as large", feedback: "The axial field is the larger." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says the axial and equatorial fields of a bar magnet point in the same direction."],
      question: {
        kind: "mcq",
        id: "electrostatic-analogue.direction",
        question: "Is that right?",
        options: [
          {
            text: "No: on the axis B is along m; on the equatorial line it is opposite to m",
            correct: true,
            feedback: "Yes. Just like the electric dipole: along p on the axis, opposite to p on the equator.",
          },
          { text: "Yes, both point along m", feedback: "The equatorial field is opposite to m." },
          { text: "Yes, both point opposite to m", feedback: "The axial field points along m." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A short bar magnet has a magnetic moment of 0.4 A m². Find the field 10 cm from its centre (a) on its axis, (b) on its equatorial line.",
      steps: [
        "(a) $B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3} = 10^{-7} \\times \\frac{0.8}{10^{-3}}$ $= 8 \\times 10^{-5}$ T, along m.",
        "(b) $B = \\frac{\\mu_0}{4\\pi}\\frac{m}{r^3}$ $= 4 \\times 10^{-5}$ T, opposite to m.",
      ],
      answer: "8 × 10⁻⁵ T on the axis; 4 × 10⁻⁵ T on the equatorial line.",
    },
    {
      type: "explain-it",
      id: "electrostatic-analogue.explain",
      prompt: "Write the corresponding results for an electric dipole and a magnetic dipole, and state where the analogy fails.",
      modelAnswer:
        "Results for a magnetic dipole follow from those for an electric dipole by replacing p with m, E with B and 1/ε₀ with μ₀. The axial field of an electric dipole, 2p/(4πε₀r³), corresponds to μ₀2m/(4πr³) for a magnetic dipole, and the equatorial field −p/(4πε₀r³) corresponds to −μ₀m/(4πr³). The torque p × E corresponds to m × B, and the energy −p·E to −m·B. The analogy fails at the source: an electric dipole consists of two separate charges, but there are no isolated magnetic poles, so magnetic field lines form closed loops while electric field lines begin and end on charges.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electrostatic-analogue.exam-equatorial",
          question: "Write the magnetic field on the equatorial line of a short bar magnet of moment m.",
          modelAnswer: "B = −(μ₀/4π)(m/r³), opposite to m.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electrostatic-analogue.exam-ar-lines",
          question:
            "**Assertion (A):** Electric field lines of an electric dipole and magnetic field lines of a bar magnet look the same far from them.\n**Reason (R):** Near and inside the dipole, electric field lines end on charges while magnetic field lines continue as closed loops.",
          options: ar(1, [
            "Both are true, but R describes where they differ, not why they look the same far away.",
            "Correct. Both are true, but R doesn't explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electrostatic-analogue.exam-num",
          question: "The equatorial field of a short magnet is 2 × 10⁻⁵ T at 20 cm. Find its magnetic moment and its axial field at 20 cm.",
          modelAnswer: "m = Br³/(10⁻⁷) = 2 × 10⁻⁵ × 8 × 10⁻³/10⁻⁷ = 1.6 A m².\nThe axial field at 20 cm is twice the equatorial field, 4 × 10⁻⁵ T.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electrostatic-analogue.exam-same",
          question: "The axial field of a short magnet at distance d equals its equatorial field at distance x. Then x is:",
          options: [
            { text: "d/∛2", correct: true, feedback: "Yes. 2m/d³ = m/x³ gives x³ = d³/2." },
            { text: "2d", feedback: "Set 2m/d³ = m/x³ and solve." },
            { text: "d/2", feedback: "x³ = d³/2, so take the cube root." },
            { text: "∛2 d", feedback: "x must be smaller than d." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}", note: "Along m." },
        { tex: "B_{eq} = -\\frac{\\mu_0}{4\\pi}\\frac{m}{r^3}", note: "Opposite to m." },
      ],
      points: [
        "p ↔ m, E ↔ B, 1/ε₀ ↔ μ₀.",
        "τ: p × E ↔ m × B; U: −p·E ↔ −m·B.",
        "Fails at the source: no magnetic charges, closed field lines.",
      ],
      mistakes: ["Axial field is along m; equatorial is opposite."],
      examTips: ["At equal distances, axial = 2 × equatorial."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electrostatic-analogue.p-fields-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A short bar magnet has moment 0.5 A m². Find the field 20 cm from its centre on its axis and on its equatorial line, and state the direction of each.",
      "modelAnswer": "On the axis, B = (μ₀/4π)(2m/r³) = 10⁻⁷ × 1/0.008 = 1.25 × 10⁻⁵ T.\nOn the equatorial line, B = (μ₀/4π)(m/r³) = 6.25 × 10⁻⁶ T.\nThe axial field points along m, and the equatorial field points opposite to m."
    },
    {
      "id": "electrostatic-analogue.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At the same distance from a short magnet, the ratio of its axial field to its equatorial field is",
      "options": [
        {
          "text": "1 : 1",
          "feedback": "There's a factor of 2."
        },
        {
          "text": "4 : 1",
          "feedback": "It's 2 : 1."
        },
        {
          "text": "2 : 1",
          "correct": true,
          "feedback": "2m/r³ against m/r³."
        },
        {
          "text": "1 : 2",
          "feedback": "The axial field is larger."
        }
      ]
    },
    {
      "id": "electrostatic-analogue.p-find-m-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The field 10 cm along the axis of a short magnet is 1.6 × 10⁻⁴ T. Find its magnetic moment and its equatorial field at 10 cm.",
      "modelAnswer": "m = Br³/(2 × 10⁻⁷) = 1.6 × 10⁻⁴ × 10⁻³/(2 × 10⁻⁷) = 0.8 A m².\nThe equatorial field at the same distance is half the axial field, 8 × 10⁻⁵ T."
    },
    {
      "id": "electrostatic-analogue.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State the analogy between an electric dipole and a magnetic dipole, giving corresponding expressions for the axial field, equatorial field, torque and energy. Where does the analogy break down?",
      "modelAnswer": "The magnetic results follow from the electric ones by replacing p with m, E with B and 1/ε₀ with μ₀.\nAxial field: 2p/(4πε₀r³) corresponds to μ₀2m/(4πr³), along the dipole moment.\nEquatorial field: −p/(4πε₀r³) corresponds to −μ₀m/(4πr³), opposite to the dipole moment.\nTorque p × E corresponds to m × B, and energy −p·E corresponds to −m·B.\nThe analogy breaks down at the source: an electric dipole is two separate charges, but there are no magnetic monopoles, so magnetic field lines form closed loops."
    },
    {
      "id": "electrostatic-analogue.p-ar-torque",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The torque on a bar magnet in a uniform field is m × B.\n**Reason (R):** Isolated magnetic poles do not exist.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. The torque follows from the magnet acting as a dipole."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electrostatic-analogue.p-equal-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The axial field of a short magnet at 10 cm equals its equatorial field at distance x. Find x.",
      "modelAnswer": "Setting (μ₀/4π)(2m/0.1³) = (μ₀/4π)(m/x³) gives x³ = 0.1³/2.\nSo x = 0.1/∛2 ≈ 0.079 m, about 7.9 cm."
    },
    {
      "id": "electrostatic-analogue.p-distance-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A short magnet of moment 0.6 A m² is on a table. Find its axial and equatorial fields at 15 cm, and the axial distance at which its field is half the value at 15 cm.",
      "modelAnswer": "Axial field at 15 cm: B = 10⁻⁷ × 2 × 0.6/(0.15)³ ≈ 3.6 × 10⁻⁵ T, along m.\nEquatorial field at 15 cm is half of this, about 1.8 × 10⁻⁵ T, opposite to m.\nSince B ∝ 1/r³, the axial field halves at r = 15 × ∛2 ≈ 19 cm."
    },
  ],
  // practice-bank:end
};
