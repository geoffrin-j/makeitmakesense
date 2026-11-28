import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricDipole: Topic = {
  id: "electric-dipole",
  title: "The electric dipole and its field",
  summary: "A water molecule is neutral, yet it pulls on nearby charges. Its + and − ends sit slightly apart: an electric dipole.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Charges +q and −q are a small distance apart. The total charge is zero."],
      question: {
        kind: "mcq",
        id: "electric-dipole.far",
        question: "Far away, compared with a single charge q, the field of this pair falls off:",
        options: [
          {
            text: "Faster, as 1/r³",
            correct: true,
            feedback: "Yes. Far away the two fields nearly cancel; what's left falls off as 1/r³ instead of 1/r².",
          },
          { text: "As 1/r², like a single charge", feedback: "The fields of +q and −q nearly cancel at large distances." },
          { text: "It is zero everywhere", feedback: "They don't cancel exactly, because the charges are at slightly different distances." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electric dipole and dipole moment",
      statement:
        "A pair of equal and opposite charges, +q and −q, separated by a distance 2a. Its **dipole moment** is a vector of magnitude q × 2a, pointing **from −q to +q** along the axis. SI unit: C m.",
      formula: "\\vec p = q \\times 2a\\,\\hat p",
    },
    {
      type: "derivation",
      title: "Field on the axis of a dipole",
      steps: [
        "Take point P on the axis at distance r from the centre, on the side of +q.",
        "Field of −q (distance r + a), towards −q: $E_{-q} = -\\frac{q}{4\\pi\\varepsilon_0(r + a)^2}\\hat p$.",
        "Field of +q (distance r − a), away from +q: $E_{+q} = \\frac{q}{4\\pi\\varepsilon_0(r - a)^2}\\hat p$.",
        "Total: $\\vec E = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{(r - a)^2} - \\frac{1}{(r + a)^2}\\right]\\hat p = \\frac{q}{4\\pi\\varepsilon_0}\\frac{4ar}{(r^2 - a^2)^2}\\hat p$.",
        "For r ≫ a: $\\vec E = \\frac{4qa}{4\\pi\\varepsilon_0 r^3}\\hat p = \\frac{2\\vec p}{4\\pi\\varepsilon_0 r^3}$, along $\\vec p$.",
      ],
      result: "\\vec E_{axis} = \\frac{2\\vec p}{4\\pi\\varepsilon_0 r^3}\\quad (r \\gg a)",
    },
    {
      type: "derivation",
      title: "Field on the equatorial plane of a dipole",
      steps: [
        "Take point P on the perpendicular bisector at distance r from the centre. Both charges are at distance $\\sqrt{r^2 + a^2}$.",
        "Each field has magnitude $\\frac{q}{4\\pi\\varepsilon_0(r^2 + a^2)}$.",
        "Their components perpendicular to the axis cancel; the components parallel to the axis add, both pointing opposite to $\\vec p$ (from + towards −).",
        "Each axial component is the magnitude times $\\cos\\theta = \\frac{a}{\\sqrt{r^2 + a^2}}$, so $\\vec E = -\\frac{2qa}{4\\pi\\varepsilon_0(r^2 + a^2)^{3/2}}\\hat p$.",
        "For r ≫ a: $\\vec E = -\\frac{\\vec p}{4\\pi\\varepsilon_0 r^3}$.",
      ],
      result: "\\vec E_{equatorial} = -\\frac{\\vec p}{4\\pi\\varepsilon_0 r^3}\\quad (r \\gg a)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-dipole.ratio",
        question: "At the same large distance r, how does the axial field compare with the equatorial field?",
        options: [
          { text: "Twice as large, and in the opposite direction", correct: true, feedback: "Yes. 2p/4πε₀r³ along p, against p/4πε₀r³ opposite to p." },
          { text: "Equal", feedback: "Compare: 2p against p." },
          { text: "Half as large", feedback: "The axial field is the larger." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Why dipoles matter.** Some molecules, like H₂O, have their centres of positive and negative charge permanently separated: **polar molecules** with a permanent dipole moment. Others, like CO₂ and CH₄, have no permanent dipole but can develop one in an external field. Dipoles explain the behaviour of dielectrics, coming in the next chapter.",
      ],
    },
    {
      type: "trap",
      messages: ["A point charge's field falls as 1/r². You double the distance from a dipole, along its axis."],
      question: {
        kind: "mcq",
        id: "electric-dipole.double",
        question: "The field becomes:",
        options: [
          { text: "1/8 of its value", correct: true, feedback: "Yes. E ∝ 1/r³ for a dipole." },
          { text: "1/4 of its value", feedback: "That's a point charge. A dipole's field falls as 1/r³." },
          { text: "1/2 of its value", feedback: "E ∝ 1/r³." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Charges of +2.0 μC and −2.0 μC are 2.0 mm apart. Find the dipole moment, and the field at 20 cm from the centre (a) on the axis and (b) on the equatorial line. Take $\\frac{1}{4\\pi\\varepsilon_0}$ = 9 × 10⁹ N m² C⁻².",
      steps: [
        "$p = q \\times 2a$ $= 2.0 \\times 10^{-6} \\times 2.0 \\times 10^{-3}$ $= 4.0 \\times 10^{-9}$ C m, from −q to +q.",
        "r = 20 cm is 100 times 2a, so the short-dipole results apply.",
        "Axis: $E = \\frac{2p}{4\\pi\\varepsilon_0 r^3}$ $= \\frac{9 \\times 10^9 \\times 8.0 \\times 10^{-9}}{(0.20)^3}$ $= 9.0 \\times 10^3$ N C⁻¹, along $\\vec p$.",
        "Equator: $E = \\frac{p}{4\\pi\\varepsilon_0 r^3}$ $= 4.5 \\times 10^3$ N C⁻¹, opposite to $\\vec p$: half the axial value.",
      ],
      answer: "p = 4.0 × 10⁻⁹ C m; 9.0 × 10³ N C⁻¹ on the axis (along p) and 4.5 × 10³ N C⁻¹ on the equator (opposite p).",
    },
    {
      type: "explain-it",
      id: "electric-dipole.explain",
      prompt: "Why does the field of a dipole fall off faster with distance than the field of a single charge?",
      modelAnswer:
        "A dipole has equal and opposite charges, so at large distances their fields almost cancel. The cancellation is not exact only because the two charges are at slightly different distances, and that difference becomes relatively smaller as r increases. The leftover field is proportional to the separation divided by r³, so it falls off as 1/r³, faster than the 1/r² field of a single charge.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-dipole.exam-direction",
          question: "What is the direction of the dipole moment?",
          modelAnswer: "Along the axis from the negative charge to the positive charge.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-dipole.exam-ar-net",
          question:
            "**Assertion (A):** The total charge of an electric dipole is zero.\n**Reason (R):** The electric field of a dipole is zero everywhere.",
          options: ar(2, [
            "R is false: the field is not zero; it falls off as 1/r³.",
            "R is false.",
            "Correct. A is true; R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-dipole.exam-num",
          question: "Charges ±10 μC are placed 5.0 mm apart. Find the field at a point 15 cm from the dipole's centre on its axis.",
          modelAnswer: "p = q × 2a = 10 × 10⁻⁶ × 5 × 10⁻³ = 5 × 10⁻⁸ C m.\nE = 2kp/r³ = 2 × 9 × 10⁹ × 5 × 10⁻⁸/(0.15)³ ≈ 2.7 × 10⁵ N C⁻¹, along p.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-dipole.exam-equatorial",
          question: "For the same dipole, the field at 15 cm on the equatorial line is about:",
          options: [
            { text: "1.3 × 10⁵ N C⁻¹, opposite to p", correct: true, feedback: "Yes: half the axial value, opposite direction." },
            { text: "2.7 × 10⁵ N C⁻¹, along p", feedback: "That's on the axis." },
            { text: "5.4 × 10⁵ N C⁻¹", feedback: "The equatorial field is half the axial field." },
            { text: "zero", feedback: "It's half the axial value." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electric dipole", meaning: "A pair of equal and opposite charges separated by a small distance." },
        { term: "Dipole moment", meaning: "p = q × 2a, a vector from −q to +q; unit C m." },
      ],
      formulas: [
        { tex: "E_{axis} = \\frac{2p}{4\\pi\\varepsilon_0 r^3}", note: "Along p (r ≫ a)." },
        { tex: "E_{eq} = \\frac{p}{4\\pi\\varepsilon_0 r^3}", note: "Opposite to p (r ≫ a)." },
      ],
      points: [
        "Dipole field ∝ 1/r³; point charge ∝ 1/r².",
        "E_axis = 2 E_equatorial at the same distance.",
        "Polar molecules (H₂O) have permanent dipole moments; CO₂, CH₄ do not.",
      ],
      mistakes: ["Don't point p from + to −.", "Don't drop the factor 2 on the axis."],
      examTips: ["In the equatorial derivation, show the perpendicular components cancelling."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-dipole.p-dipole-define",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define electric dipole and dipole moment. Write the expressions for the dipole field on its axis and on its equatorial line at large distances.",
      "modelAnswer": "An electric dipole is a pair of equal and opposite charges ±q separated by a small distance 2a; its dipole moment p = q × 2a points from −q to +q.\nOn the axis, at distance r ≫ a, E = 2p/(4πε₀r³), along p.\nOn the equatorial line, E = p/(4πε₀r³), opposite to p."
    },
    {
      "id": "electric-dipole.p-case-water",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A water molecule has its centre of negative charge near the oxygen atom and its centre of positive charge between the two hydrogen atoms. It behaves as an electric dipole with a dipole moment of about 6 × 10⁻³⁰ C m.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-dipole.p-case-water-1",
          "question": "Water is called a",
          "options": [
            {
              "text": "charged ion",
              "feedback": "It's neutral overall."
            },
            {
              "text": "conductor",
              "feedback": "It's about the molecule's dipole."
            },
            {
              "text": "non-polar molecule",
              "feedback": "It has a permanent dipole."
            },
            {
              "text": "polar molecule",
              "correct": true,
              "feedback": "Permanent dipole moment."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-dipole.p-case-water-2",
          "question": "The dipole moment points",
          "options": [
            {
              "text": "perpendicular to the molecule's symmetry axis",
              "feedback": "Along it, from − to +."
            },
            {
              "text": "nowhere: it's zero",
              "feedback": "Water has a dipole moment."
            },
            {
              "text": "from the oxygen side towards the hydrogen side",
              "correct": true,
              "feedback": "From − to +."
            },
            {
              "text": "from hydrogen to oxygen",
              "feedback": "p points from − to +."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-dipole.p-case-water-3",
          "question": "Far from the molecule, its field falls off as",
          "options": [
            {
              "text": "it doesn't fall off",
              "feedback": "It falls as 1/r³."
            },
            {
              "text": "1/r³",
              "correct": true,
              "feedback": "Dipole field."
            },
            {
              "text": "1/r",
              "feedback": "That's a line charge."
            },
            {
              "text": "1/r²",
              "feedback": "That's a single charge."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-dipole.p-case-water-4",
          "question": "Which of these has no permanent dipole moment?",
          "options": [
            {
              "text": "NH₃",
              "feedback": "It's polar."
            },
            {
              "text": "CO₂",
              "correct": true,
              "feedback": "Its symmetric linear shape cancels the bond dipoles."
            },
            {
              "text": "HCl",
              "feedback": "It's polar."
            },
            {
              "text": "H₂O",
              "feedback": "It's polar."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-dipole.p-derive-axis",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the expression for the electric field at a point on the axial line of an electric dipole, and show that for r ≫ a it becomes 2p/(4πε₀r³).",
      "modelAnswer": "Let charges −q and +q be at distance 2a apart, and P be on the axis at distance r from the centre, on the +q side.\nThe field of +q at P is q/(4πε₀(r − a)²) along p̂, and that of −q is q/(4πε₀(r + a)²) opposite to p̂.\nThe resultant is E = (q/4πε₀)[1/(r − a)² − 1/(r + a)²] = (q/4πε₀) × 4ar/(r² − a²)² along p̂.\nFor r ≫ a, (r² − a²)² ≈ r⁴, so E = 4qa/(4πε₀r³).\nSince p = 2qa, E = 2p/(4πε₀r³), along the dipole moment."
    },
    {
      "id": "electric-dipole.p-derive-eq",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the electric field at a point on the equatorial line of a dipole at distance r from its centre. Compare it with the field on the axis at the same distance.",
      "modelAnswer": "Let ±q be 2a apart and P be on the perpendicular bisector at distance r; both charges are at distance √(r² + a²) from P.\nEach field has magnitude q/(4πε₀(r² + a²)); their components perpendicular to the axis cancel.\nTheir components parallel to the axis add, each being the magnitude times a/√(r² + a²), both pointing from +q towards −q (opposite to p).\nSo E = 2qa/(4πε₀(r² + a²)^(3/2)) opposite to p, which for r ≫ a becomes E = p/(4πε₀r³).\nOn the axis E = 2p/(4πε₀r³) along p, so at the same distance the axial field is twice the equatorial field and in the opposite direction."
    },
    {
      "id": "electric-dipole.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At the same distance r ≫ a, the ratio of the axial to equatorial field of a dipole is",
      "options": [
        {
          "text": "1 : 2",
          "feedback": "The axial field is larger."
        },
        {
          "text": "1 : 1",
          "feedback": "The axial field has a factor 2."
        },
        {
          "text": "4 : 1",
          "feedback": "It's 2 : 1."
        },
        {
          "text": "2 : 1",
          "correct": true,
          "feedback": "2p/r³ against p/r³."
        }
      ]
    },
    {
      "id": "electric-dipole.p-dipole-num",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A dipole consists of charges ±2 nC separated by 1 mm. Find the dipole moment and the field at 10 cm from its centre (a) on the axis, (b) on the equatorial line.",
      "modelAnswer": "The dipole moment is p = q × 2a = 2 × 10⁻⁹ × 10⁻³ = 2 × 10⁻¹² C m.\n(a) On the axis, E = 2kp/r³ = 2 × 9 × 10⁹ × 2 × 10⁻¹²/(0.1)³ = 36 N C⁻¹, along p.\n(b) On the equatorial line, E = kp/r³ = 18 N C⁻¹, opposite to p."
    },
  ],
  // practice-bank:end
};
