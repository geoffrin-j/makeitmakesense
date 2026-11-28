import type { Topic } from "../../schema";

export const lensUses: Topic = {
  id: "lens-uses",
  title: "Magnifying glasses and spectacles",
  summary: "Extended: a magnifying glass makes a beetle look huge, and spectacles let blurry words come into focus. Virtual images from a converging lens, and correcting long and short sight.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** you look through a magnifying glass at a beetle 3 cm away. The lens has a focal length of 5 cm. The beetle looks bigger and the right way up."],
      question: {
        kind: "mcq",
        id: "lens-uses.beetle",
        question: "Could you show this image on a screen?",
        options: [
          { text: "No: it's a virtual image", correct: true, feedback: "Yes. With the object closer than F, the rays spread out after the lens and only seem to come from the image." },
          { text: "Yes, on a screen behind the lens", feedback: "No rays meet there; the image is virtual." },
          { text: "Yes, but it would be upside down", feedback: "There's no real image to project." },
        ],
      },
    },
    {
      type: "visual",
      visual: "lens-rays",
      caption: "Move the slider to the smallest object distances (closer than F).",
    },
    {
      type: "chat",
      messages: [
        "**Extended: ray diagram for a virtual image.** Place the object between the lens and F. Draw a ray from the top of the object parallel to the axis; it refracts through F on the far side. Draw a ray through the centre; it goes straight on. After the lens these two rays **diverge**: they never meet.",
        "Extend both rays **backwards** as dashed lines. They meet on the same side as the object, further from the lens. That is the top of the **virtual image**: upright, enlarged, and on the same side of the lens as the object.",
      ],
    },
    {
      type: "name-it",
      term: "Magnifying glass",
      statement: "Extended: a single converging lens used with the object closer to the lens than the principal focus (between F and the lens). The eye looks through the lens and sees a virtual, upright, enlarged image.",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student holds a magnifying glass 30 cm from a page. The lens has a focal length of 10 cm. The writing looks small and upside down."],
      question: {
        kind: "mcq",
        id: "lens-uses.too-far",
        question: "What should they do to see the words magnified?",
        options: [
          { text: "Move the lens closer, so the page is less than 10 cm away", correct: true, feedback: "Yes. A magnifier only works with the object inside F." },
          { text: "Move the lens further away", feedback: "Further away gives a smaller, inverted image." },
          { text: "Use a diverging lens", feedback: "A diverging lens always gives a smaller image." },
          { text: "Nothing: magnifiers always show things upside down", feedback: "Used properly (object inside F) the image is upright." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: correcting eyesight.** The eye's lens forms a real image on the retina.",
        "**Short sight** (myopia): you can see near objects clearly, but distant objects are blurred, because the eye focuses light from them **in front of** the retina. The eye converges light too much. Correction: a **diverging** lens, which spreads the rays out a little first so they focus on the retina.",
        "**Long sight** (hyperopia): you can see distant objects clearly, but near objects are blurred, because light from them would focus **behind** the retina. The eye doesn't converge light enough. Correction: a **converging** lens, which adds extra converging so the rays focus on the retina.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lens-uses.short-sight",
        question: "**Extended:** a student can't read the board at the front of the classroom but reads her book easily. Which lens corrects this?",
        options: [
          { text: "A diverging lens", correct: true, feedback: "Yes. She is short-sighted: distant light focuses in front of the retina." },
          { text: "A converging lens", feedback: "Converging lenses correct long sight." },
          { text: "A plane piece of glass", feedback: "It wouldn't change where the light focuses." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "lens-uses.teach",
      prompt: "Teach it (Extended): explain what causes short sight and how a lens corrects it.",
      modelAnswer:
        "In a short-sighted eye, light from a distant object is focused in front of the retina, because the eye's lens converges the light too much (or the eyeball is too long). So distant objects look blurred. A diverging lens in front of the eye makes the rays spread out slightly before they enter the eye, so the eye's lens now focuses them on the retina and the image is sharp.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "lens-uses.exam-magnifier",
          question: "**Extended:** a converging lens is used as a magnifying glass. Where is the object?",
          options: [
            { text: "Between the lens and the principal focus", correct: true, feedback: "Yes." },
            { text: "At the principal focus", feedback: "At F no image forms." },
            { text: "Between F and 2F", feedback: "That gives a real, inverted image." },
            { text: "Beyond 2F", feedback: "That gives a real, diminished image." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "lens-uses.exam-long",
          question: "**Extended:** a man is long-sighted. (a) State which type of lens corrects long sight. (b) Explain why it works. [3]",
          modelAnswer: "(a) A converging lens.\n(b) Without correction, light from near objects is focused behind the retina.\nThe converging lens converges the rays more, so they focus on the retina.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Magnifying glass", meaning: "Extended: a converging lens with the object closer than F, giving a virtual, upright, enlarged image." },
        { term: "Short sight", meaning: "Extended: distant objects blurred; image forms in front of the retina; corrected with a diverging lens." },
        { term: "Long sight", meaning: "Extended: near objects blurred; image would form behind the retina; corrected with a converging lens." },
      ],
      points: [
        "Extended: virtual image ray diagram: rays diverge after the lens; extend them back (dashed) to find the image.",
        "Virtual image from a converging lens: same side as the object, upright, enlarged.",
      ],
      mistakes: ["Short sight → diverging lens; long sight → converging lens. Don't swap them.", "Extensions behind the lens are dashed."],
      examTips: ["Say where the light focuses (in front of or behind the retina), then name the lens."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lens-uses.p-magnifier",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** a converging lens is used as a magnifying glass. Where must the object be placed?",
      "options": [
        {
          "text": "Beyond 2F",
          "feedback": "That gives a smaller, inverted, real image."
        },
        {
          "text": "Closer to the lens than the principal focus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Exactly at F",
          "feedback": "At F no image forms."
        },
        {
          "text": "Exactly at 2F",
          "feedback": "That gives a same-size real image."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-short-lens",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** which type of lens corrects short sight?",
      "options": [
        {
          "text": "A diverging lens",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A converging lens",
          "feedback": "That corrects long sight."
        },
        {
          "text": "A prism",
          "feedback": "Spectacles use lenses."
        },
        {
          "text": "A plane mirror",
          "feedback": "Spectacles use lenses."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-long-cause",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a long-sighted person can't read a book clearly. Where does the eye focus light from the book?",
      "options": [
        {
          "text": "On the retina",
          "feedback": "Then the book would be clear."
        },
        {
          "text": "Behind the retina",
          "correct": true,
          "feedback": "Yes. The eye doesn't converge the light enough."
        },
        {
          "text": "On the lens",
          "feedback": "The eye focuses light onto (or near) the retina."
        },
        {
          "text": "In front of the retina",
          "feedback": "That's short sight."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-mag-image",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which describes the image seen through a magnifying glass?",
      "options": [
        {
          "text": "Real, inverted, enlarged",
          "feedback": "That's a projector."
        },
        {
          "text": "Virtual, upright, enlarged",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Virtual, inverted, diminished",
          "feedback": "It's upright and enlarged."
        },
        {
          "text": "Real, upright, same size",
          "feedback": "It's virtual and enlarged."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-short-long",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** state the type of lens used to correct long sight and explain how it helps.",
      "modelAnswer": "A converging lens.\nIt converges the light before it enters the eye, so the image forms on the retina instead of behind it.",
      "form": "short",
      "extended": true
    },
    {
      "id": "lens-uses.p-desc-short",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe short sight, its cause, and how it is corrected.",
      "modelAnswer": "Short-sighted people can see near objects clearly but distant objects are blurred.\nLight from distant objects is focused in front of the retina (the eye converges the light too much).\nA diverging lens spreads the rays slightly before they enter the eye, so they focus on the retina.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "lens-uses.p-mag-move",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an object is inside F of a magnifying glass. It is moved closer to F (but still inside it). What happens to the virtual image?",
      "options": [
        {
          "text": "It becomes real",
          "feedback": "It stays virtual until the object passes F."
        },
        {
          "text": "It gets larger and further away from the lens",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It turns upside down",
          "feedback": "It stays upright."
        },
        {
          "text": "It gets smaller and closer",
          "feedback": "The opposite."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-both",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an older person needs spectacles to read but sees distant objects clearly. Which statement is correct?",
      "options": [
        {
          "text": "They need plain glass",
          "feedback": "They need converging lenses."
        },
        {
          "text": "They are short-sighted and need diverging lenses",
          "feedback": "Short sight blurs distant objects."
        },
        {
          "text": "They are long-sighted and need diverging lenses",
          "feedback": "Long sight needs converging lenses."
        },
        {
          "text": "They are long-sighted and need converging lenses",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-short-where",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does a diverging lens correct short sight?",
      "options": [
        {
          "text": "It converges the rays more",
          "feedback": "A short-sighted eye already converges too much."
        },
        {
          "text": "It makes the image bigger",
          "feedback": "It moves the focus back onto the retina."
        },
        {
          "text": "It spreads the rays out so the eye's lens focuses them further back, on the retina",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It reflects light into the eye",
          "feedback": "Lenses refract light."
        }
      ],
      "extended": true
    },
    {
      "id": "lens-uses.p-short-mag",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** describe how a single converging lens is used as a magnifying glass, and the image it gives.",
      "modelAnswer": "The object is placed between the lens and its principal focus (closer than F), and the eye looks through the lens.\nThe image is virtual, upright and enlarged, on the same side of the lens as the object.",
      "form": "short",
      "extended": true
    },
    {
      "id": "lens-uses.p-desc-virtual-ray",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe how to draw a ray diagram for the image formed by a magnifying glass.",
      "modelAnswer": "Place the object between the lens and F; from its top draw a ray parallel to the axis, refracting through F on the far side, and a ray straight through the centre.\nThe two rays diverge after the lens and never meet.\nExtend both back (dashed) to where they meet on the object's side: this is the top of the virtual, upright, enlarged image.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "lens-uses.p-d-virtual",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the ray diagram shows an object between a converging lens and its principal focus. Which describes the image?",
      "options": [
        {
          "text": "Real, upright, same size",
          "feedback": "It's virtual and enlarged."
        },
        {
          "text": "Virtual, inverted, diminished",
          "feedback": "It's upright and enlarged."
        },
        {
          "text": "Real, inverted, enlarged, on the far side",
          "feedback": "The rays diverge and never meet on the far side."
        },
        {
          "text": "Virtual, upright, enlarged, on the same side as the object",
          "correct": true,
          "feedback": "Yes. Traced back, the rays meet behind the object."
        }
      ],
      "figure": {
        "alt": "A converging lens with F marked. An object stands between the lens and F on the left. Two rays from its top spread out after the lens; dashed lines traced back from them meet on the left, behind the object, at a larger upright image.",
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
                  140.0,
                  100.0,
                  140.0,
                  70.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  120.0,
                  100.0,
                  120.0,
                  40.0
                ],
                "arrow": true,
                "dashed": true
              },
              {
                "line": [
                  140.0,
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
                  220.0,
                  115.0
                ],
                "arrow": false,
                "accent": true
              },
              {
                "line": [
                  140.0,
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
                  200.0,
                  160.0
                ],
                "arrow": false,
                "accent": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "lens-uses.p-st-eye",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a student can read a book clearly but can't see distant road signs.",
      "parts": [
        {
          "kind": "written",
          "id": "lens-uses.p-st-eye-1",
          "question": "Name this eye defect.",
          "modelAnswer": "Short sight (myopia).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "lens-uses.p-st-eye-2",
          "question": "State where light from a distant sign is focused in the student's eye.",
          "modelAnswer": "In front of the retina.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "lens-uses.p-st-eye-3",
          "question": "Name the type of lens that corrects this.",
          "modelAnswer": "A diverging lens.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "lens-uses.p-st-eye-4",
          "question": "Explain how the lens corrects the defect.",
          "modelAnswer": "It makes the light rays diverge (spread out) before they reach the eye.\nSo the eye's lens focuses them further back, on the retina.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
