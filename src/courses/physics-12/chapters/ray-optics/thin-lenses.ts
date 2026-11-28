import type { Topic } from "../../schema";
import { ar } from "../shared";

export const thinLenses: Topic = {
  id: "thin-lenses",
  title: "Thin lenses: the lens maker's formula",
  summary: "Two curved surfaces make a lens. Combine their effects and you get the lens maker's formula and the thin lens formula.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["An optician grinds a lens. She can choose the glass and how strongly to curve each face."],
      question: {
        kind: "mcq",
        id: "thin-lenses.design",
        question: "To make a convex lens with a shorter focal length from the same glass, she should:",
        options: [
          {
            text: "Curve the faces more strongly (smaller radii)",
            correct: true,
            feedback: "Yes. More curvature bends light more, focusing it closer. The lens maker's formula makes this exact.",
          },
          { text: "Make the faces flatter", feedback: "Flatter faces bend light less: a longer focal length." },
          { text: "Make the lens thicker without changing the curves", feedback: "For thin lenses, the focal length depends on the radii and the glass, not the thickness." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Treat a thin lens as two refracting surfaces back to back. The first surface (radius $R_1$) forms an image of the object; that image acts as the object for the second surface (radius $R_2$).",
        "Adding the two refraction equations eliminates the intermediate image, leaving a relation between the final image, the object and the lens's shape.",
      ],
    },
    {
      type: "derivation",
      title: "Lens maker's formula and the thin lens formula",
      steps: [
        "A thin lens of refractive index $n_2$ sits in a medium of index $n_1$. A point object O on the axis has its image I₁ formed by the first surface (radius $R_1$): $\\frac{n_2}{v_1} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R_1}$.",
        "I₁ acts as the object for the second surface (radius $R_2$); the lens is thin, so the distance is still $v_1$. Light goes from $n_2$ to $n_1$, giving the final image at $v$: $\\frac{n_1}{v} - \\frac{n_2}{v_1} = \\frac{n_1 - n_2}{R_2}$.",
        "Add the two equations: $\\frac{n_1}{v} - \\frac{n_1}{u} = (n_2 - n_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
        "For an object at infinity, $v = f$: $\\frac{n_1}{f} = (n_2 - n_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. Dividing by $n_1$, with $n_{21} = n_2/n_1$: $\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. This is the **lens maker's formula**.",
        "Comparing the two results: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$. This is the **thin lens formula**.",
      ],
      result: "\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}",
    },
    {
      type: "name-it",
      term: "Thin lens formula and magnification",
      statement:
        "With the Cartesian convention (distances from the optical centre), a convex (converging) lens has $f > 0$ and a concave (diverging) lens $f < 0$. The magnification of a lens has **no minus sign**:",
      formula: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = \\frac{v}{u}",
    },
    {
      type: "visual",
      visual: "lens-rays",
      caption: "Move the object closer to a convex lens and watch the image change from real and inverted to virtual and magnified. Try the concave lens too.",
    },
    {
      type: "predict",
      messages: ["A double convex lens has both radii 20 cm and is made of glass with n = 1.5. So $R_1 = +20$ cm and $R_2 = -20$ cm."],
      question: {
        kind: "mcq",
        id: "thin-lenses.biconvex",
        question: "What is its focal length?",
        options: [
          { text: "20 cm", correct: true, feedback: "Yes. $\\frac{1}{f} = 0.5\\left(\\frac{1}{20} + \\frac{1}{20}\\right) = \\frac{1}{20}$." },
          { text: "40 cm", feedback: "Don't forget both surfaces: $\\frac{1}{20} - \\frac{1}{-20} = \\frac{2}{20}$." },
          { text: "10 cm", feedback: "Multiply by $(n - 1) = 0.5$: $\\frac{1}{f} = 0.5 \\times \\frac{2}{20}$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["That same glass lens (n = 1.5) is dipped into a liquid that also has refractive index 1.5."],
      question: {
        kind: "mcq",
        id: "thin-lenses.immersed",
        question: "What happens to its focal length?",
        options: [
          { text: "It becomes infinite: the lens stops bending light", correct: true, feedback: "Yes. $n_{21} = 1.5/1.5 = 1$, so $(n_{21} - 1) = 0$. The lens becomes invisible to light passing through it." },
          { text: "It stays 20 cm", feedback: "The formula uses $n_{21}$, the lens relative to its surroundings, which is now 1." },
          { text: "It halves", feedback: "$n_{21} - 1 = 0$: no bending at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An object is 15 cm from a convex lens of focal length 10 cm. Find the position, nature and magnification of the image.",
      steps: [
        "Signs: $u = -15$ cm, $f = +10$ cm.",
        "$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30}$, so $v = +30$ cm.",
        "$m = \\frac{v}{u} = \\frac{30}{-15} = -2$.",
      ],
      answer: "30 cm on the other side of the lens; real, inverted and twice the size.",
    },
    {
      type: "explain-it",
      id: "thin-lenses.explain-water",
      prompt: "A convex glass lens (n = 1.5) is placed in water (n = 1.33). How does its focal length change, and why?",
      modelAnswer:
        "By the lens maker's formula, 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂), where n₂₁ is the refractive index of the glass relative to the surrounding medium. In air n₂₁ − 1 = 0.5, but in water n₂₁ = 1.5/1.33 ≈ 1.13, so n₂₁ − 1 ≈ 0.13. The bending is much weaker, so the focal length becomes about four times longer (0.5/0.13 ≈ 3.9). The lens is still converging.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "thin-lenses.exam-m",
          question: "A convex lens forms an image with magnification +3. Is the image real or virtual?",
          modelAnswer: "Virtual (and erect, magnified): for a lens, positive m means the image is on the same side as the object.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "thin-lenses.exam-ar-medium",
          question:
            "**Assertion (A):** The focal length of a convex glass lens increases when it is immersed in water.\n**Reason (R):** The refractive index of glass relative to water is less than its refractive index relative to air.",
          options: ar(0, [
            "Correct. Smaller $n_{21} - 1$ means weaker bending and a longer focal length.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "thin-lenses.exam-concave",
          question: "An object is placed 20 cm in front of a concave lens of focal length 20 cm. Find the position and nature of the image.",
          modelAnswer: "$u = -20$ cm, $f = -20$ cm: $\\frac{1}{v} = -\\frac{1}{20} - \\frac{1}{20} = -\\frac{1}{10}$, so $v = -10$ cm.\n$m = v/u = +0.5$: the image is 10 cm from the lens on the object's side; virtual, erect and half the size.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "thin-lenses.exam-planoconvex",
          question: "A plano-convex lens (n = 1.5) has a focal length of 30 cm. The radius of curvature of its curved face is:",
          options: [
            { text: "15 cm", correct: true, feedback: "Yes. With $R_2 = \\infty$: $\\frac{1}{30} = 0.5 \\times \\frac{1}{R}$, so $R = 15$ cm." },
            { text: "30 cm", feedback: "Multiply through: $R = (n - 1)f = 0.5 \\times 30$." },
            { text: "60 cm", feedback: "$R = (n - 1)f$, not $f/(n - 1)$." },
            { text: "45 cm", feedback: "$R = 0.5 \\times 30 = 15$ cm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)", note: "Lens maker's formula; $n_{21}$ = lens relative to the surrounding medium." },
        { tex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}", note: "Thin lens formula." },
        { tex: "m = \\frac{v}{u}", note: "Negative: real, inverted. Positive: virtual, erect." },
      ],
      points: [
        "Convex (converging): f > 0. Concave (diverging): f < 0.",
        "Double convex: R₁ > 0, R₂ < 0. Plano-convex: one R = ∞.",
        "A lens in a liquid of the same n has infinite f; in a denser liquid a convex lens diverges.",
        "Concave lens: always a virtual, erect, diminished image of a real object.",
      ],
      mistakes: ["Don't use the mirror equation for lenses: it's 1/v − 1/u.", "Don't put a minus sign in m for a lens."],
      examTips: ["In the derivation, state that the image by the first surface acts as the object for the second."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thin-lenses.p-convex-3",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "An object 3 cm tall is placed 30 cm in front of a convex lens of focal length 20 cm. Find the image position, size and nature.",
      "modelAnswer": "Using the signs u = −30 cm and f = +20 cm: 1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60, so v = +60 cm.\nThe magnification is m = v/u = 60/(−30) = −2, so the image is 6 cm tall.\nIt is real, inverted and magnified, 60 cm on the other side of the lens."
    },
    {
      "id": "thin-lenses.p-case-camera",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A simple camera has a convex lens of focal length 5.0 cm. It photographs a tree far away and then a flower 30 cm in front of the lens.",
      "parts": [
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-camera-1",
          "question": "For the distant tree, the image forms",
          "options": [
            {
              "text": "in front of the lens",
              "feedback": "A convex lens forms a real image behind it."
            },
            {
              "text": "at infinity",
              "feedback": "The object is at infinity; the image is at F."
            },
            {
              "text": "at 10 cm",
              "feedback": "That's 2f."
            },
            {
              "text": "at the focal point, 5.0 cm behind the lens",
              "correct": true,
              "feedback": "Object at infinity, image at F."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-camera-2",
          "question": "For the flower, the image distance is",
          "options": [
            {
              "text": "4.3 cm",
              "feedback": "Check signs: 1/v = 1/f + 1/u with u = −30."
            },
            {
              "text": "6.0 cm",
              "correct": true,
              "feedback": "1/v = 1/5 − 1/30 = 5/30."
            },
            {
              "text": "5.0 cm",
              "feedback": "That's for a distant object."
            },
            {
              "text": "25 cm",
              "feedback": "Solve 1/v = 1/5 − 1/30."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-camera-3",
          "question": "So to focus on the flower, the lens must move",
          "options": [
            {
              "text": "away by 25 cm",
              "feedback": "Only 1.0 cm."
            },
            {
              "text": "towards the film, by 1.0 cm",
              "feedback": "The image is now further away."
            },
            {
              "text": "not at all",
              "feedback": "The image distance changed."
            },
            {
              "text": "away from the film, by 1.0 cm",
              "correct": true,
              "feedback": "From 5.0 cm to 6.0 cm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-camera-4",
          "question": "The image on the film is",
          "options": [
            {
              "text": "virtual and inverted",
              "feedback": "Virtual images are erect."
            },
            {
              "text": "real and erect",
              "feedback": "Real images from a single lens are inverted."
            },
            {
              "text": "real and inverted",
              "correct": true,
              "feedback": "Like all convex-lens images of objects beyond F."
            },
            {
              "text": "virtual and erect",
              "feedback": "That needs the object inside F."
            }
          ]
        }
      ]
    },
    {
      "id": "thin-lenses.p-derive-lensmaker",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the lens maker's formula for a thin lens and use it to obtain the thin lens formula.",
      "modelAnswer": "For the first surface (radius R₁), light from the object in medium n₁ enters the lens n₂: n₂/v₁ − n₁/u = (n₂ − n₁)/R₁.\nThe image at v₁ acts as the object for the second surface (radius R₂), and the lens is thin: n₁/v − n₂/v₁ = (n₁ − n₂)/R₂.\nAdding the two equations gives n₁/v − n₁/u = (n₂ − n₁)(1/R₁ − 1/R₂).\nFor an object at infinity v = f, so 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂), the lens maker's formula.\nComparing the two results gives the thin lens formula 1/v − 1/u = 1/f."
    },
    {
      "id": "thin-lenses.p-ar-same-n",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A glass lens (n = 1.5) dipped in a liquid of refractive index 1.5 behaves like a plane sheet of glass.\n**Reason (R):** Then $n_{21} = 1$, so the lens maker's formula gives $1/f = 0$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. No refraction at either surface, so infinite focal length."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why."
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
      "id": "thin-lenses.p-concave-3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An object 6 cm tall is 30 cm in front of a concave lens of focal length 15 cm. Find the position, size and nature of the image.",
      "modelAnswer": "With u = −30 cm and f = −15 cm: 1/v = 1/f + 1/u = −1/15 − 1/30 = −1/10, so v = −10 cm.\nThe magnification is m = v/u = (−10)/(−30) = 1/3, so the image is 2 cm tall.\nIt is virtual, erect and diminished, 10 cm from the lens on the same side as the object."
    },
    {
      "id": "thin-lenses.p-lens-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A convex lens has a focal length of 20 cm. (a) Find its power. (b) Find the image position and magnification for an object 25 cm away. (c) Repeat for an object 10 cm away, and describe both images.",
      "modelAnswer": "(a) Its power is P = 1/0.20 = +5 D.\n(b) With u = −25 cm: 1/v = 1/20 − 1/25 = 1/100, so v = +100 cm and m = v/u = −4.\nThis image is real, inverted and four times magnified.\n(c) With u = −10 cm: 1/v = 1/20 − 1/10 = −1/20, so v = −20 cm and m = +2.\nThis image is virtual, erect and twice the size, on the same side as the object."
    },
    {
      "id": "thin-lenses.p-in-water",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A convex glass lens (n = 1.5) has a focal length of 20 cm in air. In water (n = 1.33) its focal length is about",
      "options": [
        {
          "text": "15 cm",
          "feedback": "In water the lens bends light less: f increases."
        },
        {
          "text": "27 cm",
          "feedback": "That just multiplies by 1.33."
        },
        {
          "text": "78 cm",
          "correct": true,
          "feedback": "f_w/f_a = (1.5 − 1)/(1.5/1.33 − 1) = 0.5/0.128 ≈ 3.9."
        },
        {
          "text": "20 cm",
          "feedback": "The focal length depends on n relative to the surroundings."
        }
      ]
    },
    {
      "id": "thin-lenses.p-find-n",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A double convex lens has both radii of curvature 15 cm and a focal length of 15 cm. Find the refractive index of its glass.",
      "modelAnswer": "With R₁ = +15 cm and R₂ = −15 cm: 1/15 = (n − 1)(1/15 + 1/15) = (n − 1)(2/15).\nSo n − 1 = 0.5, giving n = 1.5."
    },
    {
      "id": "thin-lenses.p-case-immersion",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A thin convex lens made of glass of refractive index 1.5 has a focal length of 20 cm in air. It is placed in turn in water (n = 1.33) and in carbon disulphide (n = 1.63).",
      "parts": [
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-immersion-1",
          "question": "In water, the lens",
          "options": [
            {
              "text": "diverges",
              "feedback": "Glass is still denser than water: it converges."
            },
            {
              "text": "still converges, with a longer focal length (about 78 cm)",
              "correct": true,
              "feedback": "n₂₁ = 1.13 > 1, but smaller than 1.5."
            },
            {
              "text": "has the same focal length",
              "feedback": "f depends on the surrounding medium."
            },
            {
              "text": "has a shorter focal length",
              "feedback": "Bending is weaker: longer f."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-immersion-2",
          "question": "In carbon disulphide, the lens",
          "options": [
            {
              "text": "acts as a plane sheet",
              "feedback": "That needs equal indices."
            },
            {
              "text": "converges more strongly",
              "feedback": "The liquid is denser than the glass."
            },
            {
              "text": "is unchanged",
              "feedback": "n₂₁ changes sign of (n₂₁ − 1)."
            },
            {
              "text": "diverges",
              "correct": true,
              "feedback": "n₂₁ = 1.5/1.63 < 1, so (n₂₁ − 1) is negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-immersion-3",
          "question": "In a liquid of refractive index 1.5, its focal length would be",
          "options": [
            {
              "text": "infinite",
              "correct": true,
              "feedback": "n₂₁ = 1."
            },
            {
              "text": "20 cm",
              "feedback": "n₂₁ − 1 = 0."
            },
            {
              "text": "40 cm",
              "feedback": "The lens stops bending light."
            },
            {
              "text": "zero",
              "feedback": "1/f = 0 means f is infinite."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thin-lenses.p-case-immersion-4",
          "question": "The quantity that decides all three results is",
          "options": [
            {
              "text": "the colour of the liquid",
              "feedback": "It's the relative refractive index."
            },
            {
              "text": "the radius of curvature only",
              "feedback": "R is unchanged in all three."
            },
            {
              "text": "the refractive index of the lens relative to the liquid",
              "correct": true,
              "feedback": "n₂₁ in the lens maker's formula."
            },
            {
              "text": "the thickness of the lens",
              "feedback": "Thin lens: thickness doesn't enter."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
