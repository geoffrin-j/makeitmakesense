import type { Topic } from "../../schema";

export const convergingLens: Topic = {
  id: "converging-lens",
  title: "Thin lenses and real images",
  summary: "A camera or a classroom projector makes a sharp, upside-down picture with a single lens. Converging and diverging lenses, focal length, and ray diagrams for real images.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Hold a magnifying glass between a sunny window and a white wall. Move it back and forth until a sharp picture of the window appears on the wall."],
      question: {
        kind: "mcq",
        id: "converging-lens.window",
        question: "What does the picture of the window look like?",
        options: [
          { text: "Upside down and smaller than the window", correct: true, feedback: "Yes. It's a real image: inverted and diminished." },
          { text: "The right way up and bigger", feedback: "That's what you see looking through the lens at something close, not on a wall." },
          { text: "Exactly the same as the window", feedback: "A lens image on a screen of a distant object is inverted and smaller." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **converging lens** (convex: thicker in the middle) bends a parallel beam of light so it **converges**: the rays meet at a point. A **diverging lens** (concave: thinner in the middle) makes a parallel beam **spread out**, as if the rays came from a point behind the lens.",
        "The **principal axis** is the line through the centre of the lens, at 90° to it. Rays parallel to the principal axis pass through the **principal focus** (focal point) F after a converging lens. The **focal length** f is the distance from the centre of the lens to F. There is an F on each side of the lens. A fatter (more curved) lens has a shorter focal length.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Ray diagrams for a converging lens.** Draw the object as an upright arrow on the principal axis. From its top, draw two (or three) standard rays:\n1. a ray **parallel to the axis**, which refracts **through F** on the far side\n2. a ray **through the centre** of the lens, which goes straight on\n3. a ray **through F** on the near side, which comes out **parallel** to the axis.",
        "Where the rays cross is the top of the image. Draw the image arrow from there to the axis.",
      ],
    },
    {
      type: "visual",
      visual: "lens-rays",
      caption: "Move the object from far away towards the lens. Watch the image's size, position and way up.",
    },
    {
      type: "chat",
      messages: [
        "Describe any image with three pairs of words:\n- **enlarged**, **same size** or **diminished**\n- **upright** or **inverted**\n- **real** or **virtual**.",
        "A **real image** is formed where rays actually meet; it can be put on a screen. A **virtual image** is formed where diverging rays only **appear** to come from when they are traced (extrapolated) backwards; no light passes through it, so it can't be projected on a screen.",
        "Object beyond 2F: image real, inverted, diminished, between F and 2F (a camera, the eye).\nObject at 2F: image real, inverted, same size, at 2F.\nObject between F and 2F: image real, inverted, enlarged, beyond 2F (a projector).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "converging-lens.projector",
        question: "A projector makes a large picture on a wall. Where must the slide (object) be?",
        options: [
          { text: "Between F and 2F", correct: true, feedback: "Yes. That gives a real, inverted, enlarged image beyond 2F. The slide is put in upside down." },
          { text: "Beyond 2F", feedback: "That gives a diminished image, like a camera." },
          { text: "Exactly at F", feedback: "At F the rays come out parallel: no image forms." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student draws a ray from the top of the object through the centre of a converging lens and bends it towards F."],
      question: {
        kind: "mcq",
        id: "converging-lens.centre-ray",
        question: "What should the ray through the centre do?",
        options: [
          { text: "Go straight on without bending", correct: true, feedback: "Yes. At the centre the two faces are parallel, so a thin lens doesn't deviate that ray." },
          { text: "Bend through F", feedback: "That's the ray that arrives parallel to the axis." },
          { text: "Come out parallel to the axis", feedback: "That's the ray that goes through F first." },
          { text: "Reflect back", feedback: "Lenses refract light." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "converging-lens.teach",
      prompt: "Teach it: explain how to draw a ray diagram to find the image of an object placed beyond 2F of a converging lens, and describe the image.",
      modelAnswer:
        "Draw the principal axis and the lens, and mark F and 2F on both sides. Draw the object as an arrow standing on the axis beyond 2F. From the top of the object, draw one ray parallel to the axis that bends at the lens and passes through F on the other side, and a second ray straight through the centre of the lens. Where they cross is the top of the image. The image is between F and 2F on the other side; it is real, inverted and diminished.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "converging-lens.exam-focal",
          question: "What is the focal length of a converging lens?",
          options: [
            { text: "The distance from the centre of the lens to the principal focus", correct: true, feedback: "Yes." },
            { text: "The distance from the object to the lens", feedback: "That's the object distance." },
            { text: "The distance from the lens to the image", feedback: "That's the image distance; it changes with the object." },
            { text: "The thickness of the lens", feedback: "It's the distance to the principal focus." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "converging-lens.exam-image",
          question: "An object is placed at 2F from a converging lens. Describe the image formed. [3]",
          modelAnswer: "Real.\nInverted.\nSame size (at 2F on the other side).",
        },
        {
          format: "structured",
          kind: "written",
          id: "converging-lens.exam-virtual",
          question: "Explain what is meant by a virtual image. [2]",
          modelAnswer: "An image formed where diverging rays appear to come from when traced (extrapolated) backwards.\nNo light actually passes through it, so it can't be formed on a screen.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principal axis", meaning: "The line through the centre of the lens at 90° to it." },
        { term: "Principal focus (focal point)", meaning: "The point where rays parallel to the principal axis meet after a converging lens." },
        { term: "Focal length", meaning: "The distance from the centre of the lens to the principal focus." },
        { term: "Real image", meaning: "Formed where rays actually meet; can be shown on a screen." },
        { term: "Virtual image", meaning: "Formed where diverging rays appear to come from (traced backwards); can't be shown on a screen." },
      ],
      points: [
        "Converging: parallel beam → meets at F. Diverging: parallel beam spreads out as if from F.",
        "Standard rays: parallel → through F; through centre → straight; through F → parallel.",
        "Beyond 2F: diminished, inverted, real (camera). At 2F: same size. Between F and 2F: enlarged (projector).",
      ],
      mistakes: ["Draw rays with a ruler, and bend them at the lens's centre line.", "Put arrows on rays."],
      examTips: ["Describe an image with all three: size, way up, real or virtual."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "converging-lens.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What shape is a converging lens?",
      "options": [
        {
          "text": "Triangular",
          "feedback": "That's a prism."
        },
        {
          "text": "Thicker in the middle than at the edges",
          "correct": true,
          "feedback": "Yes. Convex."
        },
        {
          "text": "The same thickness all over",
          "feedback": "That's a flat sheet of glass."
        },
        {
          "text": "Thinner in the middle than at the edges",
          "feedback": "That's a diverging (concave) lens."
        }
      ]
    },
    {
      "id": "converging-lens.p-focal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the focal length of a lens?",
      "options": [
        {
          "text": "The distance from the object to the image",
          "feedback": "It's the distance from the lens to F."
        },
        {
          "text": "The diameter of the lens",
          "feedback": "It's the distance to F."
        },
        {
          "text": "The distance from the centre of the lens to the principal focus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The thickness of the lens",
          "feedback": "It's the distance from the lens to F."
        }
      ]
    },
    {
      "id": "converging-lens.p-real",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An image is formed on a screen by a lens. What kind of image is it?",
      "options": [
        {
          "text": "Upright and virtual",
          "feedback": "On a screen it must be real."
        },
        {
          "text": "Neither real nor virtual",
          "feedback": "Every image is one or the other."
        },
        {
          "text": "Real",
          "correct": true,
          "feedback": "Yes. Rays actually meet on the screen."
        },
        {
          "text": "Virtual",
          "feedback": "A virtual image can't be put on a screen."
        }
      ]
    },
    {
      "id": "converging-lens.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Rays parallel to the principal axis pass through a converging lens. Where do they meet?",
      "options": [
        {
          "text": "They never meet",
          "feedback": "That's a diverging lens."
        },
        {
          "text": "At the principal focus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "At 2F",
          "feedback": "Parallel rays meet at F."
        },
        {
          "text": "At the centre of the lens",
          "feedback": "They meet on the far side, at F."
        }
      ]
    },
    {
      "id": "converging-lens.p-def-focus",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the principal focus of a converging lens.",
      "modelAnswer": "The point where rays parallel to the principal axis meet (converge) after passing through the lens.",
      "form": "definition"
    },
    {
      "id": "converging-lens.p-short-beams",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe what happens to a parallel beam of light passing through (a) a converging lens and (b) a diverging lens.",
      "modelAnswer": "(a) The rays converge (come together) to meet at the principal focus.\n(b) The rays diverge (spread out), as if coming from a point on the other side of the lens.",
      "form": "short"
    },
    {
      "id": "converging-lens.p-desc-rays",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to draw a ray diagram to find the image of an object formed by a converging lens.",
      "modelAnswer": "From the top of the object draw a ray parallel to the principal axis; after the lens it passes through the principal focus.\nDraw a second ray from the top of the object straight through the centre of the lens (undeviated).\nThe top of the image is where the two rays cross; draw the image from there to the axis.",
      "form": "descriptive"
    },
    {
      "id": "converging-lens.p-x-focal",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A lens forms a sharp image of a distant tree on a screen. The lens is at the 20.0 cm mark of a metre rule and the screen is at the 32.5 cm mark. State the focal length of the lens.",
      "answer": 12.5,
      "tolerance": 0.15,
      "explanation": "Light from a distant object is almost parallel, so the image forms at the principal focus: f = 32.5 − 20.0 = 12.5 cm.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1
    },
    {
      "id": "converging-lens.p-x-focal-ruler",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A lens is placed at the left end of the shaded strip and a sharp image of a distant window forms at its right end. Read the focal length from the ruler.",
      "answer": 6.4,
      "tolerance": 0.06,
      "explanation": "The strip runs from 2.0 cm to 8.4 cm, so f = 8.4 − 2.0 = 6.4 cm.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1,
      "figure": {
        "alt": "A strip from the lens to the image lies along a ruler marked in centimetres and millimetres, from 0 cm to 10 cm. The left end of the strip from the lens to the image is at the 2 cm mark and the right end is at the 8.4 cm mark.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 104,
            "items": [
              {
                "poly": [
                  [
                    12,
                    46
                  ],
                  [
                    288,
                    46
                  ],
                  [
                    288,
                    84
                  ],
                  [
                    12,
                    84
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  20.0,
                  46,
                  20.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  20.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  22.6,
                  46,
                  22.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  25.2,
                  46,
                  25.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  27.8,
                  46,
                  27.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  30.4,
                  46,
                  30.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  33.0,
                  46,
                  33.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  35.6,
                  46,
                  35.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  38.2,
                  46,
                  38.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  40.8,
                  46,
                  40.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  43.400000000000006,
                  46,
                  43.400000000000006,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  46.0,
                  46,
                  46.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "1",
                "at": [
                  46.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  48.6,
                  46,
                  48.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  51.2,
                  46,
                  51.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  53.800000000000004,
                  46,
                  53.800000000000004,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  56.4,
                  46,
                  56.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  59.0,
                  46,
                  59.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  61.6,
                  46,
                  61.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  64.19999999999999,
                  46,
                  64.19999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  66.80000000000001,
                  46,
                  66.80000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  69.4,
                  46,
                  69.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  72.0,
                  46,
                  72.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "2",
                "at": [
                  72.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  74.6,
                  46,
                  74.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  77.2,
                  46,
                  77.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  79.8,
                  46,
                  79.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  82.4,
                  46,
                  82.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  85.0,
                  46,
                  85.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  87.60000000000001,
                  46,
                  87.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  90.2,
                  46,
                  90.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  92.8,
                  46,
                  92.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  95.39999999999999,
                  46,
                  95.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  98.0,
                  46,
                  98.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "3",
                "at": [
                  98.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  100.60000000000001,
                  46,
                  100.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  103.2,
                  46,
                  103.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  105.8,
                  46,
                  105.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  108.39999999999999,
                  46,
                  108.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  111.0,
                  46,
                  111.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  113.60000000000001,
                  46,
                  113.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  116.2,
                  46,
                  116.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  118.8,
                  46,
                  118.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  121.39999999999999,
                  46,
                  121.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  124.0,
                  46,
                  124.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "4",
                "at": [
                  124.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  126.6,
                  46,
                  126.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  129.2,
                  46,
                  129.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  131.8,
                  46,
                  131.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  134.4,
                  46,
                  134.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  137.0,
                  46,
                  137.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  139.6,
                  46,
                  139.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  142.2,
                  46,
                  142.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  144.8,
                  46,
                  144.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  147.4,
                  46,
                  147.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  150.0,
                  46,
                  150.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  150.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  152.6,
                  46,
                  152.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  155.20000000000002,
                  46,
                  155.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  157.79999999999998,
                  46,
                  157.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  160.4,
                  46,
                  160.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  163.0,
                  46,
                  163.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  165.6,
                  46,
                  165.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  168.20000000000002,
                  46,
                  168.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  170.79999999999998,
                  46,
                  170.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  173.4,
                  46,
                  173.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  176.0,
                  46,
                  176.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "6",
                "at": [
                  176.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  178.6,
                  46,
                  178.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  181.20000000000002,
                  46,
                  181.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  183.79999999999998,
                  46,
                  183.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  186.4,
                  46,
                  186.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  189.0,
                  46,
                  189.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  191.6,
                  46,
                  191.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  194.20000000000002,
                  46,
                  194.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  196.79999999999998,
                  46,
                  196.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  199.4,
                  46,
                  199.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  202.0,
                  46,
                  202.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "7",
                "at": [
                  202.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  204.6,
                  46,
                  204.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  207.20000000000002,
                  46,
                  207.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  209.79999999999998,
                  46,
                  209.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  212.4,
                  46,
                  212.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  215.0,
                  46,
                  215.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  217.6,
                  46,
                  217.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  220.20000000000002,
                  46,
                  220.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  222.79999999999998,
                  46,
                  222.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  225.4,
                  46,
                  225.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  228.0,
                  46,
                  228.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "8",
                "at": [
                  228.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  230.6,
                  46,
                  230.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  233.2,
                  46,
                  233.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  235.8,
                  46,
                  235.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  238.4,
                  46,
                  238.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  241.0,
                  46,
                  241.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  243.6,
                  46,
                  243.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  246.2,
                  46,
                  246.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  248.8,
                  46,
                  248.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  251.4,
                  46,
                  251.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  254.0,
                  46,
                  254.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "9",
                "at": [
                  254.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  256.6,
                  46,
                  256.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  259.2,
                  46,
                  259.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  261.8,
                  46,
                  261.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  264.4,
                  46,
                  264.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  267.0,
                  46,
                  267.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  269.6,
                  46,
                  269.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  272.2,
                  46,
                  272.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  274.8,
                  46,
                  274.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  277.40000000000003,
                  46,
                  277.40000000000003,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  280.0,
                  46,
                  280.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "10",
                "at": [
                  280.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    72.0,
                    26
                  ],
                  [
                    238.4,
                    26
                  ],
                  [
                    238.4,
                    44
                  ],
                  [
                    72.0,
                    44
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  72.0,
                  18,
                  72.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  238.4,
                  18,
                  238.4,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "cm",
                "at": [
                  284,
                  98
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "converging-lens.p-prac-focal",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to find an approximate value for the focal length of a converging lens.",
      "modelAnswer": "Use the lens to form a sharp image of a distant object (e.g. a window across the room) on a screen.\nMeasure the distance from the centre of the lens to the screen: this is the focal length.",
      "form": "practical"
    },
    {
      "id": "converging-lens.p-d-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows parallel rays passing through a converging lens. Which point is the principal focus?",
      "options": [
        {
          "text": "Q",
          "correct": true,
          "feedback": "Yes. Where the parallel rays meet."
        },
        {
          "text": "S",
          "feedback": "The rays meet at Q."
        },
        {
          "text": "P",
          "feedback": "P is on the same side as the incoming light."
        },
        {
          "text": "R",
          "feedback": "The rays meet at Q."
        }
      ],
      "figure": {
        "alt": "Rays parallel to the principal axis pass through a converging lens and meet at a point on the axis to the right of the lens. Points P, Q, R and S are marked on the axis; the rays meet at Q.",
        "panels": [
          {
            "type": "scene",
            "w": 320,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  100.0,
                  315,
                  100.0
                ],
                "thin": true
              },
              {
                "line": [
                  160.0,
                  35.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  154.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  166.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  154.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  166.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  40.0,
                  64.0,
                  160.0,
                  64.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  64.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  40.0,
                  82.0,
                  160.0,
                  82.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  82.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  40.0,
                  118.0,
                  160.0,
                  118.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  118.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  40.0,
                  136.0,
                  160.0,
                  136.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  136.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "text": "P",
                "at": [
                  110,
                  92
                ],
                "anchor": "middle"
              },
              {
                "text": "Q",
                "at": [
                  200,
                  92
                ],
                "anchor": "middle"
              },
              {
                "text": "R",
                "at": [
                  240,
                  92
                ],
                "anchor": "middle"
              },
              {
                "text": "S",
                "at": [
                  280,
                  92
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "converging-lens.p-st-camera",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A camera uses a converging lens to form an image of a distant building on the sensor.",
      "parts": [
        {
          "kind": "mcq",
          "id": "converging-lens.p-st-camera-1",
          "question": "Which describes the image on the sensor?",
          "options": [
            {
              "text": "Real, upright, same size",
              "feedback": "A real image from one lens is inverted."
            },
            {
              "text": "Virtual, inverted, diminished",
              "feedback": "An image on a sensor is real."
            },
            {
              "text": "Virtual, upright, enlarged",
              "feedback": "That's a magnifying glass."
            },
            {
              "text": "Real, inverted, diminished",
              "correct": true,
              "feedback": "Yes. The object is far beyond 2F."
            }
          ]
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-camera-2",
          "question": "Explain why the image is described as real.",
          "modelAnswer": "The rays of light actually meet (pass through it), so it can be formed on a screen (sensor).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-camera-3",
          "question": "The sensor is very close to the principal focus. Explain why.",
          "modelAnswer": "Light from a distant object is (almost) parallel, and parallel rays meet at the principal focus.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-camera-4",
          "question": "State the name of the distance from the lens to the principal focus.",
          "modelAnswer": "The focal length.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "converging-lens.p-beyond-2f",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An object is placed beyond 2F of a converging lens. Which describes the image?",
      "options": [
        {
          "text": "Real, inverted, enlarged",
          "feedback": "That's for an object between F and 2F."
        },
        {
          "text": "Real, inverted, diminished",
          "correct": true,
          "feedback": "Yes. Between F and 2F on the other side."
        },
        {
          "text": "Real, upright, diminished",
          "feedback": "Real images from one lens are inverted."
        },
        {
          "text": "Virtual, upright, enlarged",
          "feedback": "That's for an object inside F."
        }
      ]
    },
    {
      "id": "converging-lens.p-at-2f",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An object is placed at 2F of a converging lens. Where is the image?",
      "options": [
        {
          "text": "On the same side as the object",
          "feedback": "That's a virtual image, for an object inside F."
        },
        {
          "text": "At F on the other side",
          "feedback": "That's for a very distant object."
        },
        {
          "text": "At 2F on the other side, the same size",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "At infinity",
          "feedback": "That's for an object at F."
        }
      ]
    },
    {
      "id": "converging-lens.p-projector",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A projector forms a large image on a screen. Where is the slide placed?",
      "options": [
        {
          "text": "Inside F",
          "feedback": "That gives a virtual image, which can't go on a screen."
        },
        {
          "text": "At 2F",
          "feedback": "That gives a same-size image."
        },
        {
          "text": "Beyond 2F",
          "feedback": "That gives a diminished image."
        },
        {
          "text": "Between F and 2F",
          "correct": true,
          "feedback": "Yes. The image is real, inverted and enlarged."
        }
      ]
    },
    {
      "id": "converging-lens.p-diverging",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What does a diverging lens do to a parallel beam of light?",
      "options": [
        {
          "text": "Leaves it parallel",
          "feedback": "It spreads it out."
        },
        {
          "text": "Brings it to a focus",
          "feedback": "That's a converging lens."
        },
        {
          "text": "Reflects it back",
          "feedback": "Lenses refract light."
        },
        {
          "text": "Spreads it out, as if it came from a principal focus behind the lens",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "converging-lens.p-def-real",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a real image.",
      "modelAnswer": "An image formed where rays of light actually meet, so it can be formed on a screen.",
      "form": "definition"
    },
    {
      "id": "converging-lens.p-short-virtual",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a virtual image can't be formed on a screen.",
      "modelAnswer": "The rays of light don't actually meet at a virtual image.\nThey only appear to come from it when traced back, so no light reaches a screen placed there.",
      "form": "short"
    },
    {
      "id": "converging-lens.p-desc-camera",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A converging lens forms an image of a distant object on a screen. Describe the image fully and state where it forms.",
      "modelAnswer": "The image is real (it is on a screen) and inverted.\nIt is diminished (smaller than the object).\nIt forms at (just beyond) the principal focus on the other side of the lens.",
      "form": "descriptive"
    },
    {
      "id": "converging-lens.p-x-sharp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When finding the focal length of a lens with a distant object, how should the screen be adjusted?",
      "options": [
        {
          "text": "Placed touching the lens",
          "feedback": "The image forms at F, not at the lens."
        },
        {
          "text": "Tilted at 45°",
          "feedback": "Keep it at 90° to the axis and adjust the distance."
        },
        {
          "text": "Moved back and forth until the image is as sharp as possible",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Placed as far away as possible",
          "feedback": "Move it until the image is sharp."
        }
      ],
      "form": "practical"
    },
    {
      "id": "converging-lens.p-d-15f",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ray diagram shows an object between F and 2F of a converging lens. Which describes the image?",
      "options": [
        {
          "text": "Virtual, upright, enlarged",
          "feedback": "The rays really cross, so it's real."
        },
        {
          "text": "Real, upright, same size",
          "feedback": "It's inverted and enlarged."
        },
        {
          "text": "Real, inverted, enlarged",
          "correct": true,
          "feedback": "Yes. It's beyond 2F on the other side."
        },
        {
          "text": "Real, inverted, diminished",
          "feedback": "The image is taller than the object."
        }
      ],
      "figure": {
        "alt": "A converging lens with F and 2F marked on both sides. An object stands between F and 2F on the left. Two rays from its top cross on the right beyond 2F, where an inverted image twice as tall is drawn.",
        "panels": [
          {
            "type": "scene",
            "w": 320,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  100.0,
                  315,
                  100.0
                ],
                "thin": true
              },
              {
                "line": [
                  160.0,
                  35.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  154.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  166.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  154.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  166.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  80.0,
                  96.0,
                  80.0,
                  104.0
                ]
              },
              {
                "text": "2F",
                "at": [
                  80.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  120.0,
                  96.0,
                  120.0,
                  104.0
                ]
              },
              {
                "text": "F",
                "at": [
                  120.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  200.0,
                  96.0,
                  200.0,
                  104.0
                ]
              },
              {
                "text": "F",
                "at": [
                  200.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  240.0,
                  96.0,
                  240.0,
                  104.0
                ]
              },
              {
                "text": "2F",
                "at": [
                  240.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  100.0,
                  100.0,
                  100.0,
                  70.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  280.0,
                  100.0,
                  280.0,
                  160.0
                ],
                "arrow": true,
                "dashed": false
              },
              {
                "line": [
                  100.0,
                  70.0,
                  160.0,
                  70.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  70.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  200.0,
                  100.0,
                  280.0,
                  160.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  100.0,
                  70.0,
                  160.0,
                  100.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  100.0,
                  280.0,
                  160.0
                ],
                "arrow": false,
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "converging-lens.p-st-projector",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A projector lens has a focal length of 10 cm. A slide is placed 15 cm from the lens.",
      "parts": [
        {
          "kind": "written",
          "id": "converging-lens.p-st-projector-1",
          "question": "State whether the slide is beyond 2F, at 2F or between F and 2F.",
          "modelAnswer": "Between F and 2F.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "converging-lens.p-st-projector-2",
          "question": "Which describes the image on the screen?",
          "options": [
            {
              "text": "Virtual, upright, enlarged",
              "feedback": "Images on screens are real."
            },
            {
              "text": "Real, inverted, diminished",
              "feedback": "Between F and 2F gives an enlarged image."
            },
            {
              "text": "Real, upright, same size",
              "feedback": "It's inverted and enlarged."
            },
            {
              "text": "Real, inverted, enlarged",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-projector-3",
          "question": "Explain why slides are put into a projector upside down.",
          "modelAnswer": "The image is inverted, so an upside-down slide gives an upright picture on the screen.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-projector-4",
          "question": "State what happens to the image if the slide is moved to 25 cm from the lens.",
          "modelAnswer": "It becomes diminished (smaller than the slide), still real and inverted (and closer to the lens).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "converging-lens.p-image-at-f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An object is placed exactly at the principal focus of a converging lens. What happens?",
      "options": [
        {
          "text": "The image forms at F on the other side",
          "feedback": "That's for a distant object."
        },
        {
          "text": "A same-size virtual image forms",
          "feedback": "The rays leave parallel."
        },
        {
          "text": "A real image forms at 2F",
          "feedback": "That's for an object at 2F."
        },
        {
          "text": "The rays leave parallel, so no image forms (it is at infinity)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "converging-lens.p-move-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An object moves from far away towards 2F of a converging lens. What happens to the real image?",
      "options": [
        {
          "text": "It becomes virtual",
          "feedback": "It stays real until the object is inside F."
        },
        {
          "text": "It moves towards the lens and gets smaller",
          "feedback": "The opposite."
        },
        {
          "text": "It stays the same size",
          "feedback": "It grows."
        },
        {
          "text": "It moves away from the lens and gets bigger",
          "correct": true,
          "feedback": "Yes. From F towards 2F, growing to the same size."
        }
      ]
    },
    {
      "id": "converging-lens.p-half-cover",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The top half of a converging lens is covered with card. What happens to the image on the screen?",
      "options": [
        {
          "text": "The image becomes upright",
          "feedback": "It is still inverted."
        },
        {
          "text": "No image forms",
          "feedback": "Half the lens still focuses light."
        },
        {
          "text": "Only the bottom half of the image forms",
          "feedback": "Rays from every point still pass through the lower half."
        },
        {
          "text": "A complete image still forms, but it is dimmer",
          "correct": true,
          "feedback": "Yes. Every part of the lens forms the whole image."
        }
      ]
    },
    {
      "id": "converging-lens.p-fat-lens",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two converging lenses are made of the same glass. Lens A is more curved (fatter) than lens B. Which is correct?",
      "options": [
        {
          "text": "A has the longer focal length",
          "feedback": "Fatter lenses focus closer."
        },
        {
          "text": "They have the same focal length",
          "feedback": "The curvature matters."
        },
        {
          "text": "A is a diverging lens",
          "feedback": "Both are converging."
        },
        {
          "text": "A has the shorter focal length",
          "correct": true,
          "feedback": "Yes. More curved surfaces bend light more."
        }
      ]
    },
    {
      "id": "converging-lens.p-def-virtual",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a virtual image.",
      "modelAnswer": "An image from which rays only appear to come (found by tracing diverging rays backwards); it can't be formed on a screen.",
      "form": "definition"
    },
    {
      "id": "converging-lens.p-desc-compare-images",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Compare the images formed by a converging lens when the object is (a) beyond 2F and (b) between F and 2F, and give a use for each.",
      "modelAnswer": "(a) Real, inverted, diminished, formed between F and 2F on the other side.\nUse: a camera (or the eye).\n(b) Real, inverted, enlarged, formed beyond 2F on the other side.\nUse: a projector.",
      "form": "descriptive"
    },
    {
      "id": "converging-lens.p-prac-image",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to investigate how the image distance from a converging lens depends on the object distance.",
      "modelAnswer": "Set up an illuminated object (a lamp behind a cut-out shape), the lens in a holder and a screen in a line on a bench.\nPlace the object at a measured distance u from the lens (beyond F) and move the screen until the image is sharpest; measure the image distance v with a metre rule.\nRepeat for several object distances, keeping the same lens, and repeat each reading.\nRecord u and v in a table and plot a graph of v against u.",
      "form": "practical"
    },
    {
      "id": "converging-lens.p-x-dim",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student finds it hard to judge exactly where the image on the screen is sharpest. What is the best way to improve the measurement of the image distance?",
      "options": [
        {
          "text": "Use a stopwatch",
          "feedback": "Time isn't measured."
        },
        {
          "text": "Measure the lens diameter",
          "feedback": "That's not the image distance."
        },
        {
          "text": "Move the screen both ways to find the sharp positions and take the average",
          "correct": true,
          "feedback": "Yes. This reduces the judgement error."
        },
        {
          "text": "Use a brighter lamp only",
          "feedback": "Judgement of sharpness is the problem."
        }
      ],
      "form": "practical"
    },
    {
      "id": "converging-lens.p-d-3f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The ray diagram shows an object beyond 2F of a converging lens. The object is moved to 2F. What happens to the image?",
      "options": [
        {
          "text": "It moves to F and gets smaller",
          "feedback": "Closer objects give images further away and bigger."
        },
        {
          "text": "It stays in the same place",
          "feedback": "The image moves when the object moves."
        },
        {
          "text": "It moves to 2F on the other side and becomes the same size as the object",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It becomes virtual",
          "feedback": "It stays real while the object is beyond F."
        }
      ],
      "figure": {
        "alt": "A converging lens with F and 2F marked. An object stands beyond 2F on the left. Two rays from its top cross on the right between F and 2F, where a small inverted image is drawn.",
        "panels": [
          {
            "type": "scene",
            "w": 320,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  100.0,
                  315,
                  100.0
                ],
                "thin": true
              },
              {
                "line": [
                  160.0,
                  35.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  154.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  166.0,
                  43.0,
                  160.0,
                  35.0
                ]
              },
              {
                "line": [
                  154.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  166.0,
                  157.0,
                  160.0,
                  165.0
                ]
              },
              {
                "line": [
                  80.0,
                  96.0,
                  80.0,
                  104.0
                ]
              },
              {
                "text": "2F",
                "at": [
                  80.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  120.0,
                  96.0,
                  120.0,
                  104.0
                ]
              },
              {
                "text": "F",
                "at": [
                  120.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  200.0,
                  96.0,
                  200.0,
                  104.0
                ]
              },
              {
                "text": "F",
                "at": [
                  200.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  240.0,
                  96.0,
                  240.0,
                  104.0
                ]
              },
              {
                "text": "2F",
                "at": [
                  240.0,
                  118.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  40.0,
                  100.0,
                  40.0,
                  70.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  220.0,
                  100.0,
                  220.0,
                  115.0
                ],
                "arrow": true,
                "dashed": false
              },
              {
                "line": [
                  40.0,
                  70.0,
                  160.0,
                  70.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  70.0,
                  200.0,
                  100.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  200.0,
                  100.0,
                  240.0,
                  130.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  40.0,
                  70.0,
                  160.0,
                  100.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  160.0,
                  100.0,
                  240.0,
                  120.0
                ],
                "arrow": false,
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "converging-lens.p-st-ray-diagram",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "An object 2.0 cm tall stands 6.0 cm from a converging lens of focal length 4.0 cm. A student draws a full-size ray diagram.",
      "parts": [
        {
          "kind": "written",
          "id": "converging-lens.p-st-ray-diagram-1",
          "question": "State the two rays the student should draw from the top of the object.",
          "modelAnswer": "A ray parallel to the principal axis, refracted through the principal focus.\nA ray through the centre of the lens, which goes straight on.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "converging-lens.p-st-ray-diagram-2",
          "question": "The rays cross 12 cm from the lens, 4.0 cm below the axis. Describe the image fully.",
          "modelAnswer": "Real (the rays meet).\nInverted (below the axis).\nEnlarged (4.0 cm tall, twice the object's height).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "converging-lens.p-st-ray-diagram-3",
          "question": "Which device uses this arrangement?",
          "options": [
            {
              "text": "A camera",
              "feedback": "A camera has the object beyond 2F."
            },
            {
              "text": "A periscope",
              "feedback": "That uses mirrors or prisms."
            },
            {
              "text": "A projector",
              "correct": true,
              "feedback": "Yes. Object between F and 2F."
            },
            {
              "text": "A magnifying glass",
              "feedback": "That needs the object inside F."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
