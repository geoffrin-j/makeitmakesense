import type { Topic } from "../../schema";
import { ar } from "../shared";

export const resolvingVectors: Topic = {
  id: "resolving-vectors",
  title: "Resolving vectors",
  summary: "Pull a trolley bag by its handle at an angle. Only part of your pull moves it forward.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["At the railway station, you pull a trolley bag with a 20 N force along its handle, which is 60° above the floor."],
      question: {
        kind: "mcq",
        id: "resolving-vectors.trolley",
        question: "How much of that pull is along the floor?",
        options: [
          { text: "10 N", correct: true, feedback: "Yes. $20\\cos 60° = 10$ N goes forward; the rest, $20\\sin 60° \\approx 17.3$ N, lifts upward." },
          { text: "20 N", feedback: "Only if you pulled level with the floor. At 60°, part of the pull is upward." },
          { text: "17.3 N", feedback: "That's the upward part, $20\\sin 60°$. Along the floor, use cos." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Splitting a vector into perpendicular parts is called **resolving** it. We use **unit vectors**: $\\hat i$ along x, $\\hat j$ along y, $\\hat k$ along z.",
        "A unit vector has magnitude 1 and no units or dimensions. It only marks a direction.",
      ],
    },
    {
      type: "name-it",
      term: "Rectangular components",
      statement:
        "A vector $\\vec A$ at angle $\\theta$ to the x-axis can be written $\\vec A = A_x\\hat i + A_y\\hat j$, where $A_x = A\\cos\\theta$ and $A_y = A\\sin\\theta$. Going back:",
      formula: "A = \\sqrt{A_x^2 + A_y^2}, \\qquad \\tan\\theta = \\frac{A_y}{A_x}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resolving-vectors.three-four",
        question: "What are the magnitude and direction of $\\vec A = 3\\hat i + 4\\hat j$?",
        options: [
          { text: "5, at about 53° to the x-axis", correct: true, feedback: "Yes. $\\sqrt{9 + 16} = 5$; $\\tan\\theta = 4/3$, so $\\theta \\approx 53°$." },
          { text: "7, at 45°", feedback: "Components add like the sides of a right triangle, not directly: $\\sqrt{3^2 + 4^2}$." },
          { text: "5, at about 37°", feedback: "37° would be measured from the y-axis. From the x-axis, $\\tan\\theta = A_y/A_x = 4/3$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A 10 m displacement points at 150° from the +x-axis (up and to the left)."],
      question: {
        kind: "mcq",
        id: "resolving-vectors.negative",
        question: "What is its x-component?",
        options: [
          { text: "About −8.7 m", correct: true, feedback: "Yes. $10\\cos 150° = -8.66$ m. Components can be negative; the sign shows the direction along the axis." },
          { text: "About +8.7 m", feedback: "It points to the left, so its x-component is negative: $\\cos 150° < 0$." },
          { text: "+5 m", feedback: "That's the y-component, $10\\sin 150°$." },
        ],
      },
      after: ["Note: $A_x$ is a number (it can be negative); $A_x\\hat i$ is the vector."],
    },
    {
      type: "chat",
      messages: [
        "Adding vectors by components is quick and exact: just add the matching components. If $\\vec R = \\vec A + \\vec B$, then $R_x = A_x + B_x$ and $R_y = A_y + B_y$.",
        "The same works in 3D with $\\hat k$, and for subtraction or many vectors at once.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resolving-vectors.add",
        question: "$(2\\hat i + 3\\hat j) + (4\\hat i - \\hat j) = \\;?$",
        options: [
          { text: "$6\\hat i + 2\\hat j$", correct: true, feedback: "Yes. x: 2 + 4 = 6; y: 3 − 1 = 2." },
          { text: "$6\\hat i + 4\\hat j$", feedback: "Watch the sign: the second vector's y-component is −1." },
          { text: "$8$", feedback: "Vectors add component by component, and the result is still a vector." },
        ],
      },
    },
    {
      type: "worked",
      problem: "You walk 4 m east, then 3 m in a direction 60° north of east. Find your resultant displacement using components.",
      steps: [
        "Take east as $+x$ and north as $+y$. First walk: $4\\hat i$.",
        "Second walk: $3\\cos 60°\\,\\hat i + 3\\sin 60°\\,\\hat j = 1.5\\hat i + 2.6\\hat j$.",
        "Add the components: $R_x = 5.5$ m, $R_y = 2.6$ m.",
        "$R = \\sqrt{5.5^2 + 2.6^2} = \\sqrt{37}$ $\\approx 6.1$ m, and $\\tan\\theta = 2.6/5.5$ $\\approx 0.47$, so $\\theta \\approx 25°$.",
      ],
      answer: "About 6.1 m, 25° north of east.",
    },
    {
      type: "explain-it",
      id: "resolving-vectors.explain-why",
      prompt: "Why is adding vectors by components usually better than drawing them to scale?",
      modelAnswer:
        "Drawing is slow and only as accurate as the ruler and protractor. With components, each vector is split into x and y parts, and the resultant's components are just the sums: $R_x = A_x + B_x$, $R_y = A_y + B_y$. This is exact, works for any number of vectors and in three dimensions, and the magnitude and direction follow from $R = \\sqrt{R_x^2 + R_y^2}$ and $\\tan\\theta = R_y/R_x$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "resolving-vectors.exam-unit",
          question: "Find the unit vector in the direction of $3\\hat i + 4\\hat j$.",
          modelAnswer: "$\\hat n = (3\\hat i + 4\\hat j)/5 = 0.6\\hat i + 0.8\\hat j$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "resolving-vectors.exam-ar-unit",
          question:
            "**Assertion (A):** A unit vector has no unit and no dimensions.\n**Reason (R):** A unit vector is a vector divided by its own magnitude.",
          options: ar(0, [
            "Correct: dividing by the magnitude cancels the units.",
            "R explains A.",
            "R is true: $\\hat n = \\vec A / A$.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resolving-vectors.exam-i-j",
          question: "Find the magnitude and direction of $\\hat i + \\hat j$ and of $\\hat i - \\hat j$.",
          modelAnswer:
            "$\\hat i + \\hat j$: magnitude $\\sqrt 2$, at 45° to the +x-axis.\n$\\hat i - \\hat j$: magnitude $\\sqrt 2$, at −45° (45° below the +x-axis).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "resolving-vectors.exam-angle",
          question: "What angle does $\\vec A = 4\\hat i - 3\\hat j$ make with the +x-axis?",
          options: [
            { text: "About 37° below the x-axis", correct: true, feedback: "Yes. $\\tan\\theta = -3/4$, so $\\theta \\approx -37°$." },
            { text: "About 53° below the x-axis", feedback: "$\\tan\\theta = A_y/A_x = 3/4$ in size, which is about 37°, not 53°." },
            { text: "About 37° above the x-axis", feedback: "$A_y$ is negative, so it points below the axis." },
            { text: "About 143°", feedback: "That would need a negative $A_x$. Here $A_x = +4$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resolution of a vector", meaning: "Splitting a vector into two or more component vectors along chosen directions whose sum is the original vector." },
        { term: "Unit vector", meaning: "A vector of magnitude 1 that only gives a direction, e.g. $\\hat i$, $\\hat j$, $\\hat k$ along x, y, z." },
        { term: "Rectangular components", meaning: "The components of a vector along mutually perpendicular axes: $A_x = A\\cos\\theta$, $A_y = A\\sin\\theta$." },
      ],
      formulas: [
        { tex: "A_x = A\\cos\\theta,\\quad A_y = A\\sin\\theta", note: "Components along x and y." },
        { tex: "A = \\sqrt{A_x^2 + A_y^2},\\quad \\tan\\theta = \\frac{A_y}{A_x}", note: "Back from components." },
      ],
      points: [
        "$\\vec A = A_x\\hat i + A_y\\hat j + A_z\\hat k$.",
        "Add vectors by adding components.",
        "Components can be negative; check the quadrant for the angle.",
      ],
      mistakes: [
        "Don't swap sin and cos: the component next to the angle gets cos.",
        "Don't ignore negative components in other quadrants.",
        "Don't find the angle with $\\tan^{-1}$ alone; check the quadrant.",
      ],
      examTips: [
        "Measure $\\theta$ from the axis you resolve along.",
        "Resolving is the safest method for three or more vectors.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resolving-vectors.p-x-comp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A force of 10 N acts at 30° to the x-axis. Its x-component is",
      "options": [
        {
          "text": "10 N",
          "feedback": "Only a force along the axis has its full value as the component."
        },
        {
          "text": "5 N",
          "feedback": "5 N is the y-component, $10\\sin 30^\\circ$."
        },
        {
          "text": "8.66 N",
          "correct": true,
          "feedback": "$10\\cos 30^\\circ = 8.66$ N."
        },
        {
          "text": "0",
          "feedback": "The x-component is zero only if the force is perpendicular to the x-axis."
        }
      ]
    },
    {
      "id": "resolving-vectors.p-add-sub",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Given $\\vec A = 2\\hat i + 3\\hat j$ and $\\vec B = \\hat i - 2\\hat j$, find $\\vec A + \\vec B$ and $\\vec A - \\vec B$ and their magnitudes.",
      "modelAnswer": "Adding components: $\\vec A + \\vec B = 3\\hat i + \\hat j$, with magnitude $\\sqrt{10} \\approx 3.16$.\nSubtracting components: $\\vec A - \\vec B = \\hat i + 5\\hat j$, with magnitude $\\sqrt{26} \\approx 5.10$."
    },
    {
      "id": "resolving-vectors.p-three-forces",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Three forces of 10 N each act at a point, at 0°, 60° and 120° to the x-axis. Find the magnitude and direction of their resultant by resolving into components.",
      "modelAnswer": "The x-components of the three forces are $10\\cos0^\\circ = 10$, $10\\cos60^\\circ = 5$ and $10\\cos120^\\circ = -5$, so $R_x = 10$ N.\nThe y-components are $0$, $10\\sin 60^\\circ = 8.66$ and $10\\sin 120^\\circ = 8.66$, so $R_y = 17.32$ N.\nThe magnitude of the resultant is $R = \\sqrt{10^2 + 17.32^2} = \\sqrt{400} = 20$ N.\nIts direction is $\\tan^{-1}(17.32/10) = 60^\\circ$ above the x-axis.\nSo the resultant is 20 N along the middle force, which makes sense by symmetry."
    },
    {
      "id": "resolving-vectors.p-case-three-forces",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Three forces act on a particle, as shown: 10 N along the +x axis, 10 N along the +y axis, and $10\\sqrt2$ N at 225° to the +x axis (pointing down and to the left).",
      "parts": [
        {
          "kind": "mcq",
          "id": "resolving-vectors.p-case-three-forces-1",
          "question": "The x-component of the $10\\sqrt2$ N force is",
          "options": [
            {
              "text": "+10 N",
              "feedback": "It points to the left, so the x-component is negative."
            },
            {
              "text": "−10 N",
              "correct": true,
              "feedback": "$10\\sqrt2\\cos 225^\\circ = -10$."
            },
            {
              "text": "zero",
              "feedback": "It is not along the y-axis."
            },
            {
              "text": "$-10\\sqrt2$ N",
              "feedback": "Multiply by $\\cos 225^\\circ = -1/\\sqrt2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resolving-vectors.p-case-three-forces-2",
          "question": "The sum of the x-components is",
          "options": [
            {
              "text": "zero",
              "correct": true,
              "feedback": "10 + 0 − 10."
            },
            {
              "text": "10 N",
              "feedback": "Include the third force."
            },
            {
              "text": "−10 N",
              "feedback": "Add the +10 N force too."
            },
            {
              "text": "20 N",
              "feedback": "The third force has a negative x-component."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resolving-vectors.p-case-three-forces-3",
          "question": "The resultant force is",
          "options": [
            {
              "text": "10 N",
              "feedback": "Check the y-components: 0 + 10 − 10."
            },
            {
              "text": "$10\\sqrt2$ N",
              "feedback": "The third force cancels the other two."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Both component sums are zero."
            },
            {
              "text": "20 N",
              "feedback": "The forces balance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resolving-vectors.p-case-three-forces-4",
          "question": "If the particle was moving at 2 m s⁻¹, it now",
          "options": [
            {
              "text": "speeds up",
              "feedback": "There is no net force."
            },
            {
              "text": "moves in a circle",
              "feedback": "That would need a net inward force."
            },
            {
              "text": "keeps moving at 2 m s⁻¹ in a straight line",
              "correct": true,
              "feedback": "With no net force, the velocity doesn't change."
            },
            {
              "text": "stops",
              "feedback": "A zero net force doesn't stop a moving body."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Three force arrows from a point: 10 N to the right, 10 N straight up, and 10√2 N pointing down-left at 45 degrees below the negative x-axis.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 180,
            "items": [
              {
                "circle": [
                  100,
                  90,
                  4
                ],
                "fill": "solid"
              },
              {
                "line": [
                  100,
                  90,
                  170,
                  90
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "10 N",
                "at": [
                  150,
                  82
                ]
              },
              {
                "line": [
                  100,
                  90,
                  100,
                  20
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "10 N",
                "at": [
                  106,
                  30
                ]
              },
              {
                "line": [
                  100,
                  90,
                  40,
                  150
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "10√2 N",
                "at": [
                  20,
                  140
                ]
              },
              {
                "line": [
                  60,
                  90,
                  100,
                  90
                ],
                "dashed": true,
                "thin": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
