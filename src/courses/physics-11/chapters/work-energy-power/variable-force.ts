import type { Topic } from "../../schema";
import { ar } from "../shared";

export const variableForce: Topic = {
  id: "variable-force",
  title: "Work done by a variable force",
  summary: "When your push gets weaker as you tire, Fd no longer works. The graph still knows the answer.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "You push a trunk along a platform: 100 N for the first 10 m. Then you tire and your push drops steadily to 50 N over the next 10 m.",
      ],
      question: {
        kind: "mcq",
        id: "variable-force.trunk",
        question: "How can you find the work you did?",
        options: [
          {
            text: "Find the area under the force–displacement graph",
            correct: true,
            feedback: "Yes. A rectangle for the first 10 m (1000 J) plus a trapezium for the next 10 m (750 J): 1750 J.",
          },
          { text: "100 N × 20 m = 2000 J", feedback: "The force wasn't 100 N throughout. For a changing force, add up the small bits: the area under the graph." },
          { text: "It can't be found", feedback: "It can: split the motion into tiny steps where the force is nearly constant, and add them up." },
        ],
      },
      after: ["Friction of 50 N opposed the whole 20 m, doing $-1000$ J."],
    },
    {
      type: "chat",
      messages: [
        "When the force keeps changing, force × distance doesn't work. But over a tiny step the force hardly changes, so the work is about $F \\times$ (tiny step): a thin strip of area under the F–x graph. Add up all the strips.",
      ],
    },
    {
      type: "name-it",
      term: "Work by a variable force",
      statement:
        "Split the displacement into tiny steps $\\Delta x$, each with nearly constant force $F(x)$. Add $F(x)\\Delta x$ over all steps and take the limit. The result is the area under the F–x graph:",
      formula: "W = \\int_{x_i}^{x_f} F(x)\\,dx",
    },
    {
      type: "predict",
      messages: ["A force varies as $F = 2x$ (N, with $x$ in m)."],
      question: {
        kind: "mcq",
        id: "variable-force.integral",
        question: "How much work does it do from $x = 0$ to $x = 3$ m?",
        options: [
          { text: "9 J", correct: true, feedback: "Yes. $\\int_0^3 2x\\,dx = [x^2]_0^3 = 9$ J. Also the triangle's area: ½ × 3 × 6." },
          { text: "18 J", feedback: "That's $F(3) \\times 3$, as if the force were 6 N all the way. It started at zero." },
          { text: "6 J", feedback: "That's the force at $x = 3$, in newtons. Work is the area under the graph." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Area under an F–x graph can lie below the x-axis."],
      question: {
        kind: "mcq",
        id: "variable-force.below",
        question: "What does area below the axis mean?",
        options: [
          { text: "Negative work: the force opposes the displacement there", correct: true, feedback: "Yes. Add areas with signs to get the total work." },
          { text: "Nothing; area is always positive", feedback: "For work, area below the axis counts as negative." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Back to the trunk: 100 N for the first 10 m, then a push falling steadily from 100 N to 50 N over the next 10 m. How much work did you do?",
      steps: [
        "First 10 m: a rectangle under the graph, $100 \\times 10 = 1000$ J.",
        "Next 10 m: a trapezium, average height × width $= \\frac{100 + 50}{2} \\times 10$ $= 750$ J.",
        "Add the areas.",
      ],
      answer: "1750 J. (With friction's −1000 J, the net work is 750 J.)",
    },
    {
      type: "explain-it",
      id: "variable-force.explain-area",
      prompt: "Explain why the work done by a variable force equals the area under its force–displacement graph.",
      modelAnswer:
        "Divide the displacement into many small intervals $\\Delta x$. In each, the force is nearly constant, so the work is $F(x)\\Delta x$, which is the area of a thin strip under the graph. The total work is the sum of all these strips. As $\\Delta x \\to 0$, the sum becomes the integral $\\int F(x)dx$, which is exactly the area under the F–x curve.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "variable-force.exam-graph",
          question: "What does the area under a force–displacement graph represent?",
          modelAnswer: "The work done by the force.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "variable-force.exam-ar-theorem",
          question:
            "**Assertion (A):** The work–energy theorem holds for variable forces too.\n**Reason (R):** $W = \\int F\\,dx$ and $F = mv\\,dv/dx$, which integrates to the change in $\\frac{1}{2}mv^2$.",
          options: ar(0, ["Correct.", "R is the proof of A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "variable-force.exam-trunk",
          question: "In the trunk example (100 N for 10 m, then falling linearly to 50 N over 10 m; friction 50 N throughout), find the work done by the person, by friction, and the net work.",
          modelAnswer:
            "Person: $100 \\times 10 + \\frac{1}{2}(100 + 50) \\times 10$ $= 1000 + 750$ $= 1750$ J.\nFriction: $-50 \\times 20 = -1000$ J.\nNet work $= 750$ J, which equals the trunk's gain in kinetic energy.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "variable-force.exam-cubic",
          question: "A force $F = (3x^2 + 2)$ N acts along x. Work done from $x = 1$ m to $x = 2$ m?",
          options: [
            { text: "9 J", correct: true, feedback: "Yes. $[x^3 + 2x]_1^2 = (8 + 4) - (1 + 2) = 9$ J." },
            { text: "14 J", feedback: "That's $F(2)$. Integrate: $\\int (3x^2 + 2)dx = x^3 + 2x$." },
            { text: "12 J", feedback: "Remember to subtract the value at the lower limit, $x = 1$." },
            { text: "7 J", feedback: "Integrate both terms: the $2x$ part adds 2 J." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Work done by a variable force", meaning: "The sum of $F\\,\\Delta x$ over small displacements, $W = \\int F\\,dx$; equal to the area under the force–displacement graph." },
      ],
      formulas: [
        { tex: "W = \\int_{x_i}^{x_f} F(x)\\,dx", note: "Work by a variable force = area under the F–x graph.", units: "J" },
      ],
      points: [
        "Area below the axis counts as negative work.",
        "The work–energy theorem holds for variable forces too.",
        "Split graphs into rectangles, triangles and trapeziums.",
      ],
      mistakes: [
        "Don't use $F \\times d$ when force varies.",
        "Don't count area below the axis as positive work.",
        "Don't forget to subtract the value at the lower limit.",
      ],
      examTips: [
        "Integrate polynomial forces term by term and subtract the lower limit.",
        "Show limits clearly in definite integrals.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "variable-force.p-3x2",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A force $F = 3x^2$ newtons acts along the x-axis. Find the work it does as the body moves from $x = 0$ to $x = 2$ m.",
      "modelAnswer": "For a variable force the work is the integral of the force over the displacement: $W = \\int_0^2 3x^2\\,dx$.\nEvaluating it gives $W = x^3\\big|_0^2 = 8$ J."
    },
    {
      "id": "variable-force.p-graph-pieces",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The force acting on a body varies with its position as shown. Find the total work done by the force from $x = 0$ to $x = 7$ m.",
      "modelAnswer": "From 0 to 2 m the work is the area of a triangle: $\\tfrac12 \\times 2 \\times 10 = 10$ J.\nFrom 2 m to 5 m the work is the area of a rectangle: $3 \\times 10 = 30$ J.\nFrom 5 m to 7 m it is another triangle of 10 J, so the total work done is 50 J.",
      "figure": {
        "alt": "Force–displacement graph: force rises in a straight line from 0 to 10 N between x = 0 and 2 m, stays at 10 N until x = 5 m, then falls in a straight line to 0 at x = 7 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 8,
              "ticks": [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 12,
              "ticks": [
                5,
                10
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
                    2,
                    10
                  ],
                  [
                    5,
                    10
                  ],
                  [
                    7,
                    0
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "variable-force.p-f-10-2x",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A force $F = (10 - 2x)$ N acts along the x-axis on a 2 kg body that starts from rest at $x = 0$. Find (a) the work done from $x = 0$ to $x = 5$ m, (b) the speed at $x = 5$ m, (c) where the speed is greatest, (d) where the body comes to rest again.",
      "modelAnswer": "(a) The work done is $W = \\int_0^5 (10 - 2x)\\,dx = 10x - x^2\\big|_0^5 = 25$ J.\n(b) This work becomes kinetic energy: $\\tfrac12 \\times 2 \\times v^2 = 25$, so the speed is $v = 5$ m s⁻¹.\n(c) The force is zero at $x = 5$ m and becomes negative beyond it.\nSo the body speeds up until $x = 5$ m and slows down after it: the greatest speed, 5 m s⁻¹, is at $x = 5$ m.\n(d) The body comes to rest when the total work is zero again: $10x - x^2 = 0$, which happens at $x = 10$ m.",
      "figure": {
        "alt": "Force–position graph: a straight line falling from 10 N at x = 0 through zero at x = 5 m to −10 N at x = 10 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 11,
              "ticks": [
                2,
                4,
                5,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 12,
              "ticks": [
                -10,
                -5,
                5,
                10
              ],
              "min": -12
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    10
                  ],
                  [
                    10,
                    -10
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "variable-force.p-ar-area",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The work done by a variable force equals the area under its force–displacement graph.\n**Reason (R):** Work is a scalar quantity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The area rule comes from $W = \\int F\\,dx$."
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
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "variable-force.p-case-fx",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 2 kg body starts from rest at $x = 0$. The force on it varies with position as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "variable-force.p-case-fx-1",
          "question": "The work done in the first 2 m is",
          "options": [
            {
              "text": "5 J",
              "feedback": "Area = ½ × 2 × 10."
            },
            {
              "text": "20 J",
              "feedback": "It's a triangle, so halve the rectangle."
            },
            {
              "text": "0",
              "feedback": "The force is not zero."
            },
            {
              "text": "10 J",
              "correct": true,
              "feedback": "Triangle $\\tfrac12 \\times 2 \\times 10$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "variable-force.p-case-fx-2",
          "question": "The total work done from 0 to 6 m is",
          "options": [
            {
              "text": "60 J",
              "feedback": "The first and last parts are triangles."
            },
            {
              "text": "20 J",
              "feedback": "Include the triangles."
            },
            {
              "text": "40 J",
              "correct": true,
              "feedback": "10 + 20 + 10."
            },
            {
              "text": "30 J",
              "feedback": "Add all three parts."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "variable-force.p-case-fx-3",
          "question": "The body's speed at $x = 6$ m is about",
          "options": [
            {
              "text": "40 m s⁻¹",
              "feedback": "Use $\\tfrac12 mv^2 = W$."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "$v^2 = 40$."
            },
            {
              "text": "6.3 m s⁻¹",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2 \\times v^2 = 40$."
            },
            {
              "text": "4.5 m s⁻¹",
              "feedback": "$\\sqrt{40} \\approx 6.3$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "variable-force.p-case-fx-4",
          "question": "The greatest force on the body is",
          "options": [
            {
              "text": "20 N",
              "feedback": "The graph peaks at 10 N."
            },
            {
              "text": "40 N",
              "feedback": "That's the work done, in J."
            },
            {
              "text": "6 N",
              "feedback": "Read the force axis."
            },
            {
              "text": "10 N",
              "correct": true,
              "feedback": "Read the highest point."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Force–position graph: force rises in a straight line from 0 to 10 N between x = 0 and 2 m, stays at 10 N until 4 m, then falls in a straight line to 0 at 6 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 7,
              "ticks": [
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 12,
              "ticks": [
                5,
                10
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
                    2,
                    10
                  ],
                  [
                    4,
                    10
                  ],
                  [
                    6,
                    0
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
