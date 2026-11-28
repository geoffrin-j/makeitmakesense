import type { Topic } from "../../schema";

export const diffusion: Topic = {
  id: "diffusion",
  title: "Diffusion",
  summary: "Someone opens a bottle of perfume and soon you can smell it across the room, even with no breeze. Diffusion explained by particles in random motion.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Someone opens a bottle of perfume on the far side of a closed, still room. After a minute or two you can smell it."],
      question: {
        kind: "mcq",
        id: "diffusion.perfume",
        question: "How did the perfume reach you?",
        options: [
          { text: "Perfume particles moved randomly through the air and spread out across the room", correct: true, feedback: "Yes. No wind was needed: the particles' own random movement spread them out. That's diffusion." },
          { text: "A draught carried it", feedback: "The room is still. The perfume particles spread out by their own random movement." },
          { text: "The air particles became perfume", feedback: "The air stays as air. Perfume particles mix in between the air particles." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Perfume evaporates, so its particles are in the gas state. Like all gas particles, they move quickly and randomly, bumping into air particles and changing direction all the time.",
        "At first there are many perfume particles near the bottle and few elsewhere. Moving at random, more of them move away from the crowded region than back into it, so they spread out until they are evenly mixed.",
      ],
    },
    {
      type: "name-it",
      term: "Diffusion",
      statement: "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, as a result of their random movement.",
    },
    {
      type: "visual",
      visual: "diffusion-spread",
      caption: "Watch the coloured particles spread. Compare air with water, and try a higher temperature.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "diffusion.crystal",
        question: "A purple crystal of potassium manganate(VII) is placed at the bottom of a beaker of still water. What do you see over the next hour?",
        options: [
          { text: "The purple colour slowly spreads until all the water is evenly pale purple", correct: true, feedback: "Yes. The crystal dissolves, and its particles diffuse through the water until they are evenly spread." },
          { text: "The colour stays around the crystal, because it can't move without stirring", feedback: "No stirring is needed: the particles move randomly, so they spread out on their own, slowly." },
          { text: "The colour rises to the top and stays there", feedback: "Diffusion spreads particles in all directions, until they are evenly mixed." },
        ],
      },
      after: ["It takes far longer than the perfume did. Diffusion in a liquid is much slower than in a gas."],
    },
    {
      type: "chat",
      messages: [
        "Why slower in a liquid? Liquid particles are touching, so a dissolved particle keeps bumping into its neighbours and can only move a tiny distance before changing direction. Gas particles are far apart and move quickly, so they travel further between collisions.",
        "Temperature matters too. At a higher temperature the particles have more kinetic energy and move faster, so diffusion is faster. A tea bag colours hot water much faster than cold water.",
      ],
    },
    {
      type: "trap",
      messages: ["A gas jar of brown bromine gas is placed under a gas jar of air, and the cover between them is removed. Bromine is denser than air."],
      question: {
        kind: "mcq",
        id: "diffusion.bromine",
        question: "After an hour, what do you see?",
        options: [
          { text: "Both jars are the same pale brown colour", correct: true, feedback: "Yes. Even though bromine is denser, the random movement of the particles mixes the two gases evenly." },
          { text: "All the brown stays in the bottom jar, because bromine is denser", feedback: "That's the trap. Diffusion works against gravity: random movement spreads the bromine particles until they are evenly mixed." },
          { text: "The top jar turns dark brown and the bottom jar goes clear", feedback: "Particles spread out to an even mixture; they don't all swap places." },
          { text: "Nothing happens unless the jars are shaken", feedback: "Shaking speeds up mixing, but diffusion happens anyway, because the particles are always moving." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A drop of ink is put into a long, thin tube of jelly. After 40 minutes the colour has spread 2.0 cm from the drop. Calculate the average rate of diffusion in cm per minute.",
      steps: [
        "Rate = distance ÷ time.",
        "Rate = 2.0 ÷ 40.",
        "= 0.050 cm per minute.",
      ],
      answer: "0.050 cm/min. (In a gas, the same distance takes only seconds.)",
    },
    {
      type: "explain-it",
      id: "diffusion.teach",
      prompt: "Teach it: explain diffusion to a friend, using the example of a smell spreading across a room. Say why it is faster on a hot day.",
      modelAnswer:
        "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, because of their random movement. The smell particles move randomly through the air, colliding with air particles; more of them move away from where they are concentrated, so they spread out across the room. On a hot day the particles have more kinetic energy and move faster, so they diffuse faster.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "diffusion.exam-define",
          question: "Which statement describes diffusion?",
          options: [
            { text: "the net movement of particles from a higher to a lower concentration, by random movement", correct: true, feedback: "Yes. That's the definition." },
            { text: "the movement of particles from a lower to a higher concentration", feedback: "That's the wrong way round: diffusion is from higher to lower concentration." },
            { text: "the mixing of two liquids by stirring", feedback: "Stirring is not needed: diffusion is caused by the particles' own random movement." },
            { text: "a liquid turning into a gas at its surface", feedback: "That's evaporation." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "diffusion.exam-define-written",
          question: "Define diffusion. [2]",
          modelAnswer: "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.\nIt happens because of the random movement of the particles.",
        },
        {
          format: "structured",
          kind: "written",
          id: "diffusion.exam-liquid",
          question: "Explain why diffusion is much slower in a liquid than in a gas. [2]",
          modelAnswer: "In a liquid the particles are touching (close together), so a particle collides with its neighbours very often and moves only a short distance between collisions.\nIn a gas the particles are far apart and move quickly, so they travel much further between collisions.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Diffusion", meaning: "The net movement of particles from a region of higher concentration to a region of lower concentration, as a result of their random movement." },
      ],
      formulas: [{ tex: "\\text{rate of diffusion} = \\frac{\\text{distance moved}}{\\text{time taken}}", note: "For a front of colour or smell moving along a tube.", units: "cm/s or cm/min" }],
      points: [
        "Diffusion happens because particles are always moving randomly; no stirring or wind is needed.",
        "It continues until the particles are evenly spread out.",
        "Fast in gases (particles far apart, moving fast); slow in liquids (particles touching); negligible in solids.",
        "Higher temperature: particles have more kinetic energy and move faster, so diffusion is faster.",
        "Examples: a smell spreading, potassium manganate(VII) colouring still water, bromine gas filling two gas jars.",
      ],
      mistakes: [
        "Don't write \"from low to high concentration\": it's from high to low.",
        "Don't say particles move in one direction: each moves randomly; the net movement is from high to low concentration.",
        "Don't say denser gases can't diffuse upwards: random movement mixes them anyway.",
      ],
      examTips: [
        "A full definition has three parts: net movement of particles, higher → lower concentration, random movement.",
        "\"Explain\" answers use the particles: random movement, collisions, speed, spacing.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "diffusion.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is diffusion?",
      "options": [
        {
          "text": "the movement of particles from a lower to a higher concentration",
          "feedback": "That's the wrong direction: diffusion goes from higher to lower concentration."
        },
        {
          "text": "the mixing of liquids by stirring",
          "feedback": "Diffusion needs no stirring: the particles' own random movement does it."
        },
        {
          "text": "the net movement of particles from a higher to a lower concentration, by random movement",
          "correct": true,
          "feedback": "Yes. That's the full definition."
        },
        {
          "text": "the change of a liquid into a gas at its surface",
          "feedback": "That's evaporation."
        }
      ]
    },
    {
      "id": "diffusion.p-smell",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Someone cooks onions in a kitchen. Soon the smell reaches the next room, even with the door almost shut and no breeze. Which process carries the smell?",
      "options": [
        {
          "text": "diffusion",
          "correct": true,
          "feedback": "Yes. Smell particles move randomly and spread out through the air."
        },
        {
          "text": "freezing",
          "feedback": "Freezing is a liquid turning into a solid."
        },
        {
          "text": "condensation",
          "feedback": "Condensation is a gas turning into a liquid."
        },
        {
          "text": "melting",
          "feedback": "Melting is a solid turning into a liquid."
        }
      ]
    },
    {
      "id": "diffusion.p-fastest-state",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which state does diffusion happen fastest?",
      "options": [
        {
          "text": "liquid",
          "feedback": "Liquid particles are touching, so they keep colliding; diffusion is much slower."
        },
        {
          "text": "It is the same in all three states",
          "feedback": "It's fastest in gases, slower in liquids and slowest in solids."
        },
        {
          "text": "solid",
          "feedback": "Solid particles vibrate about fixed positions, so diffusion in solids is extremely slow."
        },
        {
          "text": "gas",
          "correct": true,
          "feedback": "Yes. Gas particles are far apart and move quickly."
        }
      ]
    },
    {
      "id": "diffusion.p-purple",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A crystal of purple potassium manganate(VII) is put at the bottom of a beaker of still water. What is seen after a few hours?",
      "options": [
        {
          "text": "All the colour has risen to the surface",
          "feedback": "The particles spread in all directions until evenly mixed."
        },
        {
          "text": "The purple colour stays around the crystal",
          "feedback": "No stirring is needed: the particles move randomly and spread out."
        },
        {
          "text": "The purple colour has spread through all the water",
          "correct": true,
          "feedback": "Yes. The particles spread out by diffusion until they are evenly mixed."
        },
        {
          "text": "The water has turned solid",
          "feedback": "Nothing freezes; the colour just spreads out."
        }
      ]
    },
    {
      "id": "diffusion.p-hot-tea",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A tea bag is put into hot water and another into cold water. In which does the colour spread faster, and why?",
      "options": [
        {
          "text": "They spread at the same rate",
          "feedback": "Temperature changes the speed of the particles, so it changes the rate of diffusion."
        },
        {
          "text": "hot water, because the particles move faster",
          "correct": true,
          "feedback": "Yes. At a higher temperature particles have more kinetic energy, so diffusion is faster."
        },
        {
          "text": "cold water, because the particles are closer together",
          "feedback": "Colder particles move more slowly, so diffusion is slower."
        },
        {
          "text": "cold water, because the particles move faster",
          "feedback": "Particles move faster when they are hotter, not colder."
        }
      ]
    },
    {
      "id": "diffusion.p-def-diffusion",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define diffusion.",
      "modelAnswer": "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.\nIt happens because of the random movement of the particles.",
      "form": "definition"
    },
    {
      "id": "diffusion.p-short-perfume",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why you can smell perfume across a room soon after the bottle is opened.",
      "modelAnswer": "Perfume particles evaporate and move randomly through the air.\nThey spread out (diffuse) from where they are concentrated, near the bottle, across the room to your nose.",
      "form": "short"
    },
    {
      "id": "diffusion.p-short-no-stir",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A drop of food colouring spreads through a glass of water without stirring. State the name of this process and what causes it.",
      "modelAnswer": "The process is diffusion.\nIt is caused by the random movement of the particles of the colouring and the water.",
      "form": "short"
    },
    {
      "id": "diffusion.p-calc-rate",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "In a jelly, a coloured dye spreads 6.0 cm in 3.0 hours. Calculate the average rate of diffusion in cm per hour.",
      "modelAnswer": "Rate = distance ÷ time = 6.0 ÷ 3.0.\nSo the average rate of diffusion is 2.0 cm per hour.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average rate of diffusion",
            "value": 2.0,
            "unit": "cm/h",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses rate = distance ÷ time: 6.0 ÷ 3.0",
            "eq": "rate",
            "sub": "6/3"
          }
        ]
      }
    },
    {
      "id": "diffusion.p-calc-time",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A smell diffuses through still air at an average rate of 0.50 m per minute. Calculate the time it takes to reach a person 4.0 m away.",
      "modelAnswer": "Time = distance ÷ rate = 4.0 ÷ 0.50.\nSo it takes 8.0 minutes.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 8.0,
            "unit": "min"
          }
        ],
        "method": [
          {
            "text": "Uses time = distance ÷ rate: 4.0 ÷ 0.50",
            "sub": "4/0.5"
          }
        ]
      }
    },
    {
      "id": "diffusion.p-desc-crystal",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what you would see when a crystal of potassium manganate(VII) is placed at the bottom of a beaker of water and left for a day, and explain your observations.",
      "modelAnswer": "The purple colour spreads slowly outwards from the crystal until all the water is evenly pale purple.\nThe crystal dissolves, and its particles move randomly among the water particles.\nThey move from where they are concentrated (around the crystal) to where there are fewer (diffusion), until they are evenly spread.",
      "form": "descriptive"
    },
    {
      "id": "diffusion.p-desc-bromine",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A gas jar of brown bromine gas is placed below a gas jar of air, and the cover between them is removed. Describe and explain what happens over the next hour.",
      "modelAnswer": "The brown colour slowly spreads upwards into the top jar.\nAfter about an hour both jars are the same pale brown colour.\nThis is because the bromine and air particles move randomly and diffuse until they are evenly mixed.",
      "form": "descriptive"
    },
    {
      "id": "diffusion.p-x-ruler-colour",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A coloured dye is placed at the 1.0 cm mark of a strip of jelly. The diagram shows how far the colour has spread after 30 minutes. Record the distance the colour has spread.",
      "answer": 4.6,
      "tolerance": 0.05,
      "explanation": "The colour runs from the 1.0 cm mark to the 5.6 cm mark: 5.6 − 1.0 = 4.6 cm. The ruler has millimetre marks, so give the reading to 0.1 cm.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1,
      "figure": {
        "alt": "A coloured region lies along a ruler marked in centimetres and millimetres, from 0 cm to 8 cm. The left end of the coloured region is at the 1 cm mark and the right end is at the 5.6 cm mark.",
        "panels": [
          {
            "type": "scene",
            "w": 248,
            "h": 104,
            "items": [
              {
                "poly": [
                  [
                    12,
                    46
                  ],
                  [
                    236,
                    46
                  ],
                  [
                    236,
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
                "poly": [
                  [
                    46.0,
                    26
                  ],
                  [
                    165.6,
                    26
                  ],
                  [
                    165.6,
                    44
                  ],
                  [
                    46.0,
                    44
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  46.0,
                  18,
                  46.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  165.6,
                  18,
                  165.6,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "cm",
                "at": [
                  232,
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
      "id": "diffusion.p-x-stopwatch",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student times how long it takes for the smell of a drop of perfume to reach her across a room. The stopwatch shows the reading in the diagram. Record the time in seconds.",
      "answer": 47.3,
      "tolerance": 0.05,
      "explanation": "The stopwatch reads 0 minutes and 47.3 seconds (00:47.30), so the time is 47.3 s.",
      "form": "practical",
      "unit": "s",
      "figure": {
        "alt": "A digital stopwatch display reading 00:47.30 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "00:47.30",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "diffusion.p-prac-apparatus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student wants to time how long it takes for a crystal's colour to spread to the edge of a beaker of water. Name two measuring instruments she needs.",
      "modelAnswer": "A stopwatch (or clock), to measure the time.\nA thermometer, to measure (and keep the same) the temperature of the water; or a ruler to measure the distance.",
      "form": "practical"
    },
    {
      "id": "diffusion.p-d-jars",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a gas jar of bromine below a gas jar of air. The cover is removed. Which describes the jars after an hour?",
      "options": [
        {
          "text": "Both jars are the same pale brown colour",
          "correct": true,
          "feedback": "Yes. The particles diffuse until they are evenly mixed."
        },
        {
          "text": "The top jar is dark brown and the bottom jar is colourless",
          "feedback": "The particles mix evenly; they don't swap places."
        },
        {
          "text": "Both jars are colourless",
          "feedback": "The bromine is still there, spread through both jars."
        },
        {
          "text": "The bottom jar is dark brown and the top jar is colourless",
          "feedback": "Bromine diffuses upwards too, even though it is denser than air."
        }
      ],
      "figure": {
        "alt": "Two gas jars, one on top of the other, with a glass cover between them. The top jar contains colourless air; the bottom jar contains brown bromine gas.",
        "panels": [
          {
            "type": "scene",
            "w": 140,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    40,
                    10
                  ],
                  [
                    40,
                    70
                  ],
                  [
                    100,
                    70
                  ],
                  [
                    100,
                    10
                  ]
                ],
                "closed": false
              },
              {
                "line": [
                  36,
                  70,
                  104,
                  70
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    40,
                    70
                  ],
                  [
                    40,
                    130
                  ],
                  [
                    100,
                    130
                  ],
                  [
                    100,
                    70
                  ]
                ],
                "closed": false
              },
              {
                "line": [
                  40,
                  130,
                  100,
                  130
                ]
              },
              {
                "poly": [
                  [
                    41,
                    71
                  ],
                  [
                    41,
                    129
                  ],
                  [
                    99,
                    129
                  ],
                  [
                    99,
                    71
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "air",
                "at": [
                  70,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "bromine",
                "at": [
                  70,
                  104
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
      "id": "diffusion.p-d-mixed",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two different gases are separated by a barrier, which is then removed. Which diagram shows the particles after diffusion is complete?",
      "options": [
        {
          "text": "(d)",
          "feedback": "Diffusion doesn't make particles disappear; both gases are still there."
        },
        {
          "text": "(a)",
          "feedback": "That's before diffusion: the gases are still separate."
        },
        {
          "text": "(c)",
          "feedback": "The gases don't settle into layers; random movement mixes them evenly."
        },
        {
          "text": "(b)",
          "correct": true,
          "feedback": "Yes. The two kinds of particle are evenly mixed throughout."
        }
      ],
      "figure": {
        "alt": "Four boxes of two gases, shown as filled and open circles. (a) filled circles all on the left, open circles all on the right. (b) filled and open circles evenly mixed through the box. (c) filled circles all at the bottom, open circles all at the top. (d) only open circles, spread through the box.",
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
                  12,
                  14,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  40,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  14,
                  66,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  40,
                  78,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  44,
                  18,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  24,
                  54,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  70,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  96,
                  30,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  66,
                  50,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  90,
                  70,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  74,
                  82,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  52,
                  5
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
                  12,
                  14,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  66,
                  50,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  14,
                  66,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  90,
                  70,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  44,
                  18,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  74,
                  82,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  40,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  70,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  40,
                  78,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  96,
                  30,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  24,
                  54,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  52,
                  5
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
                  80,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  82,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  46,
                  80,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  62,
                  82,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  78,
                  80,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  94,
                  82,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  14,
                  12,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  32,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  50,
                  12,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  86,
                  12,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  26,
                  5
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
                  12,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  66,
                  50,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  14,
                  66,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  90,
                  70,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  44,
                  18,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  74,
                  82,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  30,
                  40,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  70,
                  14,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  40,
                  78,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  96,
                  30,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  24,
                  54,
                  5
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  52,
                  5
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
      "id": "diffusion.p-st-room",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A teacher opens a bottle of a strong-smelling liquid at the front of a classroom. Students in the front row smell it after 20 seconds; students in the back row smell it after 60 seconds.",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion.p-st-room-1",
          "question": "Name the process by which the smell spreads.",
          "modelAnswer": "Diffusion.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-room-2",
          "question": "Explain why the students at the back smell it later.",
          "modelAnswer": "The particles move randomly, colliding with air particles, so they spread out gradually.\nThey take longer to reach the back of the room, which is further from the bottle.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-room-3",
          "question": "Suggest why the smell would spread faster on a hot day.",
          "modelAnswer": "On a hot day the particles have more kinetic energy.\nSo they move faster and diffuse faster.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "diffusion.p-st-room-4",
          "question": "The liquid's particles first change state before they spread. Which change of state happens?",
          "options": [
            {
              "text": "melting",
              "feedback": "Melting is solid → liquid."
            },
            {
              "text": "evaporation",
              "correct": true,
              "feedback": "Yes. The liquid evaporates, and its gas particles diffuse through the air."
            },
            {
              "text": "condensation",
              "feedback": "Condensation is gas → liquid, the reverse."
            },
            {
              "text": "freezing",
              "feedback": "Freezing is liquid → solid."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "diffusion.p-st-jelly",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A student puts a drop of blue ink in the centre of a dish of clear jelly. She measures how far the blue colour has spread at different times: 0.5 cm after 10 minutes, 1.0 cm after 40 minutes and 1.5 cm after 90 minutes.",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion.p-st-jelly-1",
          "question": "Name the process that makes the colour spread.",
          "modelAnswer": "Diffusion.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-jelly-2",
          "question": "Calculate the average rate of spreading over the first 10 minutes, in cm per minute.",
          "modelAnswer": "Rate = distance ÷ time = 0.5 ÷ 10.\nSo the average rate is 0.05 cm per minute.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average rate",
                "value": 0.05,
                "unit": "cm/min",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses rate = distance ÷ time: 0.5 ÷ 10",
                "eq": "rate",
                "sub": "0.5/10"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-jelly-3",
          "question": "Describe how the rate of spreading changes as time goes on.",
          "modelAnswer": "The rate of spreading decreases (the colour spreads more slowly as time goes on).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "diffusion.p-st-jelly-4",
          "question": "How could the student make the colour spread faster?",
          "options": [
            {
              "text": "Use a bigger dish",
              "feedback": "The size of the dish doesn't change how fast the particles move."
            },
            {
              "text": "Use colder jelly",
              "feedback": "Colder particles move more slowly, so diffusion is slower."
            },
            {
              "text": "Use warmer jelly",
              "correct": true,
              "feedback": "Yes. Particles move faster at a higher temperature."
            },
            {
              "text": "Cover the dish",
              "feedback": "A cover doesn't change the speed of the particles in the jelly."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "diffusion.p-random",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do particles in a gas spread out by diffusion?",
      "options": [
        {
          "text": "They are pulled towards places with fewer particles",
          "feedback": "Nothing pulls them. Random movement alone spreads them out."
        },
        {
          "text": "They all move in the same direction",
          "feedback": "Each particle moves randomly; only the net movement has a direction."
        },
        {
          "text": "They move randomly, so more move away from where they are crowded than back into it",
          "correct": true,
          "feedback": "Yes. Random movement gives a net movement from higher to lower concentration."
        },
        {
          "text": "They repel each other strongly",
          "feedback": "Diffusion happens because of random movement, not repulsion."
        }
      ]
    },
    {
      "id": "diffusion.p-solid-slow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is diffusion through a solid extremely slow?",
      "options": [
        {
          "text": "The particles vibrate about fixed positions and cannot move past each other",
          "correct": true,
          "feedback": "Yes. Particles can hardly get through a solid."
        },
        {
          "text": "The particles in a solid do not move",
          "feedback": "They vibrate; but they stay in fixed positions."
        },
        {
          "text": "Solids have no particles",
          "feedback": "All matter is made of particles."
        },
        {
          "text": "Solid particles are far apart",
          "feedback": "Solid particles are touching."
        }
      ]
    },
    {
      "id": "diffusion.p-liquid-slower",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A purple colour spreads through water far more slowly than a smell spreads through air. Why?",
      "options": [
        {
          "text": "Liquid particles are touching, so they collide very often and move only short distances",
          "correct": true,
          "feedback": "Yes. In a gas, particles are far apart and move quickly between collisions."
        },
        {
          "text": "The purple particles are lighter than air particles",
          "feedback": "The difference is the state of the medium, liquid versus gas."
        },
        {
          "text": "Liquid particles do not move",
          "feedback": "Liquid particles do move around each other; they just keep colliding."
        },
        {
          "text": "Diffusion only happens in gases",
          "feedback": "It happens in liquids too, just more slowly."
        }
      ]
    },
    {
      "id": "diffusion.p-temp-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does diffusion happen faster at a higher temperature?",
      "options": [
        {
          "text": "The particles become larger",
          "feedback": "Particles don't change size with temperature."
        },
        {
          "text": "The particles have more kinetic energy and move faster",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There are more particles at a higher temperature",
          "feedback": "The number of particles doesn't change."
        },
        {
          "text": "The particles become heavier",
          "feedback": "Mass doesn't change with temperature."
        }
      ]
    },
    {
      "id": "diffusion.p-def-concentration",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "In the definition of diffusion, what is meant by a region of higher concentration?",
      "modelAnswer": "A region where there are more particles of the substance in a given volume.",
      "form": "definition"
    },
    {
      "id": "diffusion.p-short-solid",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a smell does not diffuse into a sealed metal tin.",
      "modelAnswer": "The particles in the solid metal are touching and held in fixed positions (they only vibrate).\nSo the smell particles cannot move between them, and cannot get into the tin.",
      "form": "short"
    },
    {
      "id": "diffusion.p-calc-rate-cms",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A white ring forms 42 cm from one end of a tube, 3.0 minutes after the gas at that end was released. Calculate the average rate at which that gas diffused, in cm per second.",
      "modelAnswer": "3.0 minutes = 180 s.\nRate = distance ÷ time = 42 ÷ 180, about 0.23 cm per second.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average rate",
            "value": 0.233333,
            "unit": "cm/s",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Converts 3.0 minutes to 180 s",
            "value": 180.0
          }
        ]
      }
    },
    {
      "id": "diffusion.p-desc-temp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how the rate of diffusion of a gas changes with temperature, and explain why.",
      "modelAnswer": "The rate of diffusion increases as the temperature increases.\nAt a higher temperature the particles have more kinetic energy.\nSo they move faster and spread out more quickly.",
      "form": "descriptive"
    },
    {
      "id": "diffusion.p-x-mean-time",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A student times how long a dye takes to spread 2.0 cm in jelly, three times: 61 s, 58 s and 64 s. Calculate the mean time.",
      "answer": 61,
      "tolerance": 0.5,
      "explanation": "Mean = (61 + 58 + 64) ÷ 3 = 183 ÷ 3 = 61 s. Repeating and averaging makes the result more reliable.",
      "form": "practical",
      "unit": "s"
    },
    {
      "id": "diffusion.p-prac-variables",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student investigates how temperature affects the time for the colour of a potassium manganate(VII) crystal to spread through water. State the independent variable, the dependent variable and one variable she must keep the same.",
      "modelAnswer": "Independent variable: the temperature of the water.\nDependent variable: the time taken for the colour to spread (to the edge of the beaker).\nKeep the same: the volume of water (or the size of the crystal, or the size of the beaker).",
      "form": "practical"
    },
    {
      "id": "diffusion.p-prac-repeat",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Suggest why a student should repeat each timing in a diffusion experiment, and what she should do with the results.",
      "modelAnswer": "Repeating shows whether the results are reliable (and lets her spot anomalous results).\nShe should calculate the mean of the repeated results.",
      "form": "practical"
    },
    {
      "id": "diffusion.p-d-ruler-ring",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "The diagram shows a ruler laid along part of a diffusion tube, with the zero at the end of the tube. Record the distance from the end of the tube to the white ring.",
      "answer": 6.3,
      "tolerance": 0.05,
      "explanation": "The coloured region (end of the tube to the ring) runs from 0.0 to 6.3 cm on the ruler. Read to the nearest millimetre: 6.3 cm.",
      "form": "diagram",
      "unit": "cm",
      "decimals": 1,
      "figure": {
        "alt": "A region from the tube end to the white ring lies along a ruler marked in centimetres and millimetres, from 0 cm to 8 cm. The left end of the region from the tube end to the white ring is at the 0 cm mark and the right end is at the 6.3 cm mark.",
        "panels": [
          {
            "type": "scene",
            "w": 248,
            "h": 104,
            "items": [
              {
                "poly": [
                  [
                    12,
                    46
                  ],
                  [
                    236,
                    46
                  ],
                  [
                    236,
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
                "poly": [
                  [
                    20.0,
                    26
                  ],
                  [
                    183.79999999999998,
                    26
                  ],
                  [
                    183.79999999999998,
                    44
                  ],
                  [
                    20.0,
                    44
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  20.0,
                  18,
                  20.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  183.79999999999998,
                  18,
                  183.79999999999998,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "cm",
                "at": [
                  232,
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
      "id": "diffusion.p-st-beakers",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A student puts identical crystals of a coloured dye into three beakers of water at 10 °C, 30 °C and 50 °C, and times how long the colour takes to spread evenly through each beaker.",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion.p-st-beakers-1",
          "question": "Predict which beaker the colour spreads through fastest.",
          "modelAnswer": "The beaker at 50 °C.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-beakers-2",
          "question": "Explain your prediction.",
          "modelAnswer": "At a higher temperature the particles have more kinetic energy.\nSo they move faster and diffuse faster.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-beakers-3",
          "question": "State two things the student must keep the same to make it a fair test.",
          "modelAnswer": "The volume of water in each beaker.\nThe size (mass) of the crystal (or the size of the beakers; not stirring any beaker).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "diffusion.p-st-beakers-4",
          "question": "Why must the student not stir the water?",
          "options": [
            {
              "text": "Stirring stops diffusion",
              "feedback": "Stirring speeds mixing; it would hide the effect of diffusion."
            },
            {
              "text": "Stirring makes the crystal bigger",
              "feedback": "Stirring doesn't change the crystal's size."
            },
            {
              "text": "Stirring mixes the water, so the results would not show diffusion alone",
              "correct": true,
              "feedback": "Yes. She is measuring diffusion, which happens without stirring."
            },
            {
              "text": "Stirring cools the water",
              "feedback": "That isn't the reason; stirring mixes the water itself."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "diffusion.p-net-movement",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Diffusion is described as the net movement of particles. Why is the word net used?",
      "options": [
        {
          "text": "The particles stop moving once they are spread out",
          "feedback": "They keep moving; once evenly spread, there is simply no net movement."
        },
        {
          "text": "Particles move in all directions; overall, more move from higher to lower concentration than the other way",
          "correct": true,
          "feedback": "Yes. Some particles move back, but the overall (net) movement is from higher to lower concentration."
        },
        {
          "text": "The particles are caught in a net",
          "feedback": "\"Net\" means overall: the balance of movement in each direction."
        },
        {
          "text": "All the particles move in one direction only",
          "feedback": "Each particle moves randomly in all directions."
        }
      ]
    },
    {
      "id": "diffusion.p-even-stop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After a long time, the dye in a beaker of water is evenly spread. Which statement is correct?",
      "options": [
        {
          "text": "The particles are still moving, but there is no net movement",
          "correct": true,
          "feedback": "Yes. Particles always move; when evenly spread, equal numbers move each way."
        },
        {
          "text": "The dye particles have all moved to the surface",
          "feedback": "Evenly spread means the same concentration everywhere."
        },
        {
          "text": "The dye particles have changed into water particles",
          "feedback": "The dye stays as dye; it is just evenly mixed."
        },
        {
          "text": "All the particles have stopped moving",
          "feedback": "Particles never stop moving at ordinary temperatures."
        }
      ]
    },
    {
      "id": "diffusion.p-def-net",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Explain what is meant by random movement of particles.",
      "modelAnswer": "Each particle moves in a straight line until it collides with another particle, then changes direction unpredictably, so it moves in any direction.",
      "form": "definition"
    },
    {
      "id": "diffusion.p-short-even",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why diffusion stops making any visible change once the particles are evenly spread, even though the particles are still moving.",
      "modelAnswer": "The particles keep moving randomly in all directions.\nOnce they are evenly spread, equal numbers move in each direction, so there is no net movement and the concentration stays the same everywhere.",
      "form": "short"
    },
    {
      "id": "diffusion.p-desc-kpt",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, using the kinetic particle theory, why a smell spreads across a room faster than a colour spreads through a beaker of water.",
      "modelAnswer": "In air (a gas) the particles are far apart and move quickly, so smell particles travel a long way between collisions.\nIn water (a liquid) the particles are touching, so dye particles collide very often and move only short distances between collisions.\nSo diffusion in the gas is much faster than diffusion in the liquid.",
      "form": "descriptive"
    },
    {
      "id": "diffusion.p-prac-plan-temp",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to investigate how temperature affects the rate of diffusion of a dye in water.",
      "modelAnswer": "Set up beakers with the same volume of water at different temperatures (for example 20, 40 and 60 °C), measured with a thermometer.\nAdd an identical crystal (or drop) of dye to the centre of each beaker, without stirring, and start a stopwatch.\nTime how long the colour takes to reach the edge of the beaker (or spread evenly), keeping each temperature steady.\nRepeat each temperature and calculate the mean time; a shorter time means a faster rate of diffusion.",
      "form": "practical"
    },
    {
      "id": "diffusion.p-x-control",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student measures the time for a dye to spread across beakers of water at different temperatures. Which is a control variable?",
      "options": [
        {
          "text": "the time for the dye to spread",
          "feedback": "That's the dependent variable: the one she measures."
        },
        {
          "text": "the volume of water in each beaker",
          "correct": true,
          "feedback": "Yes. It is kept the same, so only temperature changes."
        },
        {
          "text": "the colour of the dye at the end",
          "feedback": "That's an observation, not a variable kept the same."
        },
        {
          "text": "the temperature of the water",
          "feedback": "That's the independent variable: the one she changes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "diffusion.p-st-plan",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "A student wants to compare how fast a coloured dye diffuses in water and in a jelly made with the same water.",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion.p-st-plan-1",
          "question": "Predict in which the colour spreads faster.",
          "modelAnswer": "In the water.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-plan-2",
          "question": "Suggest a reason for your prediction.",
          "modelAnswer": "In the jelly the dye particles have to move through the jelly's network, so they collide more often and move shorter distances.\nIn water they can move around more freely, so they diffuse faster.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-plan-3",
          "question": "Describe how the student could make the comparison fair.",
          "modelAnswer": "Use the same volume of water and jelly, at the same temperature.\nAdd the same amount of the same dye in the same way, and measure the distance spread after the same time.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "diffusion.p-st-plan-4",
          "question": "After 20 minutes the colour has spread 1.6 cm in the water. Calculate the average rate of spreading in cm per minute.",
          "modelAnswer": "Rate = 1.6 ÷ 20 = 0.080 cm per minute.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Average rate",
                "value": 0.08,
                "unit": "cm/min",
                "unitGiven": true
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
