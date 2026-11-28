import type { Topic } from "../../schema";
import { ar } from "../shared";

export const conduction: Topic = {
  id: "conduction",
  title: "Conduction and thermal conductivity",
  summary: "Steel spoons get too hot to hold in tea; wooden ones don't. Materials pass heat along at very different rates.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Many steel cooking pots come with a copper layer on the bottom."],
      question: {
        kind: "mcq",
        id: "conduction.copper-base",
        question: "Why copper?",
        options: [
          {
            text: "Copper conducts heat far better, spreading the flame's heat evenly over the base",
            correct: true,
            feedback: "Yes. Copper's thermal conductivity is about 8 times steel's, so there are fewer hot spots and food cooks evenly.",
          },
          { text: "Copper is cheaper than steel", feedback: "It's usually more expensive. It's used because it conducts heat much better." },
          { text: "Copper doesn't get hot", feedback: "It gets hot quickly. That's the point: it carries heat sideways across the base." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In **conduction**, heat passes from hotter to cooler parts of a material without the material itself moving. Metals conduct well, liquids less, gases very poorly.",
        "Hold a bar's ends at two fixed temperatures and wait. Soon the temperature falls steadily along it, and heat flows through at a constant rate. That's the steady state.",
      ],
    },
    {
      type: "name-it",
      term: "Rate of heat flow by conduction",
      statement:
        "In steady state, the heat current $H$ through a bar of length $L$ and area $A$ is proportional to the temperature difference and the area, and inversely to the length. $K$ is the **thermal conductivity** (W m⁻¹ K⁻¹): copper 385, steel 50, glass 0.8, wood 0.12, air 0.024.",
      formula: "H = K A \\frac{T_C - T_D}{L}",
    },
    {
      type: "predict",
      messages: ["A brick wall of area 10 m² and thickness 0.20 m has $K = 0.15$ W m⁻¹ K⁻¹. It's 35 °C outside and 25 °C inside."],
      question: {
        kind: "mcq",
        id: "conduction.wall",
        question: "At what rate does heat leak in?",
        options: [
          { text: "75 W", correct: true, feedback: "Yes. $H = 0.15 \\times 10 \\times 10/0.20 = 75$ W." },
          { text: "3 W", feedback: "Divide by the thickness (0.20 m), don't multiply." },
          { text: "750 W", feedback: "The temperature difference is 10 K: $0.15 \\times 10 \\times 10/0.20$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Thermocol and woollen clothes are both excellent insulators."],
      question: {
        kind: "mcq",
        id: "conduction.air-pockets",
        question: "What mainly makes them insulate so well?",
        options: [
          {
            text: "They trap lots of still air, which is a very poor conductor",
            correct: true,
            feedback: "Yes. Air's $K$ is about 0.024 W m⁻¹ K⁻¹. Trapped in tiny pockets, it can't carry heat by moving either.",
          },
          { text: "The material itself is the best insulator known", feedback: "The solid parts aren't special. The trapped air does most of the work." },
          { text: "They reflect heat", feedback: "They're not shiny. It's the trapped air that blocks conduction." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["A copper rod and a steel rod of equal length and area are joined end to end. The copper end is held at 100 °C, the steel end at 0 °C. ($K_{Cu} = 385$, $K_{steel} = 50$ W m⁻¹ K⁻¹)"],
      question: {
        kind: "mcq",
        id: "conduction.junction",
        question: "What is the junction temperature in steady state?",
        options: [
          {
            text: "About 89 °C",
            correct: true,
            feedback: "Yes. Same heat current in both: $385(100 - T) = 50(T - 0)$, so $T = 38\\,500/435 \\approx 89$ °C. Most of the drop is across the poor conductor.",
          },
          { text: "50 °C", feedback: "Only if the rods had equal $K$. Copper conducts much better, so little temperature drop is needed across it." },
          { text: "About 11 °C", feedback: "That's the wrong way round: the drop is mostly across steel, the poorer conductor." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A glass window is 1.0 m² in area and 4.0 mm thick. Inside it's 20 °C, outside 5 °C. Assuming the glass faces are at those temperatures, at what rate does heat leak out? ($K_{glass} = 0.80$ W m⁻¹ K⁻¹)",
      steps: [
        "$H = KA\\frac{\\Delta T}{L}$.",
        "$= 0.80 \\times 1.0 \\times \\frac{15}{0.0040}$.",
        "That's like three electric heaters running. In reality thin layers of still air on each side slow it a lot, which is also why double glazing works.",
      ],
      answer: "3000 W.",
    },
    {
      type: "explain-it",
      id: "conduction.explain-steady",
      prompt: "In the steady state, why must the heat current be the same at every cross-section of a composite rod?",
      modelAnswer:
        "In the steady state, the temperature at every point stays constant. If more heat flowed into a section than out of it, that section would gain energy and warm up; if less, it would cool. Since neither happens, the heat entering each part per second must equal the heat leaving, so the same heat current passes through every cross-section, including both materials.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "conduction.exam-unit",
          question: "Write the SI unit of thermal conductivity.",
          modelAnswer: "W m⁻¹ K⁻¹ (J s⁻¹ m⁻¹ K⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "conduction.exam-ar-roof",
          question:
            "**Assertion (A):** A layer of earth or foam on a concrete roof keeps the room below cooler in summer.\n**Reason (R):** Earth and foam have lower thermal conductivity than concrete.",
          options: ar(0, [
            "Correct. A poor conductor on top cuts the heat current into the room.",
            "R is why the layer works, so it does explain A.",
            "R is true: foam is a far poorer conductor than concrete.",
            "A is true: a common practice in Indian homes.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "conduction.exam-iron-brass",
          question:
            "An iron bar and a brass bar, each 0.10 m long with area 0.020 m², are joined end to end. The free ends are at 100 °C (iron) and 0 °C (brass). Find the junction temperature and the heat current. ($K_{iron} = 79$, $K_{brass} = 109$ W m⁻¹ K⁻¹)",
          modelAnswer:
            "Same $H$: $79(100 - T) = 109(T - 0)$, so $T = 7900/188$ $\\approx 42$ °C.\n$H = K_{iron}A(100 - T)/L$ $= 79 \\times 0.020 \\times 58/0.10$ $\\approx 920$ W.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "conduction.exam-double",
          question: "A rod's length and diameter are both doubled, with the same temperatures at its ends. The heat current becomes:",
          options: [
            { text: "Twice as large", correct: true, feedback: "Yes. $H \\propto A/L$: area × 4, length × 2." },
            { text: "The same", feedback: "Area goes as diameter squared, so it rises 4 times while length doubles." },
            { text: "Four times as large", feedback: "Don't forget the doubled length halves it." },
            { text: "Half", feedback: "$A$ grows by 4, $L$ by 2: net factor 2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Thermal conductivity", meaning: "Rate of heat flow per unit area per unit temperature gradient; W m⁻¹ K⁻¹." },
      ],
      formulas: [
        { tex: "H = KA\\frac{T_1 - T_2}{L}", note: "Steady-state conduction.", units: "$H$: W; $K$: W m⁻¹ K⁻¹" },
        { tex: "T_0 = \\frac{K_1T_1 + K_2T_2}{K_1 + K_2}", note: "Junction temperature: equal rods in series.", units: "°C or K" },
      ],
      points: [
        "Metals conduct well (copper 385); air very poorly (0.024).",
        "In series, heat current is the same in each part.",
        "Trapped air makes wool, thermocol and double windows insulating.",
      ],
      mistakes: [
        "Don't multiply by thickness; divide by it.",
        "Don't assume the junction temperature is the average when $K$s differ.",
      ],
      examTips: [
        "Steady state: temperature at each point constant.",
        "Series rods: equate heat currents, solve for the junction temperature.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conduction.p-pans",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Cooking pans are made of metal with wooden or plastic handles because",
      "options": [
        {
          "text": "wood conducts heat better",
          "feedback": "Wood is a poor conductor."
        },
        {
          "text": "metal is cheaper",
          "feedback": "The reason is conduction."
        },
        {
          "text": "metal conducts heat well, while wood or plastic conducts poorly",
          "correct": true,
          "feedback": "The food heats fast and the handle stays cool."
        },
        {
          "text": "plastic has a high specific heat",
          "feedback": "It's about poor conduction."
        }
      ]
    },
    {
      "id": "conduction.p-copper-rod",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A copper rod 1 m long with a cross-section of 4 cm² has its ends kept at 100 °C and 0 °C. Its sides are insulated. Find the rate of heat flow and the temperature at its midpoint. Take $K = 400$ W m⁻¹ K⁻¹.",
      "modelAnswer": "In the steady state the rate of heat flow through the rod is $H = \\dfrac{KA\\Delta T}{L}$.\nSubstituting the values gives $H = \\dfrac{400 \\times 4 \\times 10^{-4} \\times 100}{1} = 16$ W.\nThe temperature falls uniformly along an insulated rod, so the midpoint is at 50 °C."
    },
    {
      "id": "conduction.p-two-slabs",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A wall is made of two slabs in contact, each of area 1 m². Slab A is 10 cm thick with $K = 0.8$ W m⁻¹ K⁻¹; slab B is 5 cm thick with $K = 0.2$ W m⁻¹ K⁻¹. The outer face of A is at 30 °C and that of B at 10 °C. Find (a) the thermal resistance of each slab, (b) the rate of heat flow, (c) the temperature of the junction.",
      "modelAnswer": "(a) The thermal resistance of a slab is $L/KA$: for A it is $0.1/0.8 = 0.125$ K W⁻¹, and for B it is $0.05/0.2 = 0.25$ K W⁻¹.\nThe slabs are in series, so the total resistance is $0.125 + 0.25 = 0.375$ K W⁻¹.\n(b) The same heat flows through both slabs, so $H = \\Delta T/R = 20/0.375 \\approx 53.3$ W.\n(c) The temperature drop across A is $HR_A = 53.3 \\times 0.125 \\approx 6.7$ °C.\nSo the junction is at about $30 - 6.7 = 23.3$ °C; most of the drop is across B, the poorer conductor.",
      "figure": {
        "alt": "Two slabs in contact forming a wall: slab A (10 cm thick, K = 0.8 W/m K) on the left with its outer face at 30 °C, and slab B (5 cm thick, K = 0.2 W/m K) on the right with its outer face at 10 °C.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 130,
            "items": [
              {
                "poly": [
                  [
                    50,
                    20
                  ],
                  [
                    130,
                    20
                  ],
                  [
                    130,
                    110
                  ],
                  [
                    50,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    20
                  ],
                  [
                    170,
                    20
                  ],
                  [
                    170,
                    110
                  ],
                  [
                    130,
                    110
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "A",
                "at": [
                  90,
                  60
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  150,
                  14
                ],
                "anchor": "middle"
              },
              {
                "text": "30 °C",
                "at": [
                  44,
                  70
                ],
                "anchor": "end"
              },
              {
                "text": "10 °C",
                "at": [
                  176,
                  70
                ]
              },
              {
                "text": "10 cm",
                "at": [
                  90,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "5 cm",
                "at": [
                  150,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "T?",
                "at": [
                  130,
                  14
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "conduction.p-case-slabs",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A wall is made of two slabs of area 1 m² in contact, as shown. Slab A is 10 cm thick with $K = 0.8$ W m⁻¹ K⁻¹; slab B is 5 cm thick with $K = 0.2$ W m⁻¹ K⁻¹. The outer faces are at 30 °C and 10 °C.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conduction.p-case-slabs-1",
          "question": "The thermal resistance of slab A is",
          "options": [
            {
              "text": "8 K W⁻¹",
              "feedback": "That's $K/L$, upside down."
            },
            {
              "text": "0.08 K W⁻¹",
              "feedback": "0.1 ÷ 0.8 = 0.125."
            },
            {
              "text": "0.25 K W⁻¹",
              "feedback": "That's slab B."
            },
            {
              "text": "0.125 K W⁻¹",
              "correct": true,
              "feedback": "$L/KA = 0.1/0.8$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conduction.p-case-slabs-2",
          "question": "The rate of heat flow through the wall is about",
          "options": [
            {
              "text": "20 W",
              "feedback": "Divide by the resistance."
            },
            {
              "text": "160 W",
              "feedback": "Use the total resistance, 0.375."
            },
            {
              "text": "53 W",
              "correct": true,
              "feedback": "20 ÷ 0.375."
            },
            {
              "text": "80 W",
              "feedback": "That's slab B alone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conduction.p-case-slabs-3",
          "question": "The temperature of the junction is about",
          "options": [
            {
              "text": "20 °C",
              "feedback": "The drop isn't shared equally."
            },
            {
              "text": "16.7 °C",
              "feedback": "Most of the drop is across B."
            },
            {
              "text": "23.3 °C",
              "correct": true,
              "feedback": "30 − 53.3 × 0.125."
            },
            {
              "text": "26.7 °C",
              "feedback": "Drop across A is about 6.7 °C."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conduction.p-case-slabs-4",
          "question": "The larger temperature drop is across",
          "options": [
            {
              "text": "slab A, the thicker slab",
              "feedback": "B has the larger resistance."
            },
            {
              "text": "both equally",
              "feedback": "Their resistances differ."
            },
            {
              "text": "neither",
              "feedback": "Each has a drop."
            },
            {
              "text": "slab B, the poorer conductor",
              "correct": true,
              "feedback": "It has the larger resistance."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Two slabs in contact: A (10 cm, K = 0.8) with outer face at 30 °C, and B (5 cm, K = 0.2) with outer face at 10 °C.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 130,
            "items": [
              {
                "poly": [
                  [
                    50,
                    20
                  ],
                  [
                    130,
                    20
                  ],
                  [
                    130,
                    110
                  ],
                  [
                    50,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    20
                  ],
                  [
                    170,
                    20
                  ],
                  [
                    170,
                    110
                  ],
                  [
                    130,
                    110
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "A",
                "at": [
                  90,
                  60
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  150,
                  14
                ],
                "anchor": "middle"
              },
              {
                "text": "30 °C",
                "at": [
                  44,
                  70
                ],
                "anchor": "end"
              },
              {
                "text": "10 °C",
                "at": [
                  176,
                  70
                ]
              },
              {
                "text": "10 cm",
                "at": [
                  90,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "5 cm",
                "at": [
                  150,
                  126
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
