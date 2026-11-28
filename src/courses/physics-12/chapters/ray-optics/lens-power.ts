import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lensPower: Topic = {
  id: "lens-power",
  title: "Power of a lens and lens combinations",
  summary: "Spectacle prescriptions say +2.5 or −1.0, not focal lengths. Power is just 1/f, and powers in contact simply add.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Your grandmother's reading glasses say +2.5 D. Your cousin's say −1.0 D."],
      question: {
        kind: "mcq",
        id: "lens-power.prescription",
        question: "What do these numbers mean?",
        options: [
          {
            text: "The lens power: + for converging (convex), − for diverging (concave)",
            correct: true,
            feedback: "Yes. +2.5 D is a convex lens of focal length 1/2.5 = 0.4 m; −1.0 D is a concave lens of focal length −1 m.",
          },
          { text: "How thick the lenses are, in millimetres", feedback: "D stands for dioptre, the unit of lens power." },
          { text: "How far the person can see, in metres", feedback: "They give lens power: P = 1/f, with f in metres." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Power of a lens",
      statement:
        "The power $P$ of a lens is the reciprocal of its focal length **in metres**. It measures how strongly the lens converges or diverges light. The SI unit is the **dioptre** (D) = m⁻¹. Converging lenses have positive power, diverging lenses negative.",
      formula: "P = \\frac{1}{f}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lens-power.convert",
        question: "A concave lens has a focal length of 25 cm. Its power is:",
        options: [
          { text: "−4 D", correct: true, feedback: "Yes. $f = -0.25$ m, so $P = -4$ D." },
          { text: "−0.04 D", feedback: "Use metres: 25 cm = 0.25 m, so $P = 1/(-0.25)$." },
          { text: "+4 D", feedback: "A concave lens diverges: its power is negative." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now put two thin lenses A and B in contact. Lens A alone would form an image I₁; that image acts as the object for lens B, which forms the final image I.",
      ],
    },
    {
      type: "derivation",
      title: "Two thin lenses in contact",
      steps: [
        "Lens A (focal length $f_1$) forms image I₁ of object O at distance $v_1$: $\\frac{1}{v_1} - \\frac{1}{u} = \\frac{1}{f_1}$.",
        "The lenses are thin and in contact, so I₁ is at distance $v_1$ from lens B as well, and acts as its object. Lens B (focal length $f_2$) forms the final image at $v$: $\\frac{1}{v} - \\frac{1}{v_1} = \\frac{1}{f_2}$.",
        "Add: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f_1} + \\frac{1}{f_2}$.",
        "The pair acts as one lens of focal length $f$ with $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, so $\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$, i.e. $P = P_1 + P_2$.",
        "Magnifications multiply: $m = m_1 m_2$, since the first image is the second lens's object.",
      ],
      result: "\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}, \\quad P = P_1 + P_2, \\quad m = m_1 m_2",
    },
    {
      type: "trap",
      messages: ["A convex lens of focal length 20 cm is placed in contact with a concave lens of focal length 20 cm."],
      question: {
        kind: "mcq",
        id: "lens-power.cancel",
        question: "What is the combination?",
        options: [
          { text: "A plane sheet of glass: power 0, infinite focal length", correct: true, feedback: "Yes. $P = +5 - 5 = 0$ D. Parallel light passes straight through." },
          { text: "A convex lens of focal length 40 cm", feedback: "Add the powers, not the focal lengths: +5 D + (−5 D) = 0." },
          { text: "A convex lens of focal length 10 cm", feedback: "The concave lens has negative power: they cancel." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Lenses of power +4 D and −1.5 D are placed in contact. Find the power and focal length of the combination, and say whether it converges or diverges.",
      steps: [
        "$P = P_1 + P_2 = 4 - 1.5 = +2.5$ D.",
        "$f = \\frac{1}{P} = \\frac{1}{2.5} = 0.40$ m.",
      ],
      answer: "+2.5 D, focal length 40 cm: a converging combination.",
    },
    {
      type: "explain-it",
      id: "lens-power.explain-combo",
      prompt: "Why are combinations of lenses used in cameras and microscopes instead of a single lens?",
      modelAnswer:
        "Combining lenses in contact lets designers get the exact power needed by adding the powers of individual lenses, and gives greater magnification (the magnifications of successive lenses multiply). Combinations of lenses of different glasses and powers can also reduce defects of single lenses, such as blurring and colour fringes, so the final image is sharper.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lens-power.exam-dioptre",
          question: "Define one dioptre.",
          modelAnswer: "One dioptre is the power of a lens whose focal length is 1 metre (1 D = 1 m⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lens-power.exam-ar-add",
          question:
            "**Assertion (A):** The power of a combination of thin lenses in contact is the sum of their individual powers.\n**Reason (R):** The image formed by the first lens acts as the object for the second.",
          options: ar(0, [
            "Correct. Following the image through both lenses gives $1/f = 1/f_1 + 1/f_2$.",
            "R is the basis of the derivation of A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "lens-power.exam-derive",
          question: "Derive the expression for the effective focal length of two thin lenses in contact.",
          modelAnswer:
            "Lens A alone forms image I₁ of the object: 1/v₁ − 1/u = 1/f₁.\nI₁ acts as the object for lens B, which forms the final image: 1/v − 1/v₁ = 1/f₂.\nAdding gives 1/v − 1/u = 1/f₁ + 1/f₂; comparing with 1/v − 1/u = 1/f gives 1/f = 1/f₁ + 1/f₂.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lens-power.exam-three",
          question: "Three thin lenses of focal lengths +20 cm, +50 cm and −25 cm are in contact. The focal length of the combination is:",
          options: [
            { text: "+33.3 cm", correct: true, feedback: "Yes. P = 5 + 2 − 4 = +3 D, so f = 1/3 m ≈ 33.3 cm." },
            { text: "+45 cm", feedback: "Don't add focal lengths. Add powers: 5 + 2 − 4 = 3 D." },
            { text: "+9.1 cm", feedback: "That ignores the minus sign of the concave lens." },
            { text: "−33.3 cm", feedback: "The total power +3 D is positive: converging." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Power of a lens", meaning: "The reciprocal of the focal length in metres; a measure of its converging or diverging ability. Unit: dioptre (D)." }],
      formulas: [
        { tex: "P = \\frac{1}{f}", note: "f in metres.", units: "D (m⁻¹)" },
        { tex: "\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\dots", note: "Thin lenses in contact; $P = P_1 + P_2 + \\dots$" },
        { tex: "m = m_1 m_2 m_3 \\dots", note: "Combined magnification." },
      ],
      points: ["Convex: P > 0; concave: P < 0.", "Equal and opposite powers in contact act as a plane sheet of glass."],
      mistakes: ["Don't use focal length in cm in P = 1/f.", "Don't add focal lengths."],
      examTips: ["Convert to dioptres, add, then convert back if f is asked."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lens-power.p-power-50",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The power of a convex lens of focal length 50 cm is",
      "options": [
        {
          "text": "+50 D",
          "feedback": "P = 1/f with f in metres."
        },
        {
          "text": "−2 D",
          "feedback": "A convex lens has positive power."
        },
        {
          "text": "+2 D",
          "correct": true,
          "feedback": "P = 1/0.5 m."
        },
        {
          "text": "+0.02 D",
          "feedback": "Use metres: 50 cm = 0.5 m."
        }
      ]
    },
    {
      "id": "lens-power.p-combo",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Lenses of power +3 D and −1 D are placed in contact. Find the power and focal length of the combination.",
      "modelAnswer": "The powers add: P = +3 − 1 = +2 D.\nSo f = 1/P = 1/2 m = 50 cm, a converging combination."
    },
    {
      "id": "lens-power.p-ar-dioptre",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The power of a convex lens is positive.\n**Reason (R):** The dioptre is the SI unit of power of a lens.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the unit doesn't explain the sign (convex lenses converge, f > 0)."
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
      "id": "lens-power.p-derive-combo",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Derive the expression for the effective focal length of two thin lenses in contact.",
      "modelAnswer": "The first lens alone forms an image I₁ of the object at v₁: 1/v₁ − 1/u = 1/f₁.\nI₁ acts as the object for the second lens, which forms the final image at v: 1/v − 1/v₁ = 1/f₂.\nAdding gives 1/v − 1/u = 1/f₁ + 1/f₂, so the combination has 1/f = 1/f₁ + 1/f₂ (P = P₁ + P₂)."
    },
    {
      "id": "lens-power.p-case-optician",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An optician has three thin lenses: A (+2.5 D), B (−1.5 D) and C (focal length +20 cm). She places some of them in contact to make the lens a customer needs.",
      "parts": [
        {
          "kind": "mcq",
          "id": "lens-power.p-case-optician-1",
          "question": "The power of lens C is",
          "options": [
            {
              "text": "+0.05 D",
              "feedback": "Use metres."
            },
            {
              "text": "+20 D",
              "feedback": "P = 1/f in metres."
            },
            {
              "text": "−5 D",
              "feedback": "C converges."
            },
            {
              "text": "+5 D",
              "correct": true,
              "feedback": "1/0.20 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lens-power.p-case-optician-2",
          "question": "A and B in contact have a focal length of",
          "options": [
            {
              "text": "+0.25 m",
              "feedback": "Add the powers: 2.5 − 1.5."
            },
            {
              "text": "+4.0 m",
              "feedback": "f = 1/1."
            },
            {
              "text": "−1.0 m",
              "feedback": "The total power is positive."
            },
            {
              "text": "+1.0 m",
              "correct": true,
              "feedback": "P = +1 D."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lens-power.p-case-optician-3",
          "question": "All three in contact have a power of",
          "options": [
            {
              "text": "+9 D",
              "feedback": "B is negative."
            },
            {
              "text": "+4 D",
              "feedback": "Include C (+5 D)."
            },
            {
              "text": "+1 D",
              "feedback": "Include C."
            },
            {
              "text": "+6 D",
              "correct": true,
              "feedback": "2.5 − 1.5 + 5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lens-power.p-case-optician-4",
          "question": "For a customer needing −1.5 D, she should use",
          "options": [
            {
              "text": "C alone",
              "feedback": "That's +5 D."
            },
            {
              "text": "A and B together",
              "feedback": "That's +1 D."
            },
            {
              "text": "lens B alone",
              "correct": true,
              "feedback": "It's exactly −1.5 D."
            },
            {
              "text": "lens A alone",
              "feedback": "That's +2.5 D."
            }
          ]
        }
      ]
    },
    {
      "id": "lens-power.p-diverging-combo",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A convex lens of focal length 30 cm is placed in contact with a concave lens of focal length 20 cm. Find the power and focal length of the combination and its nature.",
      "modelAnswer": "The powers are +1/0.30 ≈ +3.33 D and −1/0.20 = −5 D.\nThe combined power is P = 3.33 − 5 ≈ −1.67 D.\nSo f = 1/P = −0.60 m = −60 cm: the combination is diverging."
    },
    {
      "id": "lens-power.p-lens-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the formula for the focal length of two thin lenses in contact and show that their magnifications multiply. Three lenses of focal lengths +20 cm, +40 cm and −25 cm are placed in contact: find the power and focal length of the combination.",
      "modelAnswer": "Lens 1 forms an image I₁ of the object at v₁ with 1/v₁ − 1/u = 1/f₁; I₁ is the object for lens 2, which forms the final image at v with 1/v − 1/v₁ = 1/f₂.\nAdding gives 1/v − 1/u = 1/f₁ + 1/f₂, so 1/f = 1/f₁ + 1/f₂ and P = P₁ + P₂.\nThe total magnification is m = v/u = (v₁/u)(v/v₁) = m₁m₂, so magnifications multiply.\nFor the three lenses, P = 1/0.2 + 1/0.4 − 1/0.25 = 5 + 2.5 − 4 = +3.5 D.\nSo f = 1/3.5 m ≈ 28.6 cm, a converging combination."
    },
  ],
  // practice-bank:end
};
