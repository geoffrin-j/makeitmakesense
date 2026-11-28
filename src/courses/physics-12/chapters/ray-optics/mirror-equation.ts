import type { Topic } from "../../schema";
import { ar } from "../shared";

export const mirrorEquation: Topic = {
  id: "mirror-equation",
  title: "The mirror equation",
  summary: "One equation, 1/v + 1/u = 1/f, tells you where any image of a spherical mirror forms, if you keep the signs straight.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A dentist holds a small concave mirror about 1.5 cm from a tooth. The mirror's focal length is 2 cm."],
      question: {
        kind: "mcq",
        id: "mirror-equation.dentist",
        question: "What kind of image does the dentist see?",
        options: [
          {
            text: "Upright and magnified, behind the mirror",
            correct: true,
            feedback: "Yes. With the object inside the focal length, a concave mirror gives a virtual, erect, magnified image. That's why dentists and make-up mirrors use them close up.",
          },
          { text: "Inverted and smaller", feedback: "That happens with the object beyond C. Here it's inside F." },
          { text: "No image: the light doesn't converge", feedback: "The reflected rays diverge, but they appear to come from a point behind the mirror: a virtual image." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To locate an image, follow two rays from the top of the object: one parallel to the axis (reflects through F) and one through C (reflects straight back) or through F (reflects parallel). Where they meet, or appear to meet, is the image.",
        "Geometry of those rays, with similar triangles, gives a general relation between the object distance $u$, image distance $v$ and focal length $f$.",
      ],
    },
    {
      type: "name-it",
      term: "Mirror equation and magnification",
      statement:
        "With all distances signed by the Cartesian convention, for any spherical mirror. The **linear magnification** $m$ is the ratio of image height to object height; negative $m$ means an inverted (real) image, positive an erect (virtual) one.",
      formula: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = -\\frac{v}{u}",
    },
    {
      type: "derivation",
      title: "The mirror equation",
      steps: [
        "Object AB stands on the axis in front of a concave mirror; its image is A′B′. A ray from A parallel to the axis strikes the mirror at M and reflects through F. A ray from A to the pole P reflects so that ∠APB = ∠A′PB′.",
        "For paraxial rays, treat MP as a straight line perpendicular to the axis. Right-angled triangles A′B′F and MPF are similar: $\\frac{B'A'}{PM} = \\frac{B'F}{FP}$. Since PM = BA: $\\frac{B'A'}{BA} = \\frac{B'F}{FP}$.",
        "Since ∠APB = ∠A′PB′, right-angled triangles A′B′P and ABP are similar: $\\frac{B'A'}{BA} = \\frac{B'P}{BP}$.",
        "So $\\frac{B'F}{FP} = \\frac{B'P}{BP}$, and with $B'F = B'P - FP$: $\\frac{B'P - FP}{FP} = \\frac{B'P}{BP}$.",
        "Apply the sign convention: $B'P = -v$, $FP = -f$, $BP = -u$. Then $\\frac{-v + f}{-f} = \\frac{-v}{-u}$, i.e. $\\frac{v - f}{f} = \\frac{v}{u}$.",
        "Divide by $v$: $\\frac{1}{f} - \\frac{1}{v} = \\frac{1}{u}$, so $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$.",
        "Magnification: the image is below the axis, so $h' = -B'A'$ while $h = BA$. Then $m = \\frac{h'}{h} = -\\frac{B'P}{BP} = -\\frac{-v}{-u} = -\\frac{v}{u}$.",
      ],
      result: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
    },
    {
      type: "predict",
      messages: ["An object is placed 30 cm in front of a concave mirror of focal length 20 cm: $u = -30$ cm, $f = -20$ cm."],
      question: {
        kind: "mcq",
        id: "mirror-equation.find-v",
        question: "Where is the image?",
        options: [
          {
            text: "60 cm in front of the mirror (v = −60 cm), real and inverted",
            correct: true,
            feedback: "Yes. $\\frac{1}{v} = \\frac{1}{-20} - \\frac{1}{-30} = -\\frac{1}{60}$. $m = -v/u = -2$: real, inverted, twice as big.",
          },
          { text: "12 cm behind the mirror", feedback: "That comes from adding $\\frac{1}{20} + \\frac{1}{30}$ without signs. Use $u = -30$, $f = -20$." },
          { text: "60 cm behind the mirror (v = +60 cm)", feedback: "Check the sign: $\\frac{1}{v} = -\\frac{1}{20} + \\frac{1}{30} = -\\frac{1}{60}$, so $v$ is negative: in front." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A convex rear-view mirror on a scooter. Every object in front of it, near or far, gives an image."],
      question: {
        kind: "mcq",
        id: "mirror-equation.convex",
        question: "What kind of image does a convex mirror always form of a real object?",
        options: [
          { text: "Virtual, erect and diminished, between P and F behind the mirror", correct: true, feedback: "Yes. With $f > 0$ and $u < 0$, $v$ is always positive and less than $f$, and $0 < m < 1$. That's why it shows a wide field of view." },
          { text: "Real and inverted when the object is far", feedback: "That's a concave mirror. A convex mirror always diverges the light." },
          { text: "Magnified when the object is close", feedback: "A convex mirror's image is always smaller than the object." },
        ],
      },
    },
    {
      type: "visual",
      visual: "mirror-rays",
      caption: "Move the object. Where is the image, and when does a concave mirror give a virtual image? What does a convex mirror always give?",
    },
    {
      type: "worked",
      problem: "A 4.0 cm tall candle stands 15 cm in front of a convex mirror of radius of curvature 30 cm. Find the position, size and nature of the image.",
      steps: [
        "Signs: $u = -15$ cm, $R = +30$ cm, so $f = +15$ cm.",
        "$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{15} + \\frac{1}{15} = \\frac{2}{15}$, so $v = +7.5$ cm (behind the mirror).",
        "$m = -\\frac{v}{u} = -\\frac{7.5}{-15} = +0.5$. Image height $h' = mh = 0.5 \\times 4.0 = 2.0$ cm.",
      ],
      answer: "7.5 cm behind the mirror; 2.0 cm tall; virtual, erect and diminished.",
    },
    {
      type: "explain-it",
      id: "mirror-equation.explain-m",
      prompt: "What do the sign and size of the magnification m tell you about an image formed by a mirror?",
      modelAnswer:
        "The magnification is m = h′/h = −v/u. If m is negative, the image is inverted, which for a mirror means it is real (formed in front of the mirror). If m is positive, the image is erect and virtual (behind the mirror). If |m| > 1 the image is magnified, if |m| < 1 it is diminished, and if |m| = 1 it is the same size as the object.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mirror-equation.exam-c",
          question: "Where must an object be placed in front of a concave mirror to get a real image of the same size?",
          modelAnswer: "At the centre of curvature C (u = 2f): the image also forms at C, inverted, with m = −1.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mirror-equation.exam-ar-convex",
          question:
            "**Assertion (A):** A convex mirror always forms a virtual image of a real object.\n**Reason (R):** For a convex mirror $f > 0$, and with $u < 0$ the mirror equation always gives $v > 0$.",
          options: ar(0, [
            "Correct. $1/v = 1/f - 1/u$ is the sum of two positive terms, so $v > 0$: behind the mirror, virtual.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mirror-equation.exam-numeric",
          question: "An object 2.0 cm high is placed 10 cm in front of a concave mirror of focal length 15 cm. Find the position, size and nature of the image.",
          modelAnswer:
            "$u = -10$ cm, $f = -15$ cm: $1/v = -1/15 + 1/10 = 1/30$, so $v = +30$ cm (behind the mirror).\n$m = -v/u = +3$, so the image is 6.0 cm tall, virtual, erect and magnified.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mirror-equation.exam-speed",
          question: "An object moves towards a concave mirror from infinity to its focus F. Its real image moves:",
          options: [
            { text: "from F out to infinity", correct: true, feedback: "Yes. Object at ∞ → image at F; object at C → image at C; object near F → image near ∞." },
            { text: "from infinity in to F", feedback: "It's the other way round: object far away, image at F." },
            { text: "from F to C only", feedback: "As the object passes C and approaches F, the image goes beyond C towards infinity." },
            { text: "it stays at F", feedback: "Only for objects at infinity is the image at F." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}", note: "Mirror equation, all distances signed." },
        { tex: "m = \\frac{h'}{h} = -\\frac{v}{u}", note: "m < 0: real, inverted; m > 0: virtual, erect." },
      ],
      points: [
        "Concave: object beyond C → image between F and C (real, inverted, smaller); at C → at C (same size); between C and F → beyond C (magnified); at F → at ∞; inside F → virtual, erect, magnified.",
        "Convex: always virtual, erect, diminished, between P and F.",
        "Ray rules: parallel → through F; through F → parallel; through C → back on itself; to P → reflects symmetrically.",
      ],
      mistakes: ["Don't drop the signs of u, v, f.", "Don't forget the minus sign in m = −v/u for mirrors."],
      examTips: ["Write the signs of u, f before substituting.", "State position, size and nature of the image."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mirror-equation.p-ar-virtual",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A concave mirror can form a virtual image.\n**Reason (R):** A concave mirror always forms a real image.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: with the object inside F, the image is virtual."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (object between P and F); R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mirror-equation.p-concave-3",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "An object is placed 20 cm in front of a concave mirror of focal length 15 cm. Find the position, magnification and nature of the image.",
      "modelAnswer": "Using the signs u = −20 cm and f = −15 cm: 1/v = 1/f − 1/u = −1/15 + 1/20 = −1/60, so v = −60 cm.\nThe image is 60 cm in front of the mirror, and m = −v/u = −(−60)/(−20) = −3.\nSo the image is real, inverted and three times the size of the object."
    },
    {
      "id": "mirror-equation.p-case-rearview",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A scooter's rear-view mirror is convex, with radius of curvature 2.0 m. A car is 9.0 m behind the scooter.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-rearview-1",
          "question": "The focal length of the mirror is",
          "options": [
            {
              "text": "−1.0 m",
              "feedback": "Convex mirror: f positive."
            },
            {
              "text": "+2.0 m",
              "feedback": "That's R."
            },
            {
              "text": "+1.0 m",
              "correct": true,
              "feedback": "f = R/2, positive for convex."
            },
            {
              "text": "+4.0 m",
              "feedback": "f = R/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-rearview-2",
          "question": "The image of the car is",
          "options": [
            {
              "text": "9 m in front of the mirror",
              "feedback": "A convex mirror forms a virtual image behind it."
            },
            {
              "text": "1.0 m behind the mirror",
              "feedback": "That's for an object at infinity."
            },
            {
              "text": "0.9 m behind the mirror",
              "correct": true,
              "feedback": "1/v = 1/1 + 1/9 = 10/9, so v = 0.9 m."
            },
            {
              "text": "1.125 m behind the mirror",
              "feedback": "Check: 1/v = 1/f − 1/u = 1 + 1/9."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-rearview-3",
          "question": "The magnification is",
          "options": [
            {
              "text": "−0.1",
              "feedback": "The image is erect: m is positive."
            },
            {
              "text": "+10",
              "feedback": "The image is diminished."
            },
            {
              "text": "+1",
              "feedback": "The image is much smaller."
            },
            {
              "text": "+0.1",
              "correct": true,
              "feedback": "m = −v/u = −0.9/(−9)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-rearview-4",
          "question": "Convex mirrors are used here because they",
          "options": [
            {
              "text": "form real images",
              "feedback": "They form virtual images."
            },
            {
              "text": "give a wide field of view with an erect image",
              "correct": true,
              "feedback": "Diminished, virtual, erect images over a wide area."
            },
            {
              "text": "give magnified images",
              "feedback": "Images are diminished."
            },
            {
              "text": "have negative focal length",
              "feedback": "Their focal length is positive."
            }
          ]
        }
      ]
    },
    {
      "id": "mirror-equation.p-derive-mirror",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the mirror equation 1/v + 1/u = 1/f for a concave mirror, and the expression m = −v/u for its magnification.",
      "modelAnswer": "Let an object AB form an image A′B′ in a concave mirror; a ray from A parallel to the axis reflects at M through F, and a ray from A to the pole P reflects symmetrically.\nFor paraxial rays, triangles A′B′F and MPF are similar, so B′A′/BA = B′F/FP (since PM = BA).\nTriangles A′B′P and ABP are similar, so B′A′/BA = B′P/BP; hence (B′P − FP)/FP = B′P/BP.\nWith signs B′P = −v, FP = −f and BP = −u, this gives (v − f)/f = v/u, which rearranges to 1/v + 1/u = 1/f.\nThe image is inverted, so m = h′/h = −B′A′/BA = −B′P/BP = −v/u."
    },
    {
      "id": "mirror-equation.p-at-c",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An object is at the centre of curvature of a concave mirror. Its image is",
      "options": [
        {
          "text": "behind the mirror, virtual",
          "feedback": "Real images form for objects beyond F."
        },
        {
          "text": "at F, real and diminished",
          "feedback": "That's for an object at infinity."
        },
        {
          "text": "at infinity",
          "feedback": "That's for an object at F."
        },
        {
          "text": "at C, real, inverted and the same size",
          "correct": true,
          "feedback": "u = 2f gives v = 2f and m = −1."
        }
      ]
    },
    {
      "id": "mirror-equation.p-convex-2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "An object is 30 cm in front of a convex mirror of focal length 20 cm. Find the position and magnification of the image.",
      "modelAnswer": "With u = −30 cm and f = +20 cm: 1/v = 1/20 + 1/30 = 5/60, so v = +12 cm (behind the mirror).\nm = −v/u = −12/(−30) = +0.4: virtual, erect and diminished."
    },
    {
      "id": "mirror-equation.p-m-plus3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An object is 10 cm in front of a concave mirror of focal length 15 cm. The magnification is",
      "options": [
        {
          "text": "+1.5",
          "feedback": "Find v first: 1/v = −1/15 + 1/10."
        },
        {
          "text": "+3",
          "correct": true,
          "feedback": "v = +30 cm; m = −v/u = −30/(−10)."
        },
        {
          "text": "−3",
          "feedback": "The image is virtual and erect: m is positive."
        },
        {
          "text": "−0.6",
          "feedback": "Check the signs: u = −10, f = −15."
        }
      ]
    },
    {
      "id": "mirror-equation.p-ar-wide",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Convex mirrors are used as rear-view mirrors in vehicles.\n**Reason (R):** A convex mirror always forms a virtual, erect and diminished image, covering a wide field of view.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The erect, diminished images let a wide area be seen."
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
      "id": "mirror-equation.p-two-positions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A concave mirror of focal length 12 cm forms an image three times the size of the object. Find the two possible object distances.",
      "modelAnswer": "For a real image m = −3, so v = 3u; with u = −x, −1/(3x) − 1/x = −1/12, giving x = 16 cm.\nFor a virtual image m = +3, so v = −3u = 3x; then 1/(3x) − 1/x = −1/12, giving x = 8 cm.\nSo the object is 16 cm from the mirror (real, inverted image) or 8 cm from it (virtual, erect image)."
    },
    {
      "id": "mirror-equation.p-case-shaving",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A shaving mirror is concave with focal length 24 cm. A man holds it 12 cm from his face. Later he uses it to focus sunlight on a scrap of paper.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-shaving-1",
          "question": "The image of his face is formed at",
          "options": [
            {
              "text": "12 cm behind",
              "feedback": "Solve 1/v = 1/24."
            },
            {
              "text": "24 cm in front",
              "feedback": "Object inside F: virtual image behind."
            },
            {
              "text": "8 cm behind",
              "feedback": "Check: 1/v = 1/f − 1/u with u = −12, f = −24."
            },
            {
              "text": "24 cm behind the mirror",
              "correct": true,
              "feedback": "1/v = −1/24 + 1/12 = 1/24."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-shaving-2",
          "question": "The magnification is",
          "options": [
            {
              "text": "+0.5",
              "feedback": "It is magnified."
            },
            {
              "text": "+2",
              "correct": true,
              "feedback": "m = −24/(−12)."
            },
            {
              "text": "−2",
              "feedback": "The image is erect."
            },
            {
              "text": "+3",
              "feedback": "m = −v/u = 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-shaving-3",
          "question": "To burn the paper with sunlight, he should hold it",
          "options": [
            {
              "text": "48 cm in front",
              "feedback": "That's C."
            },
            {
              "text": "24 cm in front of the mirror",
              "correct": true,
              "feedback": "Parallel rays focus at F."
            },
            {
              "text": "12 cm in front",
              "feedback": "Sunlight focuses at F, 24 cm."
            },
            {
              "text": "behind the mirror",
              "feedback": "A concave mirror focuses in front."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mirror-equation.p-case-shaving-4",
          "question": "If he moved the mirror to 36 cm from his face, the image would be",
          "options": [
            {
              "text": "at infinity",
              "feedback": "That's at 24 cm."
            },
            {
              "text": "virtual and erect",
              "feedback": "The object is now beyond F."
            },
            {
              "text": "real and erect",
              "feedback": "Real images from a mirror are inverted."
            },
            {
              "text": "real and inverted, 72 cm in front",
              "correct": true,
              "feedback": "1/v = −1/24 + 1/36 = −1/72."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
