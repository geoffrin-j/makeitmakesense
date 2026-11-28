import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gaussWireSheet: Topic = {
  id: "gauss-wire-sheet",
  title: "Gauss's law: a long wire and a plane sheet",
  summary: "With the right imaginary surface, Gauss's law turns hard integrals into one line. A cylinder for a wire, a pillbox for a sheet.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Near a very large charged sheet, you measure the field 1 cm from it and then 2 cm from it."],
      question: {
        kind: "mcq",
        id: "gauss-wire-sheet.distance",
        question: "How do the two fields compare?",
        options: [
          {
            text: "They're the same: the field of an infinite sheet doesn't depend on distance",
            correct: true,
            feedback: "Yes. Every field line is perpendicular to the sheet and parallel to its neighbours: they never spread out.",
          },
          { text: "Halved at 2 cm", feedback: "That's a long wire (1/r). A sheet's field is uniform." },
          { text: "Quartered at 2 cm", feedback: "That's a point charge. A sheet's lines don't spread." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Field of an infinitely long straight wire",
      steps: [
        "A long straight wire carries uniform linear charge density λ. By symmetry, E is radial (perpendicular to the wire) and has the same size at all points at distance r.",
        "Choose a Gaussian cylinder of radius r and length l, coaxial with the wire.",
        "Through the flat ends, E is parallel to the surface: no flux. Through the curved surface, E is along the normal everywhere: flux $= E \\times 2\\pi rl$.",
        "Charge enclosed = λl. Gauss's law: $E \\times 2\\pi rl = \\frac{\\lambda l}{\\varepsilon_0}$.",
        "So $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$, radially outwards for λ > 0.",
      ],
      result: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gauss-wire-sheet.wire-r",
        question: "For a long charged wire, doubling the distance makes the field:",
        options: [
          { text: "half as strong", correct: true, feedback: "Yes. E ∝ 1/r for a line of charge." },
          { text: "a quarter as strong", feedback: "That's a point charge." },
          { text: "unchanged", feedback: "That's an infinite sheet." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Field of an infinite plane sheet of charge",
      steps: [
        "A thin infinite sheet has uniform surface charge density σ. By symmetry, E is perpendicular to the sheet, outwards on both sides (σ > 0), with the same size at equal distances.",
        "Choose a Gaussian cylinder (pillbox) with flat ends of area A on either side of the sheet, its axis perpendicular to the sheet.",
        "Through the curved side, E is parallel to the surface: no flux. Through each flat end, flux = EA. Total = 2EA.",
        "Charge enclosed = σA. Gauss's law: $2EA = \\frac{\\sigma A}{\\varepsilon_0}$.",
        "So $E = \\frac{\\sigma}{2\\varepsilon_0}$, independent of distance.",
      ],
      result: "E = \\frac{\\sigma}{2\\varepsilon_0}",
    },
    {
      type: "trap",
      messages: ["Two large parallel sheets carry charge densities +σ and −σ."],
      question: {
        kind: "mcq",
        id: "gauss-wire-sheet.two-sheets",
        question: "What is the field between them and outside them?",
        options: [
          { text: "σ/ε₀ between, zero outside", correct: true, feedback: "Yes. Between, the two σ/2ε₀ fields add; outside, they point opposite ways and cancel. This is a parallel plate capacitor." },
          { text: "σ/2ε₀ everywhere", feedback: "Add the two sheets' fields as vectors in each region." },
          { text: "zero between, σ/ε₀ outside", feedback: "It's the other way round." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A long straight wire has a charge of 2 μC per metre. Find the field 30 cm from it.",
      steps: [
        "$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2 \\times 9 \\times 10^9 \\times \\lambda}{r}$ (since $\\frac{1}{2\\pi\\varepsilon_0} = 2k$).",
        "$E = \\frac{2 \\times 9 \\times 10^9 \\times 2 \\times 10^{-6}}{0.30}$ $= 1.2 \\times 10^5$ N C⁻¹.",
      ],
      answer: "1.2 × 10⁵ N C⁻¹, radially outwards.",
    },
    {
      type: "explain-it",
      id: "gauss-wire-sheet.explain",
      prompt: "Why does the field of an infinite plane sheet not depend on the distance from it, while that of a long wire does?",
      modelAnswer:
        "For an infinite sheet, the field lines are all perpendicular to the sheet and parallel to one another, so they don't spread out: the Gaussian pillbox gives E = σ/2ε₀, with no distance in the result. For a long wire, the field lines spread out radially in a plane: the curved area of the Gaussian cylinder, 2πrl, grows with r while the enclosed charge stays λl, so E = λ/(2πε₀r) falls off as 1/r.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gauss-wire-sheet.exam-sheet",
          question: "Write the electric field due to an infinite plane sheet of charge density σ.",
          modelAnswer: "E = σ/2ε₀, perpendicular to the sheet.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gauss-wire-sheet.exam-ar-ends",
          question:
            "**Assertion (A):** For a long charged wire, there is no flux through the flat ends of the Gaussian cylinder.\n**Reason (R):** The field is radial, so it is parallel to the flat ends.",
          options: ar(0, [
            "Correct. E·dS = 0 on the ends.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gauss-wire-sheet.exam-derive",
          question: "Using Gauss's law, derive the field due to an infinitely long straight wire with linear charge density λ.",
          modelAnswer:
            "Take a coaxial Gaussian cylinder of radius r and length l; by symmetry E is radial and constant on its curved surface, and parallel to its flat ends.\nThe flux is E × 2πrl through the curved surface and zero through the ends; the enclosed charge is λl.\nGauss's law gives E × 2πrl = λl/ε₀, so E = λ/(2πε₀r).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gauss-wire-sheet.exam-sigma",
          question: "A large sheet with σ = 17.7 × 10⁻¹² C m⁻² produces a field of about:",
          options: [
            { text: "1 N C⁻¹", correct: true, feedback: "Yes. σ/2ε₀ = 17.7 × 10⁻¹²/(2 × 8.85 × 10⁻¹²)." },
            { text: "2 N C⁻¹", feedback: "That's σ/ε₀ (two oppositely charged sheets)." },
            { text: "0.5 N C⁻¹", feedback: "σ/2ε₀ = 1." },
            { text: "10¹² N C⁻¹", feedback: "Check the powers of ten." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}", note: "Infinite line of charge; ∝ 1/r." },
        { tex: "E = \\frac{\\sigma}{2\\varepsilon_0}", note: "Infinite sheet; independent of distance." },
        { tex: "E = \\frac{\\sigma}{\\varepsilon_0}", note: "Between two oppositely charged parallel sheets; zero outside." },
      ],
      points: [
        "Wire: Gaussian cylinder, flux only through the curved surface.",
        "Sheet: pillbox, flux only through the two flat ends.",
        "Choose the surface so E is constant and normal (or parallel) everywhere on it.",
      ],
      mistakes: ["Don't use σ/ε₀ for a single sheet (it's σ/2ε₀)."],
      examTips: ["Draw the Gaussian surface and state where the flux is zero."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gauss-wire-sheet.p-derive-sheet",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using Gauss's law, derive the electric field due to an infinite plane sheet of uniform surface charge density σ. Hence find the field between two such parallel sheets with charge densities +σ and −σ.",
      "modelAnswer": "By symmetry the field of the sheet is perpendicular to it, pointing away on both sides (σ > 0), with equal magnitude at equal distances.\nTake a cylindrical Gaussian pillbox crossing the sheet, with flat ends of area A parallel to it; the curved surface gives no flux.\nThe flux through the two ends is 2EA and the enclosed charge is σA, so 2EA = σA/ε₀, giving E = σ/2ε₀.\nBetween two sheets with +σ and −σ, both fields point from + to −, so they add: E = σ/ε₀.\nOutside the pair, the two fields are opposite and cancel, so E = 0."
    },
    {
      "id": "gauss-wire-sheet.p-wire",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Each graph plots field E against 1/r. Which one is for a long straight uniformly charged wire?",
      "options": [
        {
          "text": "(b)",
          "feedback": "E ∝ (1/r)² is a point charge."
        },
        {
          "text": "(d)",
          "feedback": "E ∝ (1/r)³ is a dipole far away."
        },
        {
          "text": "(a)",
          "correct": true,
          "feedback": "E = λ/2πε₀r, so E is proportional to 1/r: a straight line through the origin."
        },
        {
          "text": "(c)",
          "feedback": "A field independent of r is an infinite sheet."
        }
      ],
      "figure": {
        "alt": "Four graphs of field E against 1/r. (a) A straight line through the origin. (b) A curve through the origin bending upwards, steeper and steeper. (c) A horizontal line. (d) A curve that stays flat near the origin and then shoots up steeply.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "1/r",
              "max": 1
            },
            "y": {
              "label": "E",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    1,
                    0.9
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "1/r",
              "max": 1
            },
            "y": {
              "label": "E",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0.05,
                    0.002
                  ],
                  [
                    0.1,
                    0.009
                  ],
                  [
                    0.15,
                    0.02
                  ],
                  [
                    0.2,
                    0.036
                  ],
                  [
                    0.25,
                    0.056
                  ],
                  [
                    0.3,
                    0.081
                  ],
                  [
                    0.35,
                    0.11
                  ],
                  [
                    0.4,
                    0.144
                  ],
                  [
                    0.45,
                    0.182
                  ],
                  [
                    0.5,
                    0.225
                  ],
                  [
                    0.55,
                    0.272
                  ],
                  [
                    0.6,
                    0.324
                  ],
                  [
                    0.65,
                    0.38
                  ],
                  [
                    0.7,
                    0.441
                  ],
                  [
                    0.75,
                    0.506
                  ],
                  [
                    0.8,
                    0.576
                  ],
                  [
                    0.85,
                    0.65
                  ],
                  [
                    0.9,
                    0.729
                  ],
                  [
                    0.95,
                    0.812
                  ],
                  [
                    1.0,
                    0.9
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "1/r",
              "max": 1
            },
            "y": {
              "label": "E",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0.5
                  ],
                  [
                    1,
                    0.5
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "1/r",
              "max": 1
            },
            "y": {
              "label": "E",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0.05,
                    0.0
                  ],
                  [
                    0.1,
                    0.001
                  ],
                  [
                    0.15,
                    0.003
                  ],
                  [
                    0.2,
                    0.007
                  ],
                  [
                    0.25,
                    0.014
                  ],
                  [
                    0.3,
                    0.024
                  ],
                  [
                    0.35,
                    0.039
                  ],
                  [
                    0.4,
                    0.058
                  ],
                  [
                    0.45,
                    0.082
                  ],
                  [
                    0.5,
                    0.113
                  ],
                  [
                    0.55,
                    0.15
                  ],
                  [
                    0.6,
                    0.194
                  ],
                  [
                    0.65,
                    0.247
                  ],
                  [
                    0.7,
                    0.309
                  ],
                  [
                    0.75,
                    0.38
                  ],
                  [
                    0.8,
                    0.461
                  ],
                  [
                    0.85,
                    0.553
                  ],
                  [
                    0.9,
                    0.656
                  ],
                  [
                    0.95,
                    0.772
                  ],
                  [
                    1.0,
                    0.9
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gauss-wire-sheet.p-wire-num",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An infinitely long wire carries a uniform charge of 3 μC per metre. Find the field at 20 cm from it, and the force on a 1 nC charge placed there.",
      "modelAnswer": "E = λ/(2πε₀r) = 2kλ/r = 2 × 9 × 10⁹ × 3 × 10⁻⁶/0.2.\nSo E = 2.7 × 10⁵ N C⁻¹, radially outwards.\nThe force on 1 nC is qE = 10⁻⁹ × 2.7 × 10⁵ = 2.7 × 10⁻⁴ N, away from the wire."
    },
    {
      "id": "gauss-wire-sheet.p-ar-sheet",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The field of an infinite plane sheet of charge does not depend on the distance from it.\n**Reason (R):** The field lines of an infinite sheet spread out as they go away from it.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the lines are parallel and don't spread, which is why E is constant."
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
      "id": "gauss-wire-sheet.p-sigma-calc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two large parallel plates carry +4.425 × 10⁻⁹ C m⁻² and −4.425 × 10⁻⁹ C m⁻². Find the field (a) of one plate alone, (b) between the plates, (c) outside them.",
      "modelAnswer": "(a) One plate alone gives E = σ/2ε₀ = 4.425 × 10⁻⁹/(2 × 8.854 × 10⁻¹²) ≈ 250 N C⁻¹.\n(b) Between the plates the two fields add: E = σ/ε₀ ≈ 500 N C⁻¹, from the positive to the negative plate.\n(c) Outside the plates the two fields are opposite and cancel: E = 0."
    },
    {
      "id": "gauss-wire-sheet.p-case-wire",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A long straight wire carries a uniform linear charge density of 2 μC m⁻¹. Point A is 10 cm from it and point B is 20 cm from it. An electron is released from rest at B.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gauss-wire-sheet.p-case-wire-1",
          "question": "The field at A is",
          "options": [
            {
              "text": "3.6 × 10⁶ N C⁻¹",
              "feedback": "r = 0.1 m."
            },
            {
              "text": "1.8 × 10⁵ N C⁻¹",
              "feedback": "That's at B."
            },
            {
              "text": "7.2 × 10⁵ N C⁻¹",
              "feedback": "Check: 3.6 × 10⁴/0.1."
            },
            {
              "text": "3.6 × 10⁵ N C⁻¹",
              "correct": true,
              "feedback": "2kλ/r = 2 × 9 × 10⁹ × 2 × 10⁻⁶/0.1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-wire-sheet.p-case-wire-2",
          "question": "The ratio E_A/E_B is",
          "options": [
            {
              "text": "1/2",
              "feedback": "A is closer: stronger."
            },
            {
              "text": "1",
              "feedback": "It depends on r."
            },
            {
              "text": "4",
              "feedback": "That's 1/r²."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "E ∝ 1/r."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-wire-sheet.p-case-wire-3",
          "question": "The electron moves",
          "options": [
            {
              "text": "in a circle",
              "feedback": "It accelerates radially."
            },
            {
              "text": "parallel to the wire",
              "feedback": "The field is radial."
            },
            {
              "text": "towards the wire",
              "correct": true,
              "feedback": "Attracted by the positive wire."
            },
            {
              "text": "away from the wire",
              "feedback": "Opposite charges attract."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-wire-sheet.p-case-wire-4",
          "question": "The Gaussian surface used to find E is",
          "options": [
            {
              "text": "a sphere",
              "feedback": "Wrong symmetry."
            },
            {
              "text": "a flat disc",
              "feedback": "Not closed."
            },
            {
              "text": "a cube",
              "feedback": "Use a cylinder."
            },
            {
              "text": "a coaxial cylinder",
              "correct": true,
              "feedback": "Matches the symmetry."
            }
          ]
        }
      ]
    },
    {
      "id": "gauss-wire-sheet.p-derive-wire-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using Gauss's law, derive the field of an infinitely long straight wire with linear charge density λ. Show how the field varies with distance and compare this with a point charge and an infinite sheet.",
      "modelAnswer": "By symmetry the field of the wire is radial, perpendicular to it, and of equal size at equal distances r.\nChoose a coaxial Gaussian cylinder of radius r and length l: the flat ends contribute no flux, since E is parallel to them, and the curved surface gives E × 2πrl.\nThe enclosed charge is λl, so E × 2πrl = λl/ε₀, giving E = λ/(2πε₀r).\nSo the field of a line charge falls as 1/r.\nBy comparison, a point charge's field falls as 1/r², and an infinite sheet's field (σ/2ε₀) does not depend on distance."
    },
  ],
  // practice-bank:end
};
