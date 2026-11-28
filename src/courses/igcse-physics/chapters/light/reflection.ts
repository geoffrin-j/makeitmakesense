import type { Topic } from "../../schema";

export const reflection: Topic = {
  id: "reflection",
  title: "Reflection of light",
  summary: "The word AMBULANCE is printed backwards on the front of an ambulance. The law of reflection, and the image in a plane mirror: same size, same distance, virtual.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["The word AMBULANCE is printed back to front on the front of an ambulance."],
      question: {
        kind: "mcq",
        id: "reflection.ambulance",
        question: "Why?",
        options: [
          { text: "Drivers in front see it in their mirrors, where the image is reversed left to right, so it reads correctly", correct: true, feedback: "Yes. A plane mirror image is laterally inverted (reversed left to right)." },
          { text: "To make it harder to copy", feedback: "It's written for mirrors." },
          { text: "Because mirrors turn images upside down", feedback: "A plane mirror image is upright, but reversed left to right." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To describe reflection, draw the **normal**: a line at 90° to the mirror where the ray hits it.",
        "The **angle of incidence** i is between the incoming (incident) ray and the normal. The **angle of reflection** r is between the reflected ray and the normal. Both are measured from the normal, never from the mirror.",
      ],
    },
    {
      type: "visual",
      visual: "mirror-reflection",
      caption: "Change the angle of incidence. Then switch to Image and move the object.",
    },
    {
      type: "name-it",
      term: "Law of reflection",
      statement: "The angle of incidence is equal to the angle of reflection: i = r. The incident ray, the reflected ray and the normal are in the same plane.",
      formula: "i = r",
    },
    {
      type: "trap",
      messages: ["A ray hits a mirror. The angle between the ray and the mirror surface is 30°."],
      question: {
        kind: "mcq",
        id: "reflection.trap-angle",
        question: "What is the angle of reflection?",
        options: [
          { text: "60°", correct: true, feedback: "Yes. The angle of incidence is from the normal: 90° − 30° = 60°, so r = 60°." },
          { text: "30°", feedback: "That's the trap: 30° is measured from the mirror, not the normal." },
          { text: "120°", feedback: "Angles of incidence and reflection are between 0° and 90°." },
          { text: "90°", feedback: "Find i from the normal first: 90° − 30°." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The image in a plane mirror:** rays from the object reflect off the mirror into your eye. Your brain traces them back in straight lines, so they seem to come from a point behind the mirror.",
        "The image is:\n- the **same size** as the object\n- the **same distance** behind the mirror as the object is in front\n- **upright**, but reversed left to right (laterally inverted)\n- **virtual**: no light actually comes from the image, so it can't be put on a screen.",
        "**Extended:** to construct the image, draw the object, then mark the image point the same perpendicular distance behind the mirror. Rays to the eye are drawn as solid lines from the object to the mirror and from the mirror to the eye; the lines back to the image are dashed.",
      ],
    },
    {
      type: "worked",
      problem: "A girl stands 1.5 m in front of a plane mirror. She walks 0.5 m towards it. How far is she from her image now?",
      steps: ["She is now 1.5 − 0.5 = 1.0 m from the mirror.", "Her image is the same distance behind the mirror: 1.0 m.", "Distance from her to the image = 1.0 + 1.0."],
      answer: "2.0 m",
    },
    {
      type: "explain-it",
      id: "reflection.teach",
      prompt: "Teach it: explain why the image in a plane mirror is called virtual, and describe its size and position.",
      modelAnswer:
        "The light reflected from the mirror only seems to come from the image behind the mirror; no light actually passes through that point, so the image can't be shown on a screen. That's what virtual means. The image is the same size as the object, upright (but laterally inverted) and the same distance behind the mirror as the object is in front of it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "reflection.exam-image",
          question: "Which describes the image in a plane mirror?",
          options: [
            { text: "Virtual, upright, same size", correct: true, feedback: "Yes." },
            { text: "Real, inverted, same size", feedback: "A plane mirror image is virtual and upright." },
            { text: "Virtual, upright, smaller", feedback: "It is the same size." },
            { text: "Real, upright, larger", feedback: "Virtual and the same size." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "reflection.exam-law",
          question: "A ray of light strikes a plane mirror with an angle of incidence of 35°. (a) State the angle of reflection. (b) Calculate the angle between the incident ray and the reflected ray. [2]",
          modelAnswer: "(a) 35°.\n(b) 35° + 35° = 70°.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Normal", meaning: "A line at 90° to a surface at the point where a ray hits it." },
        { term: "Angle of incidence", meaning: "The angle between the incident ray and the normal." },
        { term: "Angle of reflection", meaning: "The angle between the reflected ray and the normal." },
      ],
      formulas: [{ tex: "i = r", note: "Law of reflection." }],
      points: [
        "Plane mirror image: same size, same distance behind the mirror, upright, laterally inverted, virtual.",
        "Virtual: the rays only seem to come from it; it can't be formed on a screen.",
        "Extended: construct images using perpendicular distances; dashed lines behind the mirror.",
      ],
      mistakes: ["Measure angles from the normal, not from the mirror surface.", "Draw the lines behind the mirror dashed: no light goes there."],
      examTips: ["Put arrows on rays to show the direction the light travels."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reflection.p-normal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the normal in a ray diagram?",
      "options": [
        {
          "text": "The surface of the mirror",
          "feedback": "The normal is at right angles to the surface."
        },
        {
          "text": "A line at 90° to the surface where the ray hits it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The incident ray",
          "feedback": "The normal is a construction line at 90° to the surface."
        },
        {
          "text": "A ray that is reflected normally",
          "feedback": "It's a line at 90° to the surface."
        }
      ]
    },
    {
      "id": "reflection.p-law",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ray hits a plane mirror with an angle of incidence of 30°. What is the angle of reflection?",
      "options": [
        {
          "text": "60°",
          "feedback": "That's 90° − 30°; the angles are equal."
        },
        {
          "text": "15°",
          "feedback": "i = r."
        },
        {
          "text": "30°",
          "correct": true,
          "feedback": "Yes. i = r."
        },
        {
          "text": "90°",
          "feedback": "The angle of reflection equals the angle of incidence."
        }
      ]
    },
    {
      "id": "reflection.p-image",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes the image formed by a plane mirror?",
      "options": [
        {
          "text": "Upright, same size, virtual",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Upright, larger, real",
          "feedback": "It's the same size and virtual."
        },
        {
          "text": "Inverted, smaller, virtual",
          "feedback": "It's upright and the same size."
        },
        {
          "text": "Inverted, same size, real",
          "feedback": "A plane mirror image is upright and virtual."
        }
      ]
    },
    {
      "id": "reflection.p-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A boy stands 2.0 m in front of a plane mirror. Where is his image?",
      "options": [
        {
          "text": "2.0 m behind the mirror",
          "correct": true,
          "feedback": "Yes. Same distance behind as the object is in front."
        },
        {
          "text": "4.0 m behind the mirror",
          "feedback": "4.0 m is the distance from the boy to his image."
        },
        {
          "text": "On the surface of the mirror",
          "feedback": "It appears behind the mirror."
        },
        {
          "text": "1.0 m behind the mirror",
          "feedback": "Same distance: 2.0 m."
        }
      ]
    },
    {
      "id": "reflection.p-virtual",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is the image in a plane mirror called virtual?",
      "options": [
        {
          "text": "It is upside down",
          "feedback": "It's upright; virtual means no light passes through it."
        },
        {
          "text": "It is smaller than the object",
          "feedback": "It's the same size."
        },
        {
          "text": "It can't be formed on a screen, because no light actually comes from it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is very faint",
          "feedback": "Virtual is about where the light comes from."
        }
      ]
    },
    {
      "id": "reflection.p-def-normal",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the normal at a mirror.",
      "modelAnswer": "A line at right angles (90°) to the mirror surface at the point where the ray hits it.",
      "form": "definition"
    },
    {
      "id": "reflection.p-short-image",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two characteristics of the image formed in a plane mirror.",
      "modelAnswer": "The same size as the object (upright).\nThe same distance behind the mirror as the object is in front (virtual).",
      "form": "short"
    },
    {
      "id": "reflection.p-calc-between",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A ray strikes a plane mirror with an angle of incidence of 25°. Calculate the angle between the incident ray and the reflected ray.",
      "modelAnswer": "Angle of reflection = 25° (i = r).\nAngle between the rays = 25° + 25° = 50°.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Angle of reflection",
            "value": 25.0,
            "unit": "°"
          },
          {
            "label": "Angle between the rays",
            "value": 50.0,
            "unit": "°",
            "ecf": "2 * a1"
          }
        ]
      }
    },
    {
      "id": "reflection.p-calc-image-dist",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A girl stands 3.0 m from a plane mirror. Calculate the distance between the girl and her image.",
      "modelAnswer": "Her image is 3.0 m behind the mirror.\nDistance = 3.0 + 3.0 = 6.0 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Distance from girl to image",
            "value": 6.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "The image is 3.0 m behind the mirror: 3.0 + 3.0",
            "sub": [
              "3+3",
              "2*3"
            ]
          }
        ]
      }
    },
    {
      "id": "reflection.p-desc-image",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the image of your face that you see in a bathroom mirror.",
      "modelAnswer": "It is the same size as your face and upright.\nIt is as far behind the mirror as your face is in front.\nIt is virtual (can't be put on a screen) and laterally inverted (left and right swapped).",
      "form": "descriptive"
    },
    {
      "id": "reflection.p-d-55",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a ray hitting a plane mirror. What is the angle of reflection?",
      "options": [
        {
          "text": "90°",
          "feedback": "Find the angle from the normal: 90° − 55°."
        },
        {
          "text": "110°",
          "feedback": "Angles of reflection are from the normal."
        },
        {
          "text": "35°",
          "correct": true,
          "feedback": "Yes. i = 90° − 55° = 35°, and r = i."
        },
        {
          "text": "55°",
          "feedback": "55° is measured from the mirror, not from the normal."
        }
      ],
      "figure": {
        "alt": "A ray of light hits a plane mirror. The angle between the incident ray and the mirror surface is 55°. The normal is drawn dashed.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    20,
                    120
                  ],
                  [
                    220,
                    120
                  ],
                  [
                    220,
                    130
                  ],
                  [
                    20,
                    130
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  20,
                  120,
                  220,
                  120
                ]
              },
              {
                "line": [
                  62.6,
                  38.1,
                  91.3,
                  79.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  91.3,
                  79.0,
                  120.0,
                  120
                ],
                "accent": true
              },
              {
                "line": [
                  120.0,
                  120,
                  120.0,
                  12
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  120.0,
                  120,
                  148.7,
                  79.0
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  148.7,
                  79.0,
                  177.4,
                  38.1
                ],
                "accent": true
              },
              {
                "text": "55°",
                "at": [
                  84,
                  112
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
      "id": "reflection.p-st-dressing",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A girl stands 1.2 m in front of a long plane mirror in a shop.",
      "parts": [
        {
          "kind": "written",
          "id": "reflection.p-st-dressing-1",
          "question": "State how far her image is behind the mirror.",
          "modelAnswer": "1.2 m.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reflection.p-st-dressing-2",
          "question": "Calculate the distance between the girl and her image.",
          "modelAnswer": "1.2 + 1.2 = 2.4 m.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Distance from girl to image",
                "value": 2.4,
                "unit": "m",
                "ecf": "2 * p1"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "reflection.p-st-dressing-3",
          "question": "She raises her right hand. State which hand her image appears to raise.",
          "modelAnswer": "Its left hand (the image is laterally inverted).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "reflection.p-st-dressing-4",
          "question": "Which word describes the image?",
          "options": [
            {
              "text": "Magnified",
              "feedback": "It's the same size."
            },
            {
              "text": "Inverted",
              "feedback": "It's upright."
            },
            {
              "text": "Real",
              "feedback": "No light passes through a plane-mirror image."
            },
            {
              "text": "Virtual",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "reflection.p-from-mirror",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A ray makes an angle of 40° with the surface of a plane mirror. What is the angle of reflection?",
      "options": [
        {
          "text": "50°",
          "correct": true,
          "feedback": "Yes. i = 90° − 40° = 50° from the normal."
        },
        {
          "text": "80°",
          "feedback": "Find i from the normal first."
        },
        {
          "text": "40°",
          "feedback": "40° is from the mirror; measure from the normal."
        },
        {
          "text": "140°",
          "feedback": "Angles of reflection are between 0° and 90°."
        }
      ]
    },
    {
      "id": "reflection.p-lateral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word looks correct when read in a plane mirror?",
      "options": [
        {
          "text": "RAIN",
          "feedback": "R and N look reversed."
        },
        {
          "text": "BOOK",
          "feedback": "B and K look reversed."
        },
        {
          "text": "PEN",
          "feedback": "P, E and N look reversed."
        },
        {
          "text": "TOOT",
          "correct": true,
          "feedback": "Yes. Its letters are symmetrical and it reads the same backwards."
        }
      ]
    },
    {
      "id": "reflection.p-normal-ray",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A ray hits a plane mirror along the normal. What happens?",
      "options": [
        {
          "text": "It reflects straight back along the same path",
          "correct": true,
          "feedback": "Yes. i = 0°, so r = 0°."
        },
        {
          "text": "It passes through the mirror",
          "feedback": "It's reflected."
        },
        {
          "text": "It reflects at 90°",
          "feedback": "i = 0° gives r = 0°."
        },
        {
          "text": "It is absorbed",
          "feedback": "A mirror reflects it back."
        }
      ]
    },
    {
      "id": "reflection.p-walk",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A man is 4.0 m from a plane mirror. He walks 1.5 m towards it. How far is he now from his image?",
      "options": [
        {
          "text": "8.0 m",
          "feedback": "That was the distance before he moved."
        },
        {
          "text": "5.0 m",
          "correct": true,
          "feedback": "Yes. He is 2.5 m from the mirror; the image is 2.5 m behind it."
        },
        {
          "text": "6.5 m",
          "feedback": "Double his new distance from the mirror: 2 × 2.5."
        },
        {
          "text": "2.5 m",
          "feedback": "That's his distance from the mirror."
        }
      ]
    },
    {
      "id": "reflection.p-def-i",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Define the angle of incidence.",
      "modelAnswer": "The angle between the incident ray and the normal.",
      "form": "definition"
    },
    {
      "id": "reflection.p-calc-angles",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A ray of light strikes a plane mirror. The angle between the ray and the mirror surface is 20°. Calculate (a) the angle of incidence and (b) the angle between the incident and reflected rays.",
      "modelAnswer": "(a) i = 90° − 20° = 70°.\nr = 70° (i = r).\n(b) Angle between the rays = 70° + 70° = 140°.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Angle of incidence",
            "value": 70.0,
            "unit": "°"
          },
          {
            "label": "Angle of reflection",
            "value": 70.0,
            "unit": "°",
            "ecf": "a1"
          },
          {
            "label": "Angle between the rays",
            "value": 140.0,
            "unit": "°",
            "ecf": "2 * a2"
          }
        ]
      }
    },
    {
      "id": "reflection.p-desc-construct",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe how to construct a ray diagram to find the position of the image of a point object in a plane mirror.",
      "modelAnswer": "Draw a line from the object at 90° to the mirror and extend it behind the mirror the same distance: that marks the image.\nDraw straight lines from the image to the eye; where they cross the mirror, the rays reflect (draw the parts behind the mirror dashed).\nDraw rays from the object to these points on the mirror, and on to the eye, with arrows.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "reflection.p-x-pins",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a plane mirror experiment, why should the angles be measured from the normal and not from the mirror?",
      "options": [
        {
          "text": "The mirror is curved",
          "feedback": "It's a plane mirror."
        },
        {
          "text": "Angles from the mirror are always zero",
          "feedback": "They're just measured the other way."
        },
        {
          "text": "A protractor can't be put on a mirror",
          "feedback": "The law uses angles from the normal."
        },
        {
          "text": "The law of reflection is stated with angles from the normal",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "reflection.p-d-num",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "The diagram shows a ray reflecting from a plane mirror. State the angle of reflection.",
      "answer": 28,
      "tolerance": 0.5,
      "explanation": "The marked angle is between the incident ray and the normal: i = 28°, so r = 28°.",
      "form": "diagram",
      "unit": "°",
      "units": [
        "deg",
        "degrees"
      ],
      "figure": {
        "alt": "A ray of light reflects from a plane mirror. The dashed normal is drawn; the angle between the incident ray and the normal is marked 28°.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    20,
                    120
                  ],
                  [
                    220,
                    120
                  ],
                  [
                    220,
                    130
                  ],
                  [
                    20,
                    130
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  20,
                  120,
                  220,
                  120
                ]
              },
              {
                "line": [
                  73.1,
                  31.7,
                  96.5,
                  75.9
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  96.5,
                  75.9,
                  120.0,
                  120
                ],
                "accent": true
              },
              {
                "line": [
                  120.0,
                  120,
                  120.0,
                  12
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  120.0,
                  120,
                  143.5,
                  75.9
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  143.5,
                  75.9,
                  166.9,
                  31.7
                ],
                "accent": true
              },
              {
                "text": "28°",
                "at": [
                  108,
                  70
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "reflection.p-st-periscope",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A simple periscope uses two plane mirrors, each at 45° to the vertical tube.",
      "parts": [
        {
          "kind": "written",
          "id": "reflection.p-st-periscope-1",
          "question": "Light travels horizontally and hits the top mirror. State its angle of incidence.",
          "modelAnswer": "45°.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reflection.p-st-periscope-2",
          "question": "State the angle through which the light is turned by the top mirror.",
          "modelAnswer": "90° (it travels down the tube).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reflection.p-st-periscope-3",
          "question": "Explain why the final image seen by the observer is upright.",
          "modelAnswer": "Each mirror reverses the image once.\nThe two reflections cancel out, so the final image is the right way round (upright).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "reflection.p-rotate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ray hits a plane mirror with an angle of incidence of 20°. The mirror is turned so that the angle of incidence becomes 30°. By how much does the angle between the incident and reflected rays change?",
      "options": [
        {
          "text": "It increases by 10°",
          "feedback": "Both i and r increase by 10°."
        },
        {
          "text": "It doesn't change",
          "feedback": "Both angles change."
        },
        {
          "text": "It increases by 20°",
          "correct": true,
          "feedback": "Yes. From 40° to 60°."
        },
        {
          "text": "It increases by 40°",
          "feedback": "From 2 × 20° to 2 × 30°: +20°."
        }
      ]
    },
    {
      "id": "reflection.p-image-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A girl walks towards a plane mirror at 1.0 m/s. How fast does she approach her image?",
      "options": [
        {
          "text": "0 m/s",
          "feedback": "She is getting closer to it."
        },
        {
          "text": "1.0 m/s",
          "feedback": "Her image moves too."
        },
        {
          "text": "2.0 m/s",
          "correct": true,
          "feedback": "Yes. The image also moves towards the mirror at 1.0 m/s."
        },
        {
          "text": "0.5 m/s",
          "feedback": "The gap closes twice as fast."
        }
      ]
    },
    {
      "id": "reflection.p-full-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can a person see their whole height in a mirror only about half as tall as they are?",
      "options": [
        {
          "text": "The image is half size",
          "feedback": "The image is the same size."
        },
        {
          "text": "Mirrors magnify by 2",
          "feedback": "Plane mirrors don't magnify."
        },
        {
          "text": "Rays from head and feet reflect from points halfway between the eyes and those parts",
          "correct": true,
          "feedback": "Yes. The law of reflection puts the reflection points at half the heights."
        },
        {
          "text": "It's an illusion that can't be explained",
          "feedback": "The law of reflection explains it."
        }
      ]
    },
    {
      "id": "reflection.p-def-r",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the law of reflection.",
      "modelAnswer": "The angle of incidence equals the angle of reflection (both measured from the normal).",
      "form": "definition"
    },
    {
      "id": "reflection.p-calc-two-mirrors",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two plane mirrors are fixed at 90° to each other. A ray hits the first mirror with an angle of incidence of 30° and then reflects from the second mirror. Calculate the angle of incidence at the second mirror, and state the direction of the ray leaving the second mirror.",
      "modelAnswer": "The ray leaves the first mirror at 30° to its normal, so at 90° − 30° = 60° to the first mirror's surface.\nThe mirrors are at 90°, so the ray meets the second mirror at 30° to its surface: angle of incidence = 60°.\nIt leaves parallel to the original ray, travelling back in the opposite direction (turned through 180°).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Angle of incidence at the second mirror",
            "value": 60.0,
            "unit": "°"
          },
          {
            "label": "Direction of the ray leaving the second mirror",
            "choices": [
              "Parallel to the original ray, travelling the opposite way",
              "At 90° to the original ray",
              "In the same direction as the original ray, along the same line"
            ],
            "correct": 0
          }
        ],
        "method": [
          {
            "text": "Angle between the reflected ray and the first mirror: 90° − 30° = 60°",
            "sub": "90-30"
          }
        ]
      }
    },
    {
      "id": "reflection.p-x-plane",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In an experiment on reflection, a student finds that the angle of reflection is always 2° larger than the angle of incidence. What is the most likely cause?",
      "options": [
        {
          "text": "The ray box was too bright",
          "feedback": "Brightness doesn't change angles."
        },
        {
          "text": "The normal was drawn slightly off 90° to the mirror",
          "correct": true,
          "feedback": "Yes. A systematic error in the normal affects every reading."
        },
        {
          "text": "The law of reflection doesn't apply",
          "feedback": "It does; this is a measurement error."
        },
        {
          "text": "Random errors in reading the protractor",
          "feedback": "A constant difference suggests a systematic error."
        }
      ],
      "form": "practical"
    },
  ],
  // practice-bank:end
};
