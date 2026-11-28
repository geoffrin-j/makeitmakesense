import type { Topic } from "../../schema";
import { ar } from "../shared";

export const heatEngines: Topic = {
  id: "heat-engines",
  title: "Second law: engines, refrigerators and irreversibility",
  summary: "A book never leaps off a table by cooling it, though energy would allow it. Something else forbids it.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Imagine a table cooling slightly, and the energy it loses making a book on it jump into the air. Energy would be conserved."],
      question: {
        kind: "mcq",
        id: "heat-engines.book",
        question: "Why does this never happen?",
        options: [
          {
            text: "Another law of nature forbids turning disordered heat completely into ordered motion like that",
            correct: true,
            feedback: "Yes. The first law allows it; the second law of thermodynamics rules it out.",
          },
          { text: "It would break conservation of energy", feedback: "It wouldn't: the energy adds up. That's why a second law is needed." },
          { text: "Tables don't have internal energy", feedback: "They do. The issue is that heat can't spontaneously become ordered motion like this." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **heat engine** runs in a cycle: it absorbs heat $Q_1$ from a hot source, does work $W$, and rejects heat $Q_2$ to a cold sink. Its efficiency is $\\eta = W/Q_1 = 1 - Q_2/Q_1$.",
        "A **refrigerator** runs the other way: work $W$ pulls heat $Q_2$ out of the cold inside and dumps $Q_1 = Q_2 + W$ into the room. Its coefficient of performance is $\\alpha = Q_2/W$.",
      ],
    },
    {
      type: "name-it",
      term: "Second law of thermodynamics",
      statement:
        "**Kelvin–Planck:** no process is possible whose sole result is absorbing heat from a reservoir and converting it completely into work. **Clausius:** no process is possible whose sole result is transferring heat from a colder body to a hotter one. The two statements are equivalent: an engine can never be 100% efficient, and a refrigerator needs work.",
    },
    {
      type: "predict",
      messages: ["An engine absorbs 1000 J from a furnace and rejects 700 J to the air in each cycle."],
      question: {
        kind: "mcq",
        id: "heat-engines.efficiency",
        question: "What is its efficiency?",
        options: [
          { text: "30%", correct: true, feedback: "Yes. $W = 1000 - 700 = 300$ J; $\\eta = 300/1000$." },
          { text: "70%", feedback: "700 J is wasted; only 300 J becomes work." },
          { text: "43%", feedback: "That's $300/700$. Efficiency divides by the heat absorbed, 1000 J." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["On a hot day you leave the fridge door open in a closed kitchen, hoping to cool the room."],
      question: {
        kind: "mcq",
        id: "heat-engines.fridge-door",
        question: "What happens to the kitchen's temperature?",
        options: [
          {
            text: "It slowly rises",
            correct: true,
            feedback: "Yes. The fridge moves heat $Q_2$ from the front into the room at the back, plus the work $W$ from the motor: the room gains $W$ overall.",
          },
          { text: "It falls, since cold air comes out", feedback: "The coils at the back dump that same heat, plus the motor's work, back into the room." },
          { text: "It stays the same", feedback: "The motor's electrical work ends up as heat in the room." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A process is **reversible** if both the system and surroundings can be returned to their original states with no change anywhere else. That needs it to be quasi-static and free of friction, viscosity and other losses.",
        "Real processes are **irreversible**: heat spreading through a pan, gas leaking from a cylinder, petrol burning. Reversible processes are an ideal, but they set the upper limit on efficiency.",
      ],
    },
    {
      type: "worked",
      problem: "In each cycle a refrigerator removes 600 J of heat from its inside, using 200 J of electrical work. How much heat goes into the kitchen, and what is its coefficient of performance?",
      steps: [
        "Energy is conserved: heat out $Q_1 = Q_2 + W = 600 + 200 = 800$ J.",
        "Coefficient of performance: $\\alpha = \\frac{Q_2}{W} = \\frac{600}{200}$.",
      ],
      answer: "800 J into the kitchen per cycle; $\\alpha = 3$. The kitchen gets warmer, not cooler.",
    },
    {
      type: "explain-it",
      id: "heat-engines.explain-equivalent",
      prompt: "Explain how a perfect refrigerator (needing no work) would let you build a perfect engine, breaking the Kelvin–Planck statement.",
      modelAnswer:
        "Run an ordinary engine that takes $Q_1$ from the hot source, does work $W$, and rejects $Q_2$ to the sink. Then use the perfect refrigerator to carry that $Q_2$ straight back to the source with no work. Overall, the sink is unchanged, and the only net effect is that heat $Q_1 - Q_2$ from the source has become work $W$. That's a perfect engine, which Kelvin–Planck forbids. So a violation of Clausius means a violation of Kelvin–Planck.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "heat-engines.exam-kelvin",
          question: "State the Kelvin–Planck statement of the second law.",
          modelAnswer: "No process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "heat-engines.exam-ar-fridge",
          question:
            "**Assertion (A):** A refrigerator needs external work to transfer heat from its inside to the room.\n**Reason (R):** Heat cannot, by itself, flow from a colder body to a hotter one.",
          options: ar(0, [
            "Correct. That's the Clausius statement; work is the price.",
            "R is exactly why work is needed, so it does explain A.",
            "R is true: Clausius statement.",
            "A is true: the compressor motor supplies it.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "heat-engines.exam-cop",
          question: "A refrigerator removes 600 J of heat from its inside for every 200 J of electrical work. Find its coefficient of performance and the heat released to the room per cycle.",
          modelAnswer: "$\\alpha = Q_2/W$ $= 600/200$ $= 3$.\nHeat released $Q_1 = Q_2 + W$ $= 800$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "heat-engines.exam-irreversible",
          question: "Which of these is the best example of a (nearly) reversible process?",
          options: [
            {
              text: "Very slow isothermal expansion of a gas in a cylinder with a frictionless piston",
              correct: true,
              feedback: "Yes. Quasi-static and no dissipation: it can be retraced exactly.",
            },
            { text: "Stirring water, which warms it", feedback: "Work turns into heat through viscosity: irreversible." },
            { text: "Free expansion of a gas into a vacuum", feedback: "Rapid and far from equilibrium: irreversible." },
            { text: "Heat flowing from a hot pan base to its handle", feedback: "Heat flow across a finite temperature difference is irreversible." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kelvin–Planck statement", meaning: "No process can absorb heat from a reservoir and convert it completely into work as its sole result." },
        { term: "Clausius statement", meaning: "No process can transfer heat from a colder body to a hotter one as its sole result." },
        { term: "Reversible process", meaning: "Can be reversed with system and surroundings restored; needs quasi-static, no dissipation." },
      ],
      formulas: [
        { tex: "\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1}", note: "Heat engine efficiency.", units: "no unit (×100 for %)" },
        { tex: "\\alpha = \\frac{Q_2}{W},\\quad Q_1 = Q_2 + W", note: "Refrigerator coefficient of performance.", units: "no unit" },
      ],
      points: [
        "No engine is 100% efficient; no refrigerator works without work input.",
        "The two statements are equivalent.",
        "Real processes are irreversible (friction, heat flow, free expansion).",
      ],
      mistakes: [
        "Don't claim 100% efficiency for any engine.",
        "Don't call COP an efficiency; it can exceed 1.",
      ],
      examTips: [
        "An open fridge door warms a closed room.",
        "Name the cause of irreversibility in examples.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "heat-engines.p-efficiency",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The efficiency of a heat engine that takes in heat $Q_1$ per cycle and does work $W$ is",
      "options": [
        {
          "text": "$Q_2/Q_1$",
          "feedback": "That is the fraction wasted; efficiency is $1 - Q_2/Q_1$."
        },
        {
          "text": "$Q_1/W$",
          "feedback": "That is upside down; efficiency is less than 1."
        },
        {
          "text": "$W/Q_2$",
          "feedback": "Divide by the heat taken in from the source, $Q_1$."
        },
        {
          "text": "$W/Q_1$",
          "correct": true,
          "feedback": "Useful work out divided by heat taken in."
        }
      ]
    },
    {
      "id": "heat-engines.p-fridge-cop",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define the coefficient of performance of a refrigerator. Find it for an ideal (Carnot) refrigerator working between −13 °C and 27 °C.",
      "modelAnswer": "The coefficient of performance is the heat removed from the cold space per unit of work done: $\\beta = Q_2/W$.\nFor a Carnot refrigerator $\\beta = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{260}{300 - 260} = 6.5$."
    },
    {
      "id": "heat-engines.p-parts",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the three essential parts of a heat engine and write the expression for its efficiency.",
      "modelAnswer": "A source (hot reservoir) at a high temperature supplies heat $Q_1$ to the working substance.\nThe working substance (such as steam or a gas) goes through a cycle and does work $W$, and a sink (cold reservoir) receives the rejected heat $Q_2$.\nThe efficiency is $\\eta = \\dfrac{W}{Q_1} = 1 - \\dfrac{Q_2}{Q_1}$."
    },
    {
      "id": "heat-engines.p-engine-calc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In each cycle an engine takes 1000 J of heat from the source and rejects 700 J to the sink. Find the work done per cycle and the efficiency. What is its power if it runs at 5 cycles per second?",
      "modelAnswer": "The work done per cycle is the difference between the heat taken in and the heat rejected: $1000 - 700 = 300$ J.\nThe efficiency is $\\eta = W/Q_1 = 300/1000 = 0.3$, i.e. 30%.\nAt 5 cycles per second, the power is $5 \\times 300 = 1500$ W."
    },
    {
      "id": "heat-engines.p-engine-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is a heat engine? (b) Draw its block diagram and explain how it works. (c) Define its efficiency. (d) State the Kelvin–Planck form of the second law. (e) Why can't any engine be 100% efficient?",
      "modelAnswer": "(a) A heat engine is a device that turns heat into mechanical work by taking a working substance through a cycle.\n(b) The working substance takes in heat $Q_1$ from a hot source, does work $W$, and rejects heat $Q_2$ to a cold sink, so $W = Q_1 - Q_2$.\n(c) The efficiency is the fraction of the heat taken in that becomes work: $\\eta = W/Q_1 = 1 - Q_2/Q_1$.\n(d) Kelvin–Planck statement: no process is possible whose only result is the absorption of heat from a reservoir and its complete conversion into work.\n(e) So some heat must always be rejected to the sink, $Q_2 > 0$, and the efficiency is always less than 100%.",
      "figure": {
        "alt": "Block diagram of a heat engine: a hot source at T₁ gives heat Q₁ to the engine; the engine does work W and rejects heat Q₂ to a cold sink at T₂.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 190,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    160,
                    10
                  ],
                  [
                    160,
                    40
                  ],
                  [
                    60,
                    40
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "Source T₁",
                "at": [
                  110,
                  30
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  110,
                  40,
                  110,
                  76
                ],
                "arrow": true
              },
              {
                "text": "Q₁",
                "at": [
                  116,
                  62
                ]
              },
              {
                "circle": [
                  110,
                  96,
                  20
                ],
                "fill": "soft"
              },
              {
                "text": "engine",
                "at": [
                  110,
                  100
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  130,
                  96,
                  190,
                  96
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "W",
                "at": [
                  180,
                  88
                ]
              },
              {
                "line": [
                  110,
                  116,
                  110,
                  150
                ],
                "arrow": true
              },
              {
                "text": "Q₂",
                "at": [
                  116,
                  136
                ]
              },
              {
                "poly": [
                  [
                    60,
                    150
                  ],
                  [
                    160,
                    150
                  ],
                  [
                    160,
                    180
                  ],
                  [
                    60,
                    180
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "Sink T₂",
                "at": [
                  110,
                  170
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "heat-engines.p-fridge-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Explain how a refrigerator works as a heat engine run backwards. (b) Define its coefficient of performance and write it for a Carnot refrigerator. (c) A freezer is kept at −23 °C in a room at 27 °C. For an ideal refrigerator, find its coefficient of performance, the power needed to remove 1000 J of heat per second, and the heat released into the room per second.",
      "modelAnswer": "(a) The working substance absorbs heat $Q_2$ from the cold inside, work $W$ is done on it by the compressor, and it rejects heat $Q_1 = Q_2 + W$ to the warmer room.\n(b) The coefficient of performance is $\\beta = \\dfrac{Q_2}{W} = \\dfrac{Q_2}{Q_1 - Q_2}$; for a Carnot refrigerator $\\beta = \\dfrac{T_2}{T_1 - T_2}$.\n(c) Here $T_2 = 250$ K and $T_1 = 300$ K, so the coefficient of performance is $\\beta = 250/50 = 5$.\nTo remove 1000 J each second, the power needed is $1000/5 = 200$ W.\nThe heat released into the room each second is $1000 + 200 = 1200$ J, so the room is warmed."
    },
    {
      "id": "heat-engines.p-ar-fridge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A refrigerator moves heat from a cold space to a warmer room.\n**Reason (R):** Heat can flow from a colder body to a hotter body by itself, with no work done.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: work must be done (second law)."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but it needs work; heat doesn't flow uphill by itself."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "heat-engines.p-case-engine",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A heat engine takes heat $Q_1$ from a hot source, does work $W$ and rejects heat $Q_2$ to a cold sink, as shown. In one cycle an engine takes in 1000 J and rejects 600 J.",
      "parts": [
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-engine-1",
          "question": "The work done per cycle is",
          "options": [
            {
              "text": "1000 J",
              "feedback": "Some heat is rejected."
            },
            {
              "text": "1600 J",
              "feedback": "Subtract the rejected heat."
            },
            {
              "text": "600 J",
              "feedback": "That's rejected."
            },
            {
              "text": "400 J",
              "correct": true,
              "feedback": "1000 − 600."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-engine-2",
          "question": "The efficiency is",
          "options": [
            {
              "text": "100%",
              "feedback": "Heat is rejected."
            },
            {
              "text": "40%",
              "correct": true,
              "feedback": "400 ÷ 1000."
            },
            {
              "text": "60%",
              "feedback": "That's the fraction rejected."
            },
            {
              "text": "67%",
              "feedback": "Divide by the heat taken in."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-engine-3",
          "question": "At 10 cycles per second, the power is",
          "options": [
            {
              "text": "40 kW",
              "feedback": "10 × 400 = 4000 W."
            },
            {
              "text": "4 kW",
              "correct": true,
              "feedback": "10 × 400 J."
            },
            {
              "text": "400 W",
              "feedback": "Multiply by 10."
            },
            {
              "text": "10 kW",
              "feedback": "Use the work, 400 J."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-engine-4",
          "question": "The parts of a heat engine are",
          "options": [
            {
              "text": "piston and cylinder only",
              "feedback": "Those hold the working substance."
            },
            {
              "text": "source, working substance and sink",
              "correct": true,
              "feedback": "The three essentials."
            },
            {
              "text": "source and sink only",
              "feedback": "A working substance is needed."
            },
            {
              "text": "fuel and spark plug",
              "feedback": "Not every engine has these."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Block diagram of a heat engine: a hot source at T₁ gives heat Q₁ to the engine; the engine does work W and rejects heat Q₂ to a cold sink at T₂.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 190,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    160,
                    10
                  ],
                  [
                    160,
                    40
                  ],
                  [
                    60,
                    40
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "Source T₁",
                "at": [
                  110,
                  30
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  110,
                  40,
                  110,
                  76
                ],
                "arrow": true
              },
              {
                "text": "Q₁",
                "at": [
                  116,
                  62
                ]
              },
              {
                "circle": [
                  110,
                  96,
                  20
                ],
                "fill": "soft"
              },
              {
                "text": "engine",
                "at": [
                  110,
                  100
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  130,
                  96,
                  190,
                  96
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "W",
                "at": [
                  180,
                  88
                ]
              },
              {
                "line": [
                  110,
                  116,
                  110,
                  150
                ],
                "arrow": true
              },
              {
                "text": "Q₂",
                "at": [
                  116,
                  136
                ]
              },
              {
                "poly": [
                  [
                    60,
                    150
                  ],
                  [
                    160,
                    150
                  ],
                  [
                    160,
                    180
                  ],
                  [
                    60,
                    180
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "Sink T₂",
                "at": [
                  110,
                  170
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "heat-engines.p-case-fridge",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A refrigerator is a heat engine run backwards. Its coefficient of performance is $\\beta = Q_2/W$, where $Q_2$ is the heat removed from inside. For an ideal one, $\\beta = T_2/(T_1 - T_2)$. A freezer at −23 °C (250 K) is in a room at 27 °C (300 K).",
      "parts": [
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-fridge-1",
          "question": "The ideal coefficient of performance is",
          "options": [
            {
              "text": "1.2",
              "feedback": "250/50 = 5."
            },
            {
              "text": "6",
              "feedback": "Divide by $T_1 - T_2 = 50$."
            },
            {
              "text": "5",
              "correct": true,
              "feedback": "250 ÷ 50."
            },
            {
              "text": "0.83",
              "feedback": "That's $T_2/T_1$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-fridge-2",
          "question": "To remove 1000 J of heat per second, the power needed is at least",
          "options": [
            {
              "text": "1200 W",
              "feedback": "That's the heat released."
            },
            {
              "text": "200 W",
              "correct": true,
              "feedback": "1000 ÷ 5."
            },
            {
              "text": "1000 W",
              "feedback": "Divide by β."
            },
            {
              "text": "5000 W",
              "feedback": "Divide, don't multiply."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-fridge-3",
          "question": "The heat released into the room per second is",
          "options": [
            {
              "text": "200 J",
              "feedback": "That's the work."
            },
            {
              "text": "800 J",
              "feedback": "It's 1000 + 200."
            },
            {
              "text": "1000 J",
              "feedback": "Add the work done."
            },
            {
              "text": "1200 J",
              "correct": true,
              "feedback": "$Q_1 = Q_2 + W$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-engines.p-case-fridge-4",
          "question": "Leaving the freezer door open in a closed room would",
          "options": [
            {
              "text": "freeze the room",
              "feedback": "It warms the room."
            },
            {
              "text": "warm the room slightly",
              "correct": true,
              "feedback": "More heat goes out than is removed."
            },
            {
              "text": "cool the room",
              "feedback": "It releases $Q_2 + W$."
            },
            {
              "text": "have no effect",
              "feedback": "The motor's work adds heat."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
