import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vectorAddition: Topic = {
  id: "vector-addition",
  title: "Adding vectors",
  summary: "Rain falls straight down, then the wind picks up. Which way do you tilt your umbrella?",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "You're at a bus stop. Rain is falling straight down. Then a wind starts blowing from east to west.",
      ],
      question: {
        kind: "mcq",
        id: "vector-addition.umbrella",
        question: "How should you hold your umbrella now?",
        options: [
          {
            text: "Tilted, with its top leaning towards the east, into the oncoming rain",
            correct: true,
            feedback: "Yes. The rain now moves down and westward, so it arrives slanting from the east. Point the umbrella into it.",
          },
          { text: "Still straight up", feedback: "The rain now has a sideways part to its velocity, so it slants. A straight umbrella leaves you wet." },
          { text: "Tilted towards the west", feedback: "The wind pushes the rain westward, so it comes at you from the east. Tilt towards where it comes from." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Triangle and parallelogram laws",
      statement:
        "**Triangle law:** place $\\vec B$'s tail at $\\vec A$'s head; the arrow from $\\vec A$'s tail to $\\vec B$'s head is $\\vec A + \\vec B$. **Parallelogram law:** put both tails together and complete the parallelogram; the diagonal from the common tail is the sum. The two methods agree.",
    },
    {
      type: "derivation",
      title: "Magnitude and direction of the resultant",
      steps: [
        "Let $\\vec A$ and $\\vec B$ make angle $\\theta$. Draw the parallelogram OPSQ with OP = $A$, PS = $B$ (parallel to $\\vec B$); the diagonal OS is $\\vec R$.",
        "Drop a perpendicular from S to N on OP extended. In triangle PNS: $PN = B\\cos\\theta$ and $SN = B\\sin\\theta$.",
        "In the right triangle ONS: $OS^2 = (OP + PN)^2 + SN^2$, so $R^2$ $= (A + B\\cos\\theta)^2$ $+ (B\\sin\\theta)^2$.",
        "Expand and use $\\sin^2\\theta + \\cos^2\\theta = 1$: $R^2 = A^2 + B^2 + 2AB\\cos\\theta$.",
        "If $\\vec R$ makes angle $\\alpha$ with $\\vec A$: $\\tan\\alpha = \\frac{SN}{OP + PN} = \\frac{B\\sin\\theta}{A + B\\cos\\theta}$.",
      ],
      result: "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}",
    },
    {
      type: "visual",
      visual: "vector-add",
      caption: "Change the angle between a 4-unit and a 3-unit vector. Watch the resultant shrink as they turn apart.",
    },
    {
      type: "predict",
      messages: ["Two forces, 3 N and 4 N, act at right angles."],
      question: {
        kind: "mcq",
        id: "vector-addition.right-angle",
        question: "What is their resultant?",
        options: [
          { text: "5 N", correct: true, feedback: "Yes. At 90°: $\\sqrt{3^2 + 4^2} = 5$ N." },
          { text: "7 N", feedback: "That's when they act in the same direction (angle 0°)." },
          { text: "1 N", feedback: "That's when they act in opposite directions (angle 180°)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For any angle $\\theta$ between $\\vec A$ and $\\vec B$, the parallelogram gives the **law of cosines**: $R^2 = A^2 + B^2 + 2AB\\cos\\theta$.",
        "The resultant's direction, measured from $\\vec A$: $\\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}$.",
        "Vector addition is commutative ($\\vec A + \\vec B = \\vec B + \\vec A$) and associative. Subtraction is adding the reverse: $\\vec A - \\vec B = \\vec A + (-\\vec B)$.",
      ],
    },
    {
      type: "trap",
      messages: ["Two forces of 10 N each act at 120° to each other."],
      question: {
        kind: "mcq",
        id: "vector-addition.equal-120",
        question: "What is their resultant?",
        options: [
          { text: "10 N", correct: true, feedback: "Yes. $R^2 = 100 + 100 + 200\\cos 120° = 100$. The sum is no bigger than either force." },
          { text: "20 N", feedback: "That's only when they point the same way. At 120° they partly cancel." },
          { text: "17.3 N", feedback: "That's for 60°. At 120°, $\\cos\\theta = -\\frac{1}{2}$." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Back to the bus stop: rain falls at 35 m/s, wind blows at 12 m/s."],
      question: {
        kind: "mcq",
        id: "vector-addition.rain-angle",
        question: "At what angle to the vertical should you tilt the umbrella?",
        options: [
          { text: "About 19°", correct: true, feedback: "Yes. $\\tan\\theta = 12/35 = 0.343$, so $\\theta \\approx 19°$. The rain's speed is $\\sqrt{35^2 + 12^2} = 37$ m/s." },
          { text: "About 71°", feedback: "That's the angle from the horizontal. From the vertical, use $\\tan\\theta = 12/35$." },
          { text: "About 34°", feedback: "Use $\\tan\\theta = v_{wind}/v_{rain} = 12/35$, then take the inverse tan." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Forces of 3 N and 5 N act at a point with 60° between them. Find the size and direction of their resultant.",
      steps: [
        "$R^2 = A^2 + B^2 + 2AB\\cos\\theta$ $= 9 + 25 + 2 \\times 3 \\times 5 \\times 0.5$ $= 49$, so $R = 7$ N.",
        "Direction from the 3 N force: $\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}$ $= \\frac{5 \\times 0.866}{3 + 2.5}$ $= 0.79$.",
        "$\\alpha \\approx 38°$.",
      ],
      answer: "7 N, at about 38° to the 3 N force.",
    },
    {
      type: "explain-it",
      id: "vector-addition.explain-limits",
      prompt: "Show that $|\\vec A + \\vec B| \\le |\\vec A| + |\\vec B|$. When are they equal?",
      modelAnswer:
        "In the triangle law, $\\vec A$, $\\vec B$ and $\\vec A + \\vec B$ form the three sides of a triangle. One side of a triangle can't be longer than the other two together, so $|\\vec A + \\vec B| \\le A + B$. From $R^2 = A^2 + B^2 + 2AB\\cos\\theta$, the largest value is when $\\cos\\theta = 1$: equality holds only when $\\vec A$ and $\\vec B$ point in the same direction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vector-addition.exam-range",
          question: "Two forces of 3 N and 4 N act on a body. What are the largest and smallest possible resultants?",
          modelAnswer: "Largest 7 N (same direction); smallest 1 N (opposite directions).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vector-addition.exam-ar-commutative",
          question:
            "**Assertion (A):** $\\vec A + \\vec B = \\vec B + \\vec A$.\n**Reason (R):** Adding in either order gives the same diagonal of the parallelogram formed by $\\vec A$ and $\\vec B$.",
          options: ar(0, [
            "Correct: vector addition is commutative.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vector-addition.exam-boat",
          question: "A motorboat heads north at 25 km/h. The water current is 10 km/h in a direction 60° east of south. Find the magnitude of the boat's resultant velocity.",
          modelAnswer:
            "The angle between north and 60° east of south is 120°.\n$R^2$ $= 25^2 + 10^2 + 2(25)(10)\\cos 120°$ $= 625 + 100 - 250$ $= 475$, so $R \\approx 22$ km/h.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vector-addition.exam-equal-angle",
          question: "Two vectors of equal magnitude have a resultant of the same magnitude. What is the angle between them?",
          options: [
            { text: "120°", correct: true, feedback: "Yes. $A^2 = 2A^2 + 2A^2\\cos\\theta$ gives $\\cos\\theta = -\\frac{1}{2}$." },
            { text: "60°", feedback: "At 60°, the resultant is $\\sqrt 3 A$." },
            { text: "90°", feedback: "At 90°, the resultant is $\\sqrt 2 A$." },
            { text: "180°", feedback: "At 180°, equal vectors cancel to zero." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resultant", meaning: "The single vector that has the same effect as two or more vectors acting together." },
        { term: "Triangle law of vector addition", meaning: "If two vectors are represented by two sides of a triangle taken in order, the third side taken in the opposite order represents their resultant." },
        { term: "Parallelogram law of vector addition", meaning: "If two vectors are represented by adjacent sides of a parallelogram drawn from a point, the diagonal through that point represents their resultant." },
      ],
      formulas: [
        { tex: "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}", note: "Magnitude of $\\vec A + \\vec B$, angle $\\theta$ between them." },
        { tex: "\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}", note: "Direction of the resultant from $\\vec A$." },
      ],
      points: [
        "Triangle law and parallelogram law give the same resultant.",
        "$|A - B| \\le R \\le A + B$.",
        "Addition is commutative and associative; $\\vec A - \\vec B = \\vec A + (-\\vec B)$.",
        "Two equal vectors at 120° give a resultant of the same magnitude.",
      ],
      mistakes: [
        "Don't use the angle between head and tail; use the angle between the vectors when placed tail to tail.",
        "Don't forget $\\cos\\theta$ is negative for obtuse angles.",
      ],
      examTips: [
        "Draw the diagram and mark $\\theta$ between the tails.",
        "Rain–umbrella problems: tilt the umbrella along the rain's velocity relative to you.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vector-addition.p-resultant-range",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two forces of 3 N and 4 N act on a body. Which of these **cannot** be their resultant?",
      "options": [
        {
          "text": "5 N",
          "feedback": "5 N is possible: forces at right angles."
        },
        {
          "text": "7 N",
          "feedback": "7 N is possible: forces in the same direction."
        },
        {
          "text": "1 N",
          "feedback": "1 N is possible: forces in opposite directions."
        },
        {
          "text": "8 N",
          "correct": true,
          "feedback": "The resultant must lie between $4 - 3 = 1$ N and $4 + 3 = 7$ N."
        }
      ]
    },
    {
      "id": "vector-addition.p-equal-resultant",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two vectors of equal magnitude $A$ have a resultant also of magnitude $A$. The angle between them is",
      "options": [
        {
          "text": "60°",
          "feedback": "At 60° the resultant is $\\sqrt3 A$, bigger than $A$."
        },
        {
          "text": "120°",
          "correct": true,
          "feedback": "$A^2 = 2A^2 + 2A^2\\cos\\theta$ gives $\\cos\\theta = -\\tfrac12$."
        },
        {
          "text": "180°",
          "feedback": "At 180° the resultant is zero."
        },
        {
          "text": "90°",
          "feedback": "At 90° it is $\\sqrt2 A$."
        }
      ]
    },
    {
      "id": "vector-addition.p-perp-forces",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the magnitude and direction of the resultant of a 6 N force towards the east and an 8 N force towards the north.",
      "modelAnswer": "The forces are perpendicular, so the magnitude is $R = \\sqrt{6^2 + 8^2} = 10$ N.\nIts direction makes $\\tan^{-1}(8/6) \\approx 53^\\circ$ with the east, towards the north."
    },
    {
      "id": "vector-addition.p-five-five",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Two vectors, each of magnitude 5 units, are inclined at 60°. Find the magnitude and direction of their resultant.",
      "modelAnswer": "Using $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta} = \\sqrt{25 + 25 + 25}$, the magnitude is $\\sqrt{75} \\approx 8.66$ units.\nBecause the vectors are equal, the resultant bisects the angle, making 30° with each vector."
    },
    {
      "id": "vector-addition.p-plane-wind",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An aircraft heads due north at 200 km h⁻¹ relative to the air, while a wind blows due east at 50 km h⁻¹. Find the aircraft's actual speed and direction, and the distance it covers in 2 hours.",
      "modelAnswer": "The two velocities are at right angles, so the resultant speed is $\\sqrt{200^2 + 50^2} \\approx 206$ km h⁻¹.\nIts direction is $\\tan^{-1}(50/200) \\approx 14^\\circ$ east of north.\nIn 2 hours it covers about $206 \\times 2 \\approx 412$ km.",
      "figure": {
        "alt": "Vector diagram: the aircraft's velocity of 200 km/h points north (up); the wind's 50 km/h points east (right), drawn from the tip of the first; the resultant goes from the start to the end, slightly east of north.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  60,
                  160,
                  60,
                  30
                ],
                "arrow": true
              },
              {
                "text": "200 km/h N",
                "at": [
                  66,
                  100
                ]
              },
              {
                "line": [
                  60,
                  30,
                  110,
                  30
                ],
                "arrow": true
              },
              {
                "text": "50 km/h E",
                "at": [
                  70,
                  22
                ]
              },
              {
                "line": [
                  60,
                  160,
                  110,
                  30
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "resultant",
                "at": [
                  96,
                  110
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "vector-addition.p-triangle-ineq",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Prove that the magnitude of the sum of two vectors can never exceed the sum of their magnitudes: $|\\vec A + \\vec B| \\le A + B$.",
      "modelAnswer": "For two vectors at angle $\\theta$, the magnitude of the resultant satisfies $|\\vec A + \\vec B|^2 = A^2 + B^2 + 2AB\\cos\\theta$.\nSince $\\cos\\theta \\le 1$, this is at most $A^2 + B^2 + 2AB = (A + B)^2$.\nTaking square roots gives $|\\vec A + \\vec B| \\le A + B$, with equality only when the vectors point the same way."
    },
    {
      "id": "vector-addition.p-laws",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the triangle law and the parallelogram law of vector addition. (b) Write the formula for the magnitude of the resultant of $\\vec A$ and $\\vec B$ at angle $\\theta$. (c) Find the resultant when $\\theta$ is 0°, 90° and 180°.",
      "modelAnswer": "Triangle law: if two vectors are drawn as two sides of a triangle in order, the third side drawn from the start of the first to the end of the second gives their resultant.\nParallelogram law: if two vectors are drawn as adjacent sides of a parallelogram from a point, the diagonal from that point gives their resultant.\nThe magnitude of the resultant is $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$.\nAt $\\theta = 0^\\circ$ the resultant is greatest, $R = A + B$, and at $90^\\circ$ it is $R = \\sqrt{A^2 + B^2}$.\nAt $\\theta = 180^\\circ$ the resultant is smallest, $R = |A - B|$, pointing along the larger vector."
    },
    {
      "id": "vector-addition.p-ar-unequal-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Two vectors of different magnitudes can never add up to zero.\n**Reason (R):** The magnitude of the resultant of $\\vec A$ and $\\vec B$ is at least $|A - B|$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. If $A \\ne B$, then $|A - B| > 0$, so the resultant can't vanish."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason."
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
      "id": "vector-addition.p-ar-small-sum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The resultant of two vectors can be smaller than either of them.\n**Reason (R):** The resultant of two vectors is greatest when they are parallel.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. A small resultant comes from vectors at a large angle partly cancelling."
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
      "id": "vector-addition.p-case-vectors",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Two displacement vectors are shown: $\\vec A$ of 3 m along the x-axis and $\\vec B$ of 4 m along the y-axis.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vector-addition.p-case-vectors-1",
          "question": "The magnitude of $\\vec A + \\vec B$ is",
          "options": [
            {
              "text": "12 m",
              "feedback": "Add as vectors."
            },
            {
              "text": "1 m",
              "feedback": "That would need them opposite."
            },
            {
              "text": "7 m",
              "feedback": "They are at right angles, not in line."
            },
            {
              "text": "5 m",
              "correct": true,
              "feedback": "$\\sqrt{3^2 + 4^2}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-addition.p-case-vectors-2",
          "question": "The angle of $\\vec A + \\vec B$ with the x-axis is about",
          "options": [
            {
              "text": "90°",
              "feedback": "That is along $\\vec B$."
            },
            {
              "text": "45°",
              "feedback": "The components are not equal."
            },
            {
              "text": "37°",
              "feedback": "That is $\\tan^{-1}(3/4)$, the angle with the y-axis."
            },
            {
              "text": "53°",
              "correct": true,
              "feedback": "$\\tan^{-1}(4/3)$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-addition.p-case-vectors-3",
          "question": "The magnitude of $\\vec A - \\vec B$ is",
          "options": [
            {
              "text": "1 m",
              "feedback": "Subtract as vectors, not as numbers."
            },
            {
              "text": "7 m",
              "feedback": "Still at right angles: $\\sqrt{9 + 16}$."
            },
            {
              "text": "5 m",
              "correct": true,
              "feedback": "$3\\hat i - 4\\hat j$ also has length 5."
            },
            {
              "text": "zero",
              "feedback": "The vectors aren't equal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-addition.p-case-vectors-4",
          "question": "In unit vectors, $\\vec B - \\vec A$ is",
          "options": [
            {
              "text": "$\\hat j$ m",
              "feedback": "Subtract each component."
            },
            {
              "text": "$-3\\hat i + 4\\hat j$ m",
              "correct": true,
              "feedback": "Subtract component by component."
            },
            {
              "text": "$3\\hat i - 4\\hat j$ m",
              "feedback": "That is $\\vec A - \\vec B$."
            },
            {
              "text": "$3\\hat i + 4\\hat j$ m",
              "feedback": "That is the sum."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Vector A of 3 m points along the x-axis from the origin; vector B of 4 m points along the y-axis from the origin.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  40,
                  150,
                  190,
                  150
                ],
                "thin": true
              },
              {
                "line": [
                  40,
                  150,
                  40,
                  10
                ],
                "thin": true
              },
              {
                "text": "x",
                "at": [
                  186,
                  165
                ]
              },
              {
                "text": "y",
                "at": [
                  28,
                  18
                ]
              },
              {
                "line": [
                  40,
                  150,
                  130,
                  150
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A = 3 m",
                "at": [
                  70,
                  142
                ]
              },
              {
                "line": [
                  40,
                  150,
                  40,
                  30
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "B = 4 m",
                "at": [
                  46,
                  60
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
