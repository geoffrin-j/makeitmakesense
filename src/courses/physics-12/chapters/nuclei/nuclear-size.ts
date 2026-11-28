import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nuclearSize: Topic = {
  id: "nuclear-size",
  title: "Size of the nucleus",
  summary: "Squeeze the Earth to nuclear density and it would fit in a large sports stadium. Every nucleus, big or small, is about that dense.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A uranium nucleus has about 238 nucleons; a carbon nucleus has 12, about 20 times fewer."],
      question: {
        kind: "mcq",
        id: "nuclear-size.radius",
        question: "How much larger is the uranium nucleus's radius?",
        options: [
          {
            text: "Only about 2.7 times, since volume (not radius) is proportional to the number of nucleons",
            correct: true,
            feedback: "Yes. R ∝ A^(1/3): (238/12)^(1/3) ≈ 2.7. Nucleons pack like marbles in a bag.",
          },
          { text: "About 20 times", feedback: "That would be true if radius were proportional to A. It's volume that's proportional to A." },
          { text: "The same: all nuclei are the same size", feedback: "Bigger nuclei are bigger, but only as A^(1/3)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alpha-scattering showed that a gold nucleus must be smaller than about 4 × 10⁻¹⁴ m. More precise sizes come from scattering fast electrons off nuclei.",
      ],
    },
    {
      type: "name-it",
      term: "Nuclear radius",
      statement: "A nucleus of mass number A has radius R, where $R_0 \\approx 1.2 \\times 10^{-15}$ m = 1.2 fm (1 fm = 10⁻¹⁵ m):",
      formula: "R = R_0 A^{1/3}",
    },
    {
      type: "derivation",
      title: "Nuclear density is the same for all nuclei",
      steps: [
        "Volume of a nucleus: $V = \\frac43\\pi R^3 = \\frac43\\pi R_0^3 A$, proportional to A.",
        "Mass ≈ $A \\times m$, where m ≈ 1.67 × 10⁻²⁷ kg is the mass of a nucleon.",
        "Density: $\\rho = \\frac{Am}{\\frac43\\pi R_0^3 A} = \\frac{3m}{4\\pi R_0^3}$, which doesn't depend on A.",
        "Numerically: $\\rho = \\frac{3 \\times 1.67 \\times 10^{-27}}{4\\pi (1.2 \\times 10^{-15})^3}$ $\\approx 2.3 \\times 10^{17}$ kg m⁻³.",
      ],
      result: "\\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\ \\text{kg m}^{-3}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "nuclear-size.compare",
        question: "Compared with water (1000 kg m⁻³), nuclear matter is denser by a factor of about:",
        options: [
          { text: "10¹⁴", correct: true, feedback: "Yes. 2.3 × 10¹⁷/10³ ≈ 2 × 10¹⁴. Neutron stars are made of matter this dense." },
          { text: "10⁴", feedback: "Far more: nuclear density is about 10¹⁷ kg m⁻³." },
          { text: "100", feedback: "Nuclear matter is incredibly dense: about 10¹⁷ kg m⁻³." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says a heavy nucleus like lead is denser than a light one like oxygen, because it has more protons and neutrons."],
      question: {
        kind: "mcq",
        id: "nuclear-size.density",
        question: "Is that right?",
        options: [
          { text: "No: both mass and volume are proportional to A, so the density is the same", correct: true, feedback: "Yes. Nuclear density is about 2.3 × 10¹⁷ kg m⁻³ for all nuclei." },
          { text: "Yes: more nucleons in a nucleus means denser", feedback: "Volume grows in proportion too." },
          { text: "No: light nuclei are denser", feedback: "Density is the same, independent of A." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the radius of the nucleus of $^{27}_{13}$Al and of $^{216}_{84}$Po. ($R_0 = 1.2$ fm)",
      steps: [
        "Al: $R = 1.2 \\times 27^{1/3} = 1.2 \\times 3$ $= 3.6$ fm.",
        "Po: $R = 1.2 \\times 216^{1/3} = 1.2 \\times 6$ $= 7.2$ fm.",
      ],
      answer: "3.6 fm and 7.2 fm: eight times the nucleons, only twice the radius.",
    },
    {
      type: "explain-it",
      id: "nuclear-size.explain",
      prompt: "Show that the density of nuclear matter is the same for all nuclei.",
      modelAnswer:
        "The radius of a nucleus is R = R₀A^(1/3), so its volume (4/3)πR³ = (4/3)πR₀³A is proportional to A. Its mass is about A times the mass m of one nucleon. So the density = Am / ((4/3)πR₀³A) = 3m/(4πR₀³), which does not depend on A. It is the same for all nuclei, about 2.3 × 10¹⁷ kg/m³.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nuclear-size.exam-r",
          question: "Write the relation between the radius of a nucleus and its mass number.",
          modelAnswer: "R = R₀A^(1/3), with R₀ ≈ 1.2 fm.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nuclear-size.exam-ar-density",
          question:
            "**Assertion (A):** The density of nuclear matter is independent of mass number.\n**Reason (R):** The volume of a nucleus is proportional to its mass number.",
          options: ar(0, [
            "Correct. Mass ∝ A and volume ∝ A, so the ratio is constant.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "nuclear-size.exam-ratio",
          question: "Find the ratio of the radii of the nuclei $^{125}$Te and $^{27}$Al.",
          modelAnswer: "R ∝ A^(1/3), so R_Te/R_Al = (125/27)^(1/3).\n= 5/3 ≈ 1.67.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nuclear-size.exam-volume",
          question: "If the radius of one nucleus is twice that of another, the ratio of their mass numbers is:",
          options: [
            { text: "8", correct: true, feedback: "Yes. A ∝ R³." },
            { text: "2", feedback: "A ∝ R³, not R." },
            { text: "4", feedback: "Cube the ratio: 2³." },
            { text: "1.26", feedback: "That's 2^(1/3)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "R = R_0A^{1/3}", note: "$R_0 \\approx 1.2$ fm." },
        { tex: "\\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\ \\text{kg m}^{-3}", note: "Same for all nuclei." },
      ],
      points: [
        "1 fm = 10⁻¹⁵ m; nuclei are a few fm across.",
        "Volume ∝ A, so density is independent of A.",
        "Sizes measured by scattering fast electrons.",
      ],
      mistakes: ["Don't make R proportional to A."],
      examTips: ["Show A cancelling in the density derivation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nuclear-size.p-radius",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The radius of a nucleus is proportional to",
      "options": [
        {
          "text": "A²",
          "feedback": "Radius grows slowly with A."
        },
        {
          "text": "1/A",
          "feedback": "Bigger nuclei are bigger."
        },
        {
          "text": "A^(1/3)",
          "correct": true,
          "feedback": "R = R₀A^(1/3)."
        },
        {
          "text": "A",
          "feedback": "Volume ∝ A, so radius ∝ A^(1/3)."
        }
      ]
    },
    {
      "id": "nuclear-size.p-density",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Show that the density of nuclear matter is independent of the mass number, and find its value (R₀ = 1.2 fm, nucleon mass 1.67 × 10⁻²⁷ kg).",
      "modelAnswer": "The radius is R = R₀A^(1/3), so the volume (4/3)πR₀³A is proportional to A, and the mass is about A × m.\nThe density = Am/((4/3)πR₀³A) = 3m/(4πR₀³), which does not depend on A.\nIts value is 3 × 1.67 × 10⁻²⁷/(4π × (1.2 × 10⁻¹⁵)³) ≈ 2.3 × 10¹⁷ kg/m³."
    },
    {
      "id": "nuclear-size.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ratio of the radii of ²¹⁶Po and ²⁷Al nuclei is",
      "options": [
        {
          "text": "1",
          "feedback": "Bigger nuclei are bigger."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "(216/27)^(1/3) = 8^(1/3)."
        },
        {
          "text": "4",
          "feedback": "(8)^(1/3) = 2."
        },
        {
          "text": "8",
          "feedback": "That's the ratio of A; take the cube root."
        }
      ]
    },
    {
      "id": "nuclear-size.p-r-64",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the radius of the nucleus of ⁶⁴Cu and ¹²⁵Te (R₀ = 1.2 fm).",
      "modelAnswer": "For ⁶⁴Cu, R = 1.2 × 64^(1/3) = 1.2 × 4 = 4.8 fm.\nFor ¹²⁵Te, R = 1.2 × 125^(1/3) = 1.2 × 5 = 6.0 fm."
    },
    {
      "id": "nuclear-size.p-case-electrons",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Scattering fast electrons from nuclei shows that their radii follow R = R₀A^(1/3) with R₀ ≈ 1.2 fm. A nucleon has a mass of about 1.67 × 10⁻²⁷ kg. The figure shows the straight line their results give.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nuclear-size.p-case-electrons-1",
          "question": "The radius of ²⁷Al is",
          "options": [
            {
              "text": "1.2 fm",
              "feedback": "Multiply by 27^(1/3)."
            },
            {
              "text": "3.6 fm",
              "correct": true,
              "feedback": "1.2 × 3."
            },
            {
              "text": "10.8 fm",
              "feedback": "27^(1/3) = 3."
            },
            {
              "text": "32.4 fm",
              "feedback": "Take the cube root of 27."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-size.p-case-electrons-2",
          "question": "The density of nuclear matter is about",
          "options": [
            {
              "text": "2.3 × 10⁻¹⁷ kg m⁻³",
              "feedback": "Nuclear matter is extremely dense."
            },
            {
              "text": "depends on A",
              "feedback": "It's the same for all nuclei."
            },
            {
              "text": "2.3 × 10¹⁷ kg m⁻³",
              "correct": true,
              "feedback": "3m/(4πR₀³)."
            },
            {
              "text": "2.3 × 10³ kg m⁻³",
              "feedback": "That's like rock."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-size.p-case-electrons-3",
          "question": "A nucleus with twice the radius of ²⁷Al has A =",
          "options": [
            {
              "text": "54",
              "feedback": "A ∝ R³."
            },
            {
              "text": "216",
              "correct": true,
              "feedback": "A ∝ R³: 27 × 8."
            },
            {
              "text": "108",
              "feedback": "Cube the factor 2."
            },
            {
              "text": "81",
              "feedback": "27 × 2³ = 216."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nuclear-size.p-case-electrons-4",
          "question": "Electrons are used rather than alpha particles because",
          "options": [
            {
              "text": "they are uncharged",
              "feedback": "They are charged."
            },
            {
              "text": "they are heavier",
              "feedback": "They're much lighter."
            },
            {
              "text": "they are absorbed by nuclei",
              "feedback": "They scatter."
            },
            {
              "text": "they don't feel the nuclear force, so the scattering is purely electric",
              "correct": true,
              "feedback": "Cleaner probe."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of nuclear radius R (fm) against A^(1/3): a straight line through the origin, reaching 7.2 fm at A^(1/3) = 6.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "A^(1/3)",
              "max": 6,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "R (fm)",
              "max": 8,
              "ticks": [
                0,
                2,
                4,
                6,
                8
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    6,
                    7.2
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "nuclear-size.p-full-size",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "How is the size of a nucleus found? Write the relation between radius and mass number, derive the nuclear density, and calculate the radius of ²¹⁶Po (R₀ = 1.2 fm). What does the constancy of density suggest?",
      "modelAnswer": "Alpha-scattering gave an upper limit (the distance of closest approach); accurate sizes come from scattering fast electrons from nuclei.\nThe radius is R = R₀A^(1/3), with R₀ ≈ 1.2 fm.\nThe volume (4/3)πR₀³A and the mass Am are both proportional to A, so the density 3m/(4πR₀³) ≈ 2.3 × 10¹⁷ kg/m³ is the same for all nuclei.\nFor ²¹⁶Po, R = 1.2 × 216^(1/3) = 1.2 × 6 = 7.2 fm.\nConstant density suggests nucleons are packed closely like drops of liquid, held by a short-range force that saturates."
    },
  ],
  // practice-bank:end
};
