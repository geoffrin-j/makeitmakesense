import type { Topic } from "../../schema";
import { ar } from "../shared";

export const scalarProduct: Topic = {
  id: "scalar-product",
  title: "The scalar product",
  summary: "Multiply two vectors and get a plain number. It measures how much one vector points along the other.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You pull a sledge with a rope. The rope can be level with the ground, tilted up, or pointing straight up."],
      question: {
        kind: "mcq",
        id: "scalar-product.rope",
        question: "When does your pull help the most to move the sledge forward?",
        options: [
          { text: "When the rope is level, along the motion", correct: true, feedback: "Yes. Only the part of the force along the motion helps. Pulling straight up doesn't move it forward at all." },
          { text: "When the rope points straight up", feedback: "Then none of your pull is along the ground. It only lifts." },
          { text: "It doesn't matter, same force", feedback: "Same size of force, but only its component along the motion moves the sledge forward." },
        ],
      },
      after: ["We need a way to multiply two vectors that captures \"how much they point the same way\". That's the scalar (dot) product."],
    },
    {
      type: "name-it",
      term: "Scalar (dot) product",
      statement:
        "$\\vec A \\cdot \\vec B = AB\\cos\\theta$, where $\\theta$ is the angle between them. The result is a scalar: $A$ times the component of $\\vec B$ along $\\vec A$ (or the other way round). In components:",
      formula: "\\vec A \\cdot \\vec B = A_x B_x + A_y B_y + A_z B_z",
    },
    {
      type: "chat",
      messages: [
        "It's commutative ($\\vec A\\cdot\\vec B = \\vec B\\cdot\\vec A$) and distributive. For unit vectors: $\\hat i\\cdot\\hat i = \\hat j\\cdot\\hat j = \\hat k\\cdot\\hat k = 1$, and $\\hat i\\cdot\\hat j = \\hat j\\cdot\\hat k = \\hat k\\cdot\\hat i = 0$. And $\\vec A\\cdot\\vec A = A^2$. So the dot product also gives lengths.",
      ],
    },
    {
      type: "trap",
      messages: ["Two non-zero vectors have $\\vec A \\cdot \\vec B = 0$."],
      question: {
        kind: "mcq",
        id: "scalar-product.zero",
        question: "What can you conclude?",
        options: [
          { text: "They are perpendicular", correct: true, feedback: "Yes. $AB\\cos\\theta = 0$ with $A, B \\ne 0$ means $\\cos\\theta = 0$: $\\theta = 90°$." },
          { text: "One of them must be zero", feedback: "We said both are non-zero. Then $\\cos\\theta$ must be zero." },
          { text: "They are parallel", feedback: "Parallel vectors give the largest dot product, $AB$, not zero." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["$\\vec F = 3\\hat i + 4\\hat j - 5\\hat k$ and $\\vec d = 5\\hat i + 4\\hat j + 3\\hat k$."],
      question: {
        kind: "mcq",
        id: "scalar-product.angle",
        question: "What is $\\cos\\theta$ between them?",
        options: [
          { text: "0.32", correct: true, feedback: "Yes. $\\vec F\\cdot\\vec d = 15 + 16 - 15 = 16$; $F = d = \\sqrt{50}$. $\\cos\\theta = 16/50 = 0.32$, so $\\theta \\approx 71°$." },
          { text: "0.92", feedback: "Watch the sign: the z-terms give $(-5)(3) = -15$." },
          { text: "16", feedback: "That's $\\vec F\\cdot\\vec d$. Divide by $F d = 50$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A force $\\vec F = (3\\hat i + 4\\hat j)$ N moves a body through $\\vec d = (2\\hat i - \\hat j + 5\\hat k)$ m. Find the work done.",
      steps: [
        "$W = \\vec F\\cdot\\vec d = F_xd_x + F_yd_y + F_zd_z$.",
        "$= 3 \\times 2 + 4 \\times (-1) + 0 \\times 5$ $= 6 - 4 + 0$.",
        "The 5 m along $\\hat k$ contributes nothing: the force has no component that way.",
      ],
      answer: "2 J.",
    },
    {
      type: "explain-it",
      id: "scalar-product.explain-projection",
      prompt: "Explain the geometric meaning of $\\vec A\\cdot\\vec B$ in terms of projection.",
      modelAnswer:
        "$\\vec A\\cdot\\vec B = AB\\cos\\theta = A(B\\cos\\theta)$. $B\\cos\\theta$ is the projection (component) of $\\vec B$ along $\\vec A$. So the dot product is the magnitude of $\\vec A$ times the projection of $\\vec B$ on $\\vec A$, or equally $B$ times the projection of $\\vec A$ on $\\vec B$. It's largest when they're parallel, zero when perpendicular, and negative when the angle is more than 90°.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "scalar-product.exam-unit",
          question: "Write the values of $\\hat i\\cdot\\hat i$ and $\\hat i\\cdot\\hat j$.",
          modelAnswer: "$\\hat i\\cdot\\hat i = 1$; $\\hat i\\cdot\\hat j = 0$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "scalar-product.exam-ar-commute",
          question:
            "**Assertion (A):** $\\vec A\\cdot\\vec B = \\vec B\\cdot\\vec A$.\n**Reason (R):** The scalar product is the product of the magnitudes and the cosine of the angle between them, which is the same either way.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "scalar-product.exam-projection",
          question: "Find the projection of $\\vec F = 3\\hat i + 4\\hat j - 5\\hat k$ on $\\vec d = 5\\hat i + 4\\hat j + 3\\hat k$.",
          modelAnswer: "Projection $= \\vec F\\cdot\\vec d / d = 16/\\sqrt{50} \\approx 2.26$ units.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "scalar-product.exam-perp",
          question: "For what value of $a$ are $2\\hat i + a\\hat j + \\hat k$ and $4\\hat i - 2\\hat j - 2\\hat k$ perpendicular?",
          options: [
            { text: "3", correct: true, feedback: "Yes. $8 - 2a - 2 = 0$ gives $a = 3$." },
            { text: "−3", feedback: "$8 - 2a - 2 = 0$ means $2a = 6$." },
            { text: "5", feedback: "Don't forget the z-term: $(1)(-2) = -2$." },
            { text: "4", feedback: "Set the dot product $8 - 2a - 2$ to zero." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Scalar (dot) product", meaning: "The product of the magnitudes of two vectors and the cosine of the angle between them: $\\vec A\\cdot\\vec B = AB\\cos\\theta$; the result is a scalar." },
      ],
      formulas: [
        { tex: "\\vec A\\cdot\\vec B = AB\\cos\\theta", note: "Scalar (dot) product." },
        { tex: "\\vec A\\cdot\\vec B = A_xB_x + A_yB_y + A_zB_z", note: "In components." },
      ],
      points: [
        "$\\hat i\\cdot\\hat i = 1$, $\\hat i\\cdot\\hat j = 0$.",
        "Commutative and distributive.",
        "Zero dot product ⇒ perpendicular vectors (if neither is zero).",
        "Angle between vectors: $\\cos\\theta = \\vec A\\cdot\\vec B/(AB)$.",
      ],
      mistakes: [
        "Don't write a dot product as a vector; it's a scalar.",
        "Don't forget $\\hat i\\cdot\\hat j = 0$ when expanding.",
      ],
      examTips: [
        "Use components when vectors are given in $\\hat i, \\hat j, \\hat k$ form.",
        "Component of $\\vec A$ along $\\vec B$ is $\\vec A\\cdot\\hat B$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "scalar-product.p-i-dot-j",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "$\\hat i \\cdot \\hat j$ equals",
      "options": [
        {
          "text": "$\\hat k$",
          "feedback": "That is $\\hat i \\times \\hat j$; a dot product is a number."
        },
        {
          "text": "0",
          "correct": true,
          "feedback": "They are perpendicular."
        },
        {
          "text": "1",
          "feedback": "$\\hat i \\cdot \\hat i = 1$, but $\\hat i \\cdot \\hat j = 0$."
        },
        {
          "text": "−1",
          "feedback": "They are perpendicular, so the dot product is 0."
        }
      ]
    },
    {
      "id": "scalar-product.p-angle-ij",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The angle between $\\vec A = \\hat i + \\hat j$ and $\\vec B = \\hat i - \\hat j$ is",
      "options": [
        {
          "text": "90°",
          "correct": true,
          "feedback": "$\\vec A \\cdot \\vec B = 1 - 1 = 0$, so they are perpendicular."
        },
        {
          "text": "180°",
          "feedback": "Antiparallel vectors would have a negative dot product."
        },
        {
          "text": "0°",
          "feedback": "Parallel vectors would have a positive dot product equal to $AB$."
        },
        {
          "text": "45°",
          "feedback": "Work out the dot product first: it is zero."
        }
      ]
    },
    {
      "id": "scalar-product.p-two-vectors",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the angle between $\\vec A = 2\\hat i + 3\\hat j - \\hat k$ and $\\vec B = \\hat i - \\hat j + 2\\hat k$.",
      "modelAnswer": "The dot product is $\\vec A \\cdot \\vec B = 2 - 3 - 2 = -3$, and the magnitudes are $A = \\sqrt{14}$ and $B = \\sqrt 6$.\nSo $\\cos\\theta = -3/\\sqrt{84} \\approx -0.327$, which gives an angle of about 109°."
    },
    {
      "id": "scalar-product.p-components",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show that $\\vec A \\cdot \\vec B = A_xB_x + A_yB_y + A_zB_z$.",
      "modelAnswer": "Write both vectors in components: $\\vec A = A_x\\hat i + A_y\\hat j + A_z\\hat k$ and $\\vec B = B_x\\hat i + B_y\\hat j + B_z\\hat k$, and multiply out.\nThe dot products of the unit vectors are $\\hat i\\cdot\\hat i = \\hat j\\cdot\\hat j = \\hat k\\cdot\\hat k = 1$, while products of different unit vectors are zero.\nSo only the matching terms survive, giving $\\vec A \\cdot \\vec B = A_xB_x + A_yB_y + A_zB_z$."
    },
    {
      "id": "scalar-product.p-work-dot",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A force $\\vec F = 3\\hat i + 4\\hat j$ N moves a particle from the point (1, 2) m to (4, 6) m. Find (a) the displacement, (b) the work done, (c) the angle between force and displacement. (d) Give a force that would do no work for this displacement.",
      "modelAnswer": "(a) The displacement is the change in position: $\\vec s = (4 - 1)\\hat i + (6 - 2)\\hat j = 3\\hat i + 4\\hat j$ m.\n(b) The work done is the dot product, $W = \\vec F \\cdot \\vec s = 3 \\times 3 + 4 \\times 4 = 25$ J.\n(c) Both vectors have magnitude 5, so $\\cos\\theta = 25/(5 \\times 5) = 1$.\nSo the angle is zero: the force acts along the displacement.\n(d) A force perpendicular to the displacement, such as $4\\hat i - 3\\hat j$ N, would do no work."
    },
    {
      "id": "scalar-product.p-ar-commute",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\vec A \\cdot \\vec B = \\vec B \\cdot \\vec A$.\n**Reason (R):** The dot product of two vectors is a scalar.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Being a scalar doesn't explain the order not mattering; $AB\\cos\\theta$ is symmetric."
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
  ],
  // practice-bank:end
};
