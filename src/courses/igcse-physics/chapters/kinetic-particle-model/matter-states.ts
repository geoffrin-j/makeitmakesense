import type { Topic } from "../../schema";

export const matterStates: Topic = {
  id: "matter-states",
  title: "States of matter and the particle model",
  summary: "Why you can pour water but not a brick, and squash air but not water. Solids, liquids and gases, their changes of state, and the particles inside them.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Fill a syringe with air and another with water, seal the ends, and push both plungers."],
      question: {
        kind: "mcq",
        id: "matter-states.syringes",
        question: "What happens?",
        options: [
          { text: "The air compresses easily; the water hardly compresses at all", correct: true, feedback: "Yes. The particle model explains why: gas particles are far apart, liquid particles are touching." },
          { text: "Both compress by the same amount", feedback: "Try it: the water plunger barely moves." },
          { text: "The water compresses more because it is denser", feedback: "Water is denser, but that is why it can't be squashed: its particles are already close together." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The properties you can see: a **solid** has a fixed shape and a fixed volume. A **liquid** has a fixed volume but takes the shape of its container, and flows. A **gas** has no fixed shape or volume: it fills its container and is easily compressed.",
        "The changes of state: **melting** (solid → liquid), **boiling** or **evaporation** (liquid → gas), **condensation** (gas → liquid) and **solidification** or **freezing** (liquid → solid).",
      ],
    },
    {
      type: "name-it",
      term: "Particle model of solids, liquids and gases",
      statement: "Solid: particles close together, in a regular arrangement, vibrating about fixed positions. Liquid: particles close together, in an irregular arrangement, moving around each other. Gas: particles far apart, in a random arrangement, moving quickly in random directions.",
    },
    {
      type: "visual",
      visual: "particle-states",
      caption: "Switch between the states. Watch the separation, arrangement and motion of the particles.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "matter-states.flow",
        question: "Which statement explains why a liquid can flow but a solid can't?",
        options: [
          { text: "Liquid particles can move around each other; solid particles stay in fixed positions", correct: true, feedback: "Yes. Both are close together; the difference is whether the particles can move past each other." },
          { text: "Liquid particles are far apart", feedback: "Liquid particles are close together; that's why liquids can't be compressed." },
          { text: "Solid particles don't move at all", feedback: "Solid particles vibrate; they just can't leave their positions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** the properties come from the **forces** between particles and the **distances** between them, and from how the particles move. In a solid, strong forces hold the particles in fixed positions; in a liquid, the forces still hold particles close but don't fix them; in a gas, the particles are so far apart that the forces between them are tiny.",
      ],
    },
    {
      type: "trap",
      messages: ["A student draws a gas in a box as particles in neat rows with small gaps."],
      question: {
        kind: "mcq",
        id: "matter-states.diagram",
        question: "What's wrong with the drawing?",
        options: [
          { text: "Gas particles should be far apart and randomly arranged, not in rows", correct: true, feedback: "Yes. Rows are for solids. Draw a few particles, spread out, with no pattern." },
          { text: "Nothing: gas particles are in rows", feedback: "Only solids have a regular arrangement." },
          { text: "The particles should be touching", feedback: "Touching particles are for solids and liquids." },
          { text: "A gas shouldn't have any particles", feedback: "Gases are made of particles; they're just far apart." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "matter-states.teach",
      prompt: "Teach it: describe the arrangement, separation and motion of the particles in a solid, a liquid and a gas, and use it to explain why a gas can be compressed.",
      modelAnswer:
        "In a solid the particles are close together in a regular arrangement and vibrate about fixed positions. In a liquid they are close together in an irregular arrangement and move around each other. In a gas they are far apart in a random arrangement and move quickly in random directions. A gas can be compressed because there are large spaces between its particles, so they can be pushed closer together.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "matter-states.exam-change",
          question: "What is the change of state from gas to liquid called?",
          options: [
            { text: "Condensation", correct: true, feedback: "Yes." },
            { text: "Evaporation", feedback: "That's liquid to gas." },
            { text: "Solidification", feedback: "That's liquid to solid." },
            { text: "Melting", feedback: "That's solid to liquid." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "matter-states.exam-liquid",
          question: "Describe the arrangement, separation and motion of the particles in a liquid. [3]",
          modelAnswer: "The particles are arranged irregularly (randomly).\nThe particles are close together (touching).\nThe particles move around each other (slide past each other).",
        },
        {
          format: "structured",
          kind: "written",
          id: "matter-states.exam-forces",
          question: "**Extended:** explain why a solid has a fixed shape but a gas does not. [2]",
          modelAnswer: "In a solid, strong forces between the particles hold them in fixed positions (they can only vibrate).\nIn a gas the particles are far apart, the forces between them are very small, and they move freely in all directions, so the gas fills its container.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Melting / boiling", meaning: "Solid → liquid / liquid → gas (throughout the liquid, at the boiling point)." },
        { term: "Condensation / solidification", meaning: "Gas → liquid / liquid → solid." },
      ],
      points: [
        "Solid: fixed shape and volume. Liquid: fixed volume, takes shape of container. Gas: fills container, compressible.",
        "Solid particles: close, regular, vibrate about fixed positions. Liquid: close, irregular, move around each other. Gas: far apart, random, move quickly in random directions.",
        "Extended: properties depend on the forces and distances between particles, and their motion.",
        "Particle diagrams: solid in rows touching; liquid touching but jumbled; gas few, spread out.",
      ],
      mistakes: [
        "Don't say solid particles don't move: they vibrate.",
        "Don't draw liquid particles far apart.",
      ],
      examTips: [
        "\"Describe the particles\" = arrangement + separation + motion.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "matter-states.p-fixed-volume",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which state has a fixed volume but no fixed shape?",
      "options": [
        {
          "text": "Gas",
          "feedback": "A gas has no fixed volume."
        },
        {
          "text": "Solid",
          "feedback": "A solid has a fixed shape too."
        },
        {
          "text": "Liquid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All three",
          "feedback": "Only liquids fit both."
        }
      ]
    },
    {
      "id": "matter-states.p-compress",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which state of matter can be compressed easily?",
      "options": [
        {
          "text": "Liquid",
          "feedback": "Liquid particles are close together."
        },
        {
          "text": "Gas",
          "correct": true,
          "feedback": "Yes. Its particles are far apart."
        },
        {
          "text": "Solid and liquid",
          "feedback": "Only gases compress easily."
        },
        {
          "text": "Solid",
          "feedback": "Solid particles are close together."
        }
      ]
    },
    {
      "id": "matter-states.p-solid-motion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do the particles in a solid move?",
      "options": [
        {
          "text": "They vibrate about fixed positions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They slide past each other",
          "feedback": "That's a liquid."
        },
        {
          "text": "They move quickly in random directions",
          "feedback": "That's a gas."
        },
        {
          "text": "They don't move at all",
          "feedback": "They vibrate."
        }
      ]
    },
    {
      "id": "matter-states.p-freeze-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the change from liquid to solid called?",
      "options": [
        {
          "text": "Evaporation",
          "feedback": "That's liquid to gas."
        },
        {
          "text": "Melting",
          "feedback": "That's solid to liquid."
        },
        {
          "text": "Condensation",
          "feedback": "That's gas to liquid."
        },
        {
          "text": "Solidification (freezing)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "matter-states.p-gas-arrangement",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes the particles of a gas?",
      "options": [
        {
          "text": "Far apart, random arrangement, moving quickly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Close together, irregular arrangement",
          "feedback": "That's a liquid."
        },
        {
          "text": "Close together, regular arrangement",
          "feedback": "That's a solid."
        },
        {
          "text": "Far apart, regular arrangement",
          "feedback": "Gas particles are random."
        }
      ]
    },
    {
      "id": "matter-states.p-condense",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Water droplets form on a cold window. Which change of state is this?",
      "options": [
        {
          "text": "Boiling",
          "feedback": "That's liquid to gas."
        },
        {
          "text": "Evaporation",
          "feedback": "That's liquid to gas."
        },
        {
          "text": "Condensation",
          "correct": true,
          "feedback": "Yes. Water vapour becomes liquid."
        },
        {
          "text": "Melting",
          "feedback": "That's solid to liquid."
        }
      ]
    },
    {
      "id": "matter-states.p-def-melting",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by melting.",
      "modelAnswer": "Melting is the change of state from solid to liquid.",
      "form": "definition"
    },
    {
      "id": "matter-states.p-short-properties",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two properties of a gas.",
      "modelAnswer": "A gas has no fixed shape (it fills its container).\nA gas has no fixed volume and can be compressed easily.",
      "form": "short"
    },
    {
      "id": "matter-states.p-desc-solid",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the arrangement, separation and motion of the particles in a solid.",
      "modelAnswer": "The particles are in a regular arrangement (a lattice).\nThe particles are very close together (touching).\nThe particles vibrate about fixed positions.",
      "form": "descriptive"
    },
    {
      "id": "matter-states.p-desc-changes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the changes of state that happen when ice is heated until it becomes steam, and then when the steam is cooled back to ice.",
      "modelAnswer": "Heating: melting (solid to liquid), then boiling (liquid to gas).\nCooling: condensation (gas to liquid).\nThen solidification or freezing (liquid to solid).",
      "form": "descriptive"
    },
    {
      "id": "matter-states.p-d-draw-solid",
      "kind": "particles",
      "marks": 3,
      "level": "easy",
      "question": "Complete the box to show the particles in a solid.",
      "state": "solid",
      "explanation": "Solid: particles close together (touching) in a regular arrangement of rows. Draw at least 9.",
      "form": "diagram"
    },
    {
      "id": "matter-states.p-d-draw-gas",
      "kind": "particles",
      "marks": 3,
      "level": "easy",
      "question": "Complete the box to show the particles in a gas.",
      "state": "gas",
      "explanation": "Gas: particles far apart (not touching), randomly arranged and spread through the whole container. Draw at least 5.",
      "form": "diagram"
    },
    {
      "id": "matter-states.p-st-water",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Water exists as ice, liquid water and steam.",
      "parts": [
        {
          "kind": "written",
          "id": "matter-states.p-st-water-1",
          "question": "Describe the arrangement of the particles in liquid water.",
          "modelAnswer": "The particles are close together but irregularly (randomly) arranged.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "matter-states.p-st-water-2",
          "question": "Describe the motion of the particles in steam.",
          "modelAnswer": "They move quickly in random directions.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "matter-states.p-st-water-3",
          "question": "What is the change of state from steam to water called?",
          "options": [
            {
              "text": "Condensation",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Solidification",
              "feedback": "That's water to ice."
            },
            {
              "text": "Melting",
              "feedback": "That's ice to water."
            },
            {
              "text": "Evaporation",
              "feedback": "That's water to steam."
            }
          ]
        },
        {
          "kind": "written",
          "id": "matter-states.p-st-water-4",
          "question": "Explain why steam can be compressed but liquid water cannot.",
          "modelAnswer": "In steam the particles are far apart, so they can be pushed closer together.\nIn liquid water the particles are already close together, so there is no space to compress them.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "matter-states.p-liquid-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does a liquid take the shape of its container?",
      "options": [
        {
          "text": "Its particles are far apart",
          "feedback": "Liquid particles are close together."
        },
        {
          "text": "It has no particles",
          "feedback": "Liquids are made of particles."
        },
        {
          "text": "Its particles can move around each other",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its particles are in fixed positions",
          "feedback": "That's a solid."
        }
      ]
    },
    {
      "id": "matter-states.p-boil-name",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the change from liquid to gas that happens throughout a liquid at one temperature called?",
      "options": [
        {
          "text": "Melting",
          "feedback": "That's solid to liquid."
        },
        {
          "text": "Evaporation",
          "feedback": "Evaporation is at the surface, at any temperature."
        },
        {
          "text": "Condensation",
          "feedback": "That's gas to liquid."
        },
        {
          "text": "Boiling",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "matter-states.p-forces",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why are the forces between particles in a gas very small?",
      "options": [
        {
          "text": "Gases have no particles",
          "feedback": "Gases are made of particles."
        },
        {
          "text": "The particles are very small",
          "feedback": "Size isn't the reason; distance is."
        },
        {
          "text": "The particles don't move",
          "feedback": "Gas particles move fast."
        },
        {
          "text": "The particles are very far apart",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "matter-states.p-density-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is the same mass of a substance usually denser as a solid than as a gas?",
      "options": [
        {
          "text": "Its particles are bigger",
          "feedback": "Particle size doesn't change."
        },
        {
          "text": "It has more particles",
          "feedback": "Same mass, same number of particles."
        },
        {
          "text": "Its particles are heavier",
          "feedback": "The particles are the same."
        },
        {
          "text": "Its particles are much closer together",
          "correct": true,
          "feedback": "Yes. The same particles take up far less space."
        }
      ]
    },
    {
      "id": "matter-states.p-def-condensation",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by condensation.",
      "modelAnswer": "The change of state from gas to liquid.",
      "form": "definition"
    },
    {
      "id": "matter-states.p-short-flow",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain, in terms of particles, why a liquid can flow but a solid cannot.",
      "modelAnswer": "In a liquid the particles can move around (slide past) each other.\nIn a solid the particles are held in fixed positions and can only vibrate.",
      "form": "short"
    },
    {
      "id": "matter-states.p-desc-forces",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain how the forces and distances between particles account for the different properties of solids, liquids and gases.",
      "modelAnswer": "In a solid, particles are close together with strong forces between them, holding them in fixed positions, so it has a fixed shape.\nIn a liquid, particles are still close together, but the forces don't hold them in fixed positions, so it flows but has a fixed volume.\nIn a gas, particles are far apart with very weak forces between them, so it fills its container and can be compressed.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "matter-states.p-d-draw-liquid",
      "kind": "particles",
      "marks": 3,
      "level": "average",
      "question": "Complete the box to show the particles in a liquid.",
      "state": "liquid",
      "explanation": "Liquid: most particles touching, but in an irregular arrangement (not rows). Draw at least 9.",
      "form": "diagram"
    },
    {
      "id": "matter-states.p-st-states",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A substance melts at −39 °C and boils at 357 °C.",
      "parts": [
        {
          "kind": "mcq",
          "id": "matter-states.p-st-states-1",
          "question": "What state is it in at 20 °C?",
          "options": [
            {
              "text": "Both solid and gas",
              "feedback": "At 20 °C it is liquid."
            },
            {
              "text": "Gas",
              "feedback": "It is a gas only above 357 °C."
            },
            {
              "text": "Liquid",
              "correct": true,
              "feedback": "Yes. Between the melting and boiling points."
            },
            {
              "text": "Solid",
              "feedback": "It is solid only below −39 °C."
            }
          ]
        },
        {
          "kind": "written",
          "id": "matter-states.p-st-states-2",
          "question": "Describe the motion of its particles at 20 °C.",
          "modelAnswer": "The particles move around each other (randomly), close together.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "matter-states.p-st-states-3",
          "question": "State the names of the changes of state as it is heated from −50 °C to 400 °C.",
          "modelAnswer": "Melting (at −39 °C).\nBoiling (at 357 °C).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "matter-states.p-st-states-4",
          "question": "Convert its boiling point to kelvin.",
          "modelAnswer": "357 + 273 = 630 K.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "matter-states.p-solid-expand",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which best explains why a solid keeps a fixed shape?",
      "options": [
        {
          "text": "The particles don't move",
          "feedback": "They vibrate."
        },
        {
          "text": "Strong forces between the particles hold them in fixed positions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The particles are larger than in liquids",
          "feedback": "Size doesn't change between states."
        },
        {
          "text": "There is no space between particles",
          "feedback": "There is space; the forces fix their positions."
        }
      ],
      "extended": true
    },
    {
      "id": "matter-states.p-evap-surface",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which statement about the change of state from liquid to gas is correct?",
      "options": [
        {
          "text": "It only happens at 100 °C",
          "feedback": "Evaporation happens at any temperature."
        },
        {
          "text": "It always needs a flame",
          "feedback": "Evaporation happens at room temperature."
        },
        {
          "text": "It only happens throughout the liquid",
          "feedback": "Evaporation is at the surface."
        },
        {
          "text": "It can happen at the surface below the boiling point",
          "correct": true,
          "feedback": "Yes. That's evaporation."
        }
      ]
    },
    {
      "id": "matter-states.p-diagram-liquid",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which feature should a particle diagram of a liquid show?",
      "options": [
        {
          "text": "Most particles touching, in no regular pattern",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No particles at the top",
          "feedback": "Particles fill the liquid's volume."
        },
        {
          "text": "Particles in neat rows",
          "feedback": "That's a solid."
        },
        {
          "text": "Particles far apart",
          "feedback": "That's a gas."
        }
      ]
    },
    {
      "id": "matter-states.p-cooling-steam",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Steam at 100 °C condenses to water at 100 °C. What happens to its particles?",
      "options": [
        {
          "text": "They get smaller",
          "feedback": "Particles don't change size."
        },
        {
          "text": "They come closer together and the forces between them hold them close",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They move further apart",
          "feedback": "Condensing brings them together."
        },
        {
          "text": "They speed up",
          "feedback": "The temperature doesn't change."
        }
      ]
    },
    {
      "id": "matter-states.p-def-solidification",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by solidification.",
      "modelAnswer": "The change of state from liquid to solid.",
      "form": "definition"
    },
    {
      "id": "matter-states.p-short-compress",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a gas is cooled and compressed until it becomes a liquid. Explain what happens to the forces between its particles.",
      "modelAnswer": "As the particles get closer together, the forces of attraction between them become much larger.\nThe forces hold the particles close together, so they form a liquid.",
      "form": "short",
      "extended": true
    },
    {
      "id": "matter-states.p-desc-diagrams",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, using the particle model, why a solid has a fixed shape, a liquid has a fixed volume but no fixed shape, and a gas has neither.",
      "modelAnswer": "In a solid the particles are close together in fixed positions, only vibrating, so the shape can't change.\nIn a liquid the particles are close together (so the volume is fixed) but can move around each other, so it takes the shape of its container.\nIn a gas the particles are far apart and move freely in all directions, so it spreads out to fill any container.",
      "form": "descriptive"
    },
    {
      "id": "matter-states.p-d-sketch-temp",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "Ice at −20 °C is heated steadily. It warms to 0 °C in 2 min, melts for 4 min, warms to 100 °C in 5 min, then boils. Sketch temperature against time for the first 15 minutes.",
      "x": {
        "label": "time / min",
        "max": 15,
        "ticks": [
          0,
          5,
          10,
          15
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 120,
        "ticks": [
          0,
          50,
          100
        ],
        "min": -30
      },
      "segments": [
        {
          "from": 0,
          "to": 2,
          "shape": "rise",
          "label": "Ice warming to 0 °C"
        },
        {
          "from": 2.3,
          "to": 5.7,
          "shape": "flat",
          "label": "Flat at 0 °C while melting"
        },
        {
          "from": 6.3,
          "to": 10.7,
          "shape": "rise",
          "label": "Water warming to 100 °C"
        },
        {
          "from": 11.3,
          "to": 15,
          "shape": "flat",
          "label": "Flat at 100 °C while boiling"
        }
      ],
      "model": [
        [
          0,
          -20
        ],
        [
          2,
          0
        ],
        [
          6,
          0
        ],
        [
          11,
          100
        ],
        [
          15,
          100
        ]
      ],
      "explanation": "Temperature rises while a single state is heated, and is constant during melting and boiling, when the energy changes the state.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": -20,
          "tolX": 1,
          "tolY": 12,
          "label": "Starts at −20 °C"
        }
      ]
    },
    {
      "id": "matter-states.p-d-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A diagram shows particles touching, in an irregular arrangement, filling the bottom of a container. Which state is shown?",
      "options": [
        {
          "text": "Liquid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A mixture of solid and gas",
          "feedback": "Touching but irregular is a liquid."
        },
        {
          "text": "Solid",
          "feedback": "A solid's particles are in rows."
        },
        {
          "text": "Gas",
          "feedback": "Gas particles are far apart."
        }
      ],
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
