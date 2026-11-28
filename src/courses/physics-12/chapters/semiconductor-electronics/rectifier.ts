import type { Topic } from "../../schema";
import { ar } from "../shared";

export const rectifier: Topic = {
  id: "rectifier",
  title: "The diode as a rectifier",
  summary: "Your phone charger turns the mains' back-and-forth AC into the steady one-way DC a battery needs. Diodes do the turning.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Mains electricity in India is AC at 50 Hz: the current reverses direction 100 times a second. A phone battery needs current in one direction only."],
      question: {
        kind: "mcq",
        id: "rectifier.charger",
        question: "Which part of a diode's behaviour makes it useful here?",
        options: [
          {
            text: "It lets current through only when forward biased",
            correct: true,
            feedback: "Yes. In an AC circuit it conducts in alternate half cycles only, so the output current flows one way: rectification.",
          },
          { text: "It stores charge", feedback: "That's a capacitor. A diode is a one-way conductor." },
          { text: "It changes the frequency", feedback: "It passes current one way only; the frequency of the pulses depends on the circuit." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Rectifier",
      statement: "A circuit that converts alternating voltage (AC) into a voltage of one direction (DC), using diodes. A transformer usually first steps the mains voltage down.",
    },
    {
      type: "chat",
      messages: [
        "**Half-wave rectifier:** one diode in series with the load resistor. In each positive half cycle the diode is forward biased and current flows; in each negative half cycle it is reverse biased and (almost) no current flows. The output is a series of positive pulses with gaps.",
        "**Full-wave rectifier:** a transformer with a **centre-tapped** secondary and two diodes. In one half cycle diode D₁ is forward biased; in the next, D₂. Both send current through the load in the same direction, so every half cycle is used.",
      ],
    },
    {
      type: "visual",
      visual: "rectifier",
      caption: "Compare half-wave and full-wave output, then add a capacitor filter.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "rectifier.frequency",
        question: "With 50 Hz AC input, what is the frequency of the output pulses from a full-wave rectifier?",
        options: [
          { text: "100 Hz", correct: true, feedback: "Yes. Two pulses per input cycle. A half-wave rectifier gives 50 Hz." },
          { text: "50 Hz", feedback: "That's half-wave. Full-wave uses both halves: twice as many pulses." },
          { text: "25 Hz", feedback: "Full-wave doubles the pulse frequency." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Capacitor filter",
      statement:
        "The rectified output is one-directional but pulsating. A large capacitor across the load **charges** to the peak voltage as the voltage rises, and **discharges slowly** through the load as it falls, keeping the output nearly steady with only a small **ripple**. A larger capacitor (or larger load resistance, larger time constant RC) gives a smoother output.",
    },
    {
      type: "trap",
      messages: ["One diode in a centre-tap full-wave rectifier burns out and stops conducting entirely (open circuit)."],
      question: {
        kind: "mcq",
        id: "rectifier.one-diode",
        question: "What does the output become?",
        options: [
          {
            text: "A half-wave rectified output, using the remaining diode",
            correct: true,
            feedback: "Yes. Only alternate half cycles get through, so the output pulses at 50 Hz with gaps.",
          },
          { text: "Zero", feedback: "The other diode still conducts in its half cycles." },
          { text: "Pure AC", feedback: "The working diode still blocks one direction." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A transformer gives 9.0 V rms at 50 Hz to a full-wave rectifier. Ignoring the small voltage across the diodes, find the peak output voltage and the frequency of the output pulses. What would the frequency be with a half-wave rectifier?",
      steps: [
        "Peak input $= \\sqrt2 \\times V_{rms}$ $= 1.414 \\times 9.0$ $\\approx 12.7$ V; each pulse reaches this.",
        "Full wave: both halves of each cycle give a pulse, so there are 2 × 50 = 100 pulses a second: 100 Hz.",
        "Half wave: only one half of each cycle passes: 50 Hz, with gaps between pulses.",
      ],
      answer: "About 12.7 V peak; 100 Hz (full wave), 50 Hz (half wave).",
    },
    {
      type: "explain-it",
      id: "rectifier.explain-full",
      prompt: "Explain with a circuit description how a centre-tap full-wave rectifier works.",
      modelAnswer:
        "The AC input is applied to the primary of a transformer whose secondary has a centre tap. The two ends of the secondary are connected through diodes D₁ and D₂ to one end of the load resistor; the other end of the load goes to the centre tap. In one half cycle, one end of the secondary is positive, so D₁ is forward biased and conducts while D₂ is reverse biased; current flows through the load. In the next half cycle, the other end is positive, so D₂ conducts and D₁ is off, and the current flows through the load in the same direction. So both halves of each cycle give output, which pulses at twice the input frequency.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "rectifier.exam-define",
          question: "What is rectification?",
          modelAnswer: "The conversion of alternating current (voltage) into direct (one-directional) current.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "rectifier.exam-ar-efficient",
          question:
            "**Assertion (A):** A full-wave rectifier makes better use of the AC input than a half-wave rectifier.\n**Reason (R):** In a full-wave rectifier, both half cycles of the input give current through the load.",
          options: ar(0, [
            "Correct. Half-wave wastes alternate half cycles.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "rectifier.exam-half",
          question: "Draw (describe) the circuit of a half-wave rectifier and explain its output.",
          modelAnswer:
            "The AC voltage (from a transformer secondary) is connected across a diode in series with a load resistor.\nIn each positive half cycle the diode is forward biased, conducts, and a voltage appears across the load; in each negative half cycle it is reverse biased and no current flows.\nThe output is a series of positive half-cycle pulses at the input frequency, with gaps between them.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "rectifier.exam-filter",
          question: "To reduce the ripple in a filtered rectifier output, you should:",
          options: [
            { text: "use a larger capacitor", correct: true, feedback: "Yes. It discharges more slowly between peaks." },
            { text: "use a smaller capacitor", feedback: "That discharges faster: more ripple." },
            { text: "remove the capacitor", feedback: "Then the output pulsates fully." },
            { text: "lower the load resistance", feedback: "That speeds up discharge: more ripple." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rectifier", meaning: "A circuit that converts AC into DC using diodes." },
        { term: "Ripple", meaning: "The small residual variation in the output voltage of a filtered rectifier." },
      ],
      points: [
        "Half-wave: one diode; output in alternate half cycles; pulse frequency = input frequency (50 Hz).",
        "Full-wave (centre-tap): two diodes conduct in alternate half cycles; same-direction current; pulse frequency = 2 × input (100 Hz).",
        "Capacitor filter: charges to the peak, discharges slowly through the load; larger RC, smaller ripple.",
      ],
      mistakes: ["Don't say a rectifier produces perfectly steady DC without a filter."],
      examTips: ["Draw input and output waveforms one above the other with the same time axis."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "rectifier.p-half-freq",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The figure shows the output of a half-wave rectifier. The frequency of the output pulses is",
      "options": [
        {
          "text": "0 Hz",
          "feedback": "The output pulsates."
        },
        {
          "text": "25 Hz",
          "feedback": "One pulse per input cycle."
        },
        {
          "text": "100 Hz",
          "feedback": "That's full-wave."
        },
        {
          "text": "50 Hz",
          "correct": true,
          "feedback": "One pulse per cycle."
        }
      ],
      "figure": {
        "alt": "Graph of output voltage against time (ms) from 0 to 60 ms: a positive half-wave pulse from 0 to 10 ms, zero from 10 to 20 ms, and the same pattern repeating every 20 ms.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 60,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50,
                60
              ]
            },
            "y": {
              "label": "V",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0
                  ],
                  [
                    0.5,
                    0.156
                  ],
                  [
                    1.0,
                    0.309
                  ],
                  [
                    1.5,
                    0.454
                  ],
                  [
                    2.0,
                    0.588
                  ],
                  [
                    2.5,
                    0.707
                  ],
                  [
                    3.0,
                    0.809
                  ],
                  [
                    3.5,
                    0.891
                  ],
                  [
                    4.0,
                    0.951
                  ],
                  [
                    4.5,
                    0.988
                  ],
                  [
                    5.0,
                    1.0
                  ],
                  [
                    5.5,
                    0.988
                  ],
                  [
                    6.0,
                    0.951
                  ],
                  [
                    6.5,
                    0.891
                  ],
                  [
                    7.0,
                    0.809
                  ],
                  [
                    7.5,
                    0.707
                  ],
                  [
                    8.0,
                    0.588
                  ],
                  [
                    8.5,
                    0.454
                  ],
                  [
                    9.0,
                    0.309
                  ],
                  [
                    9.5,
                    0.156
                  ],
                  [
                    10.0,
                    0.0
                  ],
                  [
                    10.5,
                    0
                  ],
                  [
                    11.0,
                    0
                  ],
                  [
                    11.5,
                    0
                  ],
                  [
                    12.0,
                    0
                  ],
                  [
                    12.5,
                    0
                  ],
                  [
                    13.0,
                    0
                  ],
                  [
                    13.5,
                    0
                  ],
                  [
                    14.0,
                    0
                  ],
                  [
                    14.5,
                    0
                  ],
                  [
                    15.0,
                    0
                  ],
                  [
                    15.5,
                    0
                  ],
                  [
                    16.0,
                    0
                  ],
                  [
                    16.5,
                    0
                  ],
                  [
                    17.0,
                    0
                  ],
                  [
                    17.5,
                    0
                  ],
                  [
                    18.0,
                    0
                  ],
                  [
                    18.5,
                    0
                  ],
                  [
                    19.0,
                    0
                  ],
                  [
                    19.5,
                    0
                  ],
                  [
                    20.0,
                    0
                  ],
                  [
                    20.5,
                    0.156
                  ],
                  [
                    21.0,
                    0.309
                  ],
                  [
                    21.5,
                    0.454
                  ],
                  [
                    22.0,
                    0.588
                  ],
                  [
                    22.5,
                    0.707
                  ],
                  [
                    23.0,
                    0.809
                  ],
                  [
                    23.5,
                    0.891
                  ],
                  [
                    24.0,
                    0.951
                  ],
                  [
                    24.5,
                    0.988
                  ],
                  [
                    25.0,
                    1.0
                  ],
                  [
                    25.5,
                    0.988
                  ],
                  [
                    26.0,
                    0.951
                  ],
                  [
                    26.5,
                    0.891
                  ],
                  [
                    27.0,
                    0.809
                  ],
                  [
                    27.5,
                    0.707
                  ],
                  [
                    28.0,
                    0.588
                  ],
                  [
                    28.5,
                    0.454
                  ],
                  [
                    29.0,
                    0.309
                  ],
                  [
                    29.5,
                    0.156
                  ],
                  [
                    30.0,
                    0.0
                  ],
                  [
                    30.5,
                    0
                  ],
                  [
                    31.0,
                    0
                  ],
                  [
                    31.5,
                    0
                  ],
                  [
                    32.0,
                    0
                  ],
                  [
                    32.5,
                    0
                  ],
                  [
                    33.0,
                    0
                  ],
                  [
                    33.5,
                    0
                  ],
                  [
                    34.0,
                    0
                  ],
                  [
                    34.5,
                    0
                  ],
                  [
                    35.0,
                    0
                  ],
                  [
                    35.5,
                    0
                  ],
                  [
                    36.0,
                    0
                  ],
                  [
                    36.5,
                    0
                  ],
                  [
                    37.0,
                    0
                  ],
                  [
                    37.5,
                    0
                  ],
                  [
                    38.0,
                    0
                  ],
                  [
                    38.5,
                    0
                  ],
                  [
                    39.0,
                    0
                  ],
                  [
                    39.5,
                    0
                  ],
                  [
                    40.0,
                    0
                  ],
                  [
                    40.5,
                    0.156
                  ],
                  [
                    41.0,
                    0.309
                  ],
                  [
                    41.5,
                    0.454
                  ],
                  [
                    42.0,
                    0.588
                  ],
                  [
                    42.5,
                    0.707
                  ],
                  [
                    43.0,
                    0.809
                  ],
                  [
                    43.5,
                    0.891
                  ],
                  [
                    44.0,
                    0.951
                  ],
                  [
                    44.5,
                    0.988
                  ],
                  [
                    45.0,
                    1.0
                  ],
                  [
                    45.5,
                    0.988
                  ],
                  [
                    46.0,
                    0.951
                  ],
                  [
                    46.5,
                    0.891
                  ],
                  [
                    47.0,
                    0.809
                  ],
                  [
                    47.5,
                    0.707
                  ],
                  [
                    48.0,
                    0.588
                  ],
                  [
                    48.5,
                    0.454
                  ],
                  [
                    49.0,
                    0.309
                  ],
                  [
                    49.5,
                    0.156
                  ],
                  [
                    50.0,
                    0.0
                  ],
                  [
                    50.5,
                    0
                  ],
                  [
                    51.0,
                    0
                  ],
                  [
                    51.5,
                    0
                  ],
                  [
                    52.0,
                    0
                  ],
                  [
                    52.5,
                    0
                  ],
                  [
                    53.0,
                    0
                  ],
                  [
                    53.5,
                    0
                  ],
                  [
                    54.0,
                    0
                  ],
                  [
                    54.5,
                    0
                  ],
                  [
                    55.0,
                    0
                  ],
                  [
                    55.5,
                    0
                  ],
                  [
                    56.0,
                    0
                  ],
                  [
                    56.5,
                    0
                  ],
                  [
                    57.0,
                    0
                  ],
                  [
                    57.5,
                    0
                  ],
                  [
                    58.0,
                    0
                  ],
                  [
                    58.5,
                    0
                  ],
                  [
                    59.0,
                    0
                  ],
                  [
                    59.5,
                    0
                  ],
                  [
                    60.0,
                    0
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
      "id": "rectifier.p-ar-rectify",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A p-n junction diode can be used as a rectifier.\n**Reason (R):** A diode conducts much more easily in one direction than the other.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. One-way conduction turns AC into one-directional current."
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
      "id": "rectifier.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a rectifier? Why is a diode suitable for it?",
      "modelAnswer": "A rectifier is a circuit that converts alternating current (voltage) into direct, one-directional current.\nA diode is suitable because it conducts when forward biased and blocks current when reverse biased."
    },
    {
      "id": "rectifier.p-half-wave",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the working of a half-wave rectifier.",
      "modelAnswer": "The AC voltage is applied across a diode in series with a load resistor.\nIn each positive half cycle the diode is forward biased and current flows through the load.\nIn each negative half cycle the diode is reverse biased and no current flows, so the output is a series of positive pulses."
    },
    {
      "id": "rectifier.p-case-charger",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A phone charger steps down 230 V, 50 Hz AC with a transformer, rectifies it with diodes and smooths it with a capacitor to give about 5 V DC.",
      "parts": [
        {
          "kind": "mcq",
          "id": "rectifier.p-case-charger-1",
          "question": "The transformer's job is to",
          "options": [
            {
              "text": "rectify the current",
              "feedback": "Diodes do that."
            },
            {
              "text": "smooth the output",
              "feedback": "The capacitor does that."
            },
            {
              "text": "double the frequency",
              "feedback": "Frequency is unchanged by a transformer."
            },
            {
              "text": "reduce the AC voltage",
              "correct": true,
              "feedback": "Step down 230 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-charger-2",
          "question": "The diodes",
          "options": [
            {
              "text": "change AC frequency to 100 Hz input",
              "feedback": "They rectify."
            },
            {
              "text": "store charge",
              "feedback": "That's the capacitor."
            },
            {
              "text": "let current through in one direction only",
              "correct": true,
              "feedback": "Rectification."
            },
            {
              "text": "raise the voltage",
              "feedback": "They rectify."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-charger-3",
          "question": "If a full-wave rectifier is used, the ripple frequency is",
          "options": [
            {
              "text": "50 Hz",
              "feedback": "That's half-wave."
            },
            {
              "text": "0 Hz",
              "feedback": "There's still some ripple."
            },
            {
              "text": "100 Hz",
              "correct": true,
              "feedback": "Twice the mains frequency."
            },
            {
              "text": "230 Hz",
              "feedback": "Not related to voltage."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-charger-4",
          "question": "The capacitor",
          "options": [
            {
              "text": "converts AC to DC",
              "feedback": "The diodes do that."
            },
            {
              "text": "increases the frequency",
              "feedback": "It filters."
            },
            {
              "text": "smooths the pulsating DC",
              "correct": true,
              "feedback": "Charges to the peak, discharges slowly."
            },
            {
              "text": "blocks DC",
              "feedback": "Here it stores charge to keep the voltage up."
            }
          ]
        }
      ]
    },
    {
      "id": "rectifier.p-full-wave",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe a centre-tap full-wave rectifier, explain how it works and draw (describe) its input and output waveforms. How does a capacitor filter improve the output?",
      "modelAnswer": "The AC input goes to a transformer with a centre-tapped secondary; each end of the secondary connects through a diode (D₁, D₂) to one end of the load, and the centre tap to the other end.\nIn one half cycle D₁ is forward biased and conducts while D₂ is reverse biased; current flows through the load.\nIn the next half cycle D₂ conducts and D₁ is off, and current flows through the load in the same direction.\nSo the output is a series of positive pulses, one for every half cycle, at twice the input frequency.\nA capacitor across the load charges to the peak and discharges slowly between peaks, giving a nearly steady DC output with a small ripple."
    },
    {
      "id": "rectifier.p-one-dead",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If one diode of a centre-tap full-wave rectifier stops conducting, the output becomes",
      "options": [
        {
          "text": "zero",
          "feedback": "The other diode still works."
        },
        {
          "text": "half-wave rectified",
          "correct": true,
          "feedback": "Only alternate half cycles get through."
        },
        {
          "text": "smoother",
          "feedback": "There are gaps now."
        },
        {
          "text": "pure AC",
          "feedback": "The working diode blocks one direction."
        }
      ]
    },
    {
      "id": "rectifier.p-ar-ripple",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A larger filter capacitor gives a smoother output from a rectifier.\n**Reason (R):** A larger capacitor discharges less between voltage peaks.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Less discharge, less ripple."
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
      "id": "rectifier.p-full-freq",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The input to a full-wave rectifier is 60 Hz AC. What is the frequency of the output pulses, and why?",
      "modelAnswer": "The output frequency is 120 Hz.\nBoth half cycles of each input cycle give a pulse through the load in the same direction, so there are two pulses per cycle."
    },
    {
      "id": "rectifier.p-filter",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how a capacitor filter smooths the output of a rectifier, and what decides the amount of ripple.",
      "modelAnswer": "The capacitor is connected across the load; as the rectified voltage rises, the capacitor charges to the peak value.\nAs the voltage falls, the diode becomes reverse biased and the capacitor discharges slowly through the load, keeping the output voltage high until the next peak.\nThe ripple is smaller when the time constant RC (capacitance × load resistance) is large compared with the time between peaks."
    },
    {
      "id": "rectifier.p-case-scope",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An oscilloscope shows the output of a rectifier circuit fed with 50 Hz AC. With switch S open, the output is a series of positive humps with no gaps between them. Closing S connects a large capacitor across the load. The figure shows the display with S open (a) and with S closed (b).",
      "parts": [
        {
          "kind": "mcq",
          "id": "rectifier.p-case-scope-1",
          "question": "With S open, the circuit is a",
          "options": [
            {
              "text": "filter only",
              "feedback": "There's no filter yet."
            },
            {
              "text": "half-wave rectifier",
              "feedback": "That would show gaps."
            },
            {
              "text": "full-wave rectifier",
              "correct": true,
              "feedback": "No gaps: every half cycle is used."
            },
            {
              "text": "amplifier",
              "feedback": "It's a rectifier."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-scope-2",
          "question": "The humps appear at",
          "options": [
            {
              "text": "50 per second",
              "feedback": "Full-wave doubles it."
            },
            {
              "text": "100 per second",
              "correct": true,
              "feedback": "Twice 50 Hz."
            },
            {
              "text": "200 per second",
              "feedback": "Twice the input frequency."
            },
            {
              "text": "25 per second",
              "feedback": "100 per second."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-scope-3",
          "question": "After closing S, the display shows",
          "options": [
            {
              "text": "larger humps with gaps",
              "feedback": "It smooths the humps."
            },
            {
              "text": "a nearly steady voltage with a small ripple",
              "correct": true,
              "feedback": "The capacitor smooths it."
            },
            {
              "text": "AC again",
              "feedback": "It stays DC."
            },
            {
              "text": "zero voltage",
              "feedback": "The capacitor holds the voltage up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-scope-4",
          "question": "To reduce the ripple further, use",
          "options": [
            {
              "text": "a smaller load resistance",
              "feedback": "Faster discharge, more ripple."
            },
            {
              "text": "a lower input frequency",
              "feedback": "Longer gaps, more ripple."
            },
            {
              "text": "a smaller capacitor",
              "feedback": "More ripple."
            },
            {
              "text": "a larger capacitor",
              "correct": true,
              "feedback": "Slower discharge."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Two oscilloscope traces of output voltage against time over 40 ms. (a) S open: positive humps, one every 10 ms, touching zero between them. (b) S closed: a nearly steady line just below the hump height, with a small ripple.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 40,
              "ticks": [
                0,
                20,
                40
              ]
            },
            "y": {
              "label": "V",
              "max": 1.2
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
                    0.156
                  ],
                  [
                    1.0,
                    0.309
                  ],
                  [
                    1.5,
                    0.454
                  ],
                  [
                    2.0,
                    0.588
                  ],
                  [
                    2.5,
                    0.707
                  ],
                  [
                    3.0,
                    0.809
                  ],
                  [
                    3.5,
                    0.891
                  ],
                  [
                    4.0,
                    0.951
                  ],
                  [
                    4.5,
                    0.988
                  ],
                  [
                    5.0,
                    1.0
                  ],
                  [
                    5.5,
                    0.988
                  ],
                  [
                    6.0,
                    0.951
                  ],
                  [
                    6.5,
                    0.891
                  ],
                  [
                    7.0,
                    0.809
                  ],
                  [
                    7.5,
                    0.707
                  ],
                  [
                    8.0,
                    0.588
                  ],
                  [
                    8.5,
                    0.454
                  ],
                  [
                    9.0,
                    0.309
                  ],
                  [
                    9.5,
                    0.156
                  ],
                  [
                    10.0,
                    0.0
                  ],
                  [
                    10.5,
                    0.156
                  ],
                  [
                    11.0,
                    0.309
                  ],
                  [
                    11.5,
                    0.454
                  ],
                  [
                    12.0,
                    0.588
                  ],
                  [
                    12.5,
                    0.707
                  ],
                  [
                    13.0,
                    0.809
                  ],
                  [
                    13.5,
                    0.891
                  ],
                  [
                    14.0,
                    0.951
                  ],
                  [
                    14.5,
                    0.988
                  ],
                  [
                    15.0,
                    1.0
                  ],
                  [
                    15.5,
                    0.988
                  ],
                  [
                    16.0,
                    0.951
                  ],
                  [
                    16.5,
                    0.891
                  ],
                  [
                    17.0,
                    0.809
                  ],
                  [
                    17.5,
                    0.707
                  ],
                  [
                    18.0,
                    0.588
                  ],
                  [
                    18.5,
                    0.454
                  ],
                  [
                    19.0,
                    0.309
                  ],
                  [
                    19.5,
                    0.156
                  ],
                  [
                    20.0,
                    0.0
                  ],
                  [
                    20.5,
                    0.156
                  ],
                  [
                    21.0,
                    0.309
                  ],
                  [
                    21.5,
                    0.454
                  ],
                  [
                    22.0,
                    0.588
                  ],
                  [
                    22.5,
                    0.707
                  ],
                  [
                    23.0,
                    0.809
                  ],
                  [
                    23.5,
                    0.891
                  ],
                  [
                    24.0,
                    0.951
                  ],
                  [
                    24.5,
                    0.988
                  ],
                  [
                    25.0,
                    1.0
                  ],
                  [
                    25.5,
                    0.988
                  ],
                  [
                    26.0,
                    0.951
                  ],
                  [
                    26.5,
                    0.891
                  ],
                  [
                    27.0,
                    0.809
                  ],
                  [
                    27.5,
                    0.707
                  ],
                  [
                    28.0,
                    0.588
                  ],
                  [
                    28.5,
                    0.454
                  ],
                  [
                    29.0,
                    0.309
                  ],
                  [
                    29.5,
                    0.156
                  ],
                  [
                    30.0,
                    0.0
                  ],
                  [
                    30.5,
                    0.156
                  ],
                  [
                    31.0,
                    0.309
                  ],
                  [
                    31.5,
                    0.454
                  ],
                  [
                    32.0,
                    0.588
                  ],
                  [
                    32.5,
                    0.707
                  ],
                  [
                    33.0,
                    0.809
                  ],
                  [
                    33.5,
                    0.891
                  ],
                  [
                    34.0,
                    0.951
                  ],
                  [
                    34.5,
                    0.988
                  ],
                  [
                    35.0,
                    1.0
                  ],
                  [
                    35.5,
                    0.988
                  ],
                  [
                    36.0,
                    0.951
                  ],
                  [
                    36.5,
                    0.891
                  ],
                  [
                    37.0,
                    0.809
                  ],
                  [
                    37.5,
                    0.707
                  ],
                  [
                    38.0,
                    0.588
                  ],
                  [
                    38.5,
                    0.454
                  ],
                  [
                    39.0,
                    0.309
                  ],
                  [
                    39.5,
                    0.156
                  ],
                  [
                    40.0,
                    0.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 40,
              "ticks": [
                0,
                20,
                40
              ]
            },
            "y": {
              "label": "V",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    1
                  ],
                  [
                    1,
                    0.992
                  ],
                  [
                    2,
                    0.984
                  ],
                  [
                    3,
                    0.976
                  ],
                  [
                    4,
                    0.968
                  ],
                  [
                    5,
                    0.96
                  ],
                  [
                    6,
                    0.952
                  ],
                  [
                    7,
                    0.944
                  ],
                  [
                    8,
                    0.936
                  ],
                  [
                    9,
                    0.928
                  ],
                  [
                    10,
                    1
                  ],
                  [
                    11,
                    0.992
                  ],
                  [
                    12,
                    0.984
                  ],
                  [
                    13,
                    0.976
                  ],
                  [
                    14,
                    0.968
                  ],
                  [
                    15,
                    0.96
                  ],
                  [
                    16,
                    0.952
                  ],
                  [
                    17,
                    0.944
                  ],
                  [
                    18,
                    0.936
                  ],
                  [
                    19,
                    0.928
                  ],
                  [
                    20,
                    1
                  ],
                  [
                    21,
                    0.992
                  ],
                  [
                    22,
                    0.984
                  ],
                  [
                    23,
                    0.976
                  ],
                  [
                    24,
                    0.968
                  ],
                  [
                    25,
                    0.96
                  ],
                  [
                    26,
                    0.952
                  ],
                  [
                    27,
                    0.944
                  ],
                  [
                    28,
                    0.936
                  ],
                  [
                    29,
                    0.928
                  ],
                  [
                    30,
                    1
                  ],
                  [
                    31,
                    0.992
                  ],
                  [
                    32,
                    0.984
                  ],
                  [
                    33,
                    0.976
                  ],
                  [
                    34,
                    0.968
                  ],
                  [
                    35,
                    0.96
                  ],
                  [
                    36,
                    0.952
                  ],
                  [
                    37,
                    0.944
                  ],
                  [
                    38,
                    0.936
                  ],
                  [
                    39,
                    0.928
                  ],
                  [
                    40,
                    1
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rectifier.p-compare-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Compare half-wave and full-wave rectifiers: circuits, how they work, the output waveform and frequency for 50 Hz input. Which is better and why?",
      "modelAnswer": "A half-wave rectifier uses one diode in series with the load; it conducts only in positive half cycles.\nIts output is a series of pulses with gaps, at 50 Hz for a 50 Hz input.\nA full-wave (centre-tap) rectifier uses a centre-tapped transformer and two diodes, each conducting in alternate half cycles, so current flows through the load in the same direction in both halves.\nIts output has no gaps and pulses at 100 Hz.\nThe full-wave rectifier is better: it uses both halves of the input, gives a larger average output and is easier to smooth with a filter."
    },
    {
      "id": "rectifier.p-ripple-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a filtered rectifier, the load resistance is halved. The ripple",
      "options": [
        {
          "text": "vanishes",
          "feedback": "It increases."
        },
        {
          "text": "increases",
          "correct": true,
          "feedback": "Smaller RC: faster discharge between peaks."
        },
        {
          "text": "decreases",
          "feedback": "Lower R means faster discharge."
        },
        {
          "text": "is unchanged",
          "feedback": "Ripple depends on RC."
        }
      ]
    },
    {
      "id": "rectifier.p-ar-centre-tap",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Each diode of a centre-tap full-wave rectifier conducts for only half of each cycle.\n**Reason (R):** The two halves of the centre-tapped secondary have opposite polarities relative to the centre tap at any instant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. So the diodes are forward biased alternately."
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
      "id": "rectifier.p-frequency-design",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is it easier to smooth the output of a full-wave rectifier than that of a half-wave rectifier?",
      "modelAnswer": "The full-wave output has pulses twice as often, so the time between peaks is half as long.\nThe filter capacitor discharges for a shorter time between peaks, so the ripple is smaller for the same capacitor."
    },
    {
      "id": "rectifier.p-waveforms",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Sketch (describe) the waveforms at (a) the input, (b) the output of a half-wave rectifier, (c) the output of a full-wave rectifier, and (d) a filtered full-wave output, for a 50 Hz input.",
      "modelAnswer": "(a) The input is a sine wave alternating between positive and negative, with period 20 ms.\n(b) The half-wave output has only the positive half cycles (10 ms each) separated by 10 ms gaps of zero.\n(c) The full-wave output has every half cycle positive, giving humps every 10 ms with no gaps; (d) with a filter, it is a nearly flat line at about the peak value with a small saw-tooth ripple every 10 ms."
    },
    {
      "id": "rectifier.p-case-design",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "An engineer builds a 9 V DC supply from 50 Hz mains. She compares a half-wave and a full-wave (centre-tap) rectifier, each followed by the same capacitor filter and load.",
      "parts": [
        {
          "kind": "mcq",
          "id": "rectifier.p-case-design-1",
          "question": "The full-wave design needs",
          "options": [
            {
              "text": "four capacitors",
              "feedback": "Two diodes and a centre tap."
            },
            {
              "text": "two diodes and a centre-tapped transformer",
              "correct": true,
              "feedback": "Each diode handles one half cycle."
            },
            {
              "text": "no transformer",
              "feedback": "A centre-tapped transformer is used."
            },
            {
              "text": "one diode",
              "feedback": "That's half-wave."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-design-2",
          "question": "The time between output peaks is",
          "options": [
            {
              "text": "10 ms for both",
              "feedback": "Half-wave is 20 ms."
            },
            {
              "text": "20 ms for both",
              "feedback": "Full-wave peaks come twice as often."
            },
            {
              "text": "5 ms for full-wave",
              "feedback": "Half of 20 ms is 10 ms."
            },
            {
              "text": "10 ms for full-wave, 20 ms for half-wave",
              "correct": true,
              "feedback": "100 Hz vs 50 Hz."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-design-3",
          "question": "With the same capacitor and load, the ripple is",
          "options": [
            {
              "text": "zero for both",
              "feedback": "There's always some ripple."
            },
            {
              "text": "smaller for half-wave",
              "feedback": "Longer gaps, more ripple."
            },
            {
              "text": "smaller for full-wave",
              "correct": true,
              "feedback": "Shorter discharge time."
            },
            {
              "text": "the same",
              "feedback": "The discharge time differs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rectifier.p-case-design-4",
          "question": "If the capacitor is removed, the output becomes",
          "options": [
            {
              "text": "zero",
              "feedback": "Pulses remain."
            },
            {
              "text": "pulsating DC",
              "correct": true,
              "feedback": "One-directional but varying."
            },
            {
              "text": "steady DC",
              "feedback": "Without the filter it pulsates."
            },
            {
              "text": "AC",
              "feedback": "The diodes still rectify."
            }
          ]
        }
      ]
    },
    {
      "id": "rectifier.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain how a centre-tap full-wave rectifier with a capacitor filter gives nearly steady DC. What happens to the output if (a) one diode fails open, (b) the capacitor is made larger, (c) the load draws more current?",
      "modelAnswer": "The centre-tapped transformer gives two equal voltages of opposite polarity; diodes D₁ and D₂ conduct in alternate half cycles, so current flows through the load in one direction in both halves, giving pulses at 100 Hz for 50 Hz input.\nThe capacitor charges to the peak voltage and discharges slowly through the load between peaks, giving nearly steady DC with a small ripple.\n(a) If one diode fails open, only alternate half cycles are rectified: half-wave output with larger ripple.\n(b) A larger capacitor discharges less between peaks, so the ripple decreases.\n(c) If the load draws more current (lower R), the capacitor discharges faster, so the ripple increases and the average voltage falls slightly."
    },
  ],
  // practice-bank:end
};
