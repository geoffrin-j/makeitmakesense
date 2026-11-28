import type { Topic } from "../../schema";
import { ar } from "../shared";

export const telescopes: Topic = {
  id: "telescopes",
  title: "Telescopes",
  summary: "A microscope makes small near things look big. A telescope makes far things look near, and big mirrors beat big lenses.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["The world's biggest telescopes all use huge curved mirrors, some over 8 m across. None uses a lens that big."],
      question: {
        kind: "mcq",
        id: "telescopes.mirror",
        question: "Why mirrors rather than lenses?",
        options: [
          {
            text: "A large lens would be very heavy, sag under its own weight, and give colour fringes; a mirror can be supported from behind and has no colour fringes",
            correct: true,
            feedback: "Yes. Mirrors reflect all colours the same way and can be supported over their whole back. Lenses can only be held at the rim.",
          },
          { text: "Mirrors are cheaper to polish than lenses", feedback: "Cost isn't the main reason. Weight, support and colour fringes are." },
          { text: "Lenses can't focus starlight", feedback: "Lenses can; refracting telescopes use them. But very large ones become impractical." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **refracting telescope** has an **objective** of long focal length and large aperture, and an **eyepiece** of short focal length. Light from a distant object (effectively at infinity) forms a real, inverted image at the objective's focal point.",
        "In **normal adjustment**, that image sits at the eyepiece's focal point, so the final image is at infinity, comfortable for a relaxed eye. The tube length is then $f_o + f_e$.",
      ],
    },
    {
      type: "name-it",
      term: "Magnifying power of a telescope",
      statement:
        "The ratio of the angle subtended at the eye by the final image to the angle the object subtends at the eye (or the lens) directly. In normal adjustment:",
      formula: "m = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "telescopes.design",
        question: "For a large magnifying power, a telescope needs:",
        options: [
          { text: "a long-focus objective and a short-focus eyepiece", correct: true, feedback: "Yes. $m = f_o/f_e$. (A microscope needs short focal lengths for both.)" },
          { text: "a short-focus objective and a long-focus eyepiece", feedback: "That would make $f_o/f_e$ small: less than 1." },
          { text: "two lenses of equal focal length", feedback: "Then $m = 1$: no magnification." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The objective's large aperture matters too: it gathers more light (faint stars become visible) and gives better resolution.",
        "A **reflecting telescope** uses a concave mirror as the objective. In the **Cassegrain** design, light from the large concave primary mirror is reflected by a small convex secondary mirror back through a hole in the primary, to the eyepiece behind it.",
        "Advantages: no chromatic aberration (no colour fringes, since mirrors reflect all colours alike); a parabolic mirror avoids spherical aberration; a mirror weighs much less than an equivalent lens and can be supported over its whole back.",
      ],
    },
    {
      type: "trap",
      messages: ["A telescope has lenses of focal lengths 100 cm and 5 cm. Someone turns it round and looks through the wrong end."],
      question: {
        kind: "mcq",
        id: "telescopes.backwards",
        question: "What magnifying power do they get?",
        options: [
          { text: "1/20: things look 20 times smaller", correct: true, feedback: "Yes. Now $f_o = 5$ cm and $f_e = 100$ cm: $m = 5/100 = 1/20$." },
          { text: "20, the same as before", feedback: "The ratio is now $f_o/f_e = 5/100$." },
          { text: "105", feedback: "That's the tube length in cm, not the magnification." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A refracting telescope has an objective of focal length 150 cm and an eyepiece of focal length 5.0 cm. Find its magnifying power and tube length in normal adjustment.",
      steps: [
        "$m = \\frac{f_o}{f_e} = \\frac{150}{5.0} = 30$.",
        "$L = f_o + f_e = 150 + 5.0 = 155$ cm.",
      ],
      answer: "Magnifying power 30; tube length 155 cm.",
    },
    {
      type: "explain-it",
      id: "telescopes.explain-reflecting",
      prompt: "State three advantages of a reflecting telescope over a refracting telescope.",
      modelAnswer:
        "A mirror objective has no chromatic aberration, because reflection does not depend on the colour of light. A parabolic mirror can be made free from spherical aberration. A large mirror weighs much less than a lens of the same aperture and can be supported over its whole back, whereas a large lens can only be held at its rim and would sag, so much larger apertures (more light and better resolution) are possible.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "telescopes.exam-normal",
          question: "What is meant by normal adjustment of a telescope?",
          modelAnswer: "The final image is formed at infinity: the image formed by the objective lies at the focal point of the eyepiece.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "telescopes.exam-ar-aperture",
          question:
            "**Assertion (A):** The objective of an astronomical telescope has a large aperture.\n**Reason (R):** The magnifying power of a telescope is $f_o/f_e$.",
          options: ar(1, [
            "Both are true, but the large aperture is for light-gathering and resolution, which R doesn't explain.",
            "Correct. Both are true; the aperture doesn't appear in $f_o/f_e$, so R doesn't explain A.",
            "R is true.",
            "A is true: large apertures gather more light.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "telescopes.exam-cassegrain",
          question: "Describe how a Cassegrain reflecting telescope forms an image.",
          modelAnswer:
            "Light from a distant object falls on a large concave primary mirror, which reflects it towards its focus.\nBefore reaching the focus, the light is reflected by a small convex secondary mirror back through a hole in the centre of the primary mirror.\nThe image formed behind the primary is viewed through an eyepiece.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "telescopes.exam-find",
          question: "A telescope in normal adjustment has a tube length of 44 cm and a magnifying power of 10. The focal length of its objective is:",
          options: [
            { text: "40 cm", correct: true, feedback: "Yes. $f_o = 10f_e$ and $f_o + f_e = 44$, so $11f_e = 44$, $f_e = 4$ cm, $f_o = 40$ cm." },
            { text: "4 cm", feedback: "That's the eyepiece." },
            { text: "44 cm", feedback: "That's $f_o + f_e$." },
            { text: "34 cm", feedback: "Solve $f_o = 10f_e$ with $f_o + f_e = 44$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "m = \\frac{f_o}{f_e}", note: "Telescope in normal adjustment." },
        { tex: "L = f_o + f_e", note: "Tube length in normal adjustment." },
      ],
      points: [
        "Refracting telescope: long-focus, large-aperture objective; short-focus eyepiece; final image inverted.",
        "Large aperture: more light and better resolution.",
        "Cassegrain: concave primary, convex secondary, image behind a hole in the primary.",
        "Mirror advantages: no chromatic aberration, parabolic mirror avoids spherical aberration, lighter and easier to support.",
      ],
      mistakes: ["Don't confuse with the microscope (both focal lengths short there)."],
      examTips: ["State 'normal adjustment' when using m = f_o/f_e."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "telescopes.p-m-20",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A telescope has an objective of focal length 100 cm and an eyepiece of focal length 5 cm. Its magnifying power in normal adjustment is",
      "options": [
        {
          "text": "500",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "20",
          "correct": true,
          "feedback": "m = f_o/f_e = 100/5."
        },
        {
          "text": "105",
          "feedback": "That's the tube length in cm."
        },
        {
          "text": "0.05",
          "feedback": "That's f_e/f_o: upside down."
        }
      ]
    },
    {
      "id": "telescopes.p-aperture",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why does the objective of an astronomical telescope have a large focal length and a large aperture?",
      "modelAnswer": "A large focal length gives a large magnifying power, since m = f_o/f_e.\nA large aperture gathers more light, so faint objects can be seen, and gives better resolution."
    },
    {
      "id": "telescopes.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A telescope has lenses of focal lengths 60 cm and 3 cm. Its length in normal adjustment is",
      "options": [
        {
          "text": "63 cm",
          "correct": true,
          "feedback": "f_o + f_e."
        },
        {
          "text": "180 cm",
          "feedback": "Add the focal lengths."
        },
        {
          "text": "57 cm",
          "feedback": "Add, don't subtract."
        },
        {
          "text": "20 cm",
          "feedback": "That's the magnifying power."
        }
      ]
    },
    {
      "id": "telescopes.p-ar-chromatic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Reflecting telescopes are free from chromatic aberration.\n**Reason (R):** In a Cassegrain telescope, a small convex secondary mirror reflects light back through a hole in the primary mirror.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R describes the design, not why there are no colour fringes (mirrors reflect all colours alike)."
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
      "id": "telescopes.p-telescope-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe how a refracting telescope forms an image in normal adjustment, write its magnifying power and length, and calculate them for f_o = 120 cm and f_e = 4 cm. Give two advantages of a reflecting telescope.",
      "modelAnswer": "The objective (long focal length, large aperture) forms a real, inverted image of a distant object at its focal point.\nIn normal adjustment this image is at the focal point of the eyepiece, which forms the final image at infinity.\nThe magnifying power is m = f_o/f_e = 120/4 = 30, and the length is f_o + f_e = 124 cm.\nA reflecting telescope has no chromatic aberration, because mirrors reflect all colours alike.\nIts mirror is lighter than an equivalent lens and can be supported over its whole back, so larger apertures are possible."
    },
    {
      "id": "telescopes.p-find-f",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A telescope in normal adjustment has magnifying power 20 and length 105 cm. Find the focal lengths of its lenses.",
      "modelAnswer": "f_o/f_e = 20 and f_o + f_e = 105 cm, so 21 f_e = 105 cm.\nSo f_e = 5 cm and f_o = 100 cm."
    },
    {
      "id": "telescopes.p-case-reflecting",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A Cassegrain telescope has a concave primary mirror of radius of curvature 4.0 m. Its eyepiece has a focal length of 2.5 cm. Large research telescopes use mirrors many metres across.",
      "parts": [
        {
          "kind": "mcq",
          "id": "telescopes.p-case-reflecting-1",
          "question": "The focal length of the primary mirror is",
          "options": [
            {
              "text": "1.0 m",
              "feedback": "f = R/2 = 2 m."
            },
            {
              "text": "2.0 m",
              "correct": true,
              "feedback": "f = R/2."
            },
            {
              "text": "4.0 m",
              "feedback": "That's R."
            },
            {
              "text": "8.0 m",
              "feedback": "f = R/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "telescopes.p-case-reflecting-2",
          "question": "Treating the primary as the objective, the magnifying power is about",
          "options": [
            {
              "text": "8",
              "feedback": "Convert 2.0 m to 200 cm."
            },
            {
              "text": "80",
              "correct": true,
              "feedback": "200 cm/2.5 cm."
            },
            {
              "text": "0.0125",
              "feedback": "That's f_e/f_o."
            },
            {
              "text": "160",
              "feedback": "Use f, not R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "telescopes.p-case-reflecting-3",
          "question": "The secondary mirror in a Cassegrain telescope is",
          "options": [
            {
              "text": "a lens",
              "feedback": "It's a mirror."
            },
            {
              "text": "plane",
              "feedback": "That's the Newtonian design."
            },
            {
              "text": "convex",
              "correct": true,
              "feedback": "It reflects light back through a hole in the primary."
            },
            {
              "text": "concave",
              "feedback": "The secondary is convex."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "telescopes.p-case-reflecting-4",
          "question": "A large mirror is preferred over a large lens because",
          "options": [
            {
              "text": "it bends different colours by different amounts",
              "feedback": "Mirrors reflect all colours alike."
            },
            {
              "text": "it needs no eyepiece",
              "feedback": "An eyepiece is still used."
            },
            {
              "text": "it magnifies more",
              "feedback": "Magnification depends on focal lengths."
            },
            {
              "text": "it can be supported over its whole back and has no chromatic aberration",
              "correct": true,
              "feedback": "Both advantages."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
