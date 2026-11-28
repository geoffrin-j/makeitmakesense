import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acResistor: Topic = {
  id: "ac-resistor",
  title: "AC through a resistor: rms values",
  summary: "Mains voltage in India is '230 V', yet it swings between about +325 V and −325 V fifty times a second. The 230 is an rms value: the steady voltage that would heat a resistor equally.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["An alternating current flows through a heater. Over one full cycle, the current is positive half the time and negative half the time."],
      question: {
        kind: "mcq",
        id: "ac-resistor.average",
        question: "The average current over a cycle is zero. Does the heater still heat up?",
        options: [
          {
            text: "Yes: heating depends on i², which is never negative",
            correct: true,
            feedback: "Yes. The power i²R is positive for both directions of current.",
          },
          { text: "No: zero average current means no heating", feedback: "Current in either direction heats a resistor." },
          { text: "Only during the positive half-cycles", feedback: "Both halves heat it equally." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Current through a resistor",
      steps: [
        "A source gives $v = v_m\\sin\\omega t$ across a resistor R. By Kirchhoff's loop rule, $v_m\\sin\\omega t = iR$.",
        "So $i = \\frac{v_m}{R}\\sin\\omega t = i_m\\sin\\omega t$, with $i_m = \\frac{v_m}{R}$.",
        "Voltage and current rise and fall together: they are **in phase**. Ohm's law holds at every instant.",
      ],
      result: "i = i_m\\sin\\omega t,\\quad i_m = \\frac{v_m}{R}",
    },
    {
      type: "derivation",
      title: "Average power and rms current",
      steps: [
        "Instantaneous power: $p = i^2R = i_m^2R\\sin^2\\omega t$.",
        "Over a cycle, the average of $\\sin^2\\omega t$ is ½ (since $\\sin^2\\omega t = \\frac12(1 - \\cos 2\\omega t)$ and cos averages to zero). So $\\bar p = \\frac12 i_m^2R$.",
        "Define the rms (root mean square) current I so that $\\bar p = I^2R$, like DC. Then $I = \\frac{i_m}{\\sqrt2} \\approx 0.707\\,i_m$.",
        "Similarly $V = \\frac{v_m}{\\sqrt2}$, and $\\bar p = VI = I^2R = \\frac{V^2}{R}$.",
      ],
      result: "I = \\frac{i_m}{\\sqrt2},\\quad V = \\frac{v_m}{\\sqrt2}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ac-resistor.peak",
        question: "The mains supply is 230 V rms. What is its peak voltage?",
        options: [
          { text: "About 325 V", correct: true, feedback: "Yes. v_m = √2 × 230." },
          { text: "230 V", feedback: "230 V is the rms value." },
          { text: "About 163 V", feedback: "The peak is larger than the rms value." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An AC ammeter in a circuit reads 2 A."],
      question: {
        kind: "mcq",
        id: "ac-resistor.meter",
        question: "What does that 2 A mean?",
        options: [
          {
            text: "The rms current: it heats a resistor as much as a steady 2 A would",
            correct: true,
            feedback: "Yes. AC meters and ratings give rms values unless stated otherwise.",
          },
          { text: "The peak current", feedback: "The peak is about 2.8 A." },
          { text: "The average current", feedback: "The average over a cycle is zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 100 W bulb is connected to a 220 V rms, 50 Hz supply. Find the rms current, the bulb's resistance, and the peak current.",
      steps: [
        "$I = \\frac{P}{V} = \\frac{100}{220}$ $\\approx 0.45$ A.",
        "$R = \\frac{V^2}{P} = \\frac{220^2}{100}$ $= 484$ Ω.",
        "$i_m = \\sqrt2\\,I$ $\\approx 0.64$ A.",
      ],
      answer: "0.45 A rms; 484 Ω; 0.64 A peak.",
    },
    {
      type: "explain-it",
      id: "ac-resistor.explain",
      prompt: "Show that the average power dissipated in a resistor carrying an alternating current is ½i_m²R, and define the rms value of current.",
      modelAnswer:
        "With v = v_m sin ωt across a resistor R, the current is i = i_m sin ωt, in phase with the voltage, where i_m = v_m/R. The instantaneous power is p = i²R = i_m²R sin²ωt. Since sin²ωt = ½(1 − cos 2ωt) and the average of cos 2ωt over a cycle is zero, the average power is ½i_m²R. The rms current I is the steady current that would give the same average power in the resistor: I²R = ½i_m²R, so I = i_m/√2. Similarly, V = v_m/√2, and the average power is VI = I²R.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ac-resistor.exam-rms",
          question: "Define the rms value of an alternating current.",
          modelAnswer: "The steady (DC) current that would produce the same average heating in a resistor; I = i_m/√2.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ac-resistor.exam-ar-phase",
          question:
            "**Assertion (A):** In a purely resistive AC circuit, the current and voltage reach their maximum values at the same instant.\n**Reason (R):** For a resistor, i = v/R at every instant.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ac-resistor.exam-num",
          question: "A 40 Ω resistor is connected to a supply of peak voltage 200 V. Find the rms current and the average power.",
          modelAnswer: "V = 200/√2 ≈ 141 V, so I = V/R ≈ 3.5 A.\nThe average power is V²/R = 141²/40 ≈ 500 W (or ½v_m²/R = 500 W).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ac-resistor.exam-half",
          question: "The average value of i = i_m sin ωt over one positive half-cycle is 2i_m/π. Compared with the rms value, it is:",
          options: [
            { text: "smaller (0.637 i_m against 0.707 i_m)", correct: true, feedback: "Yes. The rms value weights the large values more." },
            { text: "larger", feedback: "0.637 < 0.707." },
            { text: "equal", feedback: "They differ." },
            { text: "zero", feedback: "Over a half-cycle it isn't zero." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "i = i_m\\sin\\omega t,\\ i_m = \\frac{v_m}{R}", note: "In phase with v." },
        { tex: "I = \\frac{i_m}{\\sqrt2},\\ V = \\frac{v_m}{\\sqrt2}", note: "rms values." },
        { tex: "\\bar p = VI = I^2R = \\frac{V^2}{R}", note: "Average power in a resistor." },
      ],
      points: [
        "Average current over a cycle is zero, but average power isn't.",
        "Meters and ratings give rms values: 230 V mains has a peak of about 325 V.",
      ],
      mistakes: ["Don't use peak values in P = VI without the ½."],
      examTips: ["Peak = √2 × rms ≈ 1.414 × rms."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-resistor.p-rms",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The figure shows an AC voltage. An AC voltage has a peak value of 311 V. Its rms value is about",
      "options": [
        {
          "text": "220 V",
          "correct": true,
          "feedback": "311/√2."
        },
        {
          "text": "440 V",
          "feedback": "Divide by √2, don't multiply."
        },
        {
          "text": "311 V",
          "feedback": "That's the peak."
        },
        {
          "text": "155 V",
          "feedback": "Divide by √2, not 2."
        }
      ],
      "figure": {
        "alt": "Graph of voltage (V) against time (ms): a sine wave between +311 V and −311 V, repeating every 20 ms, drawn from 0 to 40 ms.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 40,
              "ticks": [
                0,
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "V (V)",
              "max": 350,
              "ticks": [
                -311,
                0,
                311
              ],
              "min": -350
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.5,
                    48.651
                  ],
                  [
                    1.0,
                    96.104
                  ],
                  [
                    1.5,
                    141.191
                  ],
                  [
                    2.0,
                    182.801
                  ],
                  [
                    2.5,
                    219.91
                  ],
                  [
                    3.0,
                    251.604
                  ],
                  [
                    3.5,
                    277.103
                  ],
                  [
                    4.0,
                    295.779
                  ],
                  [
                    4.5,
                    307.171
                  ],
                  [
                    5.0,
                    311.0
                  ],
                  [
                    5.5,
                    307.171
                  ],
                  [
                    6.0,
                    295.779
                  ],
                  [
                    6.5,
                    277.103
                  ],
                  [
                    7.0,
                    251.604
                  ],
                  [
                    7.5,
                    219.91
                  ],
                  [
                    8.0,
                    182.801
                  ],
                  [
                    8.5,
                    141.191
                  ],
                  [
                    9.0,
                    96.104
                  ],
                  [
                    9.5,
                    48.651
                  ],
                  [
                    10.0,
                    0.0
                  ],
                  [
                    10.5,
                    -48.651
                  ],
                  [
                    11.0,
                    -96.104
                  ],
                  [
                    11.5,
                    -141.191
                  ],
                  [
                    12.0,
                    -182.801
                  ],
                  [
                    12.5,
                    -219.91
                  ],
                  [
                    13.0,
                    -251.604
                  ],
                  [
                    13.5,
                    -277.103
                  ],
                  [
                    14.0,
                    -295.779
                  ],
                  [
                    14.5,
                    -307.171
                  ],
                  [
                    15.0,
                    -311.0
                  ],
                  [
                    15.5,
                    -307.171
                  ],
                  [
                    16.0,
                    -295.779
                  ],
                  [
                    16.5,
                    -277.103
                  ],
                  [
                    17.0,
                    -251.604
                  ],
                  [
                    17.5,
                    -219.91
                  ],
                  [
                    18.0,
                    -182.801
                  ],
                  [
                    18.5,
                    -141.191
                  ],
                  [
                    19.0,
                    -96.104
                  ],
                  [
                    19.5,
                    -48.651
                  ],
                  [
                    20.0,
                    -0.0
                  ],
                  [
                    20.5,
                    48.651
                  ],
                  [
                    21.0,
                    96.104
                  ],
                  [
                    21.5,
                    141.191
                  ],
                  [
                    22.0,
                    182.801
                  ],
                  [
                    22.5,
                    219.91
                  ],
                  [
                    23.0,
                    251.604
                  ],
                  [
                    23.5,
                    277.103
                  ],
                  [
                    24.0,
                    295.779
                  ],
                  [
                    24.5,
                    307.171
                  ],
                  [
                    25.0,
                    311.0
                  ],
                  [
                    25.5,
                    307.171
                  ],
                  [
                    26.0,
                    295.779
                  ],
                  [
                    26.5,
                    277.103
                  ],
                  [
                    27.0,
                    251.604
                  ],
                  [
                    27.5,
                    219.91
                  ],
                  [
                    28.0,
                    182.801
                  ],
                  [
                    28.5,
                    141.191
                  ],
                  [
                    29.0,
                    96.104
                  ],
                  [
                    29.5,
                    48.651
                  ],
                  [
                    30.0,
                    0.0
                  ],
                  [
                    30.5,
                    -48.651
                  ],
                  [
                    31.0,
                    -96.104
                  ],
                  [
                    31.5,
                    -141.191
                  ],
                  [
                    32.0,
                    -182.801
                  ],
                  [
                    32.5,
                    -219.91
                  ],
                  [
                    33.0,
                    -251.604
                  ],
                  [
                    33.5,
                    -277.103
                  ],
                  [
                    34.0,
                    -295.779
                  ],
                  [
                    34.5,
                    -307.171
                  ],
                  [
                    35.0,
                    -311.0
                  ],
                  [
                    35.5,
                    -307.171
                  ],
                  [
                    36.0,
                    -295.779
                  ],
                  [
                    36.5,
                    -277.103
                  ],
                  [
                    37.0,
                    -251.604
                  ],
                  [
                    37.5,
                    -219.91
                  ],
                  [
                    38.0,
                    -182.801
                  ],
                  [
                    38.5,
                    -141.191
                  ],
                  [
                    39.0,
                    -96.104
                  ],
                  [
                    39.5,
                    -48.651
                  ],
                  [
                    40.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ac-resistor.p-power-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An alternating current of peak value 5 A flows through a 10 Ω resistor. Find the rms current and the average power.",
      "modelAnswer": "The rms current is I = i_m/√2 = 5/√2 ≈ 3.54 A.\nThe average power is I²R = (5²/2) × 10 = 125 W."
    },
    {
      "id": "ac-resistor.p-mains-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Indian household mains supply is 230 V rms at 50 Hz. A 1150 W heater is plugged in.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-resistor.p-mains-e-1",
          "question": "The peak voltage of the supply is about",
          "options": [
            {
              "text": "230 V",
              "feedback": "That's the rms value."
            },
            {
              "text": "163 V",
              "feedback": "Multiply by √2."
            },
            {
              "text": "325 V",
              "correct": true,
              "feedback": "√2 × 230."
            },
            {
              "text": "460 V",
              "feedback": "Multiply by √2, not 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-resistor.p-mains-e-2",
          "question": "The rms current in the heater is",
          "options": [
            {
              "text": "3.5 A",
              "feedback": "I = P/V."
            },
            {
              "text": "7.1 A",
              "feedback": "That's the peak current."
            },
            {
              "text": "5 A",
              "correct": true,
              "feedback": "P/V = 1150/230."
            },
            {
              "text": "0.2 A",
              "feedback": "Divide P by V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-resistor.p-mains-e-3",
          "question": "The resistance of the heater is",
          "options": [
            {
              "text": "46 Ω",
              "correct": true,
              "feedback": "V/I = 230/5."
            },
            {
              "text": "5 Ω",
              "feedback": "R = V/I."
            },
            {
              "text": "1150 Ω",
              "feedback": "R = V²/P = 46 Ω."
            },
            {
              "text": "230 Ω",
              "feedback": "Divide V by I."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-resistor.p-mains-e-4",
          "question": "The time for one complete cycle of the supply is",
          "options": [
            {
              "text": "10 ms",
              "feedback": "That's half a cycle."
            },
            {
              "text": "20 ms",
              "correct": true,
              "feedback": "1/50 s."
            },
            {
              "text": "2 ms",
              "feedback": "1/50 s = 20 ms."
            },
            {
              "text": "50 ms",
              "feedback": "T = 1/ν."
            }
          ]
        }
      ]
    },
    {
      "id": "ac-resistor.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "An AC voltage v = v_m sin ωt is applied to a resistor R. Find the current and show that it is in phase with the voltage. Derive the average power and hence define the rms current.",
      "modelAnswer": "By the loop rule, v_m sin ωt = iR, so i = (v_m/R) sin ωt = i_m sin ωt.\nThe current and voltage both vary as sin ωt, so they are in phase, reaching their peaks together.\nThe instantaneous power is p = i²R = i_m²R sin²ωt, and since sin²ωt = ½(1 − cos 2ωt), its average over a cycle is ½i_m²R.\nThe rms current I is the steady current giving the same average power: I²R = ½i_m²R, so I = i_m/√2.\nSimilarly V = v_m/√2, and the average power is VI = I²R = V²/R."
    },
    {
      "id": "ac-resistor.p-square",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The figure shows the current. A current is 2 A for the first half of each cycle and zero for the second half. Its rms value is",
      "options": [
        {
          "text": "1 A",
          "feedback": "That's the average; rms uses i²."
        },
        {
          "text": "2 A",
          "feedback": "It's zero half the time."
        },
        {
          "text": "√2 A ≈ 1.41 A",
          "correct": true,
          "feedback": "Mean of i² = 2, so rms = √2."
        },
        {
          "text": "0.71 A",
          "feedback": "Mean of i² is 4/2 = 2."
        }
      ],
      "figure": {
        "alt": "Graph of current (A) against time (ms): 2 A from 0 to 10 ms, zero from 10 to 20 ms, then the same again from 20 to 40 ms.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 40,
              "ticks": [
                0,
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "i (A)",
              "max": 2.5,
              "ticks": [
                0,
                1,
                2
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    2
                  ],
                  [
                    10,
                    2
                  ],
                  [
                    10,
                    0
                  ],
                  [
                    20,
                    0
                  ],
                  [
                    20,
                    2
                  ],
                  [
                    30,
                    2
                  ],
                  [
                    30,
                    0
                  ],
                  [
                    40,
                    0
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ac-resistor.p-instant-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A voltage is v = 200 sin(314t + π/6) volts. Find its rms value, and the first time after t = 0 at which it reaches its peak.",
      "modelAnswer": "The rms value is 200/√2 ≈ 141 V.\nIt peaks when 314t + π/6 = π/2, so t = (π/3)/314 ≈ 3.3 × 10⁻³ s."
    },
  ],
  // practice-bank:end
};
