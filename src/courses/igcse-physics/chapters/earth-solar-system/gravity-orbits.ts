import type { Topic } from "../../schema";

export const gravityOrbits: Topic = {
  id: "gravity-orbits",
  title: "Gravity and orbits",
  summary: "Sunlight takes about 8 minutes to reach us, and Jupiter would crush you with more than twice your Earth weight. Gravitational field strength, light travel times, why planets orbit the Sun, and (Extended) orbits and planetary data.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["The Sun is 1.5 × 10¹¹ m from the Earth. Light travels at 3.0 × 10⁸ m/s."],
      question: {
        kind: "mcq",
        id: "gravity-orbits.light",
        question: "How old is the sunlight you see?",
        options: [
          { text: "About 8 minutes", correct: true, feedback: "Yes. 1.5 × 10¹¹ ÷ 3.0 × 10⁸ = 500 s." },
          { text: "It arrives instantly", feedback: "Light is fast, but not infinitely fast." },
          { text: "About 8 years", feedback: "Work it out: 500 seconds." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **gravitational field strength** at the **surface of a planet depends on the mass** of the planet: a more massive planet has a stronger field (Jupiter: about 25 N/kg; Earth: 9.8 N/kg; Mars: about 3.7 N/kg).",
        "The field strength **around** a planet **decreases as the distance from the planet increases**.",
      ],
    },
    {
      type: "worked",
      problem: "Calculate the time taken for light to travel from the Sun to Jupiter, 7.8 × 10¹¹ m away. (Speed of light = 3.0 × 10⁸ m/s)",
      steps: ["time = distance ÷ speed = 7.8 × 10¹¹ ÷ 3.0 × 10⁸."],
      answer: "2600 s (about 43 minutes)",
    },
    {
      type: "chat",
      messages: [
        "The **Sun contains most of the mass** of the Solar System (over 99.8%). That is why the planets orbit the Sun: the force that keeps an object in orbit around the Sun is the **gravitational attraction of the Sun**. It pulls each planet towards the Sun, constantly changing the direction of its motion into a curved path.",
      ],
    },
    {
      type: "visual",
      visual: "kepler-areas",
      caption: "Extended: an elliptical orbit. Watch where the planet moves fastest.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: elliptical orbits.** Planets, minor planets and comets move in **elliptical** orbits. The Sun is **not at the centre** of an ellipse (it is at one focus), except when the orbit is almost circular, as most planets' orbits are. Comets have very stretched-out orbits.",
        "**Extended: faster when closer.** An object in an elliptical orbit travels **fastest when closest to the Sun**. Energy is conserved: as it falls inwards, gravitational potential energy is transferred to kinetic energy, so it speeds up; moving out again, kinetic energy is transferred back to gravitational potential energy, so it slows down.",
        "**Extended:** the strength of the **Sun's gravitational field decreases** with distance from the Sun, and the **orbital speeds of the planets decrease** the further they are from the Sun (Mercury about 48 km/s; Neptune about 5 km/s).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Extended: planetary data.** You may be given a table of orbital distance, orbital duration (period), density, surface temperature and surface gravitational field strength. Look for patterns: the period increases with orbital distance; surface temperature generally falls with distance (Venus is an exception, because of its thick atmosphere); the inner rocky planets have high densities (about 4000–5500 kg/m³) and the gas giants low densities (Saturn's is less than water's); g depends on the planet's mass and size.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says a comet moves at a steady speed round its orbit, like a car on a circular track."],
      question: {
        kind: "mcq",
        id: "gravity-orbits.comet",
        question: "What happens to a comet's speed?",
        options: [
          { text: "It is fastest near the Sun and slowest far away, because GPE and KE are exchanged", correct: true, feedback: "Yes. Energy is conserved." },
          { text: "It stays the same", feedback: "In an elliptical orbit the speed changes." },
          { text: "It is slowest near the Sun", feedback: "It is fastest near the Sun." },
          { text: "It keeps increasing", feedback: "It speeds up going in and slows going out." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "gravity-orbits.teach",
      prompt: "Teach it: explain why the planets orbit the Sun, and (Extended) why a comet speeds up as it approaches the Sun.",
      modelAnswer:
        "The Sun contains most of the mass of the Solar System, so its gravitational attraction on each planet is large. This force pulls the planet towards the Sun all the time, constantly changing its direction, so it follows a curved orbit instead of moving in a straight line. Extended: as a comet moves closer to the Sun, it loses gravitational potential energy, and because energy is conserved this becomes kinetic energy, so it speeds up; moving away, it slows down again.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "gravity-orbits.exam-force",
          question: "What keeps the Earth in its orbit around the Sun?",
          options: [
            { text: "The gravitational attraction of the Sun", correct: true, feedback: "Yes." },
            { text: "The Earth's magnetic field", feedback: "It's gravity." },
            { text: "The Moon's gravity", feedback: "The Sun's gravity." },
            { text: "Nothing: it would orbit anyway", feedback: "Without a force it would move in a straight line." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "gravity-orbits.exam-light",
          question: "Mars is 2.3 × 10¹¹ m from the Sun. Calculate the time for light from the Sun to reach Mars. (Speed of light = 3.0 × 10⁸ m/s) [2]",
          modelAnswer: "time = distance ÷ speed = 2.3 × 10¹¹ ÷ 3.0 × 10⁸.\ntime = 770 s (about 13 minutes).",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Surface g depends on the planet's mass; g around a planet decreases with distance.",
        "Light travel time = distance ÷ (3.0 × 10⁸ m/s).",
        "The Sun has most of the Solar System's mass; its gravitational attraction keeps the planets in orbit.",
        "Extended: elliptical orbits, Sun not at the centre (except near-circular orbits).",
        "Extended: further from the Sun → weaker field, slower orbital speed. Closer in an ellipse → faster (GPE ↔ KE).",
      ],
      mistakes: ["It's the Sun's gravity, not the planet's, that keeps a planet in orbit.", "Use standard form carefully in light-time calculations."],
      examTips: ["When reading planetary data, describe the trend and mention any exception."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gravity-orbits.p-force",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which force keeps the planets in orbit around the Sun?",
      "options": [
        {
          "text": "Magnetism",
          "feedback": "It's gravity."
        },
        {
          "text": "The gravitational attraction of the Sun",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Air resistance",
          "feedback": "Space has no air."
        },
        {
          "text": "Friction",
          "feedback": "There's no friction in space."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do the planets orbit the Sun rather than the Sun orbiting a planet?",
      "options": [
        {
          "text": "The Sun contains most of the mass of the Solar System",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Sun is hottest",
          "feedback": "It's about mass."
        },
        {
          "text": "The planets are magnetic",
          "feedback": "It's gravity and mass."
        },
        {
          "text": "The Sun is at the edge",
          "feedback": "It's at the centre because it has most of the mass."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-g-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does the gravitational field strength at the surface of a planet depend on?",
      "options": [
        {
          "text": "The planet's mass (and size)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The number of moons",
          "feedback": "It depends on the planet's mass."
        },
        {
          "text": "The planet's colour",
          "feedback": "No."
        },
        {
          "text": "The planet's temperature",
          "feedback": "It depends on mass."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-short-g",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State how the gravitational field strength around a planet changes as you move further from it, and what the surface field strength depends on.",
      "modelAnswer": "It decreases with distance from the planet.\nThe surface field strength depends on the mass of the planet.",
      "form": "short"
    },
    {
      "id": "gravity-orbits.p-calc-light-sun",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The Sun is 1.5 × 10¹¹ m from the Earth. Light travels at 3.0 × 10⁸ m/s. Calculate the time for light to travel from the Sun to the Earth.",
      "modelAnswer": "time = distance ÷ speed = 1.5 × 10¹¹ ÷ 3.0 × 10⁸.\ntime = 500 s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 500.0,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Uses time = distance ÷ speed",
            "eq": "speed",
            "sub": "1.5e11/3e8"
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-calc-light-moon",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The Moon is 3.8 × 10⁸ m from the Earth. Calculate the time for light to travel from the Moon to the Earth. (Speed of light = 3.0 × 10⁸ m/s)",
      "modelAnswer": "time = 3.8 × 10⁸ ÷ 3.0 × 10⁸.\ntime = 1.3 s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 1.26667,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Uses time = distance ÷ speed",
            "eq": "speed",
            "sub": "3.8e8/3e8"
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-calc-weight",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An astronaut has a mass of 70 kg. The gravitational field strength on Mars is 3.7 N/kg. Calculate her weight on Mars.",
      "modelAnswer": "W = mg = 70 × 3.7.\nW = 259 N (about 260 N).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Weight",
            "value": 259.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Uses W = mg: 70 × 3.7",
            "eq": "weight",
            "sub": "70*3.7"
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-x-light-mars",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Mars is 2.25 × 10¹¹ m from the Sun. Calculate the time light takes to travel from the Sun to Mars. (Speed of light = 3.0 × 10⁸ m/s)",
      "answer": 750,
      "tolerance": 5,
      "explanation": "time = 2.25 × 10¹¹ ÷ 3.0 × 10⁸ = 750 s.",
      "form": "practical",
      "unit": "s"
    },
    {
      "id": "gravity-orbits.p-d-closest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a comet's orbit. At which point is the comet closest to the Sun?",
      "options": [
        {
          "text": "C",
          "feedback": "C is part-way round."
        },
        {
          "text": "A",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All points are the same distance",
          "feedback": "The orbit is an ellipse."
        },
        {
          "text": "B",
          "feedback": "B is the furthest point."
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
      "id": "gravity-orbits.p-st-orbit",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The Earth orbits the Sun at a distance of about 1.5 × 10¹¹ m.",
      "parts": [
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-orbit-1",
          "question": "Name the force that keeps the Earth in its orbit.",
          "modelAnswer": "The gravitational attraction (gravity) of the Sun.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-orbit-2",
          "question": "Explain why the Sun, not the Earth, is at the centre of the Earth's orbit.",
          "modelAnswer": "The Sun has far more mass (most of the mass of the Solar System).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-orbit-3",
          "question": "Calculate the time for light from the Sun to reach the Earth. (Speed of light = 3.0 × 10⁸ m/s)",
          "modelAnswer": "t = 1.5 × 10¹¹ ÷ 3.0 × 10⁸.\nt = 500 s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Time",
                "value": 500.0,
                "unit": "s"
              }
            ],
            "method": [
              {
                "text": "Uses time = distance ÷ speed",
                "eq": "speed",
                "sub": "1.5e11/3e8"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "gravity-orbits.p-g-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How does the gravitational field strength of a planet change as you move away from it?",
      "options": [
        {
          "text": "It reverses",
          "feedback": "It weakens."
        },
        {
          "text": "It increases",
          "feedback": "It weakens with distance."
        },
        {
          "text": "It stays the same",
          "feedback": "It weakens."
        },
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-ellipse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** where is the Sun in a planet's elliptical orbit?",
      "options": [
        {
          "text": "Exactly at the centre",
          "feedback": "Only for a circle."
        },
        {
          "text": "Not at the centre, except when the orbit is nearly circular",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Outside the orbit",
          "feedback": "Inside the orbit, off-centre."
        },
        {
          "text": "At the furthest point",
          "feedback": "Near one end, inside."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-faster-close",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** where is a comet moving fastest?",
      "options": [
        {
          "text": "Closest to the Sun",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It moves at a steady speed",
          "feedback": "Its speed changes."
        },
        {
          "text": "Half-way round",
          "feedback": "Fastest at the closest point."
        },
        {
          "text": "Furthest from the Sun",
          "feedback": "It's slowest there."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-speeds",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how do the orbital speeds of the planets change with distance from the Sun?",
      "options": [
        {
          "text": "They depend only on the planet's mass",
          "feedback": "They depend on distance from the Sun."
        },
        {
          "text": "They decrease",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are all the same",
          "feedback": "They decrease."
        },
        {
          "text": "They increase",
          "feedback": "Further planets move more slowly."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-def-orbit-force",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the force that keeps an object in orbit around the Sun.",
      "modelAnswer": "The gravitational attraction of the Sun.",
      "form": "definition"
    },
    {
      "id": "gravity-orbits.p-short-comet-ext",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** use conservation of energy to explain why a comet speeds up as it approaches the Sun.",
      "modelAnswer": "As it falls towards the Sun it loses gravitational potential energy.\nThis is transferred to kinetic energy, so its speed increases.",
      "form": "short",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-calc-light-jupiter",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Jupiter is 7.8 × 10¹¹ m from the Sun. Calculate the time for sunlight to reach Jupiter, in minutes. (Speed of light = 3.0 × 10⁸ m/s)",
      "modelAnswer": "t = 7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s.\nt = 2600 ÷ 60 = 43 minutes.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 43.3333,
            "unit": "minutes",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "t = 7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s",
            "eq": "speed",
            "value": 2600.0
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-calc-weight-jupiter",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A space probe weighs 4900 N on Earth (g = 9.8 N/kg). Calculate its weight on Jupiter, where g = 23 N/kg.",
      "modelAnswer": "Mass = 4900 ÷ 9.8 = 500 kg.\nWeight on Jupiter = 500 × 23 = 11 500 N.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Weight on Jupiter",
            "value": 11500.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Mass = 4900 ÷ 9.8 = 500 kg",
            "eq": "weight",
            "value": 500.0
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-desc-orbits",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the shapes of the orbits of planets and comets, and where the Sun is.",
      "modelAnswer": "Planets, minor planets and comets move in elliptical orbits.\nMost planets' orbits are nearly circular, with the Sun close to the centre.\nComets have very elongated ellipses, with the Sun near one end (not at the centre).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-x-plot-signal",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "Mission control times radio signals to a space probe as it travels away from the Earth. Plot the probe's distance d against the signal time t, draw the line of best fit and find its gradient.",
      "points": [
        [
          100,
          31
        ],
        [
          200,
          59
        ],
        [
          300,
          91
        ],
        [
          400,
          119
        ],
        [
          500,
          151
        ],
        [
          600,
          179
        ]
      ],
      "x": {
        "label": "signal time / s",
        "max": 600,
        "step": 100
      },
      "y": {
        "label": "distance / 10⁹ m",
        "max": 200,
        "step": 20
      },
      "gradientMeaning": "the speed of the radio signals (10⁹ m/s)",
      "explanation": "The gradient, about 0.298 × 10⁹ m/s, is the speed of the radio waves: about 3 × 10⁸ m/s, the speed of light (all EM waves travel at this speed).",
      "form": "practical",
      "table": [
        [
          "100",
          "31"
        ],
        [
          "200",
          "59"
        ],
        [
          "300",
          "91"
        ],
        [
          "400",
          "119"
        ],
        [
          "500",
          "151"
        ],
        [
          "600",
          "179"
        ]
      ],
      "gradientUnit": "10⁹ m/s"
    },
    {
      "id": "gravity-orbits.p-x-data-g",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. Which two planets have the same surface gravitational field strength?",
      "options": [
        {
          "text": "Jupiter and Neptune",
          "feedback": "23 and 11 N/kg."
        },
        {
          "text": "Mercury and Mars",
          "correct": true,
          "feedback": "Yes. Both 3.7 N/kg."
        },
        {
          "text": "Saturn and Uranus",
          "feedback": "9.0 and 8.7 N/kg."
        },
        {
          "text": "Earth and Venus",
          "feedback": "9.8 and 8.9 N/kg."
        }
      ],
      "form": "practical"
    },
    {
      "id": "gravity-orbits.p-d-speed-graph",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a graph of orbital speed against distance from the Sun is plotted for the eight planets. Describe the shape of the graph and what it shows.",
      "modelAnswer": "A curve falling steeply at first and then less steeply (speed decreases with distance).\nPlanets further from the Sun move more slowly (the Sun's field is weaker there).",
      "form": "diagram",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-st-comet",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** the diagram shows a comet's elliptical orbit around the Sun.",
      "parts": [
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-comet-1",
          "question": "State where the comet's speed is greatest.",
          "modelAnswer": "At A (closest to the Sun).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-comet-2",
          "question": "Explain, using energy, why the comet slows down between A and B.",
          "modelAnswer": "As it moves away from the Sun it gains gravitational potential energy.\nThis comes from its kinetic energy, so it slows down.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-comet-3",
          "question": "State one way in which the comet's orbit differs from the Earth's.",
          "modelAnswer": "It is much more elongated (elliptical); the Earth's is nearly circular.",
          "marks": 1
        }
      ],
      "form": "structured",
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
      "extended": true
    },
    {
      "id": "gravity-orbits.p-g-depends",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Jupiter has about 300 times the Earth's mass, but its surface g is only about 2.4 times the Earth's. Why?",
      "options": [
        {
          "text": "Jupiter's surface is much further from its centre (it has a far larger radius)",
          "correct": true,
          "feedback": "Yes. g also falls with distance from the centre."
        },
        {
          "text": "Jupiter is made of gas",
          "feedback": "It's the radius."
        },
        {
          "text": "Jupiter is colder",
          "feedback": "Temperature doesn't affect g."
        },
        {
          "text": "Jupiter spins faster",
          "feedback": "It's mainly the radius."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-energy-ellipse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** for a planet in an elliptical orbit, which quantity stays constant?",
      "options": [
        {
          "text": "Its speed",
          "feedback": "Speed changes."
        },
        {
          "text": "The total of its kinetic and gravitational potential energy",
          "correct": true,
          "feedback": "Yes. Energy is conserved."
        },
        {
          "text": "Its kinetic energy",
          "feedback": "KE changes."
        },
        {
          "text": "Its distance from the Sun",
          "feedback": "It changes."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-sun-field",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do outer planets have lower orbital speeds?",
      "options": [
        {
          "text": "They have more mass",
          "feedback": "Speed depends on distance from the Sun."
        },
        {
          "text": "The Sun's gravitational field is weaker further out",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They have more moons",
          "feedback": "It's the weaker field."
        },
        {
          "text": "They are colder",
          "feedback": "It's the weaker field."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-data-period",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. What pattern do these data show between distance from the Sun and orbital period?",
      "options": [
        {
          "text": "The further the planet, the shorter its period",
          "feedback": "It's longer."
        },
        {
          "text": "The further the planet, the longer its period",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No pattern",
          "feedback": "Period increases with distance."
        },
        {
          "text": "Period depends only on density",
          "feedback": "It depends on distance."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-data-density",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. Which conclusion about density do the data support?",
      "options": [
        {
          "text": "Saturn is denser than Earth",
          "feedback": "Saturn's density is the lowest."
        },
        {
          "text": "All planets have the same density",
          "feedback": "They differ greatly."
        },
        {
          "text": "The rocky inner planets are much denser than the gas giants",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Density increases with distance from the Sun",
          "feedback": "It falls for the outer planets."
        }
      ],
      "extended": true
    },
    {
      "id": "gravity-orbits.p-light-neptune",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Neptune is 4.5 × 10¹² m from the Sun. About how long does sunlight take to reach it?",
      "options": [
        {
          "text": "About 8 minutes",
          "feedback": "That's for the Earth."
        },
        {
          "text": "About 4 hours",
          "correct": true,
          "feedback": "Yes. 4.5 × 10¹² ÷ 3.0 × 10⁸ = 15 000 s."
        },
        {
          "text": "About 40 minutes",
          "feedback": "That's for Jupiter."
        },
        {
          "text": "About 4 years",
          "feedback": "15 000 s is about 4 hours."
        }
      ]
    },
    {
      "id": "gravity-orbits.p-def-ellipse",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state where the Sun is in the elliptical orbit of a comet.",
      "modelAnswer": "Not at the centre: near one end of the ellipse (at a focus).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-short-g-surface",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a person would weigh less on Mars than on Earth, although their mass is unchanged.",
      "modelAnswer": "Mars has a smaller mass than Earth, so its surface gravitational field strength is smaller (3.7 N/kg instead of 9.8 N/kg).\nWeight = mg, so with the same mass the weight is smaller.",
      "form": "short"
    },
    {
      "id": "gravity-orbits.p-calc-light-saturn",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A radio signal is sent from Earth to a spacecraft near Saturn, 1.2 × 10¹² m away. Calculate the time before a reply can be received back on Earth. (Speed of radio waves = 3.0 × 10⁸ m/s)",
      "modelAnswer": "One way: t = 1.2 × 10¹² ÷ 3.0 × 10⁸ = 4000 s.\nThere and back: 8000 s (about 2.2 hours).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time for the reply",
            "value": 8000.0,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "One way: 1.2 × 10¹² ÷ 3.0 × 10⁸ = 4000 s",
            "eq": "speed",
            "value": 4000.0
          }
        ]
      }
    },
    {
      "id": "gravity-orbits.p-desc-energy",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain why an object in an elliptical orbit travels faster when it is closer to the Sun.",
      "modelAnswer": "The total energy (kinetic + gravitational potential) of the object stays constant (energy is conserved).\nAs it moves closer to the Sun, its gravitational potential energy decreases.\nSo its kinetic energy increases: it speeds up.\nMoving away, GPE increases and KE decreases, so it slows down.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-desc-data",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. Describe two patterns in these data and one exception.",
      "modelAnswer": "Orbital period increases with distance from the Sun.\nSurface temperature generally decreases with distance from the Sun.\nException: Venus is hotter than Mercury despite being further away (thick atmosphere).\nAlso the inner planets are dense (rocky) and the outer planets have low densities (gas).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gravity-orbits.p-x-weight-data",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C. A rover has a mass of 900 kg. Calculate its weight on Venus.",
      "answer": 8010,
      "tolerance": 10,
      "explanation": "W = mg = 900 × 8.9 = 8010 N.",
      "form": "practical",
      "unit": "N"
    },
    {
      "id": "gravity-orbits.p-x-speed-read",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** from the graph, estimate the orbital speed of a minor planet orbiting at 400 million km from the Sun.",
      "options": [
        {
          "text": "About 30 km/s",
          "feedback": "That's at Earth's distance."
        },
        {
          "text": "About 18 km/s",
          "correct": true,
          "feedback": "Yes. Between Mars (24 km/s) and Jupiter (13 km/s)."
        },
        {
          "text": "About 5 km/s",
          "feedback": "That's at Neptune's distance."
        },
        {
          "text": "About 48 km/s",
          "feedback": "That's at Mercury's distance."
        }
      ],
      "figure": {
        "alt": "Orbital speed of the planets against their distance from the Sun: the speed falls from 48 km/s at 58 million km (Mercury) to 30 km/s at 150 million km (Earth), 13 km/s at 778 million km (Jupiter) and 5 km/s at 4500 million km (Neptune).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance from Sun / million km",
              "max": 4500,
              "ticks": [
                0,
                1000,
                2000,
                3000,
                4000
              ]
            },
            "y": {
              "label": "orbital speed / km/s",
              "max": 50,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    58,
                    47.9
                  ],
                  [
                    108,
                    35.0
                  ],
                  [
                    150,
                    29.8
                  ],
                  [
                    228,
                    24.1
                  ],
                  [
                    778,
                    13.1
                  ],
                  [
                    1430,
                    9.7
                  ],
                  [
                    2870,
                    6.8
                  ],
                  [
                    4500,
                    5.4
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "practical"
    },
    {
      "id": "gravity-orbits.p-d-speed-trend",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the graph shows the orbital speeds of the planets. Which statement does it support?",
      "options": [
        {
          "text": "Orbital speed is the same for all planets",
          "feedback": "It varies."
        },
        {
          "text": "Orbital speed is proportional to distance",
          "feedback": "It decreases."
        },
        {
          "text": "Orbital speed increases with distance",
          "feedback": "It decreases."
        },
        {
          "text": "Orbital speed decreases as distance from the Sun increases, quickly at first",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "Orbital speed of the planets against their distance from the Sun: the speed falls from 48 km/s at 58 million km (Mercury) to 30 km/s at 150 million km (Earth), 13 km/s at 778 million km (Jupiter) and 5 km/s at 4500 million km (Neptune).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance from Sun / million km",
              "max": 4500,
              "ticks": [
                0,
                1000,
                2000,
                3000,
                4000
              ]
            },
            "y": {
              "label": "orbital speed / km/s",
              "max": 50,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    58,
                    47.9
                  ],
                  [
                    108,
                    35.0
                  ],
                  [
                    150,
                    29.8
                  ],
                  [
                    228,
                    24.1
                  ],
                  [
                    778,
                    13.1
                  ],
                  [
                    1430,
                    9.7
                  ],
                  [
                    2870,
                    6.8
                  ],
                  [
                    4500,
                    5.4
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "gravity-orbits.p-d-c-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the diagram, how does the comet's speed at C compare with its speeds at A and B?",
      "options": [
        {
          "text": "Slower than at A but faster than at B",
          "correct": true,
          "feedback": "Yes. It is between its closest and furthest points."
        },
        {
          "text": "The same as at A",
          "feedback": "It changes round the orbit."
        },
        {
          "text": "Slower than at B",
          "feedback": "B is furthest: slowest."
        },
        {
          "text": "Faster than at A",
          "feedback": "A is closest: fastest."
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
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "gravity-orbits.p-st-data",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-data-1",
          "question": "Describe how the orbital period changes with distance from the Sun.",
          "modelAnswer": "The period increases as the distance increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-data-2",
          "question": "Suggest why the four outer planets have low densities.",
          "modelAnswer": "They are made mostly of gas (hydrogen and helium).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-data-3",
          "question": "A 50 kg probe lands on Neptune. Calculate its weight there.",
          "modelAnswer": "W = mg = 50 × 11.\nW = 550 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 550.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 50 × 11",
                "eq": "weight",
                "sub": "50*11"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravity-orbits.p-st-data-4",
          "question": "Calculate the time for sunlight to reach Neptune (4500 million km away). (Speed of light = 3.0 × 10⁸ m/s)",
          "modelAnswer": "t = 4.5 × 10¹² ÷ 3.0 × 10⁸.\nt = 15 000 s (about 4 hours).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Time",
                "value": 15000.0,
                "unit": "s"
              }
            ],
            "method": [
              {
                "text": "Uses time = distance ÷ speed with 4.5 × 10¹² m",
                "eq": "speed",
                "sub": "4.5e12/3e8"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
