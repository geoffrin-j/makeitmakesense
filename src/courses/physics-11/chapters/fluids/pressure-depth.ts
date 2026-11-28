import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pressureDepth: Topic = {
  id: "pressure-depth",
  title: "Pressure with depth, barometers and gauges",
  summary: "Dams are thicker at the bottom, and your ears hurt at the bottom of a pool, for the same reason.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Look at the cross-section of a big dam like Bhakra Nangal: it's narrow at the top and very thick at the base."],
      question: {
        kind: "mcq",
        id: "pressure-depth.dam",
        question: "Why is the base so thick?",
        options: [
          {
            text: "Water pressure increases with depth, so the push is greatest at the bottom",
            correct: true,
            feedback: "Yes. Deeper water has more water above it pressing down, so it pushes harder on the dam.",
          },
          { text: "To hold up the weight of the dam itself", feedback: "That helps a little, but the main load is the water. Its pressure grows steadily with depth." },
          { text: "Water is denser at the bottom", feedback: "Water is nearly incompressible, so its density barely changes. Depth is what raises the pressure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Take a column of water with area $A$ and height $h$. Its weight is $\\rho A h g$.",
        "The water below must hold it up, so the pressure at the bottom exceeds the pressure at the top by weight ÷ area: $\\rho g h$.",
      ],
    },
    {
      type: "name-it",
      term: "Pressure at depth h",
      statement:
        "At depth $h$ in a liquid open to the air, the absolute pressure is atmospheric pressure plus $\\rho g h$. The excess, $P - P_a = \\rho g h$, is the **gauge pressure**. It depends on depth, not on the shape or area of the container.",
      formula: "P = P_a + \\rho g h",
    },
    {
      type: "derivation",
      title: "Pressure at a depth $h$",
      steps: [
        "Imagine a cylinder of liquid of cross-section $A$ and height $h$, its top at the surface.",
        "Forces on it: $P_aA$ down on the top, its weight $\\rho Ahg$ down, and $PA$ up on the bottom.",
        "It's in equilibrium: $PA = P_aA + \\rho Ahg$, so $P = P_a + \\rho gh$.",
        "$A$ cancels: the pressure depends only on depth, not on the container's shape. That's the hydrostatic paradox.",
      ],
      result: "P = P_a + \\rho g h",
    },
    {
      type: "visual",
      visual: "pressure-depth",
      caption: "Move the diver down and switch liquids. Pressure grows steadily with depth, and much faster in dense mercury.",
    },
    {
      type: "predict",
      messages: ["You swim 5.0 m below the surface of a lake. Take $\\rho = 1000$ kg m⁻³, $g = 10$ m s⁻², $P_a = 1.0 \\times 10^5$ Pa."],
      question: {
        kind: "mcq",
        id: "pressure-depth.swimmer",
        question: "What is the absolute pressure on you?",
        options: [
          { text: "About 1.5 atm", correct: true, feedback: "Yes. $\\rho g h = 5.0 \\times 10^4$ Pa, so $P = 1.5 \\times 10^5$ Pa. Every 10 m of water adds about 1 atm." },
          { text: "About 0.5 atm", feedback: "That's only the gauge pressure. Add atmospheric pressure on top." },
          { text: "About 5 atm", feedback: "10 m of water adds about 1 atm, so 5 m adds about half an atmosphere." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Three vessels of very different shapes (wide, narrow, cone-shaped) are filled with water to the same height."],
      question: {
        kind: "mcq",
        id: "pressure-depth.paradox",
        question: "Which has the greatest pressure at its bottom?",
        options: [
          { text: "They're all the same", correct: true, feedback: "Yes. Pressure depends only on the depth (and $\\rho$, $g$), not on how much water is held. This is the hydrostatic paradox." },
          { text: "The wide one: it holds the most water", feedback: "More water, but spread over a bigger base. Pressure at a point depends only on the depth." },
          { text: "The cone with the narrow base", feedback: "The extra water above the sloping walls is held up by the walls. Bottom pressure is $P_a + \\rho g h$ in every case." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Atmospheric pressure is the weight of the air column above you, per unit area. Torricelli measured it with a **mercury barometer**: a tube of mercury inverted in a dish.",
        "The column settles at about 76 cm at sea level, where $P_a = \\rho_{Hg} g h$. So we also say 760 mm of Hg, or 760 torr (1 torr ≈ 133 Pa).",
        "An **open-tube manometer**, a U-tube of liquid, measures gauge pressure: the difference in levels $h$ gives $P - P_a = \\rho g h$.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pressure-depth.water-barometer",
        question: "If you built a barometer with water instead of mercury, how tall would the column be? ($P_a = 1.013 \\times 10^5$ Pa, $g = 9.8$ m s⁻²)",
        options: [
          { text: "About 10.3 m", correct: true, feedback: "Yes. $h = P_a/(\\rho g) = 1.013 \\times 10^5/(1000 \\times 9.8)$. Mercury is 13.6 times denser, so it needs only 76 cm." },
          { text: "About 76 cm", feedback: "That's for mercury. Water is 13.6 times less dense, so the column must be 13.6 times taller." },
          { text: "About 1 m", feedback: "Work it out: $P_a/(\\rho g) \\approx 10$ m." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the gauge pressure and the absolute pressure at the bottom of a 10 m deep diving pool. ($\\rho = 1000$ kg m⁻³, $g = 10$ m s⁻², $P_a = 1.0 \\times 10^5$ Pa)",
      steps: [
        "Gauge pressure: $\\rho gh = 1000 \\times 10 \\times 10 = 1.0 \\times 10^5$ Pa.",
        "Absolute pressure: $P_a + \\rho gh = 2.0 \\times 10^5$ Pa.",
        "A handy rule: every 10 m of water adds about one atmosphere.",
      ],
      answer: "Gauge $1.0 \\times 10^5$ Pa; absolute $2.0 \\times 10^5$ Pa, about 2 atm.",
    },
    {
      type: "explain-it",
      id: "pressure-depth.explain-paradox",
      prompt: "A tall narrow jug and a wide basin are filled with water to the same height. Explain why the pressure at the bottom is the same in both.",
      modelAnswer:
        "Pressure at a point in a liquid at rest is $P_a + \\rho g h$, which depends only on the depth below the surface, the density and $g$. Both have the same depth of the same liquid, so the bottom pressure is the same. The wide basin holds more water, but its larger base shares that weight; any extra water over sloping sides is supported by the sides themselves.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pressure-depth.exam-gauge",
          question: "What is gauge pressure?",
          modelAnswer: "The pressure above atmospheric pressure: $P - P_a$ ($= \\rho g h$ at depth $h$ in a liquid).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pressure-depth.exam-ar-shape",
          question:
            "**Assertion (A):** The pressure at the bottom of a vessel depends on the shape of the vessel.\n**Reason (R):** The pressure at a point in a liquid depends on the total volume of liquid in the vessel.",
          options: ar(3, [
            "A is false: shape doesn't matter (hydrostatic paradox).",
            "A is false, so this can't be right.",
            "A is false: pressure depends only on depth, density and $g$.",
            "Correct. Both are false: pressure depends on depth, density and $g$, not on shape or the amount of liquid.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pressure-depth.exam-submarine",
          question:
            "A submarine is 500 m below the sea surface, and its inside is kept at atmospheric pressure. Find the net force on a window 20 cm × 20 cm. ($\\rho_{sea} = 1.03 \\times 10^3$ kg m⁻³, $g = 10$ m s⁻²)",
          modelAnswer:
            "Net pressure = gauge pressure $= \\rho g h$ $= 1.03 \\times 10^3 \\times 10 \\times 500$ $= 5.15 \\times 10^6$ Pa.\n$F = P A$ $= 5.15 \\times 10^6 \\times 0.04$ $\\approx 2.1 \\times 10^5$ N.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pressure-depth.exam-manometer",
          question:
            "A mercury manometer is connected to a gas cylinder. The mercury in the open arm stands 20 cm higher than in the arm joined to the gas. What is the gas's absolute pressure? ($\\rho_{Hg} = 13.6 \\times 10^3$ kg m⁻³, $g = 9.8$ m s⁻², $P_a = 1.01 \\times 10^5$ Pa)",
          options: [
            { text: "About $1.28 \\times 10^5$ Pa", correct: true, feedback: "Yes. Gauge $= 13\\,600 \\times 9.8 \\times 0.20 = 2.67 \\times 10^4$ Pa; add $P_a$." },
            { text: "About $2.67 \\times 10^4$ Pa", feedback: "That's the gauge pressure. Absolute pressure adds atmospheric pressure." },
            { text: "About $0.74 \\times 10^5$ Pa", feedback: "The open arm is higher, so the gas pushes harder than the air: add, don't subtract." },
            { text: "About $1.03 \\times 10^5$ Pa", feedback: "That uses water's density. The manometer contains mercury." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gauge pressure", meaning: "Pressure above atmospheric: $P - P_a$." },
      ],
      formulas: [
        { tex: "P = P_a + \\rho g h", note: "Absolute pressure at depth $h$.", units: "Pa" },
        { tex: "P_a = \\rho_{Hg} g h", note: "Mercury barometer: about 76 cm Hg.", units: "Pa (≈ 76 cm Hg)" },
      ],
      points: [
        "Depends on depth, not on the shape of the vessel (hydrostatic paradox).",
        "10 m of water ≈ 1 atm.",
        "1 torr = 1 mm Hg ≈ 133 Pa.",
        "Open-tube manometer measures gauge pressure.",
      ],
      mistakes: [
        "Don't think a wider vessel has more pressure at the bottom.",
        "Don't forget to add atmospheric pressure for absolute pressure.",
        "Don't use water's density for a mercury column.",
      ],
      examTips: [
        "Net force on a submarine window uses gauge pressure.",
        "Use the liquid's own density in the manometer.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pressure-depth.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Three vessels of different shapes are filled with water to the same height. The pressure at the bottom is",
      "options": [
        {
          "text": "greatest in the widest vessel",
          "feedback": "More water doesn't mean more pressure at the same depth."
        },
        {
          "text": "the same in all three",
          "correct": true,
          "feedback": "$P = P_a + \\rho gh$ depends only on depth, not on shape or amount."
        },
        {
          "text": "greatest in the narrowest vessel",
          "feedback": "Pressure depends only on the depth of the liquid."
        },
        {
          "text": "greatest in the vessel that holds most water",
          "feedback": "This is the hydrostatic paradox: the amount of water doesn't matter."
        }
      ]
    },
    {
      "id": "pressure-depth.p-formula",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the pressure at a depth $h$ in a liquid open to the air. Find the pressure 10 m below the surface of a lake. Take $P_a = 1.01 \\times 10^5$ Pa, $\\rho = 1000$ kg m⁻³ and $g = 10$ m s⁻².",
      "modelAnswer": "The pressure at depth $h$ is the atmospheric pressure plus the pressure of the liquid above: $P = P_a + \\rho gh$.\nAt 10 m, $P = 1.01 \\times 10^5 + 1000 \\times 10 \\times 10 \\approx 2.01 \\times 10^5$ Pa, about twice the atmospheric pressure."
    },
    {
      "id": "pressure-depth.p-u-tube",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A U-tube contains mercury. Water is poured into one arm until the water column is 13.6 cm high. Find the difference between the mercury levels in the two arms. (Relative density of mercury = 13.6)",
      "modelAnswer": "Take the level of the mercury–water boundary in the water arm; the pressures at this level in both arms must be equal.\nThe water column above it balances the extra mercury in the other arm: $\\rho_w g \\times 13.6 = \\rho_{Hg} g\\,\\Delta h$.\nSince mercury is 13.6 times denser than water, the difference in mercury levels is $\\Delta h = 1$ cm.",
      "figure": {
        "alt": "A U-tube containing mercury; water poured into the left arm stands 13.6 cm above the mercury–water boundary, and the mercury in the right arm stands higher than that boundary by a height Δh.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 190,
            "items": [
              {
                "line": [
                  50,
                  20,
                  50,
                  170
                ]
              },
              {
                "line": [
                  80,
                  20,
                  80,
                  140
                ]
              },
              {
                "line": [
                  120,
                  20,
                  120,
                  140
                ]
              },
              {
                "line": [
                  150,
                  20,
                  150,
                  170
                ]
              },
              {
                "line": [
                  50,
                  170,
                  150,
                  170
                ]
              },
              {
                "line": [
                  80,
                  140,
                  120,
                  140
                ]
              },
              {
                "poly": [
                  [
                    50,
                    50
                  ],
                  [
                    80,
                    50
                  ],
                  [
                    80,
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
                "text": "water",
                "at": [
                  44,
                  70
                ],
                "anchor": "end"
              },
              {
                "text": "13.6 cm",
                "at": [
                  44,
                  86
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    50,
                    110
                  ],
                  [
                    80,
                    110
                  ],
                  [
                    80,
                    140
                  ],
                  [
                    120,
                    140
                  ],
                  [
                    120,
                    100
                  ],
                  [
                    150,
                    100
                  ],
                  [
                    150,
                    170
                  ],
                  [
                    50,
                    170
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  80,
                  110,
                  160,
                  110
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  158,
                  100,
                  158,
                  110
                ],
                "thin": true
              },
              {
                "text": "Δh",
                "at": [
                  164,
                  109
                ]
              },
              {
                "text": "mercury",
                "at": [
                  100,
                  186
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "pressure-depth.p-ar-dam",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A dam is made thicker at the bottom than at the top.\n**Reason (R):** The pressure of water is the same at all depths.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Pressure increases with depth, which is why the base is thicker."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Pressure increases with depth, which is why the base is thicker."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "pressure-depth.p-case-pressure",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The pressure at depth $h$ in a liquid open to the air is $P = P_a + \\rho gh$, where $P_a = 1.0 \\times 10^5$ Pa is atmospheric pressure. Take $\\rho = 1000$ kg m⁻³ for water and $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "pressure-depth.p-case-pressure-1",
          "question": "The pressure due to the water alone at 5 m depth is",
          "options": [
            {
              "text": "$1.5 \\times 10^5$ Pa",
              "feedback": "That's the total pressure."
            },
            {
              "text": "$10^5$ Pa",
              "feedback": "That's atmospheric pressure."
            },
            {
              "text": "$5 \\times 10^3$ Pa",
              "feedback": "Multiply by $g = 10$."
            },
            {
              "text": "$5 \\times 10^4$ Pa",
              "correct": true,
              "feedback": "$\\rho gh = 1000 \\times 10 \\times 5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pressure-depth.p-case-pressure-2",
          "question": "The total (absolute) pressure at 5 m is",
          "options": [
            {
              "text": "$6 \\times 10^5$ Pa",
              "feedback": "1.0 + 0.5 = 1.5 × 10⁵."
            },
            {
              "text": "$10^5$ Pa",
              "feedback": "Add the water's pressure."
            },
            {
              "text": "$1.5 \\times 10^5$ Pa",
              "correct": true,
              "feedback": "Add atmospheric pressure."
            },
            {
              "text": "$5 \\times 10^4$ Pa",
              "feedback": "Include the air's pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pressure-depth.p-case-pressure-3",
          "question": "The gauge pressure at 5 m is",
          "options": [
            {
              "text": "zero",
              "feedback": "The water adds pressure."
            },
            {
              "text": "$5 \\times 10^4$ Pa",
              "correct": true,
              "feedback": "Pressure above atmospheric."
            },
            {
              "text": "$10^5$ Pa",
              "feedback": "That's atmospheric."
            },
            {
              "text": "$1.5 \\times 10^5$ Pa",
              "feedback": "Gauge pressure excludes atmospheric pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pressure-depth.p-case-pressure-4",
          "question": "The pressure at 5 m depth in a narrow pipe compared with a wide lake is",
          "options": [
            {
              "text": "greater in the lake",
              "feedback": "Shape and size don't matter."
            },
            {
              "text": "the same",
              "correct": true,
              "feedback": "Pressure depends only on depth."
            },
            {
              "text": "zero in the pipe",
              "feedback": "Same depth, same pressure."
            },
            {
              "text": "greater in the pipe",
              "feedback": "Only depth matters."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
