import type { Topic } from "../../schema";
import { ar } from "../shared";

export const prism: Topic = {
  id: "prism",
  title: "Refraction through a prism",
  summary: "Turn a prism slowly in a beam of light and the beam swings round, stops, and swings back. That turning point measures the glass.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In a lab, a student rotates a glass prism in a narrow beam and watches the deviated beam on a wall. As she turns it one way, the spot moves, stops, then moves back."],
      question: {
        kind: "mcq",
        id: "prism.minimum",
        question: "What does the turning point tell her?",
        options: [
          {
            text: "The deviation has reached its minimum value, which depends on the prism's angle and refractive index",
            correct: true,
            feedback: "Yes. At minimum deviation, the ray passes through the prism symmetrically, and a neat formula gives the refractive index.",
          },
          { text: "The light has started to reflect instead of refract", feedback: "It still refracts. The deviation simply has a minimum value." },
          { text: "The prism has stopped bending light", feedback: "The light is still deviated, by the least possible amount." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A ray enters face AB of a prism (refracting angle A) at angle of incidence $i$, refracts to $r_1$, meets face AC at $r_2$ and leaves at angle of emergence $e$. It is deviated towards the base by the **angle of deviation** δ.",
        "The normals at the two faces meet at an angle of $180° - A$, so from the quadrilateral and triangle they form: $r_1 + r_2 = A$. The total deviation is the sum of the deviations at both faces: $\\delta = (i - r_1) + (e - r_2) = i + e - A$.",
      ],
    },
    {
      type: "name-it",
      term: "Prism relations",
      statement: "For a ray through a prism of angle A:",
      formula: "r_1 + r_2 = A, \\qquad \\delta = i + e - A",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "prism.symmetric",
        question: "At minimum deviation, how do $i$ and $e$ (and $r_1$ and $r_2$) compare?",
        options: [
          {
            text: "$i = e$ and $r_1 = r_2$: the ray passes symmetrically, parallel to the base in an equilateral prism",
            correct: true,
            feedback: "Yes. If $i \\ne e$, reversing the ray would give the same δ at a different $i$, so the minimum must be the symmetric case.",
          },
          { text: "$e = 0$", feedback: "That's grazing emergence. At minimum deviation, $i = e$." },
          { text: "$i = 90°$", feedback: "That's grazing incidence, not minimum deviation." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Refractive index from the angle of minimum deviation",
      steps: [
        "At minimum deviation $D_m$: $i = e$ and $r_1 = r_2 = r$.",
        "From $r_1 + r_2 = A$: $2r = A$, so $r = \\frac{A}{2}$.",
        "From $\\delta = i + e - A$: $D_m = 2i - A$, so $i = \\frac{A + D_m}{2}$.",
        "Snell's law at the first face: $n_{21} = \\frac{\\sin i}{\\sin r} = \\frac{\\sin\\frac{A + D_m}{2}}{\\sin\\frac{A}{2}}$.",
        "For a thin prism (small A), $D_m$ is small too, so the sines can be replaced by the angles: $n_{21} = \\frac{(A + D_m)/2}{A/2}$, giving $D_m = (n_{21} - 1)A$.",
      ],
      result: "n_{21} = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\qquad D_m = (n_{21} - 1)A \\text{ (thin prism)}",
    },
    {
      type: "trap",
      messages: ["A thin prism has a refracting angle of 5° and is made of glass with n = 1.5. It's then used under water (n = 1.33)."],
      question: {
        kind: "mcq",
        id: "prism.underwater",
        question: "Under water, its deviation compared with in air:",
        options: [
          { text: "Decreases: $n_{21}$ falls from 1.5 to about 1.13", correct: true, feedback: "Yes. In air $D_m = 0.5 \\times 5° = 2.5°$; in water $(1.13 - 1) \\times 5° \\approx 0.64°$." },
          { text: "Increases, because water is denser", feedback: "The deviation depends on the glass relative to its surroundings. Water makes the difference smaller." },
          { text: "Stays 2.5°", feedback: "$D_m = (n_{21} - 1)A$ uses the refractive index relative to the surrounding medium." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Glass has a slightly different refractive index for each colour: larger for violet than for red. So a prism deviates violet more than red and spreads white light into a spectrum. This splitting of light into its colours is **dispersion**.",
      ],
    },
    {
      type: "visual",
      visual: "prism-deviation",
      caption: "Change the angle of incidence. Where is the deviation least, and what is the ray inside doing then?",
    },
    {
      type: "worked",
      problem: "The angle of minimum deviation for an equilateral glass prism is 38°. Find the refractive index of the glass.",
      steps: [
        "Equilateral prism: $A = 60°$. So $\\frac{A + D_m}{2} = \\frac{98°}{2} = 49°$ and $\\frac{A}{2} = 30°$.",
        "$n = \\frac{\\sin 49°}{\\sin 30°} = \\frac{0.755}{0.5}$ $\\approx 1.51$.",
      ],
      answer: "$n \\approx 1.51$.",
    },
    {
      type: "explain-it",
      id: "prism.explain-graph",
      prompt: "Describe how the angle of deviation produced by a prism changes as the angle of incidence increases from small values to large values.",
      modelAnswer:
        "As the angle of incidence increases from small values, the angle of deviation first decreases, reaches a minimum value D_m, and then increases again. At the minimum the ray passes symmetrically through the prism, with the angle of incidence equal to the angle of emergence and the ray inside the prism making equal angles with the two faces (parallel to the base of an equilateral prism). A graph of δ against i is therefore a U-shaped curve with its lowest point at D_m.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "prism.exam-relation",
          question: "Write the relation between the angle of the prism A and the angles of refraction $r_1$ and $r_2$ at its two faces.",
          modelAnswer: "$r_1 + r_2 = A$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "prism.exam-ar-violet",
          question:
            "**Assertion (A):** A glass prism deviates violet light more than red light.\n**Reason (R):** The refractive index of glass is greater for violet light than for red light.",
          options: ar(0, [
            "Correct. Larger n means larger deviation: $D_m = (n - 1)A$ for a thin prism.",
            "R is exactly why.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "prism.exam-derive",
          question: "Derive the relation $n = \\sin\\frac{A + D_m}{2} / \\sin\\frac{A}{2}$ for a prism.",
          modelAnswer:
            "At minimum deviation the ray passes symmetrically, so i = e and r₁ = r₂ = r.\nSince r₁ + r₂ = A, r = A/2; since δ = i + e − A, D_m = 2i − A, so i = (A + D_m)/2.\nBy Snell's law at the first face, n = sin i / sin r = sin((A + D_m)/2) / sin(A/2).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "prism.exam-angle",
          question: "A ray falls normally on one face of a prism of angle 30° and n = √2. The angle of emergence from the second face is:",
          options: [
            { text: "45°", correct: true, feedback: "Yes. Normal incidence: $r_1 = 0$, so $r_2 = 30°$. Then $\\sin e = \\sqrt2 \\sin 30° = 0.707$, so $e = 45°$." },
            { text: "30°", feedback: "That's $r_2$, inside the prism. Apply Snell's law at the second face." },
            { text: "60°", feedback: "$\\sin e = \\sqrt 2 \\times 0.5 = 0.707$: 45°." },
            { text: "0°", feedback: "It enters normally but meets the second face at 30°." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Angle of deviation", meaning: "The angle between the direction of the incident ray and that of the emergent ray." },
        { term: "Angle of minimum deviation", meaning: "The least deviation, at which the ray passes symmetrically through the prism (i = e, r₁ = r₂)." },
        { term: "Dispersion", meaning: "The splitting of white light into its colours, because the refractive index differs for each colour." },
      ],
      formulas: [
        { tex: "r_1 + r_2 = A, \\quad \\delta = i + e - A", note: "Any ray." },
        { tex: "n_{21} = \\frac{\\sin\\frac{A + D_m}{2}}{\\sin\\frac{A}{2}}", note: "From minimum deviation." },
        { tex: "D_m = (n_{21} - 1)A", note: "Thin prism." },
      ],
      points: ["δ–i graph is U-shaped with a minimum at D_m.", "Violet is deviated more than red (n larger for violet)."],
      mistakes: ["Don't use the thin-prism formula for an equilateral prism.", "Don't forget A/2 in the formula's denominator."],
      examTips: ["Show r = A/2 and i = (A + D_m)/2 before using Snell's law."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "prism.p-ar-red",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A prism deviates red light more than violet light.\n**Reason (R):** The refractive index of glass is greater for red light than for violet.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: violet is deviated more."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: n is greater for violet, so violet is deviated more."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "prism.p-case-lab",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student uses an equilateral glass prism (A = 60°). She finds that the angle of deviation is least, 38°, when the ray inside the prism is parallel to its base. The figure shows the ray at minimum deviation.",
      "parts": [
        {
          "kind": "mcq",
          "id": "prism.p-case-lab-1",
          "question": "At minimum deviation, the angle of incidence equals",
          "options": [
            {
              "text": "the angle of the prism",
              "feedback": "i = e at minimum deviation."
            },
            {
              "text": "zero",
              "feedback": "That's normal incidence."
            },
            {
              "text": "90°",
              "feedback": "That's grazing incidence."
            },
            {
              "text": "the angle of emergence",
              "correct": true,
              "feedback": "The path is symmetric."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-lab-2",
          "question": "The angle of refraction inside at each face is",
          "options": [
            {
              "text": "60°",
              "feedback": "That's A."
            },
            {
              "text": "30°",
              "correct": true,
              "feedback": "r = A/2."
            },
            {
              "text": "19°",
              "feedback": "r = A/2 = 30°."
            },
            {
              "text": "49°",
              "feedback": "That's i = (A + D_m)/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-lab-3",
          "question": "The refractive index of the glass is about",
          "options": [
            {
              "text": "1.33",
              "feedback": "Use sin((A + D_m)/2)/sin(A/2)."
            },
            {
              "text": "1.73",
              "feedback": "That's for D_m = 60°."
            },
            {
              "text": "1.15",
              "feedback": "Check: (60 + 38)/2 = 49°."
            },
            {
              "text": "1.51",
              "correct": true,
              "feedback": "sin 49°/sin 30° = 0.755/0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-lab-4",
          "question": "With white light, the colour deviated most is",
          "options": [
            {
              "text": "red",
              "feedback": "Red is deviated least."
            },
            {
              "text": "violet",
              "correct": true,
              "feedback": "Glass has the largest n for violet."
            },
            {
              "text": "all equally",
              "feedback": "n depends on colour: dispersion."
            },
            {
              "text": "green",
              "feedback": "Violet is deviated most."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A ray passing through a triangular prism at minimum deviation: inside the prism it runs parallel to the base, then bends down as it leaves.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    130,
                    15
                  ],
                  [
                    55,
                    150
                  ],
                  [
                    205,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  5,
                  105,
                  50,
                  95
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  50,
                  95,
                  92,
                  85
                ],
                "accent": true
              },
              {
                "line": [
                  92,
                  85,
                  166,
                  84
                ],
                "accent": true
              },
              {
                "line": [
                  166,
                  84,
                  250,
                  104
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "60°",
                "at": [
                  130,
                  42
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "prism.p-n-30",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An equilateral prism gives a minimum deviation of 30°. Its refractive index is",
      "options": [
        {
          "text": "2",
          "feedback": "sin 45° is 0.707, not 1."
        },
        {
          "text": "√2 ≈ 1.41",
          "correct": true,
          "feedback": "sin 45°/sin 30° = 0.707/0.5."
        },
        {
          "text": "1.73",
          "feedback": "That's sin 60°/sin 30°."
        },
        {
          "text": "1.5",
          "feedback": "Use sin((60 + 30)/2)/sin 30°."
        }
      ]
    },
    {
      "id": "prism.p-derive-n",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Derive the relation n = sin((A + D_m)/2)/sin(A/2) for a prism.",
      "modelAnswer": "At minimum deviation the ray passes symmetrically, so i = e and r₁ = r₂ = r; since r₁ + r₂ = A, r = A/2.\nFrom δ = i + e − A, at minimum deviation D_m = 2i − A, so i = (A + D_m)/2.\nBy Snell's law, n = sin i/sin r = sin((A + D_m)/2)/sin(A/2)."
    },
    {
      "id": "prism.p-prism-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "For a ray through a prism, show that δ = i + e − A. Describe how δ changes with i. Find the refractive index of a prism with A = 60° and D_m = 40°.",
      "modelAnswer": "The deviation is the sum of the deviations at the two faces: δ = (i − r₁) + (e − r₂).\nThe normals at the faces meet at 180° − A, so r₁ + r₂ = A, giving δ = i + e − A.\nAs i increases, δ first decreases, reaches a minimum D_m when the ray passes symmetrically (i = e), and then increases again.\nAt minimum deviation n = sin((A + D_m)/2)/sin(A/2) = sin 50°/sin 30°.\nSo n = 0.766/0.5 ≈ 1.53."
    },
    {
      "id": "prism.p-thin",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A thin prism of angle 6° is made of glass of refractive index 1.6. Its deviation is",
      "options": [
        {
          "text": "10°",
          "feedback": "(1.6 − 1) × 6 = 3.6."
        },
        {
          "text": "6°",
          "feedback": "Multiply by (n − 1)."
        },
        {
          "text": "9.6°",
          "feedback": "Use (n − 1)A, not nA."
        },
        {
          "text": "3.6°",
          "correct": true,
          "feedback": "(n − 1)A = 0.6 × 6°."
        }
      ]
    },
    {
      "id": "prism.p-base",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "At minimum deviation in an equilateral prism, why is the ray inside the prism parallel to its base?",
      "modelAnswer": "At minimum deviation the path is symmetric, so r₁ = r₂ = A/2 = 30°.\nThe ray then makes equal angles with the two faces, which are symmetric about the base, so it runs parallel to the base."
    },
    {
      "id": "prism.p-case-data",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In an experiment with a prism of angle 60°, the angle of deviation was measured for several angles of incidence: i = 35°, δ = 42.3°; i = 40°, δ = 39.5°; i = 49°, δ = 38.0°; i = 58°, δ = 39.1°; i = 71°, δ = 44.1°. The figure plots the results.",
      "parts": [
        {
          "kind": "mcq",
          "id": "prism.p-case-data-1",
          "question": "The angle of minimum deviation is about",
          "options": [
            {
              "text": "60°",
              "feedback": "That's A."
            },
            {
              "text": "38°",
              "correct": true,
              "feedback": "The smallest δ in the table."
            },
            {
              "text": "46°",
              "feedback": "That's the largest value shown."
            },
            {
              "text": "52°",
              "feedback": "That's the angle of incidence at the minimum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-data-2",
          "question": "At minimum deviation, the angle of emergence is about",
          "options": [
            {
              "text": "30°",
              "feedback": "That's r inside."
            },
            {
              "text": "49° (equal to i)",
              "correct": true,
              "feedback": "i = e = (A + D_m)/2 = 49°."
            },
            {
              "text": "60°",
              "feedback": "i = e at the minimum."
            },
            {
              "text": "38°",
              "feedback": "That's δ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-data-3",
          "question": "The refractive index of the prism is about",
          "options": [
            {
              "text": "1.20",
              "feedback": "sin 49° = 0.755."
            },
            {
              "text": "1.73",
              "feedback": "That's sin 60°/sin 30°."
            },
            {
              "text": "1.33",
              "feedback": "Use (A + D_m)/2 = 49°."
            },
            {
              "text": "1.51",
              "correct": true,
              "feedback": "sin 49°/sin 30°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "prism.p-case-data-4",
          "question": "For i = 35°, δ = 42.3°. Reversing the ray, which other angle of incidence gives the same deviation?",
          "options": [
            {
              "text": "42.3°",
              "feedback": "That's δ, not an angle of incidence."
            },
            {
              "text": "About 67°: the old angle of emergence, e = δ + A − i",
              "correct": true,
              "feedback": "e = 42.3 + 60 − 35 = 67.3°; a reversed ray retraces the path with the same deviation."
            },
            {
              "text": "35° only",
              "feedback": "A reversed ray, entering at the old angle of emergence, is deviated by the same amount."
            },
            {
              "text": "60°",
              "feedback": "Find e = δ + A − i."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of angle of deviation δ against angle of incidence i, through the five measured points: a U-shaped curve with its lowest point, about 38°, at i ≈ 49°.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "i (°)",
              "max": 75,
              "ticks": [
                30,
                40,
                50,
                60,
                70
              ],
              "min": 30
            },
            "y": {
              "label": "δ (°)",
              "max": 46,
              "ticks": [
                36,
                38,
                40,
                42,
                44,
                46
              ],
              "min": 36
            },
            "lines": [
              {
                "points": [
                  [
                    35,
                    42.3
                  ],
                  [
                    40,
                    39.5
                  ],
                  [
                    49,
                    38.0
                  ],
                  [
                    58,
                    39.1
                  ],
                  [
                    71,
                    44.1
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  35,
                  42.3
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  40,
                  39.5
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  49,
                  38.0
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  58,
                  39.1
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  71,
                  44.1
                ],
                "text": "",
                "dot": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
