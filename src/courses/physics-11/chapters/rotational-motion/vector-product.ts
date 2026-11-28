import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vectorProduct: Topic = {
  id: "vector-product",
  title: "The vector product",
  summary: "Turn a screw clockwise and it moves away from you. That direction rule is built into the cross product.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You tighten a screw lying flat on a table, turning it with a screwdriver. Your hand turns in the plane of the table."],
      question: {
        kind: "mcq",
        id: "vector-product.screw",
        question: "Which way does the screw move?",
        options: [
          { text: "Perpendicular to the plane you're turning in", correct: true, feedback: "Yes. Turning in one plane produces motion along a third direction, at right angles to it. That's the idea behind the vector product." },
          { text: "In the same direction your hand turns", feedback: "Your hand goes round in a plane, but the screw advances straight along its axis, perpendicular to that plane." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Some effects point in a direction that's in neither of the two vectors. A screw turned in the table's plane moves perpendicular to it. The cross product builds that perpendicular direction in.",
      ],
    },
    {
      type: "name-it",
      term: "Vector (cross) product",
      statement:
        "$\\vec a \\times \\vec b$ is a vector of magnitude $ab\\sin\\theta$, perpendicular to the plane of $\\vec a$ and $\\vec b$. Its direction follows the **right-hand screw rule**: curl from $\\vec a$ towards $\\vec b$; a right-handed screw advances along $\\vec a \\times \\vec b$.",
      formula: "|\\vec a \\times \\vec b| = ab\\sin\\theta",
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "vector-product.order",
        question: "How is $\\vec b \\times \\vec a$ related to $\\vec a \\times \\vec b$?",
        options: [
          { text: "$\\vec b \\times \\vec a = -\\vec a \\times \\vec b$", correct: true, feedback: "Yes. Same size, opposite direction: the cross product is **not** commutative." },
          { text: "They're equal, like the dot product", feedback: "Reversing the order reverses the curl, so the screw goes the other way: $\\vec b\\times\\vec a = -\\vec a\\times\\vec b$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Other properties: $\\vec a \\times \\vec a = 0$ (parallel vectors give zero); it's distributive; and it's unchanged by reflection, unlike ordinary vectors.",
        "Unit vectors: $\\hat i\\times\\hat j = \\hat k$, $\\hat j\\times\\hat k = \\hat i$, $\\hat k\\times\\hat i = \\hat j$; and $\\hat i\\times\\hat i = 0$.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "vector-product.unit",
        question: "What is $\\hat j \\times \\hat i$?",
        options: [
          { text: "$-\\hat k$", correct: true, feedback: "Yes. $\\hat i\\times\\hat j = \\hat k$, and reversing the order flips the sign." },
          { text: "$\\hat k$", feedback: "That's $\\hat i\\times\\hat j$. The order is reversed here." },
          { text: "0", feedback: "Only parallel vectors give zero. $\\hat i$ and $\\hat j$ are perpendicular." },
        ],
      },
      after: [
        "In components, $\\vec a\\times\\vec b$ is the determinant with rows $(\\hat i, \\hat j, \\hat k)$, $(a_x, a_y, a_z)$, $(b_x, b_y, b_z)$.",
      ],
    },
    {
      type: "worked",
      problem: "Find $\\vec a\\times\\vec b$ for $\\vec a = 3\\hat i - 4\\hat j + 5\\hat k$ and $\\vec b = -2\\hat i + \\hat j - 3\\hat k$.",
      steps: [
        "$x$-part: $a_yb_z - a_zb_y = (-4)(-3) - (5)(1) = 12 - 5 = 7$.",
        "$y$-part: $a_zb_x - a_xb_z = (5)(-2) - (3)(-3) = -10 + 9 = -1$.",
        "$z$-part: $a_xb_y - a_yb_x = (3)(1) - (-4)(-2) = 3 - 8 = -5$.",
      ],
      answer: "$\\vec a\\times\\vec b = 7\\hat i - \\hat j - 5\\hat k$.",
    },
    {
      type: "explain-it",
      id: "vector-product.explain-area",
      prompt: "Show that the magnitude of $\\vec a\\times\\vec b$ equals the area of the parallelogram formed by $\\vec a$ and $\\vec b$.",
      modelAnswer:
        "Draw $\\vec a$ and $\\vec b$ from a common point, at angle $\\theta$. The parallelogram has base $a$ and height $b\\sin\\theta$ (the perpendicular distance from the tip of $\\vec b$ to the line of $\\vec a$). Its area is base × height $= ab\\sin\\theta = |\\vec a\\times\\vec b|$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vector-product.exam-parallel",
          question: "What is the vector product of two parallel vectors?",
          modelAnswer: "Zero (the null vector), since $\\sin 0° = 0$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vector-product.exam-ar-commute",
          question:
            "**Assertion (A):** $\\vec a\\times\\vec b \\ne \\vec b\\times\\vec a$ in general.\n**Reason (R):** Reversing the order reverses the sense of rotation, so the direction of the product reverses.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vector-product.exam-compute",
          question: "Find $\\vec a\\cdot\\vec b$ and $\\vec a\\times\\vec b$ for $\\vec a = 3\\hat i - 4\\hat j + 5\\hat k$ and $\\vec b = -2\\hat i + \\hat j - 3\\hat k$.",
          modelAnswer:
            "$\\vec a\\cdot\\vec b = -6 - 4 - 15 = -25$.\n$\\vec a\\times\\vec b$ $= \\hat i(12 - 5) - \\hat j(-9 + 10) + \\hat k(3 - 8)$ $= 7\\hat i - \\hat j - 5\\hat k$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vector-product.exam-angle",
          question: "If $|\\vec a\\times\\vec b| = \\sqrt 3\\,(\\vec a\\cdot\\vec b)$, what is the angle between $\\vec a$ and $\\vec b$?",
          options: [
            { text: "60°", correct: true, feedback: "Yes. $ab\\sin\\theta = \\sqrt 3\\,ab\\cos\\theta$ gives $\\tan\\theta = \\sqrt 3$." },
            { text: "30°", feedback: "$\\tan 30° = 1/\\sqrt 3$. You need $\\tan\\theta = \\sqrt 3$." },
            { text: "45°", feedback: "At 45°, the two products are equal." },
            { text: "90°", feedback: "At 90° the dot product is zero, so the equation would need $\\sin\\theta = 0$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Vector (cross) product", meaning: "$\\vec A\\times\\vec B$ is a vector of magnitude $AB\\sin\\theta$, perpendicular to the plane of $\\vec A$ and $\\vec B$, with direction given by the right-hand rule." },
        { term: "Right-hand rule", meaning: "Curl the fingers of the right hand from the first vector towards the second through the smaller angle; the thumb points along the cross product." },
      ],
      formulas: [
        { tex: "|\\vec A\\times\\vec B| = AB\\sin\\theta", note: "Magnitude; direction by the right-hand rule." },
        { tex: "\\vec A\\times\\vec B = \\begin{vmatrix}\\hat i & \\hat j & \\hat k\\\\ A_x & A_y & A_z\\\\ B_x & B_y & B_z\\end{vmatrix}", note: "In components." },
      ],
      points: [
        "$\\vec A\\times\\vec B = -\\vec B\\times\\vec A$ (not commutative).",
        "$\\hat i\\times\\hat j = \\hat k$, $\\hat j\\times\\hat k = \\hat i$, $\\hat k\\times\\hat i = \\hat j$; $\\hat i\\times\\hat i = 0$.",
        "Parallel vectors give zero cross product.",
        "Magnitude = area of the parallelogram formed by the two vectors.",
      ],
      mistakes: [
        "Don't swap the order: $\\vec A\\times\\vec B = -\\vec B\\times\\vec A$.",
        "Don't forget the minus sign on the $\\hat j$ term of the determinant.",
        "Don't confuse $\\sin\\theta$ (cross) with $\\cos\\theta$ (dot).",
      ],
      examTips: [
        "Expand the determinant carefully, watch the minus on the $\\hat j$ term.",
        "Torque and angular momentum are cross products.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vector-product.p-i-cross-j",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "$\\hat i \\times \\hat j$ equals",
      "options": [
        {
          "text": "1",
          "feedback": "A cross product is a vector, not a number."
        },
        {
          "text": "$-\\hat k$",
          "feedback": "That is $\\hat j \\times \\hat i$; the order matters."
        },
        {
          "text": "$\\hat k$",
          "correct": true,
          "feedback": "By the right-hand rule."
        },
        {
          "text": "0",
          "feedback": "The cross product of perpendicular unit vectors has magnitude 1."
        }
      ]
    },
    {
      "id": "vector-product.p-cross-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find $\\vec A \\times \\vec B$ for $\\vec A = 2\\hat i + 3\\hat j$ and $\\vec B = \\hat i - \\hat j$, and give its magnitude and direction.",
      "modelAnswer": "Only the $\\hat k$ term survives: $\\vec A \\times \\vec B = (A_xB_y - A_yB_x)\\hat k = (2 \\times (-1) - 3 \\times 1)\\hat k = -5\\hat k$.\nIts magnitude is 5, and it points along the negative z-axis, perpendicular to both $\\vec A$ and $\\vec B$."
    },
    {
      "id": "vector-product.p-area",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the area of the parallelogram and of the triangle formed by $\\vec A = \\hat i + 2\\hat j$ and $\\vec B = 3\\hat i + \\hat j$.",
      "modelAnswer": "The area of the parallelogram with sides $\\vec A$ and $\\vec B$ equals the magnitude of $\\vec A \\times \\vec B$.\nHere $\\vec A \\times \\vec B = (1 \\times 1 - 2 \\times 3)\\hat k = -5\\hat k$, so the area of the parallelogram is 5 square units.\nThe triangle is half the parallelogram, so its area is 2.5 square units."
    },
    {
      "id": "vector-product.p-ar-anticommute",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\vec A \\times \\vec B = -\\vec B \\times \\vec A$.\n**Reason (R):** The cross product of two vectors is a scalar.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: it's a vector."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but the cross product is a vector."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "vector-product.p-case-cross",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The torque of a force about the origin is $\\vec\\tau = \\vec r \\times \\vec F$. Here a force $\\vec F = 2\\hat i + 3\\hat j$ N acts at the point $\\vec r = 4\\hat i + \\hat j$ m.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vector-product.p-case-cross-1",
          "question": "The torque about the origin is",
          "options": [
            {
              "text": "$11$ N m",
              "feedback": "That's a dot product; torque is a vector."
            },
            {
              "text": "$14\\hat k$ N m",
              "feedback": "Subtract $r_yF_x$."
            },
            {
              "text": "$-10\\hat k$ N m",
              "feedback": "Compute $r_xF_y - r_yF_x = 12 - 2$."
            },
            {
              "text": "$10\\hat k$ N m",
              "correct": true,
              "feedback": "$(4 \\times 3 - 1 \\times 2)\\hat k$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-product.p-case-cross-2",
          "question": "The torque points",
          "options": [
            {
              "text": "along $\\vec F$",
              "feedback": "It's perpendicular to both."
            },
            {
              "text": "along the +z axis",
              "correct": true,
              "feedback": "Positive $\\hat k$."
            },
            {
              "text": "along the −z axis",
              "feedback": "The $\\hat k$ component is positive."
            },
            {
              "text": "along $\\vec r$",
              "feedback": "It's perpendicular to both."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-product.p-case-cross-3",
          "question": "$\\vec r \\cdot \\vec\\tau$ equals",
          "options": [
            {
              "text": "cannot be found",
              "feedback": "It is zero."
            },
            {
              "text": "10",
              "feedback": "$\\vec r$ has no z-component."
            },
            {
              "text": "40",
              "feedback": "They are perpendicular."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "The torque is perpendicular to $\\vec r$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vector-product.p-case-cross-4",
          "question": "A force parallel to $\\vec r$ at the same point gives a torque of",
          "options": [
            {
              "text": "$-10\\hat k$ N m",
              "feedback": "It's zero."
            },
            {
              "text": "the largest value",
              "feedback": "That's for a perpendicular force."
            },
            {
              "text": "$10\\hat k$ N m",
              "feedback": "Parallel vectors have zero cross product."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "$\\sin 0^\\circ = 0$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
