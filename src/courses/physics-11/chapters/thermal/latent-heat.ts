import type { Topic } from "../../schema";
import { ar } from "../shared";

export const latentHeat: Topic = {
  id: "latent-heat",
  title: "Change of state and latent heat",
  summary: "Keep heating a pan of melting ice and the thermometer refuses to budge. Where is the heat going?",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You heat a beaker of crushed ice on a steady flame, stirring, and read the thermometer every minute."],
      question: {
        kind: "mcq",
        id: "latent-heat.plateau",
        question: "While there's still ice in the beaker, what does the thermometer do?",
        options: [
          {
            text: "It stays at 0 °C",
            correct: true,
            feedback: "Yes. The heat goes into breaking the ice's structure, not into raising the temperature. Only when all the ice has melted does it start to climb.",
          },
          { text: "It rises steadily", feedback: "The flame keeps supplying heat, but while ice and water coexist the temperature stays fixed." },
          { text: "It falls, because ice absorbs heat", feedback: "It doesn't fall. The mixture stays at the melting point until all the ice is gone." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "During a change of state, both states coexist in equilibrium at a fixed temperature: the **melting point** for solid and liquid, the **boiling point** for liquid and vapour.",
        "The heat absorbed changes the state instead of the temperature. It's 'hidden' (latent) heat.",
      ],
    },
    {
      type: "name-it",
      term: "Latent heat",
      statement:
        "The heat per unit mass absorbed or released during a change of state at constant temperature. For water at 1 atm: latent heat of fusion $L_f = 3.33 \\times 10^5$ J kg⁻¹; latent heat of vaporisation $L_v = 22.6 \\times 10^5$ J kg⁻¹.",
      formula: "Q = m L",
    },
    {
      type: "visual",
      visual: "heating-curve",
      caption: "Add heat to 100 g of ice at −20 °C. The flat parts are changes of state; notice how long boiling takes.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "latent-heat.melt",
        question: "How much heat melts 0.50 kg of ice already at 0 °C?",
        options: [
          { text: "About $1.7 \\times 10^5$ J", correct: true, feedback: "Yes. $Q = mL_f = 0.50 \\times 3.33 \\times 10^5$." },
          { text: "About $1.1 \\times 10^6$ J", feedback: "That uses $L_v$. Melting needs $L_f$." },
          { text: "Zero, since the temperature doesn't change", feedback: "No temperature change, but plenty of heat: that's what latent heat is." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A drop of boiling water and a puff of steam, both at 100 °C, land on your hand."],
      question: {
        kind: "mcq",
        id: "latent-heat.steam-burn",
        question: "Which burns worse?",
        options: [
          {
            text: "The steam",
            correct: true,
            feedback: "Yes. As steam condenses on your skin it releases $L_v = 22.6 \\times 10^5$ J for every kg, before it even starts cooling.",
          },
          { text: "The water: it's denser", feedback: "Same temperature, but the steam also gives up its huge latent heat as it condenses." },
          { text: "They're the same: both are at 100 °C", feedback: "Same temperature, but steam carries an extra $L_v$ per kilogram." },
        ],
      },
      after: ["Boiling point also depends on pressure. Lower pressure on a hill station lowers it, so food cooks slowly; a pressure cooker raises it, so food cooks faster. Some solids, like dry ice and iodine, skip the liquid entirely: **sublimation**."],
    },
    {
      type: "worked",
      problem: "How much heat turns 100 g of ice at −10 °C into water at 20 °C? ($s_{ice} = 2100$, $s_{water} = 4186$ J kg⁻¹ K⁻¹, $L_f = 3.33 \\times 10^5$ J kg⁻¹)",
      steps: [
        "Warm the ice to 0 °C: $0.10 \\times 2100 \\times 10 = 2100$ J.",
        "Melt it at 0 °C: $0.10 \\times 3.33 \\times 10^5 = 33\\,300$ J.",
        "Warm the water to 20 °C: $0.10 \\times 4186 \\times 20 \\approx 8370$ J.",
        "Add the three stages. Melting takes by far the most.",
      ],
      answer: "About $4.4 \\times 10^4$ J.",
    },
    {
      type: "explain-it",
      id: "latent-heat.explain-regelation",
      prompt: "A thin wire with heavy weights at both ends passes slowly through a block of ice, but the block doesn't split. Explain.",
      modelAnswer:
        "The wire presses on a small area, so the pressure under it is large. Ice's melting point falls with increased pressure, so the ice just under the wire melts, and the wire sinks into the water. Above the wire, the pressure returns to normal and the water refreezes. This melting and refreezing is called regelation, so the block stays in one piece.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "latent-heat.exam-hills",
          question: "Why does cooking take longer at hill stations?",
          modelAnswer: "Atmospheric pressure is lower, so water boils below 100 °C and food is cooked at a lower temperature.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "latent-heat.exam-ar-cooker",
          question:
            "**Assertion (A):** Food cooks faster in a pressure cooker.\n**Reason (R):** The boiling point of water increases with pressure.",
          options: ar(0, [
            "Correct. Water boils above 100 °C inside, so food cooks at a higher temperature.",
            "R is the reason for faster cooking, so it does explain A.",
            "R is true: higher pressure, higher boiling point.",
            "A is true: everyday Indian kitchens rely on it.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "latent-heat.exam-ice-to-water",
          question:
            "Find the heat needed to turn 1.0 kg of ice at −10 °C into water at 20 °C. ($s_{ice} = 2100$, $s_{water} = 4186$ J kg⁻¹ K⁻¹, $L_f = 3.33 \\times 10^5$ J kg⁻¹)",
          modelAnswer:
            "Warm ice: $1.0 \\times 2100 \\times 10 = 21\\,000$ J.\nMelt: $1.0 \\times 3.33 \\times 10^5 = 333\\,000$ J.\nWarm water: $1.0 \\times 4186 \\times 20 = 83\\,720$ J.\nTotal $\\approx 4.4 \\times 10^5$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "latent-heat.exam-steam-mix",
          question: "10 g of steam at 100 °C is bubbled into 200 g of water at 20 °C until all of it condenses. Ignoring losses, the final temperature is about: ($L_v = 2.26 \\times 10^6$ J kg⁻¹)",
          options: [
            {
              text: "50 °C",
              correct: true,
              feedback: "Yes. $0.01(2.26 \\times 10^6) + 0.01(4186)(100 - T) = 0.2(4186)(T - 20)$ gives $T \\approx 49.5$ °C.",
            },
            { text: "24 °C", feedback: "That ignores the latent heat the steam gives up as it condenses." },
            { text: "100 °C", feedback: "10 g of steam can't heat 200 g of water all the way to boiling." },
            { text: "80 °C", feedback: "Set heat lost by steam (condensing + cooling) equal to heat gained by the water." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Latent heat", meaning: "Heat per unit mass absorbed or released during a change of state at constant temperature." },
      ],
      formulas: [
        { tex: "Q = mL", note: "Water: $L_f = 3.33 \\times 10^5$, $L_v = 22.6 \\times 10^5$ J kg⁻¹.", units: "$L$: J kg⁻¹" },
      ],
      points: [
        "Temperature stays constant while the state changes.",
        "Boiling point rises with pressure (pressure cooker), falls at altitude.",
        "Regelation: pressure lowers ice's melting point.",
        "Sublimation: solid straight to vapour (dry ice, iodine). Triple point of water: 273.16 K.",
        "Steam burns are worse: it releases $L_v$ as it condenses.",
      ],
      mistakes: [
        "Don't say temperature rises during melting or boiling.",
        "Don't forget the latent stage when ice turns to water.",
        "Don't use $L_f$ for boiling.",
      ],
      examTips: [
        "Ice at −t to steam: add four stages (warm ice, melt, warm water, boil).",
        "Steam mixing: include latent heat released plus cooling of condensed water.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "latent-heat.p-steam-burn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A burn from steam at 100 °C is more severe than one from water at 100 °C because steam",
      "options": [
        {
          "text": "is at a higher temperature",
          "feedback": "Both are at 100 °C."
        },
        {
          "text": "has a higher specific heat",
          "feedback": "The extra heat comes from the latent heat released on condensing."
        },
        {
          "text": "gives out its latent heat of vaporisation as it condenses",
          "correct": true,
          "feedback": "Each gram releases about 2260 J before it even starts cooling."
        },
        {
          "text": "moves faster",
          "feedback": "The key is the latent heat released when steam turns to water on the skin."
        }
      ]
    },
    {
      "id": "latent-heat.p-ice-melt",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How much heat is needed to turn 100 g of ice at −10 °C into water at 0 °C? Take the specific heat of ice as 2100 J kg⁻¹ K⁻¹ and the latent heat of fusion as $3.34 \\times 10^5$ J kg⁻¹.",
      "modelAnswer": "First the ice is warmed from −10 °C to 0 °C: $mc\\Delta T = 0.1 \\times 2100 \\times 10 = 2100$ J.\nThen it melts at 0 °C: $mL = 0.1 \\times 3.34 \\times 10^5 = 33\\,400$ J, so the total heat needed is 35 500 J."
    },
    {
      "id": "latent-heat.p-change-state",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is meant by melting point and boiling point? (b) Define latent heat of fusion and of vaporisation, with their values for water. (c) Why does the temperature stay constant while a substance changes state? (d) Describe the graph of temperature against time as ice is heated to steam.",
      "modelAnswer": "(a) The melting point is the temperature at which a solid turns into a liquid, and the boiling point is the temperature at which a liquid turns into vapour throughout its volume.\n(b) The latent heat of fusion is the heat needed to melt 1 kg of a solid at its melting point (for ice, $3.34 \\times 10^5$ J kg⁻¹); the latent heat of vaporisation is the heat needed to turn 1 kg of liquid into vapour at its boiling point (for water, $2.26 \\times 10^6$ J kg⁻¹).\n(c) During a change of state, the heat supplied is used to break the bonds between molecules, not to increase their kinetic energy, so the temperature stays the same.\n(d) The graph rises as the ice warms, stays flat at 0 °C while it melts, rises again as the water warms, then stays flat at 100 °C while it boils.\nThe boiling plateau is much longer than the melting one, because the latent heat of vaporisation is much larger.",
      "figure": {
        "alt": "Temperature–time graph for ice heated steadily: rises from −20 °C to 0 °C, stays flat at 0 °C (melting), rises to 100 °C, then stays flat at 100 °C for a much longer time (boiling).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "T (°C)",
              "max": 120,
              "ticks": [
                0,
                100
              ],
              "min": -30
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    -20
                  ],
                  [
                    0.6,
                    0
                  ],
                  [
                    2,
                    0
                  ],
                  [
                    4,
                    100
                  ],
                  [
                    9.5,
                    100
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1.3,
                  0
                ],
                "text": "melting",
                "anchor": "middle"
              },
              {
                "at": [
                  6.8,
                  100
                ],
                "text": "boiling",
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "latent-heat.p-ar-steam",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A burn from steam at 100 °C is more severe than one from water at 100 °C.\n**Reason (R):** Steam gives out its latent heat when it condenses on the skin.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "latent-heat.p-case-heating",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A block of ice at −20 °C is heated steadily until it has all turned to steam. Its temperature against time is shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "latent-heat.p-case-heating-1",
          "question": "The flat part at 0 °C is where",
          "options": [
            {
              "text": "the ice warms up",
              "feedback": "That's the first sloping part."
            },
            {
              "text": "the water boils",
              "feedback": "That's at 100 °C."
            },
            {
              "text": "no heat is supplied",
              "feedback": "Heat is supplied steadily."
            },
            {
              "text": "the ice melts",
              "correct": true,
              "feedback": "Heat goes into breaking bonds, not raising temperature."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "latent-heat.p-case-heating-2",
          "question": "During a change of state, the temperature stays constant because",
          "options": [
            {
              "text": "the heat supplied is used to change the state (latent heat)",
              "correct": true,
              "feedback": "It breaks the bonds between molecules."
            },
            {
              "text": "the heater is switched off",
              "feedback": "Heat is supplied steadily."
            },
            {
              "text": "heat escapes to the room",
              "feedback": "It's absorbed as latent heat."
            },
            {
              "text": "the specific heat becomes zero",
              "feedback": "It's latent heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "latent-heat.p-case-heating-3",
          "question": "The boiling plateau is longer than the melting one because",
          "options": [
            {
              "text": "water has a higher specific heat",
              "feedback": "It's latent heat that matters."
            },
            {
              "text": "the latent heat of vaporisation is much larger than that of fusion",
              "correct": true,
              "feedback": "2.26 × 10⁶ vs 3.34 × 10⁵ J kg⁻¹."
            },
            {
              "text": "boiling happens at a higher temperature",
              "feedback": "It's about the amount of latent heat."
            },
            {
              "text": "there is more steam than water",
              "feedback": "The mass is the same."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "latent-heat.p-case-heating-4",
          "question": "The heat needed to melt 0.1 kg of ice at 0 °C ($L = 3.34 \\times 10^5$ J kg⁻¹) is",
          "options": [
            {
              "text": "420 J",
              "feedback": "Use the latent heat."
            },
            {
              "text": "334 000 J",
              "feedback": "Multiply by 0.1 kg."
            },
            {
              "text": "3340 J",
              "feedback": "0.1 × 334 000 = 33 400."
            },
            {
              "text": "33 400 J",
              "correct": true,
              "feedback": "0.1 × 3.34 × 10⁵."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Temperature–time graph for ice heated steadily: rises from −20 °C to 0 °C, stays flat at 0 °C (melting), rises to 100 °C, then stays flat at 100 °C for a much longer time (boiling).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "T (°C)",
              "max": 120,
              "ticks": [
                0,
                100
              ],
              "min": -30
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    -20
                  ],
                  [
                    0.6,
                    0
                  ],
                  [
                    2,
                    0
                  ],
                  [
                    4,
                    100
                  ],
                  [
                    9.5,
                    100
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1.3,
                  0
                ],
                "text": "melting",
                "anchor": "middle"
              },
              {
                "at": [
                  6.8,
                  100
                ],
                "text": "boiling",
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
