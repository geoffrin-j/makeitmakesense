import type { Topic } from "../../schema";
import { ar } from "../shared";

export const junctionDiode: Topic = {
  id: "junction-diode",
  title: "The junction diode: forward and reverse bias",
  summary: "Connect a diode one way and current flows freely; turn it round and almost nothing gets through. A one-way valve for electric current.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A silicon diode, a bulb and a 3 V battery are in series. The bulb lights. You reverse the diode."],
      question: {
        kind: "mcq",
        id: "junction-diode.reverse",
        question: "What happens to the bulb?",
        options: [
          {
            text: "It goes out: the diode conducts in one direction only",
            correct: true,
            feedback: "Yes. Reverse biased, the diode lets only a tiny current through.",
          },
          { text: "It stays the same", feedback: "A diode is not symmetric: it blocks current in one direction." },
          { text: "It gets brighter", feedback: "Reverse bias blocks current." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Forward bias",
      statement:
        "The p side is connected to the **positive** terminal and the n side to the negative. The applied voltage V opposes the barrier potential $V_0$, so the effective barrier falls to $V_0 - V$ and the depletion layer gets **narrower**. Majority carriers diffuse across in large numbers: a large current (milliamperes) flows once V exceeds the **threshold (cut-in) voltage**, about 0.7 V for Si and 0.2 V for Ge.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "junction-diode.below-threshold",
        question: "A silicon diode is forward biased with only 0.3 V. The current is:",
        options: [
          { text: "very small", correct: true, feedback: "Yes. Below the ~0.7 V threshold, the barrier still blocks most carriers. Above it, the current rises sharply." },
          { text: "large", feedback: "0.3 V is below silicon's threshold." },
          { text: "flowing backwards", feedback: "It's forward bias, just not enough to overcome the barrier." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Reverse bias",
      statement:
        "The p side is connected to the **negative** terminal. The applied voltage adds to the barrier ($V_0 + V$), the depletion layer **widens**, and diffusion almost stops. Only the drift of minority carriers remains: a tiny **reverse current** (microamperes) that hardly changes with voltage, until a large **breakdown voltage** is reached, when the current rises suddenly.",
    },
    {
      type: "chat",
      messages: [
        "The **V–I characteristic** shows both: in forward bias, almost no current below the threshold, then a steep rise; in reverse bias, a small, nearly constant current, until breakdown.",
        "Because the forward graph is curved, the diode's resistance changes with current. Near a working point we use the **dynamic resistance**: $r_d = \\frac{\\Delta V}{\\Delta I}$.",
      ],
    },
    {
      type: "trap",
      messages: ["In forward bias, increasing V from 0.7 V to 0.8 V raises the current from 10 mA to 30 mA."],
      question: {
        kind: "mcq",
        id: "junction-diode.rd",
        question: "What is the dynamic resistance in this range?",
        options: [
          { text: "5 Ω", correct: true, feedback: "Yes. r_d = 0.1 V/0.020 A = 5 Ω." },
          { text: "26.7 Ω", feedback: "That's V/I at one point (0.8/0.03). Use the changes: ΔV/ΔI." },
          { text: "70 Ω", feedback: "That's 0.7 V/10 mA. Use ΔV/ΔI." },
        ],
      },
    },
    {
      type: "visual",
      visual: "diode-iv",
      caption: "Change the bias. Watch the depletion layer and the current together.",
    },
    {
      type: "worked",
      problem: "A silicon diode (threshold 0.7 V, negligible resistance above it) is forward biased in series with a 100 Ω resistor and a 5.0 V battery. Find the current.",
      steps: [
        "Voltage across the resistor: $5.0 - 0.7$ $= 4.3$ V.",
        "$I = \\frac{4.3}{100}$ $= 0.043$ A.",
      ],
      answer: "43 mA. (Reversed, the current would be only a few microamperes.)",
    },
    {
      type: "explain-it",
      id: "junction-diode.explain",
      prompt: "Explain what happens to the depletion layer and the current in a p-n junction diode under forward bias and reverse bias.",
      modelAnswer:
        "In forward bias, the p side is connected to the positive terminal. The applied voltage opposes the barrier potential, so the depletion layer becomes narrower and the barrier lower. Majority carriers can then diffuse across the junction in large numbers, and once the voltage exceeds the threshold (about 0.7 V for silicon) a large current flows. In reverse bias, the p side is connected to the negative terminal. The applied voltage adds to the barrier, the depletion layer widens, and diffusion of majority carriers almost stops. Only a very small current due to minority carriers flows, nearly independent of voltage until breakdown.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "junction-diode.exam-width",
          question: "How does the width of the depletion layer change in forward bias?",
          modelAnswer: "It decreases.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "junction-diode.exam-ar-reverse",
          question:
            "**Assertion (A):** The reverse current of a diode is very small.\n**Reason (R):** In reverse bias, current is due only to minority carriers, which are few.",
          options: ar(0, [
            "Correct. Majority-carrier diffusion is blocked.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "junction-diode.exam-vi",
          question: "Describe the V–I characteristic of a p-n junction diode.",
          modelAnswer: "In forward bias, the current is very small until the threshold voltage (about 0.7 V for Si), after which it rises steeply (mA).\nIn reverse bias, a very small current (µA) flows, almost independent of voltage, until the breakdown voltage, where it increases suddenly.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "junction-diode.exam-ideal",
          question: "An ideal diode behaves like:",
          options: [
            { text: "a closed switch in forward bias and an open switch in reverse bias", correct: true, feedback: "Yes: zero resistance one way, infinite the other." },
            { text: "a resistor of fixed value", feedback: "Its resistance depends on the direction of bias." },
            { text: "an open switch in forward bias", feedback: "It conducts in forward bias." },
            { text: "a capacitor", feedback: "It's a one-way conductor." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Forward bias", meaning: "p side to + terminal: barrier lowered, depletion layer narrowed, large current above the threshold." },
        { term: "Reverse bias", meaning: "p side to − terminal: barrier raised, depletion layer widened, tiny minority-carrier current." },
        { term: "Threshold (cut-in) voltage", meaning: "The forward voltage above which current rises sharply: about 0.7 V (Si), 0.2 V (Ge)." },
      ],
      formulas: [{ tex: "r_d = \\frac{\\Delta V}{\\Delta I}", note: "Dynamic resistance from the V–I curve." }],
      points: [
        "Forward current: mA; reverse current: µA, nearly constant until breakdown.",
        "Barrier: V₀ − V forward, V₀ + V reverse.",
        "A diode conducts in one direction only: used in rectifiers.",
      ],
      mistakes: ["Don't compute dynamic resistance as V/I: use the change ΔV/ΔI."],
      examTips: ["Draw both forward and reverse parts of the V–I curve, with different current scales."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "junction-diode.p-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In forward bias, the depletion layer of a p-n junction",
      "options": [
        {
          "text": "is unchanged",
          "feedback": "Bias changes its width."
        },
        {
          "text": "disappears permanently",
          "feedback": "It narrows while the bias is on."
        },
        {
          "text": "becomes narrower",
          "correct": true,
          "feedback": "The applied voltage opposes the barrier."
        },
        {
          "text": "becomes wider",
          "feedback": "That's reverse bias."
        }
      ]
    },
    {
      "id": "junction-diode.p-bias-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are forward bias and reverse bias of a p-n junction diode?",
      "modelAnswer": "In forward bias the p side is connected to the positive terminal and the n side to the negative terminal of the supply.\nIn reverse bias the p side is connected to the negative terminal and the n side to the positive terminal."
    },
    {
      "id": "junction-diode.p-current",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A silicon diode (threshold 0.7 V) is forward biased in series with a 100 Ω resistor and a 5.0 V battery. Find the current. What would it be if the diode were reversed?",
      "modelAnswer": "In forward bias the voltage across the resistor is 5.0 − 0.7 = 4.3 V.\nSo the current is 4.3/100 = 0.043 A, or 43 mA.\nWith the diode reversed, only a tiny reverse current of a few microamperes would flow."
    },
    {
      "id": "junction-diode.p-case-bulb",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student connects a silicon diode, a small bulb and a 3 V cell in series. The bulb glows. She then reverses the cell.",
      "parts": [
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-bulb-1",
          "question": "Initially the diode is",
          "options": [
            {
              "text": "not conducting",
              "feedback": "The bulb glows."
            },
            {
              "text": "forward biased",
              "correct": true,
              "feedback": "Current flows, so the bulb glows."
            },
            {
              "text": "broken down",
              "feedback": "3 V is far below breakdown."
            },
            {
              "text": "reverse biased",
              "feedback": "Then the bulb wouldn't glow."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-bulb-2",
          "question": "After reversing the cell, the bulb",
          "options": [
            {
              "text": "glows brighter",
              "feedback": "Reverse bias blocks it."
            },
            {
              "text": "glows the same",
              "feedback": "The diode now blocks current."
            },
            {
              "text": "goes out",
              "correct": true,
              "feedback": "Reverse bias blocks current."
            },
            {
              "text": "flickers at 50 Hz",
              "feedback": "The cell gives DC."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-bulb-3",
          "question": "The tiny current in reverse bias is due to",
          "options": [
            {
              "text": "the bulb filament",
              "feedback": "It comes from the diode."
            },
            {
              "text": "minority carriers",
              "correct": true,
              "feedback": "Drift across the junction."
            },
            {
              "text": "the cell's internal resistance",
              "feedback": "It's minority carriers."
            },
            {
              "text": "majority carriers",
              "feedback": "Their diffusion is blocked."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-bulb-4",
          "question": "The forward voltage across a conducting silicon diode is about",
          "options": [
            {
              "text": "0.2 V",
              "feedback": "That's germanium."
            },
            {
              "text": "0.7 V",
              "correct": true,
              "feedback": "The threshold."
            },
            {
              "text": "0 V",
              "feedback": "About 0.7 V."
            },
            {
              "text": "3 V",
              "feedback": "Most of the voltage is across the bulb."
            }
          ]
        }
      ]
    },
    {
      "id": "junction-diode.p-diode-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the working of a p-n junction diode in forward and reverse bias, and describe its V–I characteristic.",
      "modelAnswer": "In forward bias (p to +), the applied voltage opposes the barrier potential, so the depletion layer narrows and majority carriers diffuse across.\nAbove the threshold voltage (about 0.7 V for Si) the forward current rises steeply, reaching milliamperes.\nIn reverse bias (p to −), the applied voltage adds to the barrier, the depletion layer widens and diffusion stops.\nOnly a tiny reverse current (microamperes) of minority carriers flows, nearly independent of voltage.\nAt a large reverse voltage (breakdown) the reverse current suddenly increases."
    },
    {
      "id": "junction-diode.p-rd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When the forward voltage on a diode rises from 0.70 V to 0.75 V, the current rises from 10 mA to 20 mA. The dynamic resistance is",
      "options": [
        {
          "text": "37.5 Ω",
          "feedback": "That's V/I at one point."
        },
        {
          "text": "70 Ω",
          "feedback": "Use the changes."
        },
        {
          "text": "5 Ω",
          "correct": true,
          "feedback": "0.05 V/0.01 A."
        },
        {
          "text": "0.2 Ω",
          "feedback": "ΔV/ΔI = 0.05/0.01."
        }
      ]
    },
    {
      "id": "junction-diode.p-ar-threshold",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A silicon diode conducts appreciably in forward bias only above about 0.7 V.\n**Reason (R):** The threshold voltage of silicon is lower than that of germanium.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: silicon's threshold (0.7 V) is higher than germanium's (0.2–0.3 V)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "junction-diode.p-rd-define",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is the dynamic resistance of a diode? Why does it vary? Find it if the current rises from 20 mA to 60 mA when the voltage rises from 0.7 V to 0.9 V.",
      "modelAnswer": "The dynamic resistance is the ratio of a small change in voltage to the resulting small change in current: r_d = ΔV/ΔI.\nIt varies because the forward V–I characteristic is curved, not a straight line.\nHere r_d = (0.9 − 0.7)/(0.060 − 0.020) = 0.2/0.04 = 5 Ω."
    },
    {
      "id": "junction-diode.p-case-iv",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student measures a silicon diode's characteristic: forward 0.5 V → 0.1 mA; 0.7 V → 10 mA; 0.8 V → 30 mA. Reverse: −5 V → 1 μA; −20 V → 1 μA. The figure plots the forward readings.",
      "parts": [
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-iv-1",
          "question": "The threshold voltage is about",
          "options": [
            {
              "text": "5 V",
              "feedback": "That's a reverse value."
            },
            {
              "text": "0.8 V",
              "feedback": "It's already conducting well before this."
            },
            {
              "text": "0.5 V",
              "feedback": "The current is still tiny at 0.5 V."
            },
            {
              "text": "0.7 V",
              "correct": true,
              "feedback": "The current rises steeply from there."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-iv-2",
          "question": "The dynamic resistance between 0.7 V and 0.8 V is",
          "options": [
            {
              "text": "0.005 Ω",
              "feedback": "Convert mA to A: 0.1/0.02."
            },
            {
              "text": "27 Ω",
              "feedback": "That's V/I at 0.8 V."
            },
            {
              "text": "70 Ω",
              "feedback": "Use ΔV/ΔI."
            },
            {
              "text": "5 Ω",
              "correct": true,
              "feedback": "0.1 V/20 mA."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-iv-3",
          "question": "The reverse current stays near 1 μA from −5 V to −20 V because",
          "options": [
            {
              "text": "the diode is forward biased",
              "feedback": "It's reverse biased."
            },
            {
              "text": "the meter is faulty",
              "feedback": "This is normal behaviour."
            },
            {
              "text": "the diode has broken down",
              "feedback": "Breakdown gives a sudden rise."
            },
            {
              "text": "it depends on the few minority carriers, not on the voltage",
              "correct": true,
              "feedback": "It saturates."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-iv-4",
          "question": "At a very large reverse voltage the current would",
          "options": [
            {
              "text": "reverse direction",
              "feedback": "It increases in magnitude."
            },
            {
              "text": "fall to zero",
              "feedback": "It rises sharply."
            },
            {
              "text": "stay 1 μA forever",
              "feedback": "Breakdown eventually occurs."
            },
            {
              "text": "suddenly increase (breakdown)",
              "correct": true,
              "feedback": "Breakdown voltage."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of forward current (mA) against forward voltage (V) for the diode: almost zero up to about 0.6 V, 10 mA at 0.7 V and 30 mA at 0.8 V, rising steeply.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V (V)",
              "max": 0.9,
              "ticks": [
                0,
                0.2,
                0.4,
                0.6,
                0.8
              ]
            },
            "y": {
              "label": "I (mA)",
              "max": 32,
              "ticks": [
                0,
                10,
                20,
                30
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    0.4,
                    0.02
                  ],
                  [
                    0.5,
                    0.1
                  ],
                  [
                    0.6,
                    1
                  ],
                  [
                    0.65,
                    4
                  ],
                  [
                    0.7,
                    10
                  ],
                  [
                    0.75,
                    19
                  ],
                  [
                    0.8,
                    30
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.5,
                  0.1
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  0.6,
                  1
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  0.7,
                  10
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  0.8,
                  30
                ],
                "text": "",
                "dot": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "junction-diode.p-diode-calc-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain why a forward-biased diode conducts while a reverse-biased one does not. A silicon diode (threshold 0.7 V) is connected in series with a 1.0 kΩ resistor and a 12 V supply: find the current in forward bias, and estimate the current in reverse bias.",
      "modelAnswer": "In forward bias the applied voltage opposes the barrier potential, narrowing the depletion layer so majority carriers diffuse across in large numbers.\nIn reverse bias the applied voltage adds to the barrier, widening the depletion layer, so diffusion stops and only a tiny minority-carrier current flows.\nIn forward bias the voltage across the resistor is 12 − 0.7 = 11.3 V.\nSo the current is 11.3/1000 ≈ 0.0113 A, about 11 mA.\nIn reverse bias the current is only the small reverse current, of the order of microamperes."
    },
    {
      "id": "junction-diode.p-ge-current",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A germanium diode (threshold 0.3 V) is forward biased in series with 200 Ω and a 6 V source. The current is about",
      "options": [
        {
          "text": "1.5 mA",
          "feedback": "Check: 5.7/200."
        },
        {
          "text": "30 mA",
          "feedback": "Subtract the 0.3 V across the diode."
        },
        {
          "text": "26.5 mA",
          "feedback": "That uses 0.7 V (silicon)."
        },
        {
          "text": "28.5 mA",
          "correct": true,
          "feedback": "(6 − 0.3)/200."
        }
      ]
    },
    {
      "id": "junction-diode.p-ar-breakdown",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Breakdown happens in a diode in forward bias.\n**Reason (R):** The forward current of a diode is due to minority carriers.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: breakdown is a reverse-bias effect."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: breakdown is in reverse bias, and forward current is due to majority carriers."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "junction-diode.p-ideal",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How does an ideal diode differ from a real silicon diode in forward and reverse bias?",
      "modelAnswer": "An ideal diode has zero resistance (no voltage drop) in forward bias and infinite resistance (no current) in reverse bias.\nA real silicon diode needs about 0.7 V before it conducts well, and passes a small reverse current of microamperes (and breaks down at large reverse voltage)."
    },
    {
      "id": "junction-diode.p-series-cell",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 3 V cell, a silicon diode (0.7 V threshold) and a resistor R are in series. What value of R limits the forward current to 20 mA? What would happen without R?",
      "modelAnswer": "The resistor must take the rest of the voltage: 3 − 0.7 = 2.3 V.\nSo R = 2.3/0.020 = 115 Ω.\nWithout R, the current would be limited only by the diode's small dynamic resistance and the cell, so it could become very large and damage the diode."
    },
    {
      "id": "junction-diode.p-case-circuit",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Two silicon diodes D₁ and D₂ (threshold 0.7 V each, ideal otherwise) are connected in parallel but facing opposite directions, in series with a 1 kΩ resistor and a 5 V battery.",
      "parts": [
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-circuit-1",
          "question": "How many diodes conduct at a time?",
          "options": [
            {
              "text": "Neither",
              "feedback": "One is forward biased."
            },
            {
              "text": "Both",
              "feedback": "They face opposite ways."
            },
            {
              "text": "One: whichever is forward biased",
              "correct": true,
              "feedback": "The other is reverse biased."
            },
            {
              "text": "Both, alternately at 50 Hz",
              "feedback": "With a battery, the same one conducts all the time."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-circuit-2",
          "question": "The current in the resistor is about",
          "options": [
            {
              "text": "0",
              "feedback": "One diode conducts."
            },
            {
              "text": "5 mA",
              "feedback": "Subtract the diode drop."
            },
            {
              "text": "8.6 mA",
              "feedback": "Only one diode conducts; the 0.7 V is subtracted once."
            },
            {
              "text": "4.3 mA",
              "correct": true,
              "feedback": "(5 − 0.7)/1000."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-circuit-3",
          "question": "If the battery is reversed, the current is",
          "options": [
            {
              "text": "doubled",
              "feedback": "Same magnitude."
            },
            {
              "text": "a few microamperes",
              "feedback": "One diode is always forward biased."
            },
            {
              "text": "still about 4.3 mA, through the other diode",
              "correct": true,
              "feedback": "The circuit conducts both ways."
            },
            {
              "text": "zero",
              "feedback": "The other diode now conducts."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "junction-diode.p-case-circuit-4",
          "question": "This arrangement, used with AC, would",
          "options": [
            {
              "text": "act as a half-wave rectifier",
              "feedback": "Both halves pass."
            },
            {
              "text": "block all current",
              "feedback": "Both halves pass."
            },
            {
              "text": "act as a full-wave rectifier",
              "feedback": "The current alternates in the resistor."
            },
            {
              "text": "let current through in both half cycles (not rectify)",
              "correct": true,
              "feedback": "Each diode takes one half."
            }
          ]
        }
      ]
    },
    {
      "id": "junction-diode.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Draw (describe) the V–I characteristic of a silicon diode and explain each part in terms of the depletion layer and carriers. Define and calculate the dynamic resistance if the current changes from 10 mA to 30 mA as the voltage changes from 0.7 V to 0.8 V.",
      "modelAnswer": "In forward bias below about 0.7 V, the barrier is only partly reduced, so very little current flows.\nAbove the threshold the depletion layer is narrow and majority carriers diffuse freely, so the current rises steeply.\nIn reverse bias the depletion layer widens and only a tiny, nearly constant minority-carrier current (µA) flows, until breakdown, where the current suddenly increases.\nThe dynamic resistance is r_d = ΔV/ΔI, the ratio of a small change in voltage to the change in current, since the curve is not linear.\nHere r_d = (0.8 − 0.7)/(0.030 − 0.010) = 0.1/0.02 = 5 Ω."
    },
  ],
  // practice-bank:end
};
