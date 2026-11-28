import type { Topic } from "../../schema";

export const statesOfMatter: Topic = {
  id: "states-of-matter",
  title: "Solids, liquids and gases: the particle model",
  summary: "You can squash the air in a syringe but not the water. How the particles are spaced, arranged and moving explains every property of the three states.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: [
        "Take two syringes with the ends sealed. One is full of air, the other full of water. Push both plungers hard.",
      ],
      question: {
        kind: "mcq",
        id: "states-of-matter.syringes",
        question: "What happens?",
        options: [
          { text: "The air squashes into a smaller volume; the water hardly moves at all", correct: true, feedback: "Yes. Gases can be compressed; liquids almost can't. By the end of this lesson you'll be able to explain why." },
          { text: "Both squash by the same amount", feedback: "Try it with a real syringe: the water plunger barely moves. Liquids are almost impossible to compress." },
          { text: "The water squashes more, because it is runny", feedback: "Being runny means it flows, not that it compresses. The water hardly moves at all." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Start with what you can see. A **solid**, like a coin, has a fixed shape and a fixed volume.",
        "A **liquid**, like juice, has a fixed volume but no fixed shape: it flows and takes the shape of its container.",
        "A **gas**, like the air in a balloon, has no fixed shape and no fixed volume: it spreads out to fill any container, and it can be compressed (squashed).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "states-of-matter.honey",
        question: "Honey pours slowly, but it still ends up flat in the jar, taking the jar's shape. What state is honey?",
        options: [
          { text: "A liquid: it flows and takes the shape of its container, with a fixed volume", correct: true, feedback: "Yes. Thick (viscous) liquids flow slowly, but they still flow." },
          { text: "A solid, because it is thick", feedback: "A solid keeps its own shape. Honey flows into the shape of the jar, so it's a liquid." },
          { text: "A gas, because it fills the jar", feedback: "A gas fills the whole container, top to bottom. Honey settles at the bottom with a fixed volume." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why do the states behave so differently? Everything is made of tiny **particles** (atoms, molecules or ions), far too small to see, and they are always moving.",
        "The state depends on three things: how far apart the particles are (**separation**), how they are laid out (**arrangement**), and how they move (**motion**).",
      ],
    },
    {
      type: "name-it",
      term: "Kinetic particle theory",
      statement: "All matter is made of tiny particles that are always moving. In a solid they are touching, in a regular arrangement, and vibrate about fixed positions. In a liquid they are touching, in an irregular arrangement, and move around each other. In a gas they are far apart, in a random arrangement, and move quickly in all directions.",
    },
    {
      type: "visual",
      visual: "particle-states",
      caption: "Switch between the states. Watch the spacing, the arrangement and the movement.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "states-of-matter.liquid-squash",
        question: "Liquid particles are touching but not in fixed positions. Which pair of properties does that explain?",
        options: [
          { text: "A liquid flows, but can't be compressed", correct: true, feedback: "Yes. Touching: no space to squash into. Not fixed: they slide past each other, so it flows." },
          { text: "A liquid keeps its shape, and can be compressed", feedback: "Not fixed in place means it can't keep its own shape; touching means it can't be squashed." },
          { text: "A liquid fills its whole container, and can be compressed", feedback: "That describes a gas, whose particles are far apart." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Solid particles are held in fixed positions by strong forces of attraction, so a solid keeps its shape.",
        "Gas particles have large spaces between them, so pushing a plunger just moves them closer: a gas can be compressed. They move in all directions, so a gas fills its container.",
      ],
    },
    {
      type: "trap",
      messages: ["A metal rod gets slightly longer when it is heated."],
      question: {
        kind: "mcq",
        id: "states-of-matter.expand",
        question: "What happens to the particles?",
        options: [
          { text: "They vibrate more and take up a little more space each, so they are slightly further apart", correct: true, feedback: "Yes. The particles themselves don't change size; they move more, so the spacing grows a little." },
          { text: "Each particle gets bigger", feedback: "That's the trap. Particles don't grow when heated; they move more, so they are slightly further apart." },
          { text: "New particles are made", feedback: "Heating doesn't make new particles: the same particles just vibrate more." },
          { text: "They stop vibrating", feedback: "Heating makes them vibrate more, not less." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "states-of-matter.teach",
      prompt: "Teach it: explain to a friend, using particles, why a gas can be squashed into a smaller volume but a liquid can't.",
      modelAnswer:
        "In a gas the particles are far apart, with large spaces between them, so pushing on the gas moves the particles closer together into a smaller volume. In a liquid the particles are already touching each other, so there is almost no space to push them into, and the volume hardly changes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "states-of-matter.exam-liquid",
          question: "Which row describes the particles in a liquid?",
          options: [
            { text: "touching · irregular arrangement · move around each other", correct: true, feedback: "Yes. That's a liquid." },
            { text: "touching · regular arrangement · vibrate about fixed positions", feedback: "That's a solid." },
            { text: "far apart · random arrangement · move quickly in all directions", feedback: "That's a gas." },
            { text: "far apart · regular arrangement · do not move", feedback: "Particles are always moving, and liquid particles are touching." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "states-of-matter.exam-solid",
          question: "Describe the separation, arrangement and motion of the particles in a solid. [3]",
          modelAnswer: "Separation: the particles are touching (very close together).\nArrangement: the particles are in a regular arrangement (a lattice).\nMotion: the particles vibrate about fixed positions.",
        },
        {
          format: "structured",
          kind: "written",
          id: "states-of-matter.exam-gas",
          question: "A gas spreads out to fill any container it is put in. Explain this using the kinetic particle theory. [2]",
          modelAnswer: "Gas particles move quickly and randomly in all directions.\nThere are no strong forces holding them together, so they spread out until they fill the whole container.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kinetic particle theory", meaning: "All matter is made of tiny particles that are in constant motion; their separation, arrangement and motion decide the state." },
      ],
      points: [
        "Solid: fixed shape and fixed volume. Particles touching, regular arrangement, vibrate about fixed positions.",
        "Liquid: fixed volume, takes the shape of its container, flows. Particles touching, irregular arrangement, move around (slide past) each other.",
        "Gas: no fixed shape or volume, fills its container, can be compressed. Particles far apart, random arrangement, move quickly in all directions.",
        "Liquids and solids can't be compressed because their particles are already touching.",
        "Particles don't change size when heated; they move more.",
      ],
      mistakes: [
        "Don't say solid particles don't move: they vibrate.",
        "Don't say liquid particles are far apart: they are touching, just not in rows.",
        "Don't say particles expand, melt or get hot: the substance does; the particles move faster.",
      ],
      examTips: [
        "\"Describe the particles\" questions want three things: separation, arrangement and motion. Give one for each.",
        "Use the mark-scheme words: touching, regular / irregular / random, vibrate / move around / move quickly in all directions.",
        "When drawing particles: a solid in rows touching, a liquid touching but jumbled, a gas far apart and spread out (at least 5 particles).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "states-of-matter.p-gas-property",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which statement is true for all gases?",
      "options": [
        {
          "text": "They have a fixed volume but no fixed shape",
          "feedback": "That describes a liquid."
        },
        {
          "text": "They have a fixed shape and a fixed volume",
          "feedback": "That describes a solid."
        },
        {
          "text": "They cannot be compressed",
          "feedback": "Gases can be compressed easily, because their particles are far apart."
        },
        {
          "text": "They have no fixed shape and no fixed volume",
          "correct": true,
          "feedback": "Yes. A gas spreads out to fill whatever container it is in."
        }
      ]
    },
    {
      "id": "states-of-matter.p-juice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Orange juice is poured from a carton into a glass. Which describes the juice?",
      "options": [
        {
          "text": "fixed volume, fixed shape",
          "feedback": "A fixed shape belongs to a solid. The juice changes shape when poured."
        },
        {
          "text": "fixed volume, takes the shape of its container",
          "correct": true,
          "feedback": "Yes. Liquids keep their volume but flow into the container's shape."
        },
        {
          "text": "no fixed volume, takes the shape of its container",
          "feedback": "That's a gas: it would spread to fill the whole glass and room."
        },
        {
          "text": "no fixed volume, fixed shape",
          "feedback": "No state has a fixed shape without a fixed volume."
        }
      ]
    },
    {
      "id": "states-of-matter.p-solid-row",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which row describes the particles in a solid?",
      "options": [
        {
          "text": "far apart · random · move quickly in all directions",
          "feedback": "That's a gas."
        },
        {
          "text": "far apart · regular · vibrate about fixed positions",
          "feedback": "Solid particles are touching, not far apart."
        },
        {
          "text": "touching · regular · vibrate about fixed positions",
          "correct": true,
          "feedback": "Yes. That's the particle description of a solid."
        },
        {
          "text": "touching · irregular · move around each other",
          "feedback": "That's a liquid."
        }
      ]
    },
    {
      "id": "states-of-matter.p-compress",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which can be compressed most easily?",
      "options": [
        {
          "text": "a steel ball",
          "feedback": "Solid particles are touching and held in place; steel hardly compresses."
        },
        {
          "text": "oil in a sealed syringe",
          "feedback": "Oil is a liquid: its particles are touching, so it hardly compresses."
        },
        {
          "text": "air in a sealed syringe",
          "correct": true,
          "feedback": "Yes. Gas particles are far apart, so they can be pushed closer together."
        },
        {
          "text": "water in a sealed syringe",
          "feedback": "Liquid particles are already touching, so water hardly compresses."
        }
      ]
    },
    {
      "id": "states-of-matter.p-short-liquid",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two properties of a liquid.",
      "modelAnswer": "A liquid has a fixed volume.\nA liquid has no fixed shape: it flows and takes the shape of its container.",
      "form": "short"
    },
    {
      "id": "states-of-matter.p-desc-gas",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the separation, arrangement and motion of the particles in a gas.",
      "modelAnswer": "Separation: the particles are far apart (with large spaces between them).\nArrangement: the particles are arranged randomly.\nMotion: the particles move quickly in all directions.",
      "form": "descriptive"
    },
    {
      "id": "states-of-matter.p-d-draw-solid",
      "kind": "particles",
      "marks": 3,
      "level": "easy",
      "question": "Complete the box to show the arrangement of the particles in a solid. Use circles for the particles.",
      "state": "solid",
      "explanation": "Solid: particles touching each other, in a regular arrangement (rows). Draw at least 9 particles, so the pattern is clear.",
      "form": "diagram"
    },
    {
      "id": "states-of-matter.p-d-which-gas",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which diagram shows the arrangement of the particles in a gas?",
      "options": [
        {
          "text": "(b)",
          "feedback": "Touching but jumbled: that's a liquid."
        },
        {
          "text": "(c)",
          "correct": true,
          "feedback": "Yes. A few particles, far apart, spread randomly through the whole space."
        },
        {
          "text": "(a)",
          "feedback": "Touching, in regular rows: that's a solid."
        },
        {
          "text": "(d)",
          "feedback": "Gas particles are random, not in rows."
        }
      ],
      "figure": {
        "alt": "Four boxes of particles. (a) particles touching in regular rows. (b) particles touching but jumbled, at the bottom of the box. (c) a few particles far apart, spread through the box. (d) particles in regular rows with large gaps between them.",
        "panels": [
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  25,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  49,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  73,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  97,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  25,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  49,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  73,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  97,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  25,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  49,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  73,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  97,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  25,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  49,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  73,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  47,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  97,
                  47,
                  6
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  8,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  20,
                  84,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  32,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  44,
                  84,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  57,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  69,
                  84,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  81,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  94,
                  84,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  104,
                  79,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  14,
                  72,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  26,
                  72,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  38,
                  71,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  51,
                  73,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  63,
                  72,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  75,
                  72,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  88,
                  72,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  68,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  20,
                  61,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  33,
                  60,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  45,
                  61,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  58,
                  62,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  70,
                  61,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  60,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  8,
                  63,
                  6
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  14,
                  14,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  60,
                  12,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  98,
                  20,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  36,
                  42,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  80,
                  46,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  16,
                  76,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  56,
                  74,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  98,
                  80,
                  6
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  83,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  59,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  35,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  35,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  35,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  35,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  11,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  11,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  61,
                  11,
                  6
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  11,
                  6
                ],
                "fill": "soft"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "states-of-matter.p-liquid-flow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can a liquid flow?",
      "options": [
        {
          "text": "Its particles are in a regular arrangement",
          "feedback": "Regular arrangements belong to solids; liquids are irregular."
        },
        {
          "text": "Its particles are far apart",
          "feedback": "Liquid particles are touching; that's why liquids don't compress."
        },
        {
          "text": "Its particles can move around each other",
          "correct": true,
          "feedback": "Yes. Liquid particles are touching but not fixed, so they slide past each other."
        },
        {
          "text": "Its particles do not move",
          "feedback": "All particles move. Liquid particles move around each other, so the liquid flows."
        }
      ]
    },
    {
      "id": "states-of-matter.p-spaces",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In which state are the spaces between particles largest?",
      "options": [
        {
          "text": "They are the same in all three states",
          "feedback": "Gas particles are much further apart than solid or liquid particles."
        },
        {
          "text": "gas",
          "correct": true,
          "feedback": "Yes. Gas particles are far apart."
        },
        {
          "text": "solid",
          "feedback": "Solid particles are touching, in fixed positions."
        },
        {
          "text": "liquid",
          "feedback": "Liquid particles are touching."
        }
      ]
    },
    {
      "id": "states-of-matter.p-heated-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A solid is heated but does not melt. What happens to its particles?",
      "options": [
        {
          "text": "They stop moving",
          "feedback": "Heating makes particles move more, not less."
        },
        {
          "text": "They vibrate faster",
          "correct": true,
          "feedback": "Yes. They gain kinetic energy and vibrate more about their fixed positions."
        },
        {
          "text": "They start to move freely",
          "feedback": "That would mean the solid has melted. Below its melting point they just vibrate faster."
        },
        {
          "text": "They get bigger",
          "feedback": "Particles don't change size when heated."
        }
      ]
    },
    {
      "id": "states-of-matter.p-def-kpt",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the main idea of the kinetic particle theory of matter.",
      "modelAnswer": "All matter is made of tiny particles that are constantly moving.",
      "form": "definition"
    },
    {
      "id": "states-of-matter.p-short-squash",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a liquid cannot easily be compressed.",
      "modelAnswer": "The particles in a liquid are already touching (very close together).\nSo there is almost no space for them to be pushed into, and the volume hardly changes.",
      "form": "short"
    },
    {
      "id": "states-of-matter.p-d-draw-liquid",
      "kind": "particles",
      "marks": 3,
      "level": "average",
      "question": "Complete the box to show the arrangement of the particles in a liquid. Use circles for the particles.",
      "state": "liquid",
      "explanation": "Liquid: most particles touching each other, but in an irregular (random) arrangement, not in rows. Draw at least 9 particles.",
      "form": "diagram"
    },
    {
      "id": "states-of-matter.p-st-three-states",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Water can exist as ice, liquid water and steam.",
      "parts": [
        {
          "kind": "written",
          "id": "states-of-matter.p-st-three-states-1",
          "question": "Describe the arrangement of the particles in ice and in liquid water.",
          "modelAnswer": "In ice the particles are in a regular arrangement.\nIn liquid water the particles are in an irregular (random) arrangement.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "states-of-matter.p-st-three-states-2",
          "question": "Describe the motion of the particles in steam.",
          "modelAnswer": "The particles move quickly in all directions (randomly).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "states-of-matter.p-st-three-states-3",
          "question": "Explain why steam fills its container but liquid water does not.",
          "modelAnswer": "In steam (a gas) the particles move quickly in all directions and are far apart, so they spread out to fill the container.\nIn liquid water the particles are touching and held close together by forces of attraction, so the water keeps a fixed volume at the bottom of the container.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "states-of-matter.p-st-three-states-4",
          "question": "Which change of state turns steam into liquid water?",
          "options": [
            {
              "text": "freezing",
              "feedback": "Freezing is liquid → solid."
            },
            {
              "text": "evaporation",
              "feedback": "That's liquid → gas, the reverse."
            },
            {
              "text": "melting",
              "feedback": "Melting is solid → liquid."
            },
            {
              "text": "condensation",
              "correct": true,
              "feedback": "Yes. Gas → liquid."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "states-of-matter.p-density-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "1 g of water takes up about 1 cm³ as a liquid but about 1700 cm³ as steam at 100 °C. Which statement explains this?",
      "options": [
        {
          "text": "Steam contains more particles",
          "feedback": "1 g of water has the same number of particles in either state."
        },
        {
          "text": "Steam particles are in a regular arrangement",
          "feedback": "Gas particles are random. The difference is the spacing."
        },
        {
          "text": "The particles in steam are much further apart",
          "correct": true,
          "feedback": "Yes. Same particles, same number, but far bigger spaces between them."
        },
        {
          "text": "The particles in steam are much bigger",
          "feedback": "Particles don't change size between states."
        }
      ]
    },
    {
      "id": "states-of-matter.p-shape-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does a solid keep its shape?",
      "options": [
        {
          "text": "Strong forces of attraction hold its particles in fixed positions",
          "correct": true,
          "feedback": "Yes. The particles vibrate but can't move past each other."
        },
        {
          "text": "There are no spaces at all between its particles",
          "feedback": "Liquid particles are touching too, yet liquids flow. It's the fixed positions that matter."
        },
        {
          "text": "Its particles are much larger than those of liquids",
          "feedback": "Size isn't the reason; it's the forces holding particles in place."
        },
        {
          "text": "Its particles do not move at all",
          "feedback": "They vibrate about fixed positions."
        }
      ]
    },
    {
      "id": "states-of-matter.p-def-pressure",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what causes the pressure of a gas in a container, in terms of particles.",
      "modelAnswer": "The particles colliding with the walls of the container cause the pressure.",
      "form": "definition"
    },
    {
      "id": "states-of-matter.p-d-draw-gas",
      "kind": "particles",
      "marks": 3,
      "level": "difficult",
      "question": "Steam is trapped in a closed container. Complete the box to show the arrangement of the particles in the steam.",
      "state": "gas",
      "explanation": "Gas: particles far apart (none touching), arranged randomly and spread through the whole container. Draw at least 5 particles.",
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
