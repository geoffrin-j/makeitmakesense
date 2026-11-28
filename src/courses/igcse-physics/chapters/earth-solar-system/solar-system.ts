import type { Topic } from "../../schema";

export const solarSystem: Topic = {
  id: "solar-system",
  title: "The Solar System",
  summary: "Four small rocky planets close to the Sun, then four giant gas planets far away. What the Solar System contains, the order of the planets, and how the accretion model explains its pattern.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Mercury, Venus, Earth and Mars are small and rocky. Jupiter, Saturn, Uranus and Neptune are huge balls of gas."],
      question: {
        kind: "mcq",
        id: "solar-system.pattern",
        question: "Why might the inner planets be rocky and the outer ones gaseous?",
        options: [
          { text: "Near the young Sun it was too hot for light gases to collect; further out, gases could be gathered", correct: true, feedback: "Yes. That's part of the accretion model." },
          { text: "The outer planets are older", feedback: "They all formed at about the same time." },
          { text: "Rocks are attracted to the Sun", feedback: "Gravity pulls on everything; temperature decided what could collect where." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **Solar System** contains:\n- **one star, the Sun**\n- **eight planets**, in order from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune** (\"My Very Easy Method Just Speeds Up Naming\")\n- **minor planets** that orbit the Sun, including **dwarf planets** such as **Pluto**, and **asteroids** in the **asteroid belt** between Mars and Jupiter\n- **moons**, which orbit planets (natural satellites)\n- **smaller bodies** such as **comets**.",
        "Compared with each other, the **four inner planets** are **small and rocky**; the **four outer planets** are **large and gaseous** (the gas giants).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**The accretion model** of how the Solar System formed:\n- it began as an **interstellar cloud of gas and dust**, containing **many elements**\n- **gravity** pulled the cloud together; as it collapsed it **rotated** faster and flattened into a spinning **accretion disc** around the young Sun at the centre\n- in the disc, dust and rock particles stuck together and grew into larger and larger bodies (planets) by gravity.",
        "Close to the hot young Sun, only rocky materials with high melting points could form solids, so the inner planets are small and rocky. Further out it was cold enough for ices and huge amounts of gas to be gathered by gravity, making the large gas planets.",
      ],
    },
    {
      type: "trap",
      messages: ["A student lists Pluto as the ninth planet."],
      question: {
        kind: "mcq",
        id: "solar-system.pluto",
        question: "How is Pluto described now?",
        options: [
          { text: "A dwarf planet: one of the minor planets", correct: true, feedback: "Yes. There are eight planets." },
          { text: "A moon of Neptune", feedback: "Pluto orbits the Sun." },
          { text: "An asteroid in the asteroid belt", feedback: "It is far beyond Neptune." },
          { text: "A comet", feedback: "It's a dwarf planet." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "solar-system.teach",
      prompt: "Teach it: list what the Solar System contains, and use the accretion model to explain why the inner planets are rocky and the outer planets are gaseous.",
      modelAnswer:
        "The Solar System contains one star (the Sun), eight planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune), minor planets such as the dwarf planet Pluto and the asteroids, moons orbiting the planets, and smaller bodies such as comets. It formed from a cloud of gas and dust containing many elements. Gravity made the cloud collapse; it rotated and flattened into an accretion disc around the Sun, and material clumped together into planets. Near the hot Sun only rocky materials could become solid, so the inner planets are small and rocky; further out it was cold enough for large amounts of gas to collect, forming the gas giants.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "solar-system.exam-order",
          question: "Which list shows planets in order of increasing distance from the Sun?",
          options: [
            { text: "Venus, Mars, Saturn, Neptune", correct: true, feedback: "Yes." },
            { text: "Mars, Venus, Jupiter, Uranus", feedback: "Venus is closer than Mars." },
            { text: "Earth, Jupiter, Mars, Saturn", feedback: "Mars comes before Jupiter." },
            { text: "Mercury, Saturn, Jupiter, Neptune", feedback: "Jupiter comes before Saturn." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "solar-system.exam-belt",
          question: "State where the asteroid belt is found and what it contains. [2]",
          modelAnswer: "Between the orbits of Mars and Jupiter.\nMany small rocky bodies (asteroids / minor planets) orbiting the Sun.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Sun; 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
        "Minor planets: dwarf planets (Pluto) and asteroids (belt between Mars and Jupiter). Moons orbit planets. Comets.",
        "Inner four: small, rocky. Outer four: large, gaseous.",
        "Accretion model: gravity; cloud of gas and dust with many elements; rotation forms an accretion disc.",
      ],
      mistakes: ["Pluto is a dwarf planet, not a planet.", "Moons orbit planets; planets orbit the Sun."],
      examTips: ["Name all three parts of the accretion model: gravity, many elements in the cloud, rotating disc."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "solar-system.p-star",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many stars are in the Solar System?",
      "options": [
        {
          "text": "One: the Sun",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Millions",
          "feedback": "Other stars are outside the Solar System."
        },
        {
          "text": "Eight",
          "feedback": "There are eight planets."
        },
        {
          "text": "None",
          "feedback": "The Sun is a star."
        }
      ]
    },
    {
      "id": "solar-system.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which planet is closest to the Sun?",
      "options": [
        {
          "text": "Earth",
          "feedback": "Earth is third."
        },
        {
          "text": "Mercury",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Mars",
          "feedback": "Mars is fourth."
        },
        {
          "text": "Venus",
          "feedback": "Venus is second."
        }
      ]
    },
    {
      "id": "solar-system.p-largest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these planets is a large gas planet?",
      "options": [
        {
          "text": "Jupiter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Mercury",
          "feedback": "Rocky."
        },
        {
          "text": "Venus",
          "feedback": "Rocky."
        },
        {
          "text": "Mars",
          "feedback": "Rocky."
        }
      ]
    },
    {
      "id": "solar-system.p-pluto",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is Pluto?",
      "options": [
        {
          "text": "The ninth planet",
          "feedback": "It's a dwarf planet."
        },
        {
          "text": "A dwarf planet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A star",
          "feedback": "It's a dwarf planet."
        },
        {
          "text": "A moon of Earth",
          "feedback": "It orbits the Sun."
        }
      ]
    },
    {
      "id": "solar-system.p-belt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the asteroid belt?",
      "options": [
        {
          "text": "Between Mars and Jupiter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Between Earth and Mars",
          "feedback": "Between Mars and Jupiter."
        },
        {
          "text": "Around the Sun's surface",
          "feedback": "Between Mars and Jupiter."
        },
        {
          "text": "Beyond Neptune",
          "feedback": "That's further out."
        }
      ]
    },
    {
      "id": "solar-system.p-def-moon",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a moon.",
      "modelAnswer": "A natural satellite that orbits a planet.",
      "form": "definition"
    },
    {
      "id": "solar-system.p-def-solar",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Name the star at the centre of the Solar System.",
      "modelAnswer": "The Sun.",
      "form": "definition"
    },
    {
      "id": "solar-system.p-short-inner-outer",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Compare the four planets nearest the Sun with the four furthest away.",
      "modelAnswer": "The inner four are small and rocky.\nThe outer four are large and gaseous.",
      "form": "short"
    },
    {
      "id": "solar-system.p-desc-contents",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what the Solar System contains.",
      "modelAnswer": "One star (the Sun) and eight planets.\nMinor planets, including dwarf planets such as Pluto and asteroids in the asteroid belt.\nMoons orbiting planets, and smaller bodies such as comets.",
      "form": "descriptive"
    },
    {
      "id": "solar-system.p-x-data-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. Which planet has the highest surface temperature?",
      "options": [
        {
          "text": "Mercury",
          "feedback": "Mercury is closer, but Venus is hotter."
        },
        {
          "text": "Jupiter",
          "feedback": "−110 °C."
        },
        {
          "text": "Earth",
          "feedback": "15 °C."
        },
        {
          "text": "Venus",
          "correct": true,
          "feedback": "Yes. 460 °C, even though Mercury is closer to the Sun."
        }
      ],
      "form": "practical"
    },
    {
      "id": "solar-system.p-st-planets",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The Solar System has eight planets.",
      "parts": [
        {
          "kind": "written",
          "id": "solar-system.p-st-planets-1",
          "question": "List the planets in order from the Sun.",
          "modelAnswer": "Mercury, Venus, Earth, Mars,\nJupiter, Saturn, Uranus, Neptune.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "solar-system.p-st-planets-2",
          "question": "Name the dwarf planet that was once called the ninth planet.",
          "modelAnswer": "Pluto.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "solar-system.p-st-planets-3",
          "question": "What orbits a planet?",
          "options": [
            {
              "text": "The Sun",
              "feedback": "Planets orbit the Sun."
            },
            {
              "text": "An asteroid belt",
              "feedback": "That orbits the Sun."
            },
            {
              "text": "A star",
              "feedback": "Planets orbit stars."
            },
            {
              "text": "A moon",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "solar-system.p-accretion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "According to the accretion model, what did the Solar System form from?",
      "options": [
        {
          "text": "Pieces of the Sun",
          "feedback": "From a cloud of gas and dust."
        },
        {
          "text": "A single exploding planet",
          "feedback": "It formed from a cloud."
        },
        {
          "text": "A rotating cloud of gas and dust",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Comets crashing together",
          "feedback": "From a cloud of gas and dust."
        }
      ]
    },
    {
      "id": "solar-system.p-disc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why did the cloud that formed the Solar System flatten into a disc?",
      "options": [
        {
          "text": "It was rotating as gravity pulled it inwards",
          "correct": true,
          "feedback": "Yes. An accretion disc."
        },
        {
          "text": "It was always flat",
          "feedback": "It flattened as it spun."
        },
        {
          "text": "Magnets squashed it",
          "feedback": "It's rotation and gravity."
        },
        {
          "text": "The Sun's light pushed it flat",
          "feedback": "It's rotation."
        }
      ]
    },
    {
      "id": "solar-system.p-rocky-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why are the inner planets rocky?",
      "options": [
        {
          "text": "They formed first",
          "feedback": "It's about temperature."
        },
        {
          "text": "Gases are attracted to the outer planets by magnetism",
          "feedback": "It's about temperature."
        },
        {
          "text": "Near the hot young Sun, only materials with high melting points could form solids",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are older",
          "feedback": "It's temperature."
        }
      ]
    },
    {
      "id": "solar-system.p-comet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement about comets is correct?",
      "options": [
        {
          "text": "They orbit the Earth",
          "feedback": "They orbit the Sun."
        },
        {
          "text": "They are planets",
          "feedback": "They are smaller bodies."
        },
        {
          "text": "They are stars",
          "feedback": "They are small icy bodies."
        },
        {
          "text": "They orbit the Sun in very elongated (elliptical) orbits",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "solar-system.p-def-accretion",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an accretion disc in the formation of the Solar System.",
      "modelAnswer": "A rotating, flattened disc of gas and dust around the young Sun, in which material clumped together to form planets.",
      "form": "definition"
    },
    {
      "id": "solar-system.p-short-accretion",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the outer planets are large and gaseous.",
      "modelAnswer": "Far from the Sun it was cold, so gases (and ices) could collect as well as rock.\nThe large amounts of material gathered by gravity made large gas planets.",
      "form": "short"
    },
    {
      "id": "solar-system.p-desc-accretion",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe the accretion model for the formation of the Solar System.",
      "modelAnswer": "The Solar System formed from an interstellar cloud of gas and dust containing many elements.\nGravity pulled the cloud together; the Sun formed at the centre.\nThe cloud was rotating, so it flattened into an accretion disc.\nIn the disc, material clumped together under gravity to form the planets.",
      "form": "descriptive"
    },
    {
      "id": "solar-system.p-d-light-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows a comet's orbit. Light from the Sun reaches the comet at A in 8 minutes. How long does it take to reach the comet at B, about 10 times further away?",
      "options": [
        {
          "text": "800 minutes",
          "feedback": "10 times, not 100."
        },
        {
          "text": "8 minutes",
          "feedback": "B is further away."
        },
        {
          "text": "About 80 minutes",
          "correct": true,
          "feedback": "Yes. Time is proportional to distance."
        },
        {
          "text": "0.8 minutes",
          "feedback": "Further means longer."
        }
      ],
      "figure": {
        "alt": "A comet's elliptical orbit around the Sun. The Sun is not at the centre of the ellipse but close to one end. Point A is the closest point to the Sun; point B is the furthest point; C is part-way round.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    280.0,
                    75.0
                  ],
                  [
                    279.3,
                    80.7
                  ],
                  [
                    277.2,
                    86.4
                  ],
                  [
                    273.6,
                    92.0
                  ],
                  [
                    268.8,
                    97.4
                  ],
                  [
                    262.6,
                    102.5
                  ],
                  [
                    255.2,
                    107.3
                  ],
                  [
                    246.6,
                    111.8
                  ],
                  [
                    237.0,
                    115.9
                  ],
                  [
                    226.4,
                    119.5
                  ],
                  [
                    215.0,
                    122.6
                  ],
                  [
                    202.9,
                    125.2
                  ],
                  [
                    190.2,
                    127.3
                  ],
                  [
                    177.0,
                    128.8
                  ],
                  [
                    163.6,
                    129.7
                  ],
                  [
                    150.0,
                    130.0
                  ],
                  [
                    136.4,
                    129.7
                  ],
                  [
                    123.0,
                    128.8
                  ],
                  [
                    109.8,
                    127.3
                  ],
                  [
                    97.1,
                    125.2
                  ],
                  [
                    85.0,
                    122.6
                  ],
                  [
                    73.6,
                    119.5
                  ],
                  [
                    63.0,
                    115.9
                  ],
                  [
                    53.4,
                    111.8
                  ],
                  [
                    44.8,
                    107.3
                  ],
                  [
                    37.4,
                    102.5
                  ],
                  [
                    31.2,
                    97.4
                  ],
                  [
                    26.4,
                    92.0
                  ],
                  [
                    22.8,
                    86.4
                  ],
                  [
                    20.7,
                    80.7
                  ],
                  [
                    20.0,
                    75.0
                  ],
                  [
                    20.7,
                    69.3
                  ],
                  [
                    22.8,
                    63.6
                  ],
                  [
                    26.4,
                    58.0
                  ],
                  [
                    31.2,
                    52.6
                  ],
                  [
                    37.4,
                    47.5
                  ],
                  [
                    44.8,
                    42.7
                  ],
                  [
                    53.4,
                    38.2
                  ],
                  [
                    63.0,
                    34.1
                  ],
                  [
                    73.6,
                    30.5
                  ],
                  [
                    85.0,
                    27.4
                  ],
                  [
                    97.1,
                    24.8
                  ],
                  [
                    109.8,
                    22.7
                  ],
                  [
                    123.0,
                    21.2
                  ],
                  [
                    136.4,
                    20.3
                  ],
                  [
                    150.0,
                    20.0
                  ],
                  [
                    163.6,
                    20.3
                  ],
                  [
                    177.0,
                    21.2
                  ],
                  [
                    190.2,
                    22.7
                  ],
                  [
                    202.9,
                    24.8
                  ],
                  [
                    215.0,
                    27.4
                  ],
                  [
                    226.4,
                    30.5
                  ],
                  [
                    237.0,
                    34.1
                  ],
                  [
                    246.6,
                    38.2
                  ],
                  [
                    255.2,
                    42.7
                  ],
                  [
                    262.6,
                    47.5
                  ],
                  [
                    268.8,
                    52.6
                  ],
                  [
                    273.6,
                    58.0
                  ],
                  [
                    277.2,
                    63.6
                  ],
                  [
                    279.3,
                    69.3
                  ],
                  [
                    280.0,
                    75.0
                  ]
                ]
              },
              {
                "circle": [
                  255,
                  75,
                  10
                ],
                "fill": "solid"
              },
              {
                "text": "Sun",
                "at": [
                  255,
                  100
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  280,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "A",
                "at": [
                  292,
                  79
                ]
              },
              {
                "circle": [
                  20,
                  75,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "B",
                "at": [
                  6,
                  79
                ]
              },
              {
                "circle": [
                  150,
                  20,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "C",
                "at": [
                  150,
                  12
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
      "id": "solar-system.p-st-form",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The Solar System formed about 4.6 billion years ago.",
      "parts": [
        {
          "kind": "written",
          "id": "solar-system.p-st-form-1",
          "question": "State what the Solar System formed from.",
          "modelAnswer": "An interstellar cloud of gas and dust.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "solar-system.p-st-form-2",
          "question": "State the force that pulled the material together.",
          "modelAnswer": "Gravity.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "solar-system.p-st-form-3",
          "question": "Explain why the planets all orbit in nearly the same plane.",
          "modelAnswer": "The cloud was rotating, so it flattened into a disc.\nThe planets formed in this disc.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "solar-system.p-dwarf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these is a minor planet?",
      "options": [
        {
          "text": "An asteroid in the asteroid belt",
          "correct": true,
          "feedback": "Yes. Dwarf planets and asteroids are minor planets."
        },
        {
          "text": "Saturn",
          "feedback": "That's a planet."
        },
        {
          "text": "The Moon",
          "feedback": "That's Earth's moon."
        },
        {
          "text": "Jupiter's moon Europa",
          "feedback": "That's a moon."
        }
      ]
    },
    {
      "id": "solar-system.p-elements",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The accretion model says the original cloud contained many elements. Which observation supports this?",
      "options": [
        {
          "text": "The rocky planets contain heavy elements such as iron and silicon",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Planets orbit in the same direction",
          "feedback": "That supports the rotating disc."
        },
        {
          "text": "Comets have long orbits",
          "feedback": "That's about orbits."
        },
        {
          "text": "The Sun is mostly hydrogen",
          "feedback": "That doesn't show many elements."
        }
      ]
    },
    {
      "id": "solar-system.p-same-direction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do all the planets orbit the Sun in the same direction?",
      "options": [
        {
          "text": "They formed from the same rotating disc",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Sun's light pushes them",
          "feedback": "No."
        },
        {
          "text": "By chance",
          "feedback": "The rotating disc explains it."
        },
        {
          "text": "Magnetism pushes them",
          "feedback": "It's the rotating disc."
        }
      ]
    },
    {
      "id": "solar-system.p-def-minor",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a minor planet.",
      "modelAnswer": "A body smaller than a planet that orbits the Sun, such as a dwarf planet or an asteroid.",
      "form": "definition"
    },
    {
      "id": "solar-system.p-short-temp",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Venus is further from the Sun than Mercury, but has a higher surface temperature. Suggest why.",
      "modelAnswer": "Venus has a very thick atmosphere (of carbon dioxide).\nIt traps the energy from the Sun (a strong greenhouse effect), so it stays very hot.",
      "form": "short"
    },
    {
      "id": "solar-system.p-desc-model",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how the accretion model accounts for the four inner planets being small and rocky.",
      "modelAnswer": "Near the young Sun the disc was very hot.\nOnly rocky and metallic materials with high melting points could stay solid there; light gases were not captured.\nSo the planets that formed there were built from rock and metal, and were small.",
      "form": "descriptive"
    },
    {
      "id": "solar-system.p-st-system",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The Solar System contains many kinds of objects.",
      "parts": [
        {
          "kind": "written",
          "id": "solar-system.p-st-system-1",
          "question": "State two differences between a planet and a comet.",
          "modelAnswer": "A planet is much larger; a comet is a small icy body.\nA planet's orbit is nearly circular; a comet's orbit is very elongated.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "solar-system.p-st-system-2",
          "question": "Explain why the Sun's gravity, not Jupiter's, controls the orbits of the planets.",
          "modelAnswer": "The Sun contains most of the mass of the Solar System, so its gravitational pull dominates.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "solar-system.p-st-system-3",
          "question": "State how the strength of the Sun's gravitational field changes with distance.",
          "modelAnswer": "It decreases as distance from the Sun increases.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
