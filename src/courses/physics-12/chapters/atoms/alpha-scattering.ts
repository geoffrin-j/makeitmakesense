import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alphaScattering: Topic = {
  id: "alpha-scattering",
  title: "Alpha-particle scattering",
  summary: "Fire alpha particles at gold foil thinner than paper. Most go straight through, but a few bounce almost straight back.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Thomson's model pictured the atom as a sphere of positive charge with electrons embedded in it, like seeds in a watermelon. Geiger and Marsden fired fast alpha particles at a very thin gold foil.",
      ],
      question: {
        kind: "mcq",
        id: "alpha-scattering.expect",
        question: "If Thomson were right, what should have happened to the alpha particles?",
        options: [
          {
            text: "All of them should pass through with only tiny deflections",
            correct: true,
            feedback: "Yes. Spread-out positive charge can't push hard enough to turn a fast alpha particle back. But some did come back.",
          },
          { text: "Most should bounce straight back", feedback: "Spread-out charge gives only weak forces; nothing would bounce back." },
          { text: "They should all be absorbed", feedback: "Thomson's model predicts small deflections, not absorption." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In 1911, at Rutherford's suggestion, Hans Geiger and Ernest Marsden directed a beam of 5.5 MeV alpha particles from a radioactive source (²¹⁴Bi), narrowed by lead bricks, at a gold foil only 2.1 × 10⁻⁷ m thick. A rotatable detector (a zinc sulphide screen and microscope) counted the scattered particles at different angles θ.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "alpha-scattering.results",
        question: "What did they actually find?",
        options: [
          {
            text: "Most passed straight through; about 0.14% were scattered by more than 1°; about 1 in 8000 was turned back by more than 90°",
            correct: true,
            feedback: "Yes. Rutherford said it was as if a 15-inch shell fired at tissue paper had come back and hit you.",
          },
          { text: "All were deflected by small, equal angles", feedback: "Most weren't deflected at all; a few were deflected hugely." },
          { text: "None got through the foil", feedback: "Most went straight through: the atom is mostly empty." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Rutherford's conclusions",
      statement:
        "Since most alpha particles pass straight through, **most of an atom is empty space**. A few are deflected through large angles, so the atom's **positive charge and nearly all its mass are concentrated in a tiny central nucleus**, which can exert a huge repulsive force on an alpha particle that comes very close. The nucleus is about 10⁻¹⁵–10⁻¹⁴ m across, against about 10⁻¹⁰ m for the atom: 10 000 to 100 000 times smaller.",
    },
    {
      type: "trap",
      messages: ["Electrons are in the gold foil too, all through the atom."],
      question: {
        kind: "mcq",
        id: "alpha-scattering.electrons",
        question: "Why can't electrons turn an alpha particle back?",
        options: [
          {
            text: "An electron is about 8000 times lighter than an alpha particle, so it barely changes its path",
            correct: true,
            feedback: "Yes. Like a bowling ball hitting a table-tennis ball. Only something massive, the nucleus, can turn it round.",
          },
          { text: "Electrons attract alpha particles, so they speed them up", feedback: "They do attract, but they're too light to deflect it much." },
          { text: "Electrons are outside the foil", feedback: "Electrons are in every atom of the foil." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "alpha-scattering.explain",
      prompt: "Describe the Geiger–Marsden experiment and explain how its results led to the idea of the nucleus.",
      modelAnswer:
        "A narrow beam of 5.5 MeV alpha particles was directed at a very thin gold foil, and a movable detector counted the particles scattered through different angles. Most alpha particles passed straight through or were deflected only slightly, showing that most of the atom is empty space. A very small fraction (about 1 in 8000) were deflected by more than 90°. This needs a very strong repulsive force, which can only come from positive charge concentrated in a tiny region together with most of the atom's mass: the nucleus.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alpha-scattering.exam-empty",
          question: "Which observation of the alpha-scattering experiment shows that most of an atom is empty space?",
          modelAnswer: "Most alpha particles passed through the gold foil undeflected.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alpha-scattering.exam-ar-gold",
          question:
            "**Assertion (A):** A very thin foil was used in the alpha-scattering experiment.\n**Reason (R):** In a thin foil, each alpha particle is likely to be scattered by only one nucleus.",
          options: ar(0, [
            "Correct. Single scattering events can be compared with theory.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alpha-scattering.exam-conclusions",
          question: "State two conclusions Rutherford drew from the alpha-scattering experiment.",
          modelAnswer: "Most of the atom is empty space, since most alpha particles go straight through.\nThe positive charge and most of the mass of the atom are concentrated in a tiny central nucleus, since a few alpha particles are turned through large angles.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alpha-scattering.exam-thomson",
          question: "Thomson's model fails to explain:",
          options: [
            { text: "large-angle scattering of a few alpha particles", correct: true, feedback: "Yes. Spread-out charge can't produce such strong forces." },
            { text: "the neutrality of the atom", feedback: "Thomson's model is neutral." },
            { text: "the presence of electrons", feedback: "It includes electrons." },
            { text: "small deflections", feedback: "It predicts small deflections." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Geiger–Marsden (1911): 5.5 MeV alpha particles on gold foil 2.1 × 10⁻⁷ m thick.",
        "Most undeflected → atom mostly empty. ~0.14% scattered > 1°; ~1 in 8000 by > 90° → tiny, massive, positive nucleus.",
        "Nucleus size ~10⁻¹⁵–10⁻¹⁴ m; atom ~10⁻¹⁰ m.",
        "Electrons are too light to deflect alpha particles much.",
      ],
      mistakes: ["Don't say electrons caused the large-angle scattering."],
      examTips: ["Link each observation to its conclusion."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alpha-scattering.p-empty",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the alpha-scattering experiment, most alpha particles passed straight through the gold foil. This shows that",
      "options": [
        {
          "text": "alpha particles are uncharged",
          "feedback": "They carry +2e."
        },
        {
          "text": "most of the atom is empty space",
          "correct": true,
          "feedback": "Nothing in their path deflected them."
        },
        {
          "text": "atoms are solid spheres",
          "feedback": "Then particles couldn't pass through."
        },
        {
          "text": "the nucleus is very large",
          "feedback": "It's tiny: most particles miss it."
        }
      ]
    },
    {
      "id": "alpha-scattering.p-ar-nucleus",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A few alpha particles are deflected through large angles by a gold foil.\n**Reason (R):** The positive charge and most of the mass of an atom are concentrated in a tiny nucleus.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Only a concentrated charge can push hard enough."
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
      "id": "alpha-scattering.p-conclusions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two observations of the alpha-scattering experiment and the conclusion drawn from each.",
      "modelAnswer": "Most alpha particles passed straight through the foil, which shows that most of the atom is empty space.\nA very few were deflected through more than 90°, which shows that the positive charge and mass are concentrated in a tiny nucleus."
    },
    {
      "id": "alpha-scattering.p-case-geiger",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Geiger and Marsden directed 5.5 MeV alpha particles at a gold foil 2.1 × 10⁻⁷ m thick. A detector counted the scattered particles at different angles. About 1 in 8000 was deflected by more than 90°. The figure shows how the count (on a log scale) fell as the scattering angle grew.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alpha-scattering.p-case-geiger-1",
          "question": "The alpha particles carry a charge of",
          "options": [
            {
              "text": "0",
              "feedback": "They are charged."
            },
            {
              "text": "+e",
              "feedback": "Two protons: +2e."
            },
            {
              "text": "+2e",
              "correct": true,
              "feedback": "They are helium nuclei."
            },
            {
              "text": "−e",
              "feedback": "They are positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-scattering.p-case-geiger-2",
          "question": "The large-angle scattering is caused by",
          "options": [
            {
              "text": "attraction by the nucleus",
              "feedback": "Both are positive: repulsion."
            },
            {
              "text": "gravity",
              "feedback": "Gravity is negligible here."
            },
            {
              "text": "collisions with electrons",
              "feedback": "Electrons are far too light."
            },
            {
              "text": "repulsion from the tiny positive nucleus",
              "correct": true,
              "feedback": "Concentrated charge gives a strong force."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-scattering.p-case-geiger-3",
          "question": "A very thin foil was used so that",
          "options": [
            {
              "text": "electrons are removed",
              "feedback": "The foil keeps its electrons."
            },
            {
              "text": "alpha particles are absorbed",
              "feedback": "They must pass through."
            },
            {
              "text": "the foil stays cool",
              "feedback": "It's about single scattering."
            },
            {
              "text": "each alpha particle is scattered by at most one nucleus",
              "correct": true,
              "feedback": "Single scattering."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-scattering.p-case-geiger-4",
          "question": "The experiment ruled out",
          "options": [
            {
              "text": "Bohr's model",
              "feedback": "Bohr's model came later and built on it."
            },
            {
              "text": "Thomson's 'plum pudding' model",
              "correct": true,
              "feedback": "Spread-out charge can't turn particles back."
            },
            {
              "text": "the existence of electrons",
              "feedback": "Electrons exist."
            },
            {
              "text": "the nuclear model",
              "feedback": "It supported it."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of log₁₀ of the count rate (relative to the count at 180°) against scattering angle from 10° to 180°: about 4.2 at 10°, falling steeply to about 1 at 60° and slowly to 0 at 180°.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "θ (°)",
              "max": 180,
              "ticks": [
                0,
                30,
                60,
                90,
                120,
                150,
                180
              ]
            },
            "y": {
              "label": "log₁₀ count",
              "max": 4.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    10,
                    4.24
                  ],
                  [
                    15,
                    3.54
                  ],
                  [
                    20,
                    3.04
                  ],
                  [
                    25,
                    2.66
                  ],
                  [
                    30,
                    2.35
                  ],
                  [
                    35,
                    2.09
                  ],
                  [
                    40,
                    1.86
                  ],
                  [
                    45,
                    1.67
                  ],
                  [
                    50,
                    1.5
                  ],
                  [
                    55,
                    1.34
                  ],
                  [
                    60,
                    1.2
                  ],
                  [
                    65,
                    1.08
                  ],
                  [
                    70,
                    0.97
                  ],
                  [
                    75,
                    0.86
                  ],
                  [
                    80,
                    0.77
                  ],
                  [
                    85,
                    0.68
                  ],
                  [
                    90,
                    0.6
                  ],
                  [
                    95,
                    0.53
                  ],
                  [
                    100,
                    0.46
                  ],
                  [
                    105,
                    0.4
                  ],
                  [
                    110,
                    0.35
                  ],
                  [
                    115,
                    0.3
                  ],
                  [
                    120,
                    0.25
                  ],
                  [
                    125,
                    0.21
                  ],
                  [
                    130,
                    0.17
                  ],
                  [
                    135,
                    0.14
                  ],
                  [
                    140,
                    0.11
                  ],
                  [
                    145,
                    0.08
                  ],
                  [
                    150,
                    0.06
                  ],
                  [
                    155,
                    0.04
                  ],
                  [
                    160,
                    0.03
                  ],
                  [
                    165,
                    0.01
                  ],
                  [
                    170,
                    0.01
                  ],
                  [
                    175,
                    0.0
                  ],
                  [
                    180,
                    0.0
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
      "id": "alpha-scattering.p-impact",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is the impact parameter? How does the scattering angle depend on it, and why do so few alpha particles rebound?",
      "modelAnswer": "The impact parameter is the perpendicular distance of an alpha particle's initial velocity from the centre of the nucleus.\nA smaller impact parameter means a closer approach, a stronger repulsion and a larger scattering angle; a head-on approach (zero impact parameter) sends it straight back.\nBecause the nucleus is tiny, very few alpha particles happen to have very small impact parameters, so very few rebound."
    },
    {
      "id": "alpha-scattering.p-ar-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Electrons in the gold foil do not cause large-angle scattering of alpha particles.\n**Reason (R):** Gold is a good conductor of electricity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but conductivity is irrelevant: electrons are far too light to deflect alpha particles much."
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
      "id": "alpha-scattering.p-thomson-rutherford",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Compare Thomson's model and Rutherford's nuclear model, and explain which result of the alpha-scattering experiment decided between them.",
      "modelAnswer": "In Thomson's model the positive charge is spread uniformly through the atom, with electrons embedded in it.\nIn Rutherford's model the positive charge and nearly all the mass are concentrated in a tiny nucleus, with electrons outside it.\nThe deflection of a few alpha particles through more than 90° needs a very strong force from concentrated charge, which only the nuclear model gives."
    },
  ],
  // practice-bank:end
};
