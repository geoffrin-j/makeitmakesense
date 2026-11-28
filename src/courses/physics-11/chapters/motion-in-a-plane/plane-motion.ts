import type { Topic } from "../../schema";
import { ar } from "../shared";

export const planeMotion: Topic = {
  id: "plane-motion",
  title: "Velocity and acceleration in a plane",
  summary: "Let go of a whirling stone and it flies off along a straight line. Which straight line, and why?",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You whirl a stone on a string in a circle above your head, then let go."],
      question: {
        kind: "mcq",
        id: "plane-motion.whirl",
        question: "Which way does it fly?",
        options: [
          {
            text: "Along the tangent to the circle at the point of release",
            correct: true,
            feedback: "Yes. At every point, velocity is along the tangent to the path. Release it, and it keeps that velocity.",
          },
          { text: "Straight outward, away from the centre", feedback: "Nothing pushes it outward. It just carries on in the direction it was already moving: along the tangent." },
          { text: "It keeps curving for a while", feedback: "Without the string pulling, nothing bends its path. It moves in a straight line along the tangent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a plane, position is $\\vec r = x\\hat i + y\\hat j$. The displacement in time $\\Delta t$ is $\\Delta\\vec r = \\Delta x\\,\\hat i + \\Delta y\\,\\hat j$.",
        "As $\\Delta t \\to 0$, $\\Delta\\vec r$ lines up with the tangent to the path. So the velocity always points along the tangent.",
      ],
    },
    {
      type: "name-it",
      term: "Velocity and acceleration in a plane",
      statement:
        "Velocity $\\vec v = d\\vec r/dt$, with components $v_x = dx/dt$, $v_y = dy/dt$, along the tangent to the path. Acceleration $\\vec a = d\\vec v/dt$, with $a_x = dv_x/dt$, $a_y = dv_y/dt$. In two dimensions, $\\vec v$ and $\\vec a$ can be at **any** angle from 0° to 180°.",
      formula: "v = \\sqrt{v_x^2 + v_y^2}, \\qquad \\tan\\theta = \\frac{v_y}{v_x}",
    },
    {
      type: "predict",
      messages: ["A particle's position is $\\vec r$ $= 3.0t\\,\\hat i + 2.0t^2\\,\\hat j + 5.0\\,\\hat k$ (m, s)."],
      question: {
        kind: "mcq",
        id: "plane-motion.example",
        question: "What is its speed at $t = 1.0$ s?",
        options: [
          { text: "5.0 m/s", correct: true, feedback: "Yes. $\\vec v = 3.0\\hat i + 4.0t\\,\\hat j$; at 1 s, $\\sqrt{3^2 + 4^2} = 5.0$ m/s, at 53° to the x-axis." },
          { text: "7.0 m/s", feedback: "Speed is the magnitude: $\\sqrt{v_x^2 + v_y^2}$, not $v_x + v_y$." },
          { text: "4.0 m/s", feedback: "That's only $v_y$. Include $v_x = 3.0$ m/s too." },
        ],
      },
      after: ["Its acceleration is $4.0\\,\\hat j$ m s⁻², constant. The $5.0\\,\\hat k$ part never changes, so it adds nothing to velocity."],
    },
    {
      type: "chat",
      messages: [
        "With **constant** acceleration, the vector equations look just like 1D: $\\vec v = \\vec v_0 + \\vec a t$ and $\\vec r = \\vec r_0 + \\vec v_0 t + \\frac{1}{2}\\vec a t^2$.",
        "In components, the x-equations involve only x-quantities and the y-equations only y-quantities. Motion in a plane is **two independent straight-line motions** happening together.",
      ],
    },
    {
      type: "trap",
      messages: ["From the same height, one coin is flicked horizontally off a table while another just drops off the edge at the same moment."],
      question: {
        kind: "mcq",
        id: "plane-motion.independent",
        question: "Which hits the floor first?",
        options: [
          { text: "Both together", correct: true, feedback: "Yes. Their vertical motions are identical: start at zero vertical velocity, accelerate at $g$. Horizontal speed doesn't change that." },
          { text: "The dropped coin", feedback: "The flicked coin travels farther, but its vertical motion is exactly the same. The times match." },
          { text: "The flicked coin", feedback: "Moving sideways doesn't make it fall faster. Vertical and horizontal motions are independent." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A particle starts from the origin at $t = 0$ with velocity $10\\hat j$ m s⁻¹ and moves with constant acceleration $(8\\hat i + 2\\hat j)$ m s⁻². When is its x-coordinate 16 m, and what is its y-coordinate then?",
      steps: [
        "Treat x and y separately. In x: $v_{0x} = 0$, $a_x = 8$, so $x = \\tfrac12 \\times 8\\,t^2 = 4t^2$.",
        "$4t^2 = 16$ gives $t = 2$ s.",
        "In y: $v_{0y} = 10$, $a_y = 2$, so $y = 10t + t^2$ $= 20 + 4$.",
      ],
      answer: "At $t = 2$ s, $y = 24$ m.",
    },
    {
      type: "explain-it",
      id: "plane-motion.explain-independent",
      prompt: "Why can motion in a plane with constant acceleration be treated as two separate one-dimensional motions?",
      modelAnswer:
        "When written in components, $\\vec r = \\vec r_0 + \\vec v_0 t + \\frac{1}{2}\\vec a t^2$ becomes $x = x_0 + v_{0x}t + \\frac{1}{2}a_x t^2$ and $y = y_0 + v_{0y}t + \\frac{1}{2}a_y t^2$. Each equation contains only quantities along its own axis, linked only by the common time $t$. So the x-motion and y-motion are independent straight-line motions with constant acceleration, happening at the same time.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "plane-motion.exam-direction",
          question: "What is the direction of the velocity of a particle at any point on its path?",
          modelAnswer: "Along the tangent to the path at that point, in the direction of motion.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "plane-motion.exam-ar-angle",
          question:
            "**Assertion (A):** In two-dimensional motion, the angle between velocity and acceleration can be anything from 0° to 180°.\n**Reason (R):** In one-dimensional motion, velocity and acceleration are always along the same line.",
          options: ar(1, [
            "R is true but doesn't explain A: it talks about 1D, while A is about 2D.",
            "Correct. Both are true, but R describes the 1D case and doesn't explain A.",
            "R is true: in 1D they're parallel or antiparallel.",
            "A is true: e.g. 90° in circular motion.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "plane-motion.exam-position",
          question:
            "$\\vec r$ $= 3.0t\\,\\hat i - 2.0t^2\\,\\hat j + 4.0\\,\\hat k$ m. Find $\\vec v$ and $\\vec a$, and the magnitude and direction of velocity at $t = 2.0$ s.",
          modelAnswer:
            "$\\vec v = 3.0\\hat i - 4.0t\\,\\hat j$ m/s; $\\vec a = -4.0\\hat j$ m s⁻².\nAt 2.0 s: $\\vec v = 3.0\\hat i - 8.0\\hat j$; $v = \\sqrt{9 + 64} \\approx 8.54$ m/s, at $\\tan^{-1}(8/3) \\approx 69.4°$ below the x-axis.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "plane-motion.exam-84",
          question:
            "A particle starts from the origin with velocity $5.0\\hat i$ m/s and constant acceleration $(3.0\\hat i + 2.0\\hat j)$ m s⁻². What is its speed when its x-coordinate is 84 m?",
          options: [
            { text: "About 26 m/s", correct: true, feedback: "Yes. $84 = 5t + 1.5t^2$ gives $t = 6$ s. Then $\\vec v = 23\\hat i + 12\\hat j$, so $v \\approx 26$ m/s." },
            { text: "23 m/s", feedback: "That's only $v_x$. Add $v_y = 2.0 \\times 6 = 12$ m/s." },
            { text: "35 m/s", feedback: "Don't add the components directly: $\\sqrt{23^2 + 12^2}$." },
            { text: "36 m/s", feedback: "That's the y-coordinate at $t = 6$ s, in metres." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Position vector", meaning: "The vector drawn from the origin to the position of the particle." },
        { term: "Instantaneous velocity", meaning: "The limit of average velocity as the time interval tends to zero, $\\vec v = d\\vec r/dt$; it is along the tangent to the path." },
        { term: "Instantaneous acceleration", meaning: "The rate of change of velocity, $\\vec a = d\\vec v/dt$." },
      ],
      formulas: [
        { tex: "\\vec v = \\frac{d\\vec r}{dt},\\quad \\vec a = \\frac{d\\vec v}{dt}", note: "Velocity and acceleration in a plane.", units: "m s⁻¹; m s⁻²" },
        { tex: "\\vec r = \\vec r_0 + \\vec v_0 t + \\tfrac{1}{2}\\vec a t^2", note: "Constant acceleration, vector form.", units: "m" },
      ],
      points: [
        "Velocity is always tangent to the path.",
        "x- and y-motions are independent, linked only by time.",
        "In 2D, the angle between $\\vec v$ and $\\vec a$ can be anything from 0° to 180°.",
      ],
      mistakes: [
        "Don't assume $\\vec v$ and $\\vec a$ point the same way in 2D.",
      ],
      examTips: [
        "Write separate x and y equations, then combine.",
        "Speed is $\\sqrt{v_x^2 + v_y^2}$, not $v_x + v_y$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "plane-motion.p-r-of-t",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The position of a particle is $\\vec r = 3t\\,\\hat i + 2t^2\\,\\hat j$ (in metres, $t$ in seconds). Find its velocity and acceleration at $t = 1$ s.",
      "modelAnswer": "Differentiating, the velocity is $\\vec v = 3\\hat i + 4t\\,\\hat j$; at $t = 1$ s it is $3\\hat i + 4\\hat j$, of magnitude 5 m s⁻¹.\nDifferentiating again, the acceleration is $\\vec a = 4\\hat j$ m s⁻², constant and along the y-axis."
    },
    {
      "id": "plane-motion.p-case-rt",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The position of a particle moving in a plane is $\\vec r = 2t\\,\\hat i + t^2\\,\\hat j$, in metres, with $t$ in seconds.",
      "parts": [
        {
          "kind": "mcq",
          "id": "plane-motion.p-case-rt-1",
          "question": "Its velocity at time $t$ is",
          "options": [
            {
              "text": "$2t\\,\\hat i + t^2\\hat j$",
              "feedback": "That's the position."
            },
            {
              "text": "$2\\hat i + 2t\\,\\hat j$",
              "correct": true,
              "feedback": "Differentiate each component."
            },
            {
              "text": "$2\\hat i + t\\,\\hat j$",
              "feedback": "The derivative of $t^2$ is $2t$."
            },
            {
              "text": "$2\\hat j$",
              "feedback": "That's the acceleration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "plane-motion.p-case-rt-2",
          "question": "Its acceleration is",
          "options": [
            {
              "text": "zero",
              "feedback": "The y-velocity changes."
            },
            {
              "text": "$2\\hat i$ m s⁻²",
              "feedback": "The x-velocity is constant."
            },
            {
              "text": "$2t\\,\\hat j$ m s⁻²",
              "feedback": "Differentiate $2t$ to get 2."
            },
            {
              "text": "$2\\hat j$ m s⁻², constant",
              "correct": true,
              "feedback": "Differentiate the velocity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "plane-motion.p-case-rt-3",
          "question": "Its speed at $t = 1$ s is about",
          "options": [
            {
              "text": "1 m s⁻¹",
              "feedback": "$|\\vec v| = 2\\sqrt2$."
            },
            {
              "text": "2 m s⁻¹",
              "feedback": "Include both components."
            },
            {
              "text": "2.83 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{2^2 + 2^2}$."
            },
            {
              "text": "4 m s⁻¹",
              "feedback": "Combine the components with Pythagoras."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "plane-motion.p-case-rt-4",
          "question": "The shape of its path is",
          "options": [
            {
              "text": "a circle",
              "feedback": "There is no circle equation here."
            },
            {
              "text": "a parabola, $y = x^2/4$",
              "correct": true,
              "feedback": "Eliminate $t = x/2$."
            },
            {
              "text": "a parabola, $y = x^2$",
              "feedback": "With $t = x/2$, $y = x^2/4$."
            },
            {
              "text": "a straight line",
              "feedback": "$y$ grows as $x^2$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
