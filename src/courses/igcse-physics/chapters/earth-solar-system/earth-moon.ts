import type { Topic } from "../../schema";

export const earthMoon: Topic = {
  id: "earth-moon",
  title: "Days, seasons and the Moon",
  summary: "When it is summer in London it is winter in Sydney, and the Moon looks different every night. Why we have day and night, seasons and the Moon's phases, and (Extended) orbital speed.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["In December, people in Sydney go to the beach while people in Toronto shovel snow. The Earth is slightly closer to the Sun in early January than in July."],
      question: {
        kind: "mcq",
        id: "earth-moon.seasons",
        question: "So what causes the seasons?",
        options: [
          { text: "The tilt of the Earth's axis", correct: true, feedback: "Yes. Distance can't explain opposite seasons in the two hemispheres." },
          { text: "The Earth being closer to the Sun in summer", feedback: "Then both hemispheres would have summer together." },
          { text: "The Sun getting hotter and colder", feedback: "The Sun's output barely changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **Earth rotates on its axis**, which is **tilted**, once in about **24 hours**. As it turns, each place faces towards the Sun (**day**) and then away from it (**night**). The rotation also makes the Sun **appear** to move across the sky each day, rising in the east and setting in the west.",
        "The **Earth orbits the Sun** once in about **365 days** (a year).",
      ],
    },
    {
      type: "visual",
      visual: "seasons",
      caption: "Move the Earth round its orbit. The axis always tilts the same way.",
    },
    {
      type: "chat",
      messages: [
        "**Seasons:** because the axis stays tilted in the same direction as the Earth orbits, for part of the year the northern hemisphere is tilted **towards** the Sun: the Sun is higher in the sky, its rays are more concentrated, and days are longer: **summer**. Six months later it is tilted **away**: **winter**. The southern hemisphere has the opposite seasons.",
        "**The Moon** orbits the Earth in about **one month** (about 27 days; the full cycle of phases takes about 29.5 days). The Moon doesn't give out light; we see sunlight reflected from it.",
      ],
    },
    {
      type: "visual",
      visual: "moon-phases",
      caption: "Move the Moon round its orbit and see how it looks from Earth.",
    },
    {
      type: "chat",
      messages: [
        "**Phases of the Moon:** the half of the Moon facing the Sun is always lit. As the Moon orbits the Earth, we see different amounts of that lit half: **new moon** (between Earth and Sun, lit side facing away from us), **crescent**, **first quarter** (half), **gibbous**, **full moon** (Earth between Sun and Moon), and back again. The cycle repeats about once a month.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** how fast does something move round an orbit?",
      term: "Average orbital speed",
      statement: "Extended: average orbital speed v = 2πr ÷ T, where r is the average radius of the orbit and T is the orbital period. 2πr is the distance round a circular orbit.",
      formula: "v = \\frac{2\\pi r}{T}",
    },
    {
      type: "worked",
      problem: "**Extended:** the Earth orbits the Sun at an average radius of 1.5 × 10¹¹ m in 365 days. Calculate its average orbital speed.",
      steps: ["T = 365 × 24 × 3600 = 3.15 × 10⁷ s.", "v = 2πr ÷ T = 2π × 1.5 × 10¹¹ ÷ 3.15 × 10⁷."],
      answer: "v = 3.0 × 10⁴ m/s (30 km/s)",
    },
    {
      type: "trap",
      messages: ["A student says the Moon's phases are caused by the Earth's shadow falling on it."],
      question: {
        kind: "mcq",
        id: "earth-moon.shadow",
        question: "What really causes the phases?",
        options: [
          { text: "We see different amounts of the Moon's sunlit half as it orbits the Earth", correct: true, feedback: "Yes. The Earth's shadow only causes a lunar eclipse, which is rare." },
          { text: "The Earth's shadow", feedback: "That's an eclipse, not the monthly phases." },
          { text: "Clouds on the Moon", feedback: "The Moon has no clouds." },
          { text: "The Moon producing more or less light", feedback: "It only reflects sunlight." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "earth-moon.teach",
      prompt: "Teach it: explain why we have day and night, why we have seasons, and why the Moon goes through phases.",
      modelAnswer:
        "Day and night happen because the Earth spins on its axis once about every 24 hours: the side facing the Sun has day and the side facing away has night. Seasons happen because the Earth's axis is tilted and stays pointing the same way as the Earth orbits the Sun once a year; the hemisphere tilted towards the Sun gets higher Sun and longer days (summer). The Moon goes through phases because it orbits the Earth about once a month, and we see different amounts of its sunlit half.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "earth-moon.exam-day",
          question: "What causes day and night?",
          options: [
            { text: "The Earth rotating on its axis", correct: true, feedback: "Yes." },
            { text: "The Earth orbiting the Sun", feedback: "That takes a year." },
            { text: "The Sun orbiting the Earth", feedback: "The Earth turns; the Sun only appears to move." },
            { text: "The Moon blocking the Sun", feedback: "That's an eclipse." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "earth-moon.exam-speed",
          question: "**Extended:** the Moon orbits the Earth at an average radius of 3.8 × 10⁸ m with a period of 27 days. Calculate its average orbital speed. [3]",
          modelAnswer: "T = 27 × 24 × 3600 = 2.33 × 10⁶ s.\nv = 2πr ÷ T = 2π × 3.8 × 10⁸ ÷ 2.33 × 10⁶.\nv = 1.0 × 10³ m/s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "v = \\frac{2\\pi r}{T}", note: "Extended: average orbital speed.", units: "m/s" }],
      points: [
        "Earth rotates on its tilted axis in about 24 h: day and night; the Sun's apparent daily motion.",
        "Earth orbits the Sun in about 365 days; the tilt causes the seasons.",
        "Moon orbits the Earth in about a month: the cycle of phases.",
      ],
      mistakes: ["Seasons aren't caused by distance from the Sun.", "Convert days to seconds for v = 2πr ÷ T."],
      examTips: ["Mention the tilt and that it stays the same direction when explaining seasons."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "earth-moon.p-day",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What causes day and night?",
      "options": [
        {
          "text": "The Sun moving round the Earth",
          "feedback": "The Sun only appears to move."
        },
        {
          "text": "The Earth rotating on its axis",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Moon orbiting the Earth",
          "feedback": "That takes a month."
        },
        {
          "text": "The Earth orbiting the Sun",
          "feedback": "That takes a year."
        }
      ]
    },
    {
      "id": "earth-moon.p-24h",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How long does the Earth take to rotate once on its axis?",
      "options": [
        {
          "text": "About one month",
          "feedback": "That's the Moon's orbit."
        },
        {
          "text": "About 1 hour",
          "feedback": "About 24 hours."
        },
        {
          "text": "About 24 hours",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "About 365 days",
          "feedback": "That's one orbit of the Sun."
        }
      ]
    },
    {
      "id": "earth-moon.p-year",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How long does the Earth take to orbit the Sun?",
      "options": [
        {
          "text": "About 365 days",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "About 10 years",
          "feedback": "One year."
        },
        {
          "text": "About 24 hours",
          "feedback": "That's one rotation."
        },
        {
          "text": "About 30 days",
          "feedback": "That's the Moon."
        }
      ]
    },
    {
      "id": "earth-moon.p-moon-month",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "About how long does the Moon take to orbit the Earth?",
      "options": [
        {
          "text": "About one year",
          "feedback": "The Earth orbits the Sun in a year."
        },
        {
          "text": "About one week",
          "feedback": "About a month."
        },
        {
          "text": "About one day",
          "feedback": "The Earth rotates in a day."
        },
        {
          "text": "About one month",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "earth-moon.p-sun-rises",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does the Sun appear to rise in the east and set in the west?",
      "options": [
        {
          "text": "The Earth's orbit is elliptical",
          "feedback": "It's the rotation."
        },
        {
          "text": "The Sun orbits the Earth daily",
          "feedback": "The Earth turns."
        },
        {
          "text": "The Earth rotates on its axis",
          "correct": true,
          "feedback": "Yes. The Sun's motion is only apparent."
        },
        {
          "text": "The Moon pushes the Sun",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "earth-moon.p-def-rotation",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what causes the cycle of day and night on Earth.",
      "modelAnswer": "The rotation of the Earth on its axis (about once every 24 hours).",
      "form": "definition"
    },
    {
      "id": "earth-moon.p-short-seasons",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the two facts about the Earth that cause the seasons.",
      "modelAnswer": "The Earth orbits the Sun once a year.\nIts axis is tilted (and stays tilted the same way).",
      "form": "short"
    },
    {
      "id": "earth-moon.p-desc-phases",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain why the Moon appears to change shape over a month.",
      "modelAnswer": "The Moon orbits the Earth about once a month.\nThe half facing the Sun is always lit; the Moon gives out no light of its own.\nAs it orbits we see different amounts of the lit half (new, crescent, half, gibbous, full).",
      "form": "descriptive"
    },
    {
      "id": "earth-moon.p-desc-day",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain why we have day and night, and why the Sun appears to move across the sky.",
      "modelAnswer": "The Earth spins (rotates) on its axis about once every 24 hours.\nThe side facing the Sun has day; the side facing away has night.\nAs the Earth turns, the Sun appears to rise in the east, move across the sky and set in the west.",
      "form": "descriptive"
    },
    {
      "id": "earth-moon.p-d-full",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the Moon at four positions around the Earth. At which position do we see a full moon?",
      "options": [
        {
          "text": "Q",
          "feedback": "That's a half (quarter) moon."
        },
        {
          "text": "P",
          "feedback": "That's a new moon."
        },
        {
          "text": "R",
          "correct": true,
          "feedback": "Yes. The Earth is between the Sun and the Moon, so we see the whole lit half."
        },
        {
          "text": "S",
          "feedback": "That's a half (quarter) moon."
        }
      ],
      "figure": {
        "alt": "The Moon shown at four positions, P, Q, R and S, around the Earth. Sunlight comes from the left. P is between the Earth and the Sun; R is on the far side of the Earth from the Sun; Q is below the Earth and S above it.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 160,
            "items": [
              {
                "text": "sunlight →",
                "at": [
                  8,
                  16
                ],
                "small": true
              },
              {
                "circle": [
                  150,
                  80,
                  16
                ]
              },
              {
                "text": "Earth",
                "at": [
                  150,
                  84
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  150,
                  80,
                  60
                ]
              },
              {
                "circle": [
                  90,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "P",
                "at": [
                  76,
                  84
                ],
                "anchor": "end"
              },
              {
                "circle": [
                  150,
                  140,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "Q",
                "at": [
                  162,
                  154
                ]
              },
              {
                "circle": [
                  210,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "R",
                "at": [
                  224,
                  84
                ]
              },
              {
                "circle": [
                  150,
                  20,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "S",
                "at": [
                  162,
                  16
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "earth-moon.p-d-tilt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the Earth at two positions in its orbit. At which position does the northern hemisphere have summer?",
      "options": [
        {
          "text": "Neither",
          "feedback": "At X it's summer in the north."
        },
        {
          "text": "Y",
          "feedback": "At Y it leans away: winter."
        },
        {
          "text": "X",
          "correct": true,
          "feedback": "Yes. At X the northern half leans towards the Sun."
        },
        {
          "text": "Both",
          "feedback": "The seasons are opposite at X and Y."
        }
      ],
      "figure": {
        "alt": "The Earth at two opposite points of its orbit around the Sun, X on the left and Y on the right. Its axis is tilted the same way (towards the right) at both points, so at Y the northern half leans away from the Sun.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 120,
            "items": [
              {
                "circle": [
                  150,
                  60,
                  18
                ],
                "fill": "solid"
              },
              {
                "text": "Sun",
                "at": [
                  150,
                  95
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  40,
                  60,
                  14
                ]
              },
              {
                "line": [
                  32,
                  78,
                  48,
                  42
                ]
              },
              {
                "text": "N",
                "at": [
                  50,
                  38
                ],
                "small": true
              },
              {
                "text": "X",
                "at": [
                  40,
                  100
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  260,
                  60,
                  14
                ]
              },
              {
                "line": [
                  252,
                  78,
                  268,
                  42
                ]
              },
              {
                "text": "N",
                "at": [
                  270,
                  38
                ],
                "small": true
              },
              {
                "text": "Y",
                "at": [
                  260,
                  100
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
      "id": "earth-moon.p-st-earth",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The Earth spins on its axis and orbits the Sun.",
      "parts": [
        {
          "kind": "written",
          "id": "earth-moon.p-st-earth-1",
          "question": "State the time for one rotation of the Earth.",
          "modelAnswer": "About 24 hours.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "earth-moon.p-st-earth-2",
          "question": "State the time for one orbit of the Sun.",
          "modelAnswer": "About 365 days.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "earth-moon.p-st-earth-3",
          "question": "Explain why it is summer in one hemisphere when it is winter in the other.",
          "modelAnswer": "The Earth's axis is tilted.\nOne hemisphere is tilted towards the Sun (summer) while the other is tilted away (winter).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "earth-moon.p-seasons-cause",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the main cause of the seasons?",
      "options": [
        {
          "text": "The changing distance from the Sun",
          "feedback": "Then both hemispheres would have the same season."
        },
        {
          "text": "The Sun's activity changing",
          "feedback": "It's the tilt."
        },
        {
          "text": "The Moon's orbit",
          "feedback": "No."
        },
        {
          "text": "The tilt of the Earth's axis as it orbits the Sun",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "earth-moon.p-summer-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In summer, why is it warmer?",
      "options": [
        {
          "text": "The Sun is bigger in summer",
          "feedback": "No."
        },
        {
          "text": "The Earth is closer to the Sun",
          "feedback": "Not the reason."
        },
        {
          "text": "The Earth spins faster",
          "feedback": "It doesn't."
        },
        {
          "text": "The Sun is higher in the sky and days are longer, so more energy arrives per square metre",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "earth-moon.p-new-moon",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where is the Moon at new moon?",
      "options": [
        {
          "text": "Inside the Earth's shadow",
          "feedback": "That's a lunar eclipse."
        },
        {
          "text": "Behind the Earth, opposite the Sun",
          "feedback": "That's full moon."
        },
        {
          "text": "At 90° to the Sun",
          "feedback": "That's a half moon."
        },
        {
          "text": "Between the Earth and the Sun",
          "correct": true,
          "feedback": "Yes. Its lit side faces away from us."
        }
      ]
    },
    {
      "id": "earth-moon.p-lit-half",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement about the Moon is correct?",
      "options": [
        {
          "text": "Its shape really changes",
          "feedback": "Only how much of the lit half we see changes."
        },
        {
          "text": "The Earth's shadow causes its phases",
          "feedback": "That's an eclipse."
        },
        {
          "text": "Half of it is always lit by the Sun",
          "correct": true,
          "feedback": "Yes. We see different amounts of that half."
        },
        {
          "text": "It produces its own light",
          "feedback": "It reflects sunlight."
        }
      ]
    },
    {
      "id": "earth-moon.p-v-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the equation for average orbital speed?",
      "options": [
        {
          "text": "v = 2πr ÷ T",
          "correct": true,
          "feedback": "Yes. Circumference ÷ period."
        },
        {
          "text": "v = 2πT ÷ r",
          "feedback": "Upside down."
        },
        {
          "text": "v = πr² ÷ T",
          "feedback": "That uses the area."
        },
        {
          "text": "v = r ÷ T",
          "feedback": "Use the distance round the orbit, 2πr."
        }
      ],
      "extended": true
    },
    {
      "id": "earth-moon.p-def-v",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state the equation that defines average orbital speed.",
      "modelAnswer": "v = 2πr ÷ T, where r is the average orbital radius and T is the orbital period.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "earth-moon.p-short-moon-phase",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why we see a full moon when the Earth is between the Sun and the Moon.",
      "modelAnswer": "The lit half of the Moon faces the Sun, which is behind us.\nSo the whole lit half faces the Earth and we see a full disc.",
      "form": "short"
    },
    {
      "id": "earth-moon.p-calc-v-earth",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** the Earth's orbit has an average radius of 1.5 × 10¹¹ m and a period of 365 days. Calculate its average orbital speed.",
      "modelAnswer": "T = 365 × 24 × 3600 = 3.15 × 10⁷ s.\nv = 2πr ÷ T = 2π × 1.5 × 10¹¹ ÷ 3.15 × 10⁷.\nv = 3.0 × 10⁴ m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Average orbital speed",
            "value": 29885.8,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "T = 365 × 24 × 3600 = 3.15 × 10⁷ s",
            "value": 31536000.0
          },
          {
            "text": "Uses v = 2πr ÷ T",
            "eq": "orbit"
          }
        ]
      }
    },
    {
      "id": "earth-moon.p-desc-seasons",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why the northern hemisphere has summer when it is tilted towards the Sun.",
      "modelAnswer": "The Sun is higher in the sky, so its energy is spread over a smaller area (more concentrated).\nThe days are longer than the nights.\nSo each part of the hemisphere receives more energy each day.",
      "form": "descriptive"
    },
    {
      "id": "earth-moon.p-d-quarter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the phases diagram, what does the Moon look like from Earth at position Q?",
      "options": [
        {
          "text": "New (dark)",
          "feedback": "That's at P."
        },
        {
          "text": "Full",
          "feedback": "That's at R."
        },
        {
          "text": "A thin crescent",
          "feedback": "At Q we see half of the lit side."
        },
        {
          "text": "Half lit (a quarter moon)",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "The Moon shown at four positions, P, Q, R and S, around the Earth. Sunlight comes from the left. P is between the Earth and the Sun; R is on the far side of the Earth from the Sun; Q is below the Earth and S above it.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 160,
            "items": [
              {
                "text": "sunlight →",
                "at": [
                  8,
                  16
                ],
                "small": true
              },
              {
                "circle": [
                  150,
                  80,
                  16
                ]
              },
              {
                "text": "Earth",
                "at": [
                  150,
                  84
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  150,
                  80,
                  60
                ]
              },
              {
                "circle": [
                  90,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "P",
                "at": [
                  76,
                  84
                ],
                "anchor": "end"
              },
              {
                "circle": [
                  150,
                  140,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "Q",
                "at": [
                  162,
                  154
                ]
              },
              {
                "circle": [
                  210,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "R",
                "at": [
                  224,
                  84
                ]
              },
              {
                "circle": [
                  150,
                  20,
                  7
                ],
                "fill": "soft"
              },
              {
                "text": "S",
                "at": [
                  162,
                  16
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "earth-moon.p-st-moon",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "The Moon orbits the Earth.",
      "parts": [
        {
          "kind": "written",
          "id": "earth-moon.p-st-moon-1",
          "question": "State the approximate time for one orbit.",
          "modelAnswer": "About one month (27–29 days).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "earth-moon.p-st-moon-2",
          "question": "Explain why we see different phases.",
          "modelAnswer": "Half of the Moon is always lit by the Sun.\nAs it orbits the Earth, we see different amounts of the lit half.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "earth-moon.p-st-moon-3",
          "question": "**Extended:** the Moon's orbital radius is 3.8 × 10⁸ m and its period is 2.4 × 10⁶ s. Calculate its average orbital speed.",
          "modelAnswer": "v = 2πr ÷ T = 2π × 3.8 × 10⁸ ÷ 2.4 × 10⁶.\nv = 990 m/s (about 1000 m/s).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average orbital speed",
                "value": 994.838,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses v = 2πr ÷ T",
                "eq": "orbit"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "earth-moon.p-perihelion",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The Earth is closest to the Sun in early January. Why is it winter in the northern hemisphere then?",
      "options": [
        {
          "text": "The Sun is weaker in January",
          "feedback": "It's the tilt."
        },
        {
          "text": "The Earth spins more slowly",
          "feedback": "It's the tilt."
        },
        {
          "text": "The northern hemisphere is tilted away from the Sun",
          "correct": true,
          "feedback": "Yes. Tilt matters far more than distance."
        },
        {
          "text": "The Moon blocks the Sun",
          "feedback": "It's the tilt."
        }
      ]
    },
    {
      "id": "earth-moon.p-equator",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why are seasons much less noticeable near the equator?",
      "options": [
        {
          "text": "There is no tilt at the equator",
          "feedback": "The tilt applies to the whole Earth."
        },
        {
          "text": "The equator is closer to the Sun",
          "feedback": "Only slightly; it's the angle of the Sun."
        },
        {
          "text": "The Sun stays high in the sky all year, so the energy received changes little",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The equator doesn't rotate",
          "feedback": "It does."
        }
      ]
    },
    {
      "id": "earth-moon.p-v-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a satellite orbits at a radius of 7.0 × 10⁶ m with a period of 5900 s. What is its orbital speed?",
      "options": [
        {
          "text": "1.2 × 10³ m/s",
          "feedback": "Use 2πr."
        },
        {
          "text": "2.6 × 10¹⁰ m/s",
          "feedback": "Divide 2πr by T."
        },
        {
          "text": "4.7 × 10⁴ m/s",
          "feedback": "Divide by T."
        },
        {
          "text": "7.5 × 10³ m/s",
          "correct": true,
          "feedback": "Yes. 2π × 7.0 × 10⁶ ÷ 5900."
        }
      ],
      "extended": true
    },
    {
      "id": "earth-moon.p-moon-rise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does the Moon rise about 50 minutes later each day?",
      "options": [
        {
          "text": "The Moon spins faster",
          "feedback": "It's the Moon's orbital motion."
        },
        {
          "text": "The Sun pushes the Moon back",
          "feedback": "It's the Moon's orbit."
        },
        {
          "text": "The Earth spins more slowly each day",
          "feedback": "The spin is steady."
        },
        {
          "text": "It moves along its orbit each day, so the Earth must turn a bit further to bring it back into view",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "earth-moon.p-def-tilt",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State why the Earth's tilted axis causes seasons rather than the same weather all year.",
      "modelAnswer": "As the Earth orbits, each hemisphere is tilted towards the Sun for part of the year and away for another part.",
      "form": "definition"
    },
    {
      "id": "earth-moon.p-short-day-length",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why days are longer in summer than in winter in the northern hemisphere.",
      "modelAnswer": "In summer the northern hemisphere is tilted towards the Sun.\nSo, as the Earth rotates, a place spends more than half of each turn on the sunlit side.",
      "form": "short"
    },
    {
      "id": "earth-moon.p-calc-v-mars",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** Mars orbits the Sun at an average radius of 2.3 × 10¹¹ m with a period of 687 days. Calculate its average orbital speed in km/s.",
      "modelAnswer": "T = 687 × 24 × 3600 = 5.94 × 10⁷ s.\nv = 2π × 2.3 × 10¹¹ ÷ 5.94 × 10⁷ = 2.4 × 10⁴ m/s.\nv = 24 km/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Average orbital speed",
            "value": 24.3465,
            "unit": "km/s",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "T = 687 × 24 × 3600 = 5.94 × 10⁷ s",
            "value": 59356800.0
          },
          {
            "text": "Uses v = 2πr ÷ T",
            "eq": "orbit"
          }
        ]
      }
    },
    {
      "id": "earth-moon.p-calc-period",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a satellite orbits the Earth at 3.1 × 10³ m/s at a radius of 4.2 × 10⁷ m. Calculate its orbital period in hours.",
      "modelAnswer": "T = 2πr ÷ v = 2π × 4.2 × 10⁷ ÷ 3.1 × 10³.\nT = 8.5 × 10⁴ s.\nT = 85 000 ÷ 3600 = 24 hours.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Orbital period",
            "value": 23.6464,
            "unit": "hours",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses T = 2πr ÷ v",
            "eq": "orbit"
          },
          {
            "text": "T = 8.5 × 10⁴ s",
            "value": 85127.0
          }
        ]
      }
    },
    {
      "id": "earth-moon.p-d-y",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram, it is summer in the southern hemisphere at one position. Which, and why?",
      "options": [
        {
          "text": "X: the southern half leans towards the Sun there",
          "feedback": "At X the northern half leans towards the Sun."
        },
        {
          "text": "Y: the southern half leans towards the Sun there",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both",
          "feedback": "The southern summer is at Y only."
        },
        {
          "text": "Neither",
          "feedback": "At Y the southern half leans towards the Sun."
        }
      ],
      "figure": {
        "alt": "The Earth at two opposite points of its orbit around the Sun, X on the left and Y on the right. Its axis is tilted the same way (towards the right) at both points, so at Y the northern half leans away from the Sun.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 120,
            "items": [
              {
                "circle": [
                  150,
                  60,
                  18
                ],
                "fill": "solid"
              },
              {
                "text": "Sun",
                "at": [
                  150,
                  95
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  40,
                  60,
                  14
                ]
              },
              {
                "line": [
                  32,
                  78,
                  48,
                  42
                ]
              },
              {
                "text": "N",
                "at": [
                  50,
                  38
                ],
                "small": true
              },
              {
                "text": "X",
                "at": [
                  40,
                  100
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  260,
                  60,
                  14
                ]
              },
              {
                "line": [
                  252,
                  78,
                  268,
                  42
                ]
              },
              {
                "text": "N",
                "at": [
                  270,
                  38
                ],
                "small": true
              },
              {
                "text": "Y",
                "at": [
                  260,
                  100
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
      "id": "earth-moon.p-st-satellite",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a communications satellite orbits the Earth once every 24 hours at a radius of 4.2 × 10⁷ m.",
      "parts": [
        {
          "kind": "written",
          "id": "earth-moon.p-st-satellite-1",
          "question": "Calculate its average orbital speed.",
          "modelAnswer": "T = 24 × 3600 = 86 400 s.\nv = 2πr ÷ T = 2π × 4.2 × 10⁷ ÷ 86 400.\nv = 3.1 × 10³ m/s.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Average orbital speed",
                "value": 3054.33,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "T = 24 × 3600 = 86 400 s",
                "value": 86400.0
              },
              {
                "text": "Uses v = 2πr ÷ T",
                "eq": "orbit"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "earth-moon.p-st-satellite-2",
          "question": "Explain why this satellite appears to stay above the same point on the equator.",
          "modelAnswer": "Its period equals the time for the Earth to rotate once (24 hours), so it keeps pace with the Earth's spin.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "earth-moon.p-st-satellite-3",
          "question": "Which force provides the pull towards the Earth that keeps it in orbit?",
          "options": [
            {
              "text": "Magnetism",
              "feedback": "Gravity."
            },
            {
              "text": "Air resistance",
              "feedback": "There's almost no air."
            },
            {
              "text": "The Earth's gravity",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The Sun's gravity only",
              "feedback": "It orbits the Earth."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
