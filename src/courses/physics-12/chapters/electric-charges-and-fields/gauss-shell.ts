import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gaussShell: Topic = {
  id: "gauss-shell",
  title: "Gauss's law: a charged spherical shell",
  summary: "Outside a charged hollow sphere, it acts as if all its charge were at the centre. Inside, there's no field at all.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["During a lightning storm, people are advised to stay inside a car, whose body is a closed metal shell."],
      question: {
        kind: "mcq",
        id: "gauss-shell.car",
        question: "What does this have to do with charged shells?",
        options: [
          {
            text: "Charge on a closed shell produces no field inside it",
            correct: true,
            feedback: "Yes. Charge on the metal body stays on the outside, and the field inside is (nearly) zero. That's electrostatic shielding.",
          },
          { text: "Rubber tyres insulate the car", feedback: "It's the metal shell that protects you, not the tyres." },
          { text: "Cars are too low to be struck", feedback: "Cars can be struck; the shell keeps the field out." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Field outside a uniformly charged thin spherical shell",
      steps: [
        "A thin shell of radius R carries total charge q = σ × 4πR², spread uniformly. By symmetry, E is radial and of equal size at all points at distance r from the centre.",
        "For r > R, take a concentric Gaussian sphere of radius r. Flux = E × 4πr².",
        "It encloses the whole charge q: $E \\times 4\\pi r^2 = \\frac{q}{\\varepsilon_0}$.",
        "So $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}$: the same as a point charge q at the centre.",
      ],
      result: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\quad (r > R)",
    },
    {
      type: "derivation",
      title: "Field inside the shell",
      steps: [
        "For r < R, take a concentric Gaussian sphere of radius r inside the shell. Flux = E × 4πr².",
        "It encloses no charge: $E \\times 4\\pi r^2 = 0$.",
        "So E = 0 everywhere inside a uniformly charged thin shell.",
      ],
      result: "E = 0\\quad (r < R)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gauss-shell.surface",
        question: "Just outside the surface (r = R), the field can also be written as:",
        options: [
          { text: "σ/ε₀", correct: true, feedback: "Yes. q/(4πε₀R²) = σ × 4πR²/(4πε₀R²) = σ/ε₀." },
          { text: "σ/2ε₀", feedback: "That's an isolated sheet. Here all the field lines go outwards." },
          { text: "zero", feedback: "That's inside." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So the field jumps from zero just inside to σ/ε₀ just outside. A graph of E against r is zero up to R, then falls as 1/r².",
      ],
    },
    {
      type: "trap",
      messages: ["A small charge q is placed inside a charged hollow metal sphere, off-centre."],
      question: {
        kind: "mcq",
        id: "gauss-shell.inside-charge",
        question: "What force does the shell's own charge exert on q?",
        options: [
          { text: "None: the shell's field inside is zero", correct: true, feedback: "Yes. Pushes from the near part of the shell exactly balance those from the larger far part." },
          { text: "A force towards the nearest part of the shell", feedback: "The near part is closer but smaller; the effects cancel exactly." },
          { text: "A force towards the centre", feedback: "Inside a uniformly charged shell, E = 0 everywhere." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A thin spherical shell of radius 10 cm carries 2.0 μC. Find the field at (a) 5 cm, (b) 20 cm from its centre.",
      steps: [
        "(a) 5 cm is inside: E = 0.",
        "(b) $E = \\frac{9 \\times 10^9 \\times 2.0 \\times 10^{-6}}{(0.20)^2}$ $= \\frac{1.8 \\times 10^4}{0.04}$ $= 4.5 \\times 10^5$ N C⁻¹.",
      ],
      answer: "(a) zero; (b) 4.5 × 10⁵ N C⁻¹, radially outwards.",
    },
    {
      type: "explain-it",
      id: "gauss-shell.explain",
      prompt: "Use Gauss's law to show that the electric field inside a uniformly charged thin spherical shell is zero.",
      modelAnswer:
        "Take a concentric spherical Gaussian surface of radius r smaller than the shell's radius R. By symmetry the field, if any, would be radial and the same everywhere on this surface, so the flux is E × 4πr². The surface encloses no charge, since all the charge is on the shell outside it. By Gauss's law, E × 4πr² = 0, so E = 0 at every point inside the shell.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gauss-shell.exam-inside",
          question: "What is the electric field inside a uniformly charged thin spherical shell?",
          modelAnswer: "Zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gauss-shell.exam-ar-outside",
          question:
            "**Assertion (A):** Outside a uniformly charged spherical shell, the field is as if all the charge were at its centre.\n**Reason (R):** A concentric Gaussian sphere outside the shell encloses the whole charge, and E is radial and uniform on it.",
          options: ar(0, [
            "Correct. Gauss's law then gives kq/r².",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gauss-shell.exam-graph",
          question: "Describe the graph of E against r for a uniformly charged thin spherical shell of radius R.",
          modelAnswer: "For r < R, E = 0: a flat line along the r-axis.\nAt r = R it jumps to σ/ε₀ = q/4πε₀R², and for r > R it falls as 1/r².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gauss-shell.exam-sigma",
          question: "A sphere of radius 0.5 m has surface charge density 8.85 × 10⁻⁹ C m⁻². The field just outside it is:",
          options: [
            { text: "1000 N C⁻¹", correct: true, feedback: "Yes. σ/ε₀ = 8.85 × 10⁻⁹/8.85 × 10⁻¹²." },
            { text: "500 N C⁻¹", feedback: "That's σ/2ε₀ (a single sheet)." },
            { text: "zero", feedback: "That's inside." },
            { text: "2000 N C⁻¹", feedback: "σ/ε₀ = 1000." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\ (r \\ge R)", note: "Outside: like a point charge at the centre." },
        { tex: "E = 0\\ (r < R)", note: "Inside a uniformly charged thin shell." },
        { tex: "E = \\frac{\\sigma}{\\varepsilon_0}", note: "Just outside the surface." },
      ],
      points: [
        "E–r graph: zero inside, jump at R, then 1/r².",
        "Electrostatic shielding: no field inside a closed conducting shell (a car in a thunderstorm).",
      ],
      mistakes: ["Don't use σ/2ε₀ just outside a shell."],
      examTips: ["Use a concentric Gaussian sphere for both regions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gauss-shell.p-inside",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which graph shows how the electric field varies with distance r from the centre of a uniformly charged thin spherical shell of radius R?",
      "options": [
        {
          "text": "(a)",
          "correct": true,
          "feedback": "Inside the shell E = 0; just outside it is kq/R², then falls as 1/r²."
        },
        {
          "text": "(b)",
          "feedback": "A field rising linearly inside is a uniformly charged solid sphere."
        },
        {
          "text": "(c)",
          "feedback": "The field inside the shell is zero, not constant and non-zero."
        },
        {
          "text": "(d)",
          "feedback": "That is a point charge; a shell has no field inside."
        }
      ],
      "figure": {
        "alt": "Four graphs of field E against distance r from the centre of a sphere of radius R (marked). (a) Zero inside, jumping to a maximum at R and then falling. (b) Rising in a straight line inside, then falling outside. (c) Constant inside, then falling outside. (d) Very large near the centre and falling all the way out.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "r",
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
                    0.3,
                    0
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.3,
                    0
                  ],
                  [
                    0.3,
                    0.9
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.3,
                    0.9
                  ],
                  [
                    0.33499999999999996,
                    0.722
                  ],
                  [
                    0.37,
                    0.592
                  ],
                  [
                    0.40499999999999997,
                    0.494
                  ],
                  [
                    0.43999999999999995,
                    0.418
                  ],
                  [
                    0.475,
                    0.359
                  ],
                  [
                    0.51,
                    0.311
                  ],
                  [
                    0.5449999999999999,
                    0.273
                  ],
                  [
                    0.58,
                    0.241
                  ],
                  [
                    0.615,
                    0.214
                  ],
                  [
                    0.6499999999999999,
                    0.192
                  ],
                  [
                    0.6849999999999999,
                    0.173
                  ],
                  [
                    0.72,
                    0.156
                  ],
                  [
                    0.7549999999999999,
                    0.142
                  ],
                  [
                    0.7899999999999999,
                    0.13
                  ],
                  [
                    0.825,
                    0.119
                  ],
                  [
                    0.8599999999999999,
                    0.11
                  ],
                  [
                    0.895,
                    0.101
                  ],
                  [
                    0.9299999999999999,
                    0.094
                  ],
                  [
                    0.9649999999999999,
                    0.087
                  ],
                  [
                    1.0,
                    0.081
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.3,
                  -0.1
                ],
                "text": "R"
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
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
                    0.3,
                    0.9
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.3,
                    0.9
                  ],
                  [
                    0.33499999999999996,
                    0.722
                  ],
                  [
                    0.37,
                    0.592
                  ],
                  [
                    0.40499999999999997,
                    0.494
                  ],
                  [
                    0.43999999999999995,
                    0.418
                  ],
                  [
                    0.475,
                    0.359
                  ],
                  [
                    0.51,
                    0.311
                  ],
                  [
                    0.5449999999999999,
                    0.273
                  ],
                  [
                    0.58,
                    0.241
                  ],
                  [
                    0.615,
                    0.214
                  ],
                  [
                    0.6499999999999999,
                    0.192
                  ],
                  [
                    0.6849999999999999,
                    0.173
                  ],
                  [
                    0.72,
                    0.156
                  ],
                  [
                    0.7549999999999999,
                    0.142
                  ],
                  [
                    0.7899999999999999,
                    0.13
                  ],
                  [
                    0.825,
                    0.119
                  ],
                  [
                    0.8599999999999999,
                    0.11
                  ],
                  [
                    0.895,
                    0.101
                  ],
                  [
                    0.9299999999999999,
                    0.094
                  ],
                  [
                    0.9649999999999999,
                    0.087
                  ],
                  [
                    1.0,
                    0.081
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.3,
                  -0.1
                ],
                "text": "R"
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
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
                    0.9
                  ],
                  [
                    0.3,
                    0.9
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.3,
                    0.9
                  ],
                  [
                    0.33499999999999996,
                    0.722
                  ],
                  [
                    0.37,
                    0.592
                  ],
                  [
                    0.40499999999999997,
                    0.494
                  ],
                  [
                    0.43999999999999995,
                    0.418
                  ],
                  [
                    0.475,
                    0.359
                  ],
                  [
                    0.51,
                    0.311
                  ],
                  [
                    0.5449999999999999,
                    0.273
                  ],
                  [
                    0.58,
                    0.241
                  ],
                  [
                    0.615,
                    0.214
                  ],
                  [
                    0.6499999999999999,
                    0.192
                  ],
                  [
                    0.6849999999999999,
                    0.173
                  ],
                  [
                    0.72,
                    0.156
                  ],
                  [
                    0.7549999999999999,
                    0.142
                  ],
                  [
                    0.7899999999999999,
                    0.13
                  ],
                  [
                    0.825,
                    0.119
                  ],
                  [
                    0.8599999999999999,
                    0.11
                  ],
                  [
                    0.895,
                    0.101
                  ],
                  [
                    0.9299999999999999,
                    0.094
                  ],
                  [
                    0.9649999999999999,
                    0.087
                  ],
                  [
                    1.0,
                    0.081
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.3,
                  -0.1
                ],
                "text": "R"
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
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
                    0.1,
                    1
                  ],
                  [
                    0.14500000000000002,
                    1
                  ],
                  [
                    0.19,
                    1
                  ],
                  [
                    0.23500000000000001,
                    1
                  ],
                  [
                    0.28,
                    1
                  ],
                  [
                    0.325,
                    0.767
                  ],
                  [
                    0.37,
                    0.592
                  ],
                  [
                    0.41500000000000004,
                    0.47
                  ],
                  [
                    0.45999999999999996,
                    0.383
                  ],
                  [
                    0.505,
                    0.318
                  ],
                  [
                    0.55,
                    0.268
                  ],
                  [
                    0.595,
                    0.229
                  ],
                  [
                    0.64,
                    0.198
                  ],
                  [
                    0.685,
                    0.173
                  ],
                  [
                    0.73,
                    0.152
                  ],
                  [
                    0.775,
                    0.135
                  ],
                  [
                    0.82,
                    0.12
                  ],
                  [
                    0.865,
                    0.108
                  ],
                  [
                    0.9099999999999999,
                    0.098
                  ],
                  [
                    0.9550000000000001,
                    0.089
                  ],
                  [
                    1.0,
                    0.081
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.3,
                  -0.1
                ],
                "text": "R"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gauss-shell.p-case-car",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Lightning strikes a car. The charge spreads over the outer metal body, and the passengers inside are unharmed. A metal shell of this kind behaves like a charged hollow conductor.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-car-1",
          "question": "The charge on the car body lies",
          "options": [
            {
              "text": "in the engine only",
              "feedback": "It spreads over the outer surface."
            },
            {
              "text": "on the passengers",
              "feedback": "It stays on the metal."
            },
            {
              "text": "inside the cabin air",
              "feedback": "It stays on the metal's outside."
            },
            {
              "text": "on its outer surface",
              "correct": true,
              "feedback": "Charge on a conductor resides on its outer surface."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-car-2",
          "question": "The field inside the closed metal body is",
          "options": [
            {
              "text": "directed towards the roof",
              "feedback": "It's (nearly) zero."
            },
            {
              "text": "very large",
              "feedback": "The shell shields the inside."
            },
            {
              "text": "nearly zero",
              "correct": true,
              "feedback": "Electrostatic shielding."
            },
            {
              "text": "the same as outside",
              "feedback": "It's shielded."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-car-3",
          "question": "This is called",
          "options": [
            {
              "text": "polarisation",
              "feedback": "Not quite: it's shielding."
            },
            {
              "text": "electromagnetic induction",
              "feedback": "That's about changing magnetic flux."
            },
            {
              "text": "dielectric breakdown",
              "feedback": "That's sparking through an insulator."
            },
            {
              "text": "electrostatic shielding",
              "correct": true,
              "feedback": "A closed conductor keeps the field out."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-car-4",
          "question": "The result follows from Gauss's law because a Gaussian surface inside",
          "options": [
            {
              "text": "has infinite area",
              "feedback": "Any closed surface inside works."
            },
            {
              "text": "encloses no charge",
              "correct": true,
              "feedback": "So the flux, and the field, are zero."
            },
            {
              "text": "is not closed",
              "feedback": "It is closed."
            },
            {
              "text": "encloses all the charge",
              "feedback": "The charge is on the outside."
            }
          ]
        }
      ]
    },
    {
      "id": "gauss-shell.p-case-shell",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A thin metal shell of radius 10 cm carries a charge of 3 μC spread uniformly over it.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-shell-1",
          "question": "The field 5 cm from the centre is",
          "options": [
            {
              "text": "2.7 × 10⁶ N C⁻¹",
              "feedback": "Inside, E = 0."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Inside the shell."
            },
            {
              "text": "1.08 × 10⁷ N C⁻¹",
              "feedback": "That treats the point as outside."
            },
            {
              "text": "depends on direction",
              "feedback": "It's zero everywhere inside."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-shell-2",
          "question": "The field just outside the surface is",
          "options": [
            {
              "text": "2.7 × 10⁵ N C⁻¹",
              "feedback": "R² = 0.01 m²."
            },
            {
              "text": "zero",
              "feedback": "That's inside."
            },
            {
              "text": "2.7 × 10⁶ N C⁻¹",
              "correct": true,
              "feedback": "kq/R² = 9 × 10⁹ × 3 × 10⁻⁶/0.01."
            },
            {
              "text": "1.35 × 10⁶ N C⁻¹",
              "feedback": "That's σ/2ε₀ thinking."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-shell-3",
          "question": "The field 30 cm from the centre is",
          "options": [
            {
              "text": "2.7 × 10⁶ N C⁻¹",
              "feedback": "Use r = 0.3 m."
            },
            {
              "text": "9 × 10⁵ N C⁻¹",
              "feedback": "r² = 0.09."
            },
            {
              "text": "zero",
              "feedback": "It's outside."
            },
            {
              "text": "3 × 10⁵ N C⁻¹",
              "correct": true,
              "feedback": "kq/r² with r = 0.3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-shell.p-case-shell-4",
          "question": "From outside, the shell behaves like",
          "options": [
            {
              "text": "a neutral body",
              "feedback": "It's charged."
            },
            {
              "text": "a dipole",
              "feedback": "It has net charge."
            },
            {
              "text": "a point charge of 3 μC at its centre",
              "correct": true,
              "feedback": "Gauss's law."
            },
            {
              "text": "an infinite sheet",
              "feedback": "It's like a point charge."
            }
          ]
        }
      ]
    },
    {
      "id": "gauss-shell.p-derive-shell",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using Gauss's law, find the electric field due to a uniformly charged thin spherical shell (charge q, radius R) at a point (a) outside, (b) inside the shell. Sketch (describe) the E–r graph.",
      "modelAnswer": "By symmetry the field is radial and has the same magnitude at all points at distance r from the centre, so use concentric spherical Gaussian surfaces.\n(a) For r > R, the flux is E × 4πr² and the enclosed charge is q, so E = q/(4πε₀r²): as if all the charge were at the centre.\n(b) For r < R, the Gaussian sphere encloses no charge, so E × 4πr² = 0 and E = 0.\nAt the surface E = q/(4πε₀R²) = σ/ε₀.\nThe E–r graph is zero up to R, jumps to its maximum at R, and then falls off as 1/r²."
    },
    {
      "id": "gauss-shell.p-jump",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the field just outside a charged spherical shell equals σ/ε₀, where σ is its surface charge density.",
      "modelAnswer": "Just outside, E = q/(4πε₀R²), and q = σ × 4πR².\nSo E = σ × 4πR²/(4πε₀R²) = σ/ε₀."
    },
    {
      "id": "gauss-shell.p-conductor-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain electrostatic shielding using Gauss's law. Why is it safer to sit inside a car than under a tree during a thunderstorm?",
      "modelAnswer": "For a closed conducting shell, charge resides on its outer surface.\nA Gaussian surface drawn inside the cavity encloses no charge, so the flux through it, and hence the field inside, is zero.\nSo a closed conductor keeps external electric fields out of the region it encloses: electrostatic shielding.\nA car's metal body acts as such a shell: if lightning strikes, the charge flows over the outside and the field inside stays nearly zero.\nA tree gives no such protection, and charge can pass through it and nearby people to the ground."
    },
  ],
  // practice-bank:end
};
