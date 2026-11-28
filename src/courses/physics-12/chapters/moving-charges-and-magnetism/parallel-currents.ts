import type { Topic } from "../../schema";
import { ar } from "../shared";

export const parallelCurrents: Topic = {
  id: "parallel-currents",
  title: "Force between parallel currents: the ampere",
  summary: "Two wires carrying currents push or pull on each other. Currents in the same direction attract, which is the opposite of what charges do.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two long parallel wires carry currents in the same direction."],
      question: {
        kind: "mcq",
        id: "parallel-currents.attract",
        question: "Do they attract or repel?",
        options: [
          { text: "They attract", correct: true, feedback: "Yes. Like currents attract, unlike currents repel." },
          { text: "They repel, like charges", feedback: "Currents behave the opposite way to charges here." },
          { text: "No force: the wires are neutral", feedback: "The force is magnetic, on the moving charges." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Force per unit length between parallel wires",
      steps: [
        "Wires a and b, a distance d apart, carry currents $I_a$ and $I_b$. Wire a produces a field at wire b of $B_a = \\frac{\\mu_0 I_a}{2\\pi d}$, perpendicular to b.",
        "A length L of wire b feels a force $F_{ba} = I_b L B_a = \\frac{\\mu_0 I_a I_b}{2\\pi d}L$.",
        "By the right-hand rule, for currents in the same direction this force points towards a. Wire a feels an equal and opposite force.",
        "So the force per unit length is $f = \\frac{\\mu_0 I_a I_b}{2\\pi d}$.",
      ],
      result: "f = \\frac{F}{L} = \\frac{\\mu_0 I_a I_b}{2\\pi d}",
    },
    {
      type: "name-it",
      term: "The ampere",
      statement:
        "One ampere is the current which, flowing in each of two very long straight parallel wires of negligible cross-section placed 1 m apart in vacuum, produces a force of exactly 2 × 10⁻⁷ N per metre of length on each. (Since 2019 the SI fixes the ampere through the value of the electron's charge, but this definition gives the same size.)",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "parallel-currents.double",
        question: "If both currents are doubled and the distance is doubled, the force per unit length:",
        options: [
          { text: "doubles", correct: true, feedback: "Yes. 2 × 2 ÷ 2 = 2." },
          { text: "quadruples", feedback: "Doubling d halves it." },
          { text: "stays the same", feedback: "The currents' product goes up 4 times." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Wire a carries 10 A and wire b carries 2 A, in parallel."],
      question: {
        kind: "mcq",
        id: "parallel-currents.newton",
        question: "Which wire feels the larger force?",
        options: [
          { text: "Neither: the forces are equal and opposite", correct: true, feedback: "Yes. Newton's third law: each depends on I_aI_b." },
          { text: "Wire b, as the bigger current pushes the smaller", feedback: "The formula is symmetric in I_a and I_b." },
          { text: "Wire a, as it carries more current", feedback: "Both forces are μ₀I_aI_bL/2πd." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two long parallel wires 10 cm apart carry 10 A and 5 A in opposite directions. Find the force per metre on each and its direction.",
      steps: [
        "$f = \\frac{\\mu_0 I_aI_b}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 10 \\times 5}{0.1}$.",
        "$f = 1 \\times 10^{-4}$ N m⁻¹.",
        "The currents are opposite, so the wires repel.",
      ],
      answer: "10⁻⁴ N per metre, repulsive.",
    },
    {
      type: "explain-it",
      id: "parallel-currents.explain",
      prompt: "Derive the force per unit length between two long parallel currents and use it to define the ampere.",
      modelAnswer:
        "Wire a, carrying current I_a, produces at wire b, a distance d away, a field B_a = μ₀I_a/2πd, perpendicular to wire b. A length L of wire b carrying I_b feels a force I_bLB_a = μ₀I_aI_bL/2πd, so the force per unit length is μ₀I_aI_b/2πd. Wire a feels an equal and opposite force. The force is attractive for currents in the same direction and repulsive for opposite currents. One ampere is the current which, flowing in each of two long straight parallel wires 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre on each.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "parallel-currents.exam-define",
          question: "Define one ampere in terms of the force between parallel currents.",
          modelAnswer: "The current in each of two long parallel wires 1 m apart in vacuum that gives a force of 2 × 10⁻⁷ N per metre on each.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "parallel-currents.exam-ar-attract",
          question:
            "**Assertion (A):** Two parallel wires carrying currents in the same direction attract each other.\n**Reason (R):** The force on each wire is due to the magnetic field produced by the other.",
          options: ar(1, [
            "Both are true, but R only says where the force comes from, not why it is attractive (that comes from the directions of I and B).",
            "Correct. Both are true, but R doesn't explain why it's attractive.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "parallel-currents.exam-num",
          question: "Two parallel wires 5 cm apart attract each other with a force of 6 × 10⁻⁵ N per metre. If one carries 5 A, find the current in the other and its direction.",
          modelAnswer: "I_b = f × 2πd/(μ₀I_a) = 6 × 10⁻⁵ × 0.05/(2 × 10⁻⁷ × 5).\nI_b = 3 A, in the same direction as the 5 A current (since they attract).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "parallel-currents.exam-third",
          question: "Wires P and Q, 30 cm apart, carry 1 A and 4 A in the same direction. A third parallel wire between them feels no net force when it is, from P:",
          options: [
            { text: "6 cm", correct: true, feedback: "Yes. 1/x = 4/(30 − x) gives x = 6 cm." },
            { text: "24 cm", feedback: "It must be nearer the weaker current." },
            { text: "15 cm", feedback: "The currents differ, so not the midpoint." },
            { text: "10 cm", feedback: "Solve 1/x = 4/(30 − x)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Ampere", meaning: "Current giving 2 × 10⁻⁷ N per metre between two long parallel wires 1 m apart in vacuum." }],
      formulas: [{ tex: "f = \\frac{\\mu_0 I_aI_b}{2\\pi d}", note: "Force per unit length." }],
      points: [
        "Like currents attract; unlike currents repel.",
        "Equal and opposite forces on the two wires.",
      ],
      mistakes: ["Don't treat currents like charges: same direction means attraction."],
      examTips: ["μ₀/2π = 2 × 10⁻⁷: f = 2 × 10⁻⁷ I_aI_b/d."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "parallel-currents.p-opposite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two long parallel wires carry currents in opposite directions. They",
      "options": [
        {
          "text": "repel each other",
          "correct": true,
          "feedback": "Unlike currents repel."
        },
        {
          "text": "attract each other",
          "feedback": "That's for currents in the same direction."
        },
        {
          "text": "twist about their midpoint",
          "feedback": "The forces push them apart."
        },
        {
          "text": "feel no force",
          "feedback": "Each is in the other's field."
        }
      ]
    },
    {
      "id": "parallel-currents.p-ampere",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two long parallel wires 1 m apart in vacuum each carry 1 A. The force per metre on each is",
      "options": [
        {
          "text": "4π × 10⁻⁷ N",
          "feedback": "That's μ₀ in SI units."
        },
        {
          "text": "1 N",
          "feedback": "It's very small."
        },
        {
          "text": "10⁻⁷ N",
          "feedback": "μ₀/2π = 2 × 10⁻⁷."
        },
        {
          "text": "2 × 10⁻⁷ N",
          "correct": true,
          "feedback": "This defines the ampere."
        }
      ]
    },
    {
      "id": "parallel-currents.p-null-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Two long parallel wires 20 cm apart carry 8 A and 2 A in the same direction. Find the force per metre between them, and the point between them where the magnetic field is zero.",
      "modelAnswer": "The force per metre is f = 2 × 10⁻⁷ × 8 × 2/0.2 = 1.6 × 10⁻⁵ N m⁻¹, and it is attractive.\nBetween the wires, their fields are opposite, so they cancel where 8/x = 2/(0.2 − x), x being the distance from the 8 A wire.\nThis gives 1.6 − 8x = 2x, so x = 0.16 m: 16 cm from the 8 A wire (4 cm from the 2 A wire)."
    },
    {
      "id": "parallel-currents.p-busbar-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In a power station, two long parallel copper bars 5 cm apart carry 1000 A each, in opposite directions, to and from a large generator. They must be clamped firmly. The figure shows the bars end-on.",
      "parts": [
        {
          "kind": "mcq",
          "id": "parallel-currents.p-busbar-m-1",
          "question": "The force per metre on each bar is",
          "options": [
            {
              "text": "40 N",
              "feedback": "f = 2 × 10⁻⁷ I²/d."
            },
            {
              "text": "4 N",
              "correct": true,
              "feedback": "2 × 10⁻⁷ × 10⁶/0.05."
            },
            {
              "text": "0.04 N",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "4 × 10⁻³ N",
              "feedback": "I² = 10⁶."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-busbar-m-2",
          "question": "The bars",
          "options": [
            {
              "text": "attract each other",
              "feedback": "That's for currents in the same direction."
            },
            {
              "text": "twist",
              "feedback": "The force pushes them apart."
            },
            {
              "text": "repel each other",
              "correct": true,
              "feedback": "Opposite currents repel."
            },
            {
              "text": "feel no force",
              "feedback": "Each is in the other's field."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-busbar-m-3",
          "question": "If the bars are moved to 10 cm apart, the force per metre becomes",
          "options": [
            {
              "text": "8 N",
              "feedback": "Larger d, smaller force."
            },
            {
              "text": "4 N",
              "feedback": "It depends on d."
            },
            {
              "text": "2 N",
              "correct": true,
              "feedback": "f ∝ 1/d."
            },
            {
              "text": "1 N",
              "feedback": "It's 1/d, not 1/d²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-busbar-m-4",
          "question": "During a fault, the current briefly rises to 4000 A. The force per metre becomes",
          "options": [
            {
              "text": "16 N",
              "feedback": "Both currents rise 4 times."
            },
            {
              "text": "4 N",
              "feedback": "f depends on the currents."
            },
            {
              "text": "8 N",
              "feedback": "f ∝ I²."
            },
            {
              "text": "64 N",
              "correct": true,
              "feedback": "f ∝ I_aI_b: 16 times."
            }
          ]
        }
      ],
      "figure": {
        "alt": "End-on view of the two bars, 5 cm apart: the left one carries 1000 A out of the page (dot), the right one 1000 A into the page (cross).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 120,
            "items": [
              {
                "circle": [
                  70,
                  55,
                  18
                ]
              },
              {
                "circle": [
                  70,
                  55,
                  3
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  190,
                  55,
                  18
                ]
              },
              {
                "line": [
                  180,
                  45,
                  200,
                  65
                ]
              },
              {
                "line": [
                  180,
                  65,
                  200,
                  45
                ]
              },
              {
                "text": "out",
                "at": [
                  70,
                  25
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "in",
                "at": [
                  190,
                  25
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  70,
                  95,
                  190,
                  95
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  190,
                  95,
                  70,
                  95
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "5 cm",
                "at": [
                  130,
                  112
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "parallel-currents.p-derive-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive an expression for the force per unit length between two long parallel current-carrying wires. Define the ampere. Find the force on 2 m of each of two wires 10 cm apart carrying 5 A and 4 A in the same direction.",
      "modelAnswer": "Wire a carrying I_a produces a field B_a = μ₀I_a/2πd at wire b, perpendicular to b.\nA length L of wire b carrying I_b feels a force I_bLB_a, so the force per unit length is μ₀I_aI_b/2πd, attractive for like currents and repulsive for unlike currents.\nOne ampere is the current which, in each of two long parallel wires 1 m apart in vacuum, gives a force of 2 × 10⁻⁷ N per metre on each.\nHere the force per metre is 2 × 10⁻⁷ × 5 × 4/0.1 = 4 × 10⁻⁵ N m⁻¹.\nSo on 2 m of each wire, the force is 8 × 10⁻⁵ N, attractive."
    },
    {
      "id": "parallel-currents.p-ar-beams",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Two parallel beams of electrons moving in the same direction at ordinary speeds repel each other.\n**Reason (R):** Parallel currents in the same direction attract each other.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A: R predicts attraction. The electric repulsion between the electrons is much larger than the magnetic attraction at low speeds."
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
      "id": "parallel-currents.p-three-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Three long parallel wires A, B and C lie in a plane, 10 cm apart in that order, each carrying 5 A in the same direction. Find the force per metre on B and on A.",
      "modelAnswer": "B is pulled equally towards A and towards C by forces of 2 × 10⁻⁷ × 25/0.1 = 5 × 10⁻⁵ N m⁻¹, so the net force on B is zero.\nA is attracted towards B with 5 × 10⁻⁵ N m⁻¹ and towards C (20 cm away) with 2 × 10⁻⁷ × 25/0.2 = 2.5 × 10⁻⁵ N m⁻¹.\nBoth act towards the other wires, so the net force on A is 7.5 × 10⁻⁵ N m⁻¹, towards B."
    },
    {
      "id": "parallel-currents.p-float-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A long horizontal wire is fixed on a table and carries 50 A. A second, parallel wire carrying 50 A is free to move and floats 2 cm directly above it, held up only by the magnetic force. (g = 9.8 m s⁻²)",
      "parts": [
        {
          "kind": "mcq",
          "id": "parallel-currents.p-float-d-1",
          "question": "For the upper wire to float, the currents must be",
          "options": [
            {
              "text": "in either direction",
              "feedback": "Direction matters."
            },
            {
              "text": "zero",
              "feedback": "Then there's no force."
            },
            {
              "text": "in the same direction",
              "feedback": "That would pull it down."
            },
            {
              "text": "in opposite directions, so the wires repel",
              "correct": true,
              "feedback": "The force on the upper wire must be upward."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-float-d-2",
          "question": "The magnetic force per metre on the upper wire is",
          "options": [
            {
              "text": "0.0125 N m⁻¹",
              "feedback": "Use μ₀/2π = 2 × 10⁻⁷."
            },
            {
              "text": "0.25 N m⁻¹",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "0.025 N m⁻¹",
              "correct": true,
              "feedback": "2 × 10⁻⁷ × 2500/0.02."
            },
            {
              "text": "2.5 × 10⁻⁴ N m⁻¹",
              "feedback": "I² = 2500."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-float-d-3",
          "question": "So the upper wire's mass per metre must be about",
          "options": [
            {
              "text": "0.26 g",
              "feedback": "0.025/9.8 = 2.6 × 10⁻³ kg."
            },
            {
              "text": "2.6 g",
              "correct": true,
              "feedback": "0.025/9.8 kg."
            },
            {
              "text": "25 g",
              "feedback": "Divide the force by g."
            },
            {
              "text": "250 g",
              "feedback": "Divide by g."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "parallel-currents.p-float-d-4",
          "question": "If the upper wire is pushed down slightly, it",
          "options": [
            {
              "text": "flies away",
              "feedback": "It returns to the balance point."
            },
            {
              "text": "stays where it is",
              "feedback": "The forces no longer balance."
            },
            {
              "text": "moves back up, since the repulsion grows as the gap shrinks",
              "correct": true,
              "feedback": "Stable for vertical displacements."
            },
            {
              "text": "falls onto the lower wire",
              "feedback": "The repulsion increases as d falls."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
