import type { Topic } from "../../schema";

export const refraction: Topic = {
  id: "refraction",
  title: "Refraction of light",
  summary: "A straw in a glass of water looks bent at the surface. Why light changes direction between materials, the experiment with glass blocks, and (Extended) refractive index.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Put a straw in a glass of water and look from the side. The straw seems to bend sharply where it enters the water."],
      question: {
        kind: "mcq",
        id: "refraction.straw",
        question: "What is really happening?",
        options: [
          { text: "Light from the straw changes direction as it leaves the water, so the straw seems to be in a different place", correct: true, feedback: "Yes. Light refracts at the water–air boundary." },
          { text: "The water bends the straw", feedback: "Take it out: it's straight. Only the light changes direction." },
          { text: "The glass reflects the light", feedback: "It's refraction at the water surface, not reflection." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Refraction** is the change in direction of light when it passes from one transparent material (medium) into another, because its **speed changes**. Light travels more slowly in glass and water than in air.",
        "As with reflection, draw the **normal** at 90° to the boundary. The **angle of incidence** i is between the incident ray and the normal; the **angle of refraction** r is between the refracted ray and the normal.",
      ],
    },
    {
      type: "visual",
      visual: "refraction",
      caption: "Change the angle of incidence for light going into glass, then for light coming out.",
    },
    {
      type: "chat",
      messages: [
        "At a boundary between two mediums:\n- **into a denser medium** (air → glass), light slows down and bends **towards** the normal: r is smaller than i\n- **into a less dense medium** (glass → air), light speeds up and bends **away from** the normal\n- along the normal (i = 0°), light passes straight through without changing direction, but it still changes speed.",
        "Some light is always reflected at the boundary as well (partial reflection).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Experiment: refraction by a glass block.** Put a rectangular glass block on paper and draw round it. Shine a narrow ray from a ray box at the block and mark the ray going in and coming out with crosses. Remove the block, join the points, and draw the normals. Measure i and r with a protractor. Repeat for other angles of incidence, and for other shapes: a semicircular block, a triangular prism.",
        "With a rectangular block, the ray comes out **parallel** to the ray going in, but shifted sideways, because it bends towards the normal going in and by the same amount away from it coming out.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "refraction.out",
        question: "A ray inside a glass block reaches the edge at 20° to the normal and passes into air. What is the angle of refraction?",
        options: [
          { text: "More than 20°", correct: true, feedback: "Yes. Going into air it speeds up and bends away from the normal." },
          { text: "Less than 20°", feedback: "That would be going into a denser medium." },
          { text: "Exactly 20°", feedback: "Only a ray along the normal (0°) doesn't bend." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "**Extended:** how much a material bends light is measured by its refractive index.",
      term: "Refractive index, n",
      statement: "The ratio of the speeds of a wave in two different regions: n = speed of light in air (vacuum) ÷ speed of light in the material. It is also given by n = sin i ÷ sin r, for light going from air into the material. n has no unit; for glass it is about 1.5.",
      formula: "n = \\frac{\\sin i}{\\sin r}",
    },
    {
      type: "worked",
      problem: "**Extended:** light passes from air into a plastic block. The angle of incidence is 50° and the angle of refraction is 31°. Calculate the refractive index of the plastic.",
      steps: ["n = sin i ÷ sin r = sin 50° ÷ sin 31°.", "= 0.766 ÷ 0.515."],
      answer: "n = 1.49 (about 1.5)",
    },
    {
      type: "worked",
      problem: "**Extended:** light enters glass of refractive index 1.5 at an angle of incidence of 40°. Calculate the angle of refraction.",
      steps: ["sin r = sin i ÷ n = sin 40° ÷ 1.5 = 0.643 ÷ 1.5 = 0.429.", "r = sin⁻¹ 0.429."],
      answer: "r = 25°",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student calculates n for a block as sin 30° ÷ sin 45° = 0.71."],
      question: {
        kind: "mcq",
        id: "refraction.trap-n",
        question: "Light went from air into the block. What has gone wrong?",
        options: [
          { text: "The angles are the wrong way round: the larger angle (in air) is i, so n = sin 45° ÷ sin 30° = 1.41", correct: true, feedback: "Yes. n for a material is always more than 1." },
          { text: "Nothing: n can be less than 1", feedback: "For a material compared with air, n is more than 1." },
          { text: "They should divide the angles, not their sines", feedback: "n uses the sines, but the angles are the wrong way round." },
          { text: "They should add the sines", feedback: "n is a ratio: sin i ÷ sin r." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "refraction.teach",
      prompt: "Teach it: describe how to use a ray box and a rectangular glass block to measure angles of incidence and refraction.",
      modelAnswer:
        "Place the glass block on paper and draw round it. Shine a narrow ray of light from a ray box at one side of the block at an angle. Mark the incident ray and the emerging ray with two crosses each. Remove the block, draw the rays, and join the point where the ray entered to where it left to show the ray inside the glass. Draw the normal where the ray enters, at 90° to the surface, and measure the angle of incidence and the angle of refraction from the normal with a protractor. Repeat for several angles.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "refraction.exam-towards",
          question: "Light passes from air into water. Which statement is correct?",
          options: [
            { text: "It slows down and bends towards the normal", correct: true, feedback: "Yes." },
            { text: "It speeds up and bends towards the normal", feedback: "It slows down in water." },
            { text: "It slows down and bends away from the normal", feedback: "Slowing down bends it towards the normal." },
            { text: "Its speed doesn't change", feedback: "Refraction is caused by a change in speed." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "refraction.exam-n",
          question: "**Extended:** light passes from air into a liquid. The angle of incidence is 45° and the angle of refraction is 32°. Calculate the refractive index of the liquid. [2]",
          modelAnswer: "n = sin i ÷ sin r = sin 45° ÷ sin 32°.\nn = 1.33 (1.3).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Refraction", meaning: "The change in direction of light at a boundary because its speed changes." },
        { term: "Angle of refraction", meaning: "The angle between the refracted ray and the normal." },
        { term: "Refractive index", meaning: "Extended: the ratio of the speeds of a wave in two regions (speed in air ÷ speed in the material)." },
      ],
      formulas: [{ tex: "n = \\frac{\\sin i}{\\sin r}", note: "Extended. Air into the material; n has no unit." }],
      points: [
        "Into glass or water: slower, bends towards the normal. Out into air: faster, bends away.",
        "Along the normal: no change in direction.",
        "Rectangular block: the emerging ray is parallel to the incident ray.",
        "Experiment: ray box, block on paper, mark rays with crosses, draw normals, measure with a protractor.",
      ],
      mistakes: ["Angles are from the normal.", "In n = sin i ÷ sin r, i is the angle in air (the larger angle)."],
      examTips: ["Set your calculator to degrees.", "Give n without a unit."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "refraction.p-cause",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What causes light to refract when it passes from air into glass?",
      "options": [
        {
          "text": "The glass absorbs it",
          "feedback": "It's the change of speed."
        },
        {
          "text": "Its speed changes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its colour changes",
          "feedback": "The colour stays the same."
        },
        {
          "text": "It reflects inside the glass",
          "feedback": "Refraction is caused by the change of speed."
        }
      ]
    },
    {
      "id": "refraction.p-towards",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Light passes at an angle from air into water. Which way does it bend?",
      "options": [
        {
          "text": "It doesn't bend",
          "feedback": "It bends when it enters at an angle."
        },
        {
          "text": "Back into the air",
          "feedback": "That would be reflection."
        },
        {
          "text": "Towards the normal",
          "correct": true,
          "feedback": "Yes. It slows down."
        },
        {
          "text": "Away from the normal",
          "feedback": "That's going from water into air."
        }
      ]
    },
    {
      "id": "refraction.p-along-normal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ray of light hits a glass block along the normal (angle of incidence 0°). What happens?",
      "options": [
        {
          "text": "It bends towards the normal",
          "feedback": "Along the normal there is no change of direction."
        },
        {
          "text": "It goes straight through without changing direction",
          "correct": true,
          "feedback": "Yes. Its speed still changes."
        },
        {
          "text": "It bends away from the normal",
          "feedback": "It doesn't change direction."
        },
        {
          "text": "It is totally internally reflected",
          "feedback": "TIR needs light inside the denser medium at more than c."
        }
      ]
    },
    {
      "id": "refraction.p-slower",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How does the speed of light in glass compare with its speed in air?",
      "options": [
        {
          "text": "Light can't travel in glass",
          "feedback": "Glass is transparent."
        },
        {
          "text": "It is slower in glass",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is the same",
          "feedback": "If it were, light wouldn't refract."
        },
        {
          "text": "It is faster in glass",
          "feedback": "Light slows down in glass."
        }
      ]
    },
    {
      "id": "refraction.p-def-angle-r",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define the angle of refraction.",
      "modelAnswer": "The angle between the refracted ray and the normal.",
      "form": "definition"
    },
    {
      "id": "refraction.p-short-straw",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A straw in a glass of water appears bent at the surface. Name the effect and state its cause.",
      "modelAnswer": "Refraction.\nLight changes speed as it passes from water into air (so it changes direction).",
      "form": "short"
    },
    {
      "id": "refraction.p-calc-n-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** light passes from air into glass. The angle of incidence is 30° and the angle of refraction is 19°. Calculate the refractive index of the glass.",
      "modelAnswer": "n = sin i ÷ sin r = sin 30° ÷ sin 19°.\nn = 1.5.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Refractive index",
            "value": 1.53578
          }
        ],
        "method": [
          {
            "text": "Uses n = sin i ÷ sin r: sin 30° ÷ sin 19°",
            "eq": "snell",
            "value": 0.325568
          }
        ]
      }
    },
    {
      "id": "refraction.p-desc-block",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to show the refraction of light by a rectangular glass block.",
      "modelAnswer": "Place the block on paper, draw round it and shine a narrow ray from a ray box at one face at an angle.\nMark the incident and emerging rays with crosses; remove the block and join them to show the ray inside the glass.\nDraw the normal and measure the angles of incidence and refraction with a protractor (the ray bends towards the normal going in).",
      "form": "descriptive"
    },
    {
      "id": "refraction.p-x-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does a student use a narrow ray of light from a ray box, rather than a wide beam, to measure angles of refraction?",
      "options": [
        {
          "text": "A narrow ray gives a clear line whose direction can be marked accurately",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A narrow ray refracts more",
          "feedback": "The width doesn't change the refraction."
        },
        {
          "text": "A narrow ray is brighter",
          "feedback": "It's about marking the ray's position accurately."
        },
        {
          "text": "A wide beam can't enter glass",
          "feedback": "It can; it's just hard to mark."
        }
      ],
      "form": "practical"
    },
    {
      "id": "refraction.p-x-crosses",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When marking the path of a ray with two crosses, where should the crosses be placed?",
      "options": [
        {
          "text": "As close together as possible",
          "feedback": "Close crosses give a less accurate direction."
        },
        {
          "text": "Well apart along the ray",
          "correct": true,
          "feedback": "Yes. It gives the direction more accurately."
        },
        {
          "text": "At the edge of the paper only",
          "feedback": "Two crosses well apart along the ray."
        },
        {
          "text": "On the glass block",
          "feedback": "Mark on the paper along the ray outside the block."
        }
      ],
      "form": "practical"
    },
    {
      "id": "refraction.p-x-dark",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why are ray-box experiments done in a darkened room?",
      "options": [
        {
          "text": "To make the light travel faster",
          "feedback": "It doesn't change the speed."
        },
        {
          "text": "To keep the block cool",
          "feedback": "It's so you can see the rays."
        },
        {
          "text": "Because light only refracts in the dark",
          "feedback": "Refraction happens anyway; darkness helps you see the rays."
        },
        {
          "text": "So the rays can be seen clearly",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "refraction.p-d-in",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows light passing from air into glass. What happens to the light at the boundary?",
      "options": [
        {
          "text": "It slows down and bends towards the normal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is totally internally reflected",
          "feedback": "It passes into the glass."
        },
        {
          "text": "It slows down and bends away from the normal",
          "feedback": "Slowing down bends it towards the normal."
        },
        {
          "text": "It speeds up and bends towards the normal",
          "feedback": "It slows down in glass."
        }
      ],
      "figure": {
        "alt": "A ray of light passes from air (top) into glass (bottom). The dashed normal is drawn. In the glass the ray is closer to the normal than in the air.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    0,
                    85.0
                  ],
                  [
                    240,
                    85.0
                  ],
                  [
                    240,
                    170
                  ],
                  [
                    0,
                    170
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  120.0,
                  8,
                  120.0,
                  162
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "air",
                "at": [
                  232,
                  18
                ],
                "anchor": "end"
              },
              {
                "text": "glass",
                "at": [
                  232,
                  162
                ],
                "anchor": "end"
              },
              {
                "line": [
                  67.0,
                  138.0,
                  93.5,
                  111.5
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  93.5,
                  111.5,
                  120.0,
                  85.0
                ],
                "accent": true
              },
              {
                "line": [
                  120.0,
                  85.0,
                  137.6,
                  51.9
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  137.6,
                  51.9,
                  155.2,
                  18.8
                ],
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "refraction.p-st-block",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A ray of light enters a rectangular glass block at an angle of incidence of 40°.",
      "parts": [
        {
          "kind": "mcq",
          "id": "refraction.p-st-block-1",
          "question": "Inside the block, how does the ray compare with the ray in air?",
          "options": [
            {
              "text": "It is along the surface",
              "feedback": "That happens only at the critical angle, leaving glass."
            },
            {
              "text": "It is further from the normal",
              "feedback": "Into glass it bends towards the normal."
            },
            {
              "text": "It is closer to the normal",
              "correct": true,
              "feedback": "Yes. It slows down and bends towards the normal."
            },
            {
              "text": "It is in the same direction",
              "feedback": "It refracts."
            }
          ]
        },
        {
          "kind": "written",
          "id": "refraction.p-st-block-2",
          "question": "Explain why the ray changes direction at the boundary.",
          "modelAnswer": "Its speed decreases as it enters the glass.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "refraction.p-st-block-3",
          "question": "Describe the direction of the ray when it leaves the opposite face of the block.",
          "modelAnswer": "Parallel to the incident ray (but shifted sideways).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "refraction.p-st-block-4",
          "question": "State the angle of incidence for which the ray passes straight into the block without bending.",
          "modelAnswer": "0° (along the normal).",
          "marks": 1
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "A ray of light enters the top face of a rectangular glass block at an angle, bends towards the normal inside the block, and leaves the bottom face.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 180,
            "items": [
              {
                "poly": [
                  [
                    40,
                    50
                  ],
                  [
                    220,
                    50
                  ],
                  [
                    220,
                    130
                  ],
                  [
                    40,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  80
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  137.9,
                  100,
                  137.9,
                  170
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  62.2,
                  5,
                  81.1,
                  27.5
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  81.1,
                  27.5,
                  100,
                  50
                ],
                "accent": true
              },
              {
                "line": [
                  100,
                  50,
                  137.9,
                  130
                ],
                "accent": true
              },
              {
                "line": [
                  137.9,
                  130,
                  156.8,
                  152.5
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  156.8,
                  152.5,
                  175.7,
                  175
                ],
                "accent": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "refraction.p-away",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Light passes at an angle from glass into air. Which statement is correct?",
      "options": [
        {
          "text": "It speeds up and bends towards the normal",
          "feedback": "Speeding up bends it away from the normal."
        },
        {
          "text": "It doesn't change direction",
          "feedback": "It refracts unless it is along the normal."
        },
        {
          "text": "It speeds up and bends away from the normal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It slows down and bends away from the normal",
          "feedback": "It speeds up going into air."
        }
      ]
    },
    {
      "id": "refraction.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A ray passes through a rectangular glass block. How is the emerging ray related to the incident ray?",
      "options": [
        {
          "text": "It continues in exactly the same line",
          "feedback": "It is shifted sideways."
        },
        {
          "text": "It is at right angles to it",
          "feedback": "The two refractions cancel out in direction."
        },
        {
          "text": "It is parallel to it",
          "correct": true,
          "feedback": "Yes. It bends equally in opposite directions at the two faces."
        },
        {
          "text": "It is reflected back",
          "feedback": "It passes through."
        }
      ]
    },
    {
      "id": "refraction.p-n-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the refractive index of a material is…",
      "options": [
        {
          "text": "the speed of light in air (vacuum) divided by the speed of light in the material",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the angle of refraction divided by the angle of incidence",
          "feedback": "n = sin i ÷ sin r, using sines."
        },
        {
          "text": "the critical angle of the material",
          "feedback": "n = 1 ÷ sin c, but n isn't an angle."
        },
        {
          "text": "the speed of light in the material divided by the speed in air",
          "feedback": "That's upside down; n is more than 1."
        }
      ],
      "extended": true
    },
    {
      "id": "refraction.p-n-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** glass has a refractive index of 1.5. Light travels at 3.0 × 10⁸ m/s in air. What is its speed in the glass?",
      "options": [
        {
          "text": "4.5 × 10⁸ m/s",
          "feedback": "Light slows down in glass."
        },
        {
          "text": "1.5 × 10⁸ m/s",
          "feedback": "Divide by 1.5: 2.0 × 10⁸."
        },
        {
          "text": "3.0 × 10⁸ m/s",
          "feedback": "It is slower in glass."
        },
        {
          "text": "2.0 × 10⁸ m/s",
          "correct": true,
          "feedback": "Yes. 3.0 × 10⁸ ÷ 1.5."
        }
      ],
      "extended": true
    },
    {
      "id": "refraction.p-short-n-speed",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** water has a refractive index of 1.33. Explain what this tells you about the speed of light in water.",
      "modelAnswer": "Light travels 1.33 times faster in air (vacuum) than in water.\nSo the speed of light in water is 3.0 × 10⁸ ÷ 1.33 = 2.3 × 10⁸ m/s (it is slower).",
      "form": "short",
      "extended": true
    },
    {
      "id": "refraction.p-calc-n",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a ray passes from air into a liquid. The angle of incidence is 45° and the angle of refraction is 28°. Calculate the refractive index of the liquid.",
      "modelAnswer": "n = sin i ÷ sin r = sin 45° ÷ sin 28° = 0.707 ÷ 0.469.\nn = 1.5.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Refractive index",
            "value": 1.50618
          }
        ],
        "method": [
          {
            "text": "Uses n = sin i ÷ sin r: sin 45° ÷ sin 28°",
            "eq": "snell",
            "value": 0.469472
          }
        ]
      }
    },
    {
      "id": "refraction.p-calc-speed",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a plastic has a refractive index of 1.6. Calculate the speed of light in the plastic. (Speed of light in air = 3.0 × 10⁸ m/s)",
      "modelAnswer": "n = speed in air ÷ speed in plastic, so speed in plastic = 3.0 × 10⁸ ÷ 1.6.\nSpeed = 1.9 × 10⁸ m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Speed of light in the plastic",
            "value": 187500000.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Divides the speed in air by n: 3.0 × 10⁸ ÷ 1.6",
            "eq": "nspeed",
            "sub": "3e8/1.6"
          }
        ]
      }
    },
    {
      "id": "refraction.p-x-plot-n",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** a student measures angles of incidence and refraction for light entering a glass block, and works out sin i and sin r. Plot sin i against sin r, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.12,
          0.17
        ],
        [
          0.23,
          0.34
        ],
        [
          0.33,
          0.5
        ],
        [
          0.43,
          0.64
        ],
        [
          0.51,
          0.77
        ],
        [
          0.58,
          0.87
        ]
      ],
      "x": {
        "label": "sin r",
        "max": 0.6,
        "step": 0.1
      },
      "y": {
        "label": "sin i",
        "max": 0.9,
        "step": 0.1
      },
      "gradientMeaning": "the refractive index of the glass",
      "explanation": "sin i = n sin r, so the gradient, about 1.52, is the refractive index (no unit).",
      "form": "practical",
      "table": [
        [
          "0.12",
          "0.17"
        ],
        [
          "0.23",
          "0.34"
        ],
        [
          "0.33",
          "0.50"
        ],
        [
          "0.43",
          "0.64"
        ],
        [
          "0.51",
          "0.77"
        ],
        [
          "0.58",
          "0.87"
        ]
      ],
      "extended": true
    },
    {
      "id": "refraction.p-x-n-calc",
      "kind": "numeric",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a student measures i = 50° and r = 31° for light entering a block. Calculate the refractive index to 3 significant figures.",
      "answer": 1.49,
      "tolerance": 0.01,
      "explanation": "n = sin 50° ÷ sin 31° = 0.766 ÷ 0.515 = 1.49.",
      "form": "practical",
      "sigFigs": [
        3,
        3
      ],
      "extended": true
    },
    {
      "id": "refraction.p-x-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student measures one pair of angles to find the refractive index. How can the result be made more reliable?",
      "options": [
        {
          "text": "Repeat for several angles of incidence and use a graph or an average",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Use a brighter ray box only",
          "feedback": "Repeating with several angles is what improves reliability."
        },
        {
          "text": "Measure the block's mass",
          "feedback": "Mass doesn't affect n."
        },
        {
          "text": "Use a thicker pencil",
          "feedback": "That makes marking less precise."
        }
      ],
      "form": "practical"
    },
    {
      "id": "refraction.p-d-rect",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows a ray passing through a rectangular glass block. Which statement about the ray leaving the block is correct?",
      "options": [
        {
          "text": "It is reflected back into the block",
          "feedback": "It leaves the block."
        },
        {
          "text": "It travels along the bottom face",
          "feedback": "That's the critical angle case."
        },
        {
          "text": "It is parallel to the ray entering the block",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is closer to the normal than the incident ray",
          "feedback": "It bends back away from the normal on leaving."
        }
      ],
      "figure": {
        "alt": "A ray of light enters the top face of a rectangular glass block at an angle, bends towards the normal inside the block, and leaves the bottom face.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 180,
            "items": [
              {
                "poly": [
                  [
                    40,
                    50
                  ],
                  [
                    220,
                    50
                  ],
                  [
                    220,
                    130
                  ],
                  [
                    40,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  80
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  137.9,
                  100,
                  137.9,
                  170
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  62.2,
                  5,
                  81.1,
                  27.5
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  81.1,
                  27.5,
                  100,
                  50
                ],
                "accent": true
              },
              {
                "line": [
                  100,
                  50,
                  137.9,
                  130
                ],
                "accent": true
              },
              {
                "line": [
                  137.9,
                  130,
                  156.8,
                  152.5
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  156.8,
                  152.5,
                  175.7,
                  175
                ],
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "refraction.p-st-pool",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** light from a lamp at the bottom of a swimming pool passes from the water into the air. Water has a refractive index of 1.33.",
      "parts": [
        {
          "kind": "written",
          "id": "refraction.p-st-pool-1",
          "question": "State what happens to the speed of the light as it passes into the air.",
          "modelAnswer": "It increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "refraction.p-st-pool-2",
          "question": "A ray hits the surface at an angle of incidence of 30°. Calculate the angle of refraction in the air.",
          "modelAnswer": "sin r = 1.33 × sin 30° = 0.665.\nr = 42°.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Angle of refraction",
                "value": 41.6823,
                "unit": "°"
              }
            ],
            "method": [
              {
                "text": "sin r = 1.33 × sin 30° = 0.665",
                "eq": "snell",
                "value": 0.665
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "refraction.p-st-pool-3",
          "question": "Explain why the pool looks shallower than it really is.",
          "modelAnswer": "Light from the bottom bends away from the normal as it leaves the water.\nThe eye traces the rays back in straight lines, so the bottom appears higher than it is.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "refraction.p-speed-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** light travels at 2.25 × 10⁸ m/s in water and 3.0 × 10⁸ m/s in air. What is the refractive index of water?",
      "options": [
        {
          "text": "5.25",
          "feedback": "Divide, don't add."
        },
        {
          "text": "0.75",
          "feedback": "That's speed in water ÷ speed in air."
        },
        {
          "text": "6.75",
          "feedback": "Divide the speeds."
        },
        {
          "text": "1.33",
          "correct": true,
          "feedback": "Yes. 3.0 ÷ 2.25."
        }
      ],
      "extended": true
    },
    {
      "id": "refraction.p-r-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** light enters glass (n = 1.5) at an angle of incidence of 60°. What is the angle of refraction?",
      "options": [
        {
          "text": "40°",
          "feedback": "60° ÷ 1.5 uses the angles, not their sines."
        },
        {
          "text": "60°",
          "feedback": "It bends towards the normal."
        },
        {
          "text": "35°",
          "correct": true,
          "feedback": "Yes. sin r = sin 60° ÷ 1.5 = 0.577."
        },
        {
          "text": "90°",
          "feedback": "That would need sin r = 1."
        }
      ],
      "extended": true
    },
    {
      "id": "refraction.p-colour-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** violet light is refracted more than red light by glass. What does this tell you?",
      "options": [
        {
          "text": "Red light isn't refracted at all",
          "feedback": "Red refracts, just less."
        },
        {
          "text": "Violet light travels more slowly than red light in glass",
          "correct": true,
          "feedback": "Yes. Glass has a larger n for violet."
        },
        {
          "text": "Violet light travels faster in glass",
          "feedback": "More refraction means a bigger slowing down."
        },
        {
          "text": "Violet light travels more slowly in a vacuum",
          "feedback": "All colours travel at the same speed in a vacuum."
        }
      ],
      "extended": true
    },
    {
      "id": "refraction.p-apparent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A coin at the bottom of a cup of water appears higher than it really is. Why?",
      "options": [
        {
          "text": "Light from the coin bends away from the normal as it leaves the water, and the eye traces it back in a straight line",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Water magnifies the coin",
          "feedback": "It's about the change in direction at the surface."
        },
        {
          "text": "Light bends towards the normal leaving the water",
          "feedback": "Into air it bends away from the normal."
        },
        {
          "text": "The coin floats up",
          "feedback": "It only appears higher."
        }
      ]
    },
    {
      "id": "refraction.p-def-n",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** define refractive index in terms of the speed of light.",
      "modelAnswer": "The ratio of the speed of light in air (a vacuum) to the speed of light in the material.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "refraction.p-short-rect",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a ray leaving a rectangular glass block is parallel to the ray that entered it.",
      "modelAnswer": "At the first face the ray bends towards the normal by some amount as it slows down.\nAt the opposite (parallel) face it speeds up and bends away from the normal by the same amount, so its final direction is the same.",
      "form": "short"
    },
    {
      "id": "refraction.p-calc-r-60",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a ray enters glass of refractive index 1.52 at an angle of incidence of 55°. Calculate the angle of refraction.",
      "modelAnswer": "sin r = sin i ÷ n.\nsin r = sin 55° ÷ 1.52 = 0.819 ÷ 1.52 = 0.539.\nr = 33°.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Angle of refraction",
            "value": 32.6099,
            "unit": "°"
          }
        ],
        "method": [
          {
            "text": "Uses sin r = sin i ÷ n",
            "eq": "snell"
          },
          {
            "text": "sin r = 0.819 ÷ 1.52 = 0.539",
            "value": 0.538916
          }
        ]
      }
    },
    {
      "id": "refraction.p-calc-speed-n",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** light travels at 1.24 × 10⁸ m/s in diamond. Calculate the refractive index of diamond and its critical angle. (Speed of light in air = 3.0 × 10⁸ m/s)",
      "modelAnswer": "n = 3.0 × 10⁸ ÷ 1.24 × 10⁸ = 2.42.\nsin c = 1 ÷ 2.42 = 0.413.\nc = 24°.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Refractive index",
            "value": 2.41935
          },
          {
            "label": "Critical angle",
            "value": 24.4144,
            "unit": "°",
            "ecf": "Math.asin(1 / a1)*180/Math.PI"
          }
        ],
        "method": [
          {
            "text": "sin c = 1 ÷ n = 0.413",
            "eq": "critical",
            "value": 0.413333
          }
        ]
      }
    },
    {
      "id": "refraction.p-desc-shapes",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how to show refraction of light by transparent blocks of different shapes, and what is seen with a triangular prism.",
      "modelAnswer": "Shine a narrow ray from a ray box at rectangular, semicircular and triangular blocks on paper, marking the rays with crosses and drawing normals.\nAt each face where the ray enters at an angle it bends towards the normal; where it leaves it bends away from it.\nWith a triangular prism the ray is bent twice in the same sense, towards the base, so it leaves in a quite different direction (white light also disperses into colours).",
      "form": "descriptive"
    },
    {
      "id": "refraction.p-x-plot-n-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** a student measures sin i and sin r for light entering a plastic block. Choose suitable scales, plot sin i against sin r, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.1,
          0.16
        ],
        [
          0.2,
          0.31
        ],
        [
          0.3,
          0.46
        ],
        [
          0.4,
          0.63
        ],
        [
          0.5,
          0.78
        ],
        [
          0.6,
          0.93
        ]
      ],
      "x": {
        "label": "sin r",
        "max": 0.6,
        "step": 0.1
      },
      "y": {
        "label": "sin i",
        "max": 1.0,
        "step": 0.1
      },
      "gradientMeaning": "the refractive index of the plastic",
      "explanation": "The gradient, about 1.55, is the refractive index (sin i = n sin r). Suitable scales use more than half the grid.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          0.05,
          0.1,
          0.2
        ],
        "y": [
          0.1,
          0.2,
          0.5
        ],
        "squares": [
          6,
          10
        ]
      },
      "table": [
        [
          "0.1",
          "0.16"
        ],
        [
          "0.2",
          "0.31"
        ],
        [
          "0.3",
          "0.46"
        ],
        [
          "0.4",
          "0.63"
        ],
        [
          "0.5",
          "0.78"
        ],
        [
          "0.6",
          "0.93"
        ]
      ],
      "extended": true
    },
    {
      "id": "refraction.p-x-speed",
      "kind": "numeric",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a block has a refractive index of 1.47. Calculate the speed of light in the block, in units of 10⁸ m/s, to 3 significant figures. (Speed of light in air = 3.00 × 10⁸ m/s)",
      "answer": 2.04,
      "tolerance": 0.01,
      "explanation": "v = 3.00 × 10⁸ ÷ 1.47 = 2.04 × 10⁸ m/s.",
      "form": "practical",
      "sigFigs": [
        3,
        3
      ],
      "extended": true
    },
    {
      "id": "refraction.p-d-out",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows light leaving glass (n = 1.5) into air at an angle of incidence of 25°. What is the angle of refraction?",
      "options": [
        {
          "text": "17°",
          "feedback": "Going into air, it bends away from the normal: r > i."
        },
        {
          "text": "90°",
          "feedback": "That would need i = c = 42°."
        },
        {
          "text": "39°",
          "correct": true,
          "feedback": "Yes. sin r = 1.5 × sin 25° = 0.634."
        },
        {
          "text": "25°",
          "feedback": "It changes direction at the boundary."
        }
      ],
      "figure": {
        "alt": "A ray of light passes from glass (bottom) into air (top). The dashed normal is drawn. In the air the ray is further from the normal than in the glass.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    0,
                    85.0
                  ],
                  [
                    240,
                    85.0
                  ],
                  [
                    240,
                    170
                  ],
                  [
                    0,
                    170
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  120.0,
                  8,
                  120.0,
                  162
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "air",
                "at": [
                  232,
                  18
                ],
                "anchor": "end"
              },
              {
                "text": "glass",
                "at": [
                  232,
                  162
                ],
                "anchor": "end"
              },
              {
                "line": [
                  88.3,
                  17.0,
                  104.2,
                  51.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  104.2,
                  51.0,
                  120.0,
                  85.0
                ],
                "accent": true
              },
              {
                "line": [
                  120.0,
                  85.0,
                  144.1,
                  113.7
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  144.1,
                  113.7,
                  168.2,
                  142.5
                ],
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
      "id": "refraction.p-st-snell",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "**Extended:** a student shines a ray into a semicircular block, aimed at the centre of the flat face. She measures angles of incidence i in the glass and refraction r in the air.",
      "parts": [
        {
          "kind": "written",
          "id": "refraction.p-st-snell-1",
          "question": "Explain why the ray doesn't bend as it enters the curved face.",
          "modelAnswer": "It travels along a radius, so it meets the curved surface along the normal (i = 0°).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "refraction.p-st-snell-2",
          "question": "At i = 30° she measures r = 49°. Calculate the refractive index of the glass.",
          "modelAnswer": "n = sin 49° ÷ sin 30° (the larger angle is in the air).\nn = 0.755 ÷ 0.500 = 1.5.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Refractive index",
                "value": 1.50942
              }
            ],
            "method": [
              {
                "text": "Uses n = sin 49° ÷ sin 30° (the larger angle is in air)",
                "eq": "snell",
                "value": 0.75471
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "refraction.p-st-snell-3",
          "question": "Calculate the critical angle.",
          "modelAnswer": "sin c = 1 ÷ 1.5 = 0.667.\nc = 42°.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Critical angle",
                "value": 41.4913,
                "unit": "°",
                "ecf": "Math.asin(1 / p2)*180/Math.PI"
              }
            ],
            "method": [
              {
                "text": "Uses sin c = 1 ÷ n",
                "eq": "critical",
                "value": 0.662506
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "refraction.p-st-snell-4",
          "question": "Describe what she sees as i is increased from 30° to 50°.",
          "modelAnswer": "The refracted ray bends further from the normal until, at 42°, it grazes along the flat face.\nAbove 42° no light leaves: all of it is reflected back inside (TIR).",
          "marks": 2
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "A ray inside a semicircular glass block meets the flat face at 25° to the normal. Most of the light refracts out into the air, bending away from the normal; a weak ray is reflected.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    220.0,
                    60.0
                  ],
                  [
                    219.2,
                    71.7
                  ],
                  [
                    216.9,
                    83.3
                  ],
                  [
                    213.1,
                    94.4
                  ],
                  [
                    207.9,
                    105.0
                  ],
                  [
                    201.4,
                    114.8
                  ],
                  [
                    193.6,
                    123.6
                  ],
                  [
                    184.8,
                    131.4
                  ],
                  [
                    175.0,
                    137.9
                  ],
                  [
                    164.4,
                    143.1
                  ],
                  [
                    153.3,
                    146.9
                  ],
                  [
                    141.7,
                    149.2
                  ],
                  [
                    130.0,
                    150.0
                  ],
                  [
                    118.3,
                    149.2
                  ],
                  [
                    106.7,
                    146.9
                  ],
                  [
                    95.6,
                    143.1
                  ],
                  [
                    85.0,
                    137.9
                  ],
                  [
                    75.2,
                    131.4
                  ],
                  [
                    66.4,
                    123.6
                  ],
                  [
                    58.6,
                    114.8
                  ],
                  [
                    52.1,
                    105.0
                  ],
                  [
                    46.9,
                    94.4
                  ],
                  [
                    43.1,
                    83.3
                  ],
                  [
                    40.8,
                    71.7
                  ],
                  [
                    40.0,
                    60.0
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  130,
                  10,
                  130,
                  160
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  81.4,
                  164.2,
                  111.0,
                  100.8
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  111.0,
                  100.8,
                  130,
                  60
                ],
                "accent": true
              },
              {
                "line": [
                  130,
                  60,
                  163.8,
                  132.5
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  130,
                  60,
                  174.4,
                  5.9
                ],
                "arrow": true,
                "accent": true
              }
            ]
          }
        ]
      },
      "extended": true
    },
  ],
  // practice-bank:end
};
