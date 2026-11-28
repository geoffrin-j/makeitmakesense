import type { Topic } from "../../schema";
import { ar } from "../shared";

export const scalarsVectors: Topic = {
  id: "scalars-vectors",
  title: "Scalars and vectors",
  summary: "Walk 3 m, then 4 m. You could be anywhere from 1 m to 7 m from where you started.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["In a big open ground, you walk 3 m, stop, then walk 4 m."],
      question: {
        kind: "mcq",
        id: "scalars-vectors.three-four",
        question: "How far are you from where you started?",
        options: [
          { text: "7 m", feedback: "Only if both walks were in the same direction. Turn back and you'd be 1 m away; turn at a right angle and you'd be 5 m away." },
          {
            text: "It depends on the directions you walked",
            correct: true,
            feedback: "Yes. Anywhere from 1 m to 7 m. A displacement needs a direction as well as a size.",
          },
          { text: "5 m", feedback: "That's only if you turned through exactly 90°. Without the directions, you can't say." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A number alone isn't enough here. 3 m then 4 m in the same direction puts you 7 m away; turning straight back, 1 m; turning at a right angle, 5 m. Quantities like displacement need a **direction** as well as a size.",
      ],
    },
    {
      type: "name-it",
      term: "Scalars and vectors",
      statement:
        "A **scalar** has magnitude only (mass, time, temperature, distance) and adds by ordinary algebra. A **vector** has magnitude and direction **and** obeys the triangle (or parallelogram) law of addition (displacement, velocity, acceleration, force). We write vectors in bold, $\\mathbf{v}$, or with an arrow, $\\vec{v}$; the magnitude is $|\\vec v| = v$.",
    },
    {
      type: "trap",
      messages: ["Electric current flows along a wire in a definite direction."],
      question: {
        kind: "mcq",
        id: "scalars-vectors.current",
        question: "So is current a vector?",
        options: [
          { text: "Yes, it has a direction", feedback: "Direction isn't enough. Two currents meeting at a junction simply add as numbers, not by the triangle law." },
          {
            text: "No, it's a scalar",
            correct: true,
            feedback: "Yes. Currents meeting at a junction add arithmetically, whatever the angle. They don't obey vector addition.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Pick an origin O. The **position vector** $\\vec r$ is the arrow from O to the object. If it moves from P to P′, the **displacement vector** is the arrow from P to P′.",
        "Displacement depends only on the start and end points, not the route. That's why its magnitude is never more than the path length.",
        "Two vectors are **equal** only if they have the same magnitude **and** the same direction. You can slide a vector parallel to itself; it stays the same vector.",
      ],
    },
    {
      type: "predict",
      messages: ["Multiplying a vector by a number $\\lambda$ scales its length by $|\\lambda|$. A negative number also flips it round."],
      question: {
        kind: "mcq",
        id: "scalars-vectors.minus",
        question: "What is $-1.5\\,\\vec A$?",
        options: [
          { text: "1.5 times as long as $\\vec A$, pointing the opposite way", correct: true, feedback: "Yes. The minus sign reverses the direction; 1.5 scales the length." },
          { text: "1.5 times as long, same direction", feedback: "The negative sign reverses the direction." },
          { text: "A vector of negative length", feedback: "Magnitudes are never negative. The minus sign turns the arrow round instead." },
        ],
      },
      after: [
        "Walk from P somewhere and come back to P: your displacement is the **null (zero) vector**, $\\vec 0$, with zero magnitude and no defined direction. Also $\\vec A - \\vec A = \\vec 0$.",
      ],
    },
    {
      type: "worked",
      problem: "A cyclist starts at one end of a diameter of a circular track of radius 1 km and rides half-way round to the other end. Find the path length and the displacement.",
      steps: [
        "Path length is the distance along the track: half the circumference, $\\pi R = 3.14 \\times 1$ km.",
        "Displacement is the straight arrow from start to finish: across the diameter, $2R = 2$ km, pointing from start to end.",
        "As always, the displacement's magnitude is less than (or at most equal to) the path length.",
      ],
      answer: "Path length 3.14 km; displacement 2 km along the diameter.",
    },
    {
      type: "explain-it",
      id: "scalars-vectors.explain-current",
      prompt: "Electric current has both magnitude and direction. Why is it still a scalar?",
      modelAnswer:
        "To be a vector, a quantity must have magnitude and direction and also add according to the triangle or parallelogram law. Currents don't: at a junction, currents simply add as numbers, whatever the angle between the wires. Since current doesn't obey the laws of vector addition, it's a scalar.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "scalars-vectors.exam-null",
          question: "What is a null vector? Give one example.",
          modelAnswer: "A vector of zero magnitude (direction undefined). Example: the displacement of a body that returns to its starting point.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "scalars-vectors.exam-ar-current",
          question:
            "**Assertion (A):** Electric current is a scalar quantity.\n**Reason (R):** Electric currents do not obey the laws of vector addition.",
          options: ar(0, [
            "Correct.",
            "R is exactly why current is a scalar despite having a direction.",
            "R is true: currents at a junction add arithmetically.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "scalars-vectors.exam-operations",
          question:
            "Say whether each is meaningful: (a) adding two scalars (b) adding a scalar to a vector of the same dimensions (c) multiplying a vector by a scalar (d) adding two vectors.",
          modelAnswer:
            "(a) Meaningful only if both have the same dimensions (e.g. two masses). (b) Not meaningful: a scalar and a vector can't be added. (c) Meaningful: e.g. velocity × time = displacement. (d) Meaningful only if both are the same kind of quantity (e.g. two forces).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "scalars-vectors.exam-pick",
          question: "Which one of these is a vector?",
          options: [
            { text: "Impulse", correct: true, feedback: "Yes. Impulse = force × time, so it has the direction of the force." },
            { text: "Work", feedback: "Work is a scalar: it has no direction." },
            { text: "Pressure", feedback: "Pressure is a scalar; the force it produces depends on the surface's orientation." },
            { text: "Electric current", feedback: "Current is a scalar: it doesn't obey vector addition." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Scalar", meaning: "Has only magnitude (mass, time, speed, work)." },
        { term: "Vector", meaning: "Has magnitude and direction and adds by the triangle law (displacement, velocity, force)." },
        { term: "Unit vector", meaning: "A vector of magnitude 1 showing direction: $\\hat A = \\vec A/A$." },
      ],
      points: [
        "Equal vectors: same magnitude and direction.",
        "Multiplying by a negative number reverses the direction.",
        "Null vector $\\vec 0$: zero magnitude, any direction.",
        "Current has direction but is a scalar: it doesn't add by vector rules.",
      ],
      mistakes: [
        "Don't treat electric current as a vector because it has direction.",
        "Don't add vector magnitudes directly unless they're parallel.",
        "Don't forget the arrow or bold on vector symbols.",
      ],
      examTips: [
        "Mark vector symbols with arrows or bold.",
        "Give both magnitude and direction for vector answers.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "scalars-vectors.p-which-vector",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a vector quantity?",
      "options": [
        {
          "text": "Work",
          "feedback": "Work is a scalar, even though it comes from two vectors (force · displacement)."
        },
        {
          "text": "Displacement",
          "correct": true,
          "feedback": "Displacement has both size and direction."
        },
        {
          "text": "Speed",
          "feedback": "Speed has size only; velocity is its vector partner."
        },
        {
          "text": "Mass",
          "feedback": "Mass has no direction, so it is a scalar."
        }
      ]
    },
    {
      "id": "scalars-vectors.p-unit-vector",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The unit vector along $3\\hat i + 4\\hat j$ is",
      "options": [
        {
          "text": "$(\\hat i + \\hat j)/\\sqrt 2$",
          "feedback": "That unit vector points at 45°, not along $3\\hat i + 4\\hat j$."
        },
        {
          "text": "$3\\hat i + 4\\hat j$",
          "feedback": "This has magnitude 5, not 1."
        },
        {
          "text": "$(3\\hat i + 4\\hat j)/7$",
          "feedback": "Divide by the magnitude (5), not by the sum of the components."
        },
        {
          "text": "$(3\\hat i + 4\\hat j)/5$",
          "correct": true,
          "feedback": "Divide the vector by its magnitude, $\\sqrt{9 + 16} = 5$."
        }
      ]
    },
    {
      "id": "scalars-vectors.p-sv-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define scalar and vector quantities, giving one example of each.",
      "modelAnswer": "A scalar quantity has magnitude only and is added by ordinary arithmetic, for example mass or time.\nA vector quantity has both magnitude and direction and follows the laws of vector addition, for example velocity or force."
    },
    {
      "id": "scalars-vectors.p-three-defs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define (a) a null vector, (b) equal vectors, (c) a unit vector.",
      "modelAnswer": "(a) A null (zero) vector has zero magnitude and no definite direction, e.g. the displacement after returning to the start.\n(b) Equal vectors have the same magnitude and the same direction, wherever they are drawn.\n(c) A unit vector has a magnitude of one and only shows a direction, e.g. $\\hat i$ along the x-axis."
    },
    {
      "id": "scalars-vectors.p-ar-speed-velocity",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Speed is a scalar, while velocity is a vector.\n**Reason (R):** Velocity has a direction as well as a magnitude.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Having a direction is what makes velocity a vector."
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
      "id": "scalars-vectors.p-case-sv",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Physical quantities are of two kinds. Scalars, such as mass, time, work and temperature, have only a magnitude and add like ordinary numbers. Vectors, such as displacement, velocity and force, have a magnitude and a direction, and are added by the triangle or parallelogram law.",
      "parts": [
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-case-sv-1",
          "question": "Which of these is a vector?",
          "options": [
            {
              "text": "Work",
              "feedback": "Work is a scalar."
            },
            {
              "text": "Time",
              "feedback": "Time is a scalar."
            },
            {
              "text": "Mass",
              "feedback": "Mass has no direction."
            },
            {
              "text": "Velocity",
              "correct": true,
              "feedback": "It has a direction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-case-sv-2",
          "question": "Which of these is a scalar?",
          "options": [
            {
              "text": "Displacement",
              "feedback": "Displacement is a vector."
            },
            {
              "text": "Acceleration",
              "feedback": "Acceleration is a vector."
            },
            {
              "text": "Work",
              "correct": true,
              "feedback": "Work has no direction."
            },
            {
              "text": "Force",
              "feedback": "Force is a vector."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-case-sv-3",
          "question": "Forces of 3 N and 4 N act at right angles. Their resultant is",
          "options": [
            {
              "text": "12 N",
              "feedback": "Vectors add by the parallelogram law."
            },
            {
              "text": "7 N",
              "feedback": "That would need them in the same direction."
            },
            {
              "text": "1 N",
              "feedback": "That would need them opposite."
            },
            {
              "text": "5 N",
              "correct": true,
              "feedback": "$\\sqrt{9 + 16}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-case-sv-4",
          "question": "Which scalar can have a negative value?",
          "options": [
            {
              "text": "Mass",
              "feedback": "Mass is never negative."
            },
            {
              "text": "Temperature in °C",
              "correct": true,
              "feedback": "For example, −5 °C."
            },
            {
              "text": "Distance",
              "feedback": "Distance is never negative."
            },
            {
              "text": "Speed",
              "feedback": "Speed is never negative."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
