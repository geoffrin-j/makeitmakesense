import type { Topic } from "../../schema";

export const halfLife: Topic = {
  id: "half-life",
  title: "Half-life",
  summary: "A hospital's technetium-99m is ordered fresh every morning, but some nuclear waste stays dangerous for thousands of years. What half-life means, and calculations with tables and decay curves.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A sample contains 8000 undecayed nuclei of an isotope with a half-life of 2 hours."],
      question: {
        kind: "mcq",
        id: "half-life.eight",
        question: "About how many will be left undecayed after 6 hours?",
        options: [
          { text: "1000", correct: true, feedback: "Yes. 6 hours is 3 half-lives: 8000 → 4000 → 2000 → 1000." },
          { text: "0", feedback: "Each half-life only halves what is left." },
          { text: "2000", feedback: "That's after 2 half-lives (4 hours)." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Half-life",
      statement: "The half-life of a particular isotope is the time taken for half the nuclei of that isotope in any sample to decay. It is the same however big the sample is. The count rate (activity) also halves in each half-life.",
    },
    {
      type: "visual",
      visual: "half-life",
      caption: "Step through time and watch random nuclei decay.",
    },
    {
      type: "chat",
      messages: [
        "Each nucleus decays at random, but with huge numbers of nuclei the pattern is very regular: in every half-life, **half of those remaining** decay. The graph of count rate (or nuclei remaining) against time is a **decay curve** that gets less steep and never quite reaches zero.",
        "**Finding the half-life from a decay curve:** read the starting count rate, find half of it on the axis, go across to the curve and down to the time axis. Check with a second halving (e.g. from half to a quarter): it takes the same time.",
      ],
    },
    {
      type: "worked",
      problem: "The count rate of a source falls from 640 counts/minute to 80 counts/minute in 24 hours. (No background correction is needed.) Calculate the half-life.",
      steps: ["640 → 320 → 160 → 80: that's 3 halvings.", "3 half-lives = 24 hours, so 1 half-life = 24 ÷ 3."],
      answer: "8.0 hours",
    },
    {
      type: "chat",
      messages: [
        "**Extended: data that includes background radiation.** If the count rates haven't had the background subtracted, subtract the background **first**, then find the half-life from the corrected values. Otherwise the curve levels off at the background count rate instead of heading towards zero, and the half-life comes out too long.",
      ],
    },
    {
      type: "worked",
      problem: "**Extended:** a source's measured count rate is 420 counts/minute at the start and 120 counts/minute after 30 minutes. The background is 20 counts/minute. Find the half-life.",
      steps: ["Corrected: 420 − 20 = 400 at the start; 120 − 20 = 100 after 30 minutes.", "400 → 200 → 100 is 2 half-lives in 30 minutes."],
      answer: "15 minutes",
    },
    {
      type: "trap",
      messages: ["A student says: \"after two half-lives, the whole sample has decayed, because half goes in each half-life\"."],
      question: {
        kind: "mcq",
        id: "half-life.two",
        question: "What fraction is left after two half-lives?",
        options: [
          { text: "A quarter", correct: true, feedback: "Yes. Half of a half." },
          { text: "None", feedback: "That's the trap: each half-life halves what's left." },
          { text: "A half", feedback: "That's after one half-life." },
          { text: "An eighth", feedback: "That's after three." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "half-life.teach",
      prompt: "Teach it: explain what is meant by the half-life of an isotope, and show how to use a decay curve to find it.",
      modelAnswer:
        "The half-life is the time taken for half the nuclei of that isotope in a sample to decay, so the count rate also falls to half. On a graph of count rate against time, read the count rate at the start, halve it, draw a line across from that value to the curve and then down to the time axis: that time is the half-life. Repeat for the next halving (half to a quarter) to check that it takes the same time.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "half-life.exam-fraction",
          question: "An isotope has a half-life of 5 days. What fraction of a sample remains undecayed after 15 days?",
          options: [
            { text: "1/8", correct: true, feedback: "Yes. 3 half-lives." },
            { text: "1/3", feedback: "Halve three times: 1/2 × 1/2 × 1/2." },
            { text: "1/6", feedback: "1/8." },
            { text: "0", feedback: "Some is always left." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "half-life.exam-define",
          question: "Define the half-life of an isotope. [2]",
          modelAnswer: "The time taken for half the nuclei of that isotope in a sample\nto decay.",
        },
        {
          format: "structured",
          kind: "written",
          id: "half-life.exam-calc",
          question: "The count rate from a sample falls from 1200 counts/minute to 150 counts/minute in 36 minutes. Calculate the half-life. [2]",
          modelAnswer: "1200 → 600 → 300 → 150 is 3 half-lives.\nHalf-life = 36 ÷ 3 = 12 minutes.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Half-life", meaning: "The time taken for half the nuclei of an isotope in any sample to decay." }],
      points: [
        "After n half-lives, the fraction left is (1/2)ⁿ: 1/2, 1/4, 1/8, 1/16…",
        "From a decay curve: halve the starting value, read across and down.",
        "Extended: subtract the background count rate before finding the half-life.",
      ],
      mistakes: ["Two half-lives leave a quarter, not none.", "Count the halvings carefully: 800 → 100 is three, not four."],
      examTips: ["Show each halving step in a calculation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "half-life.p-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the half-life of an isotope?",
      "options": [
        {
          "text": "Half the time for all the nuclei to decay",
          "feedback": "They never all decay at a predictable time."
        },
        {
          "text": "The time for half the nuclei in a sample to decay",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The time for one nucleus to decay",
          "feedback": "That's random."
        },
        {
          "text": "Half the age of the sample",
          "feedback": "It's the time for half to decay."
        }
      ]
    },
    {
      "id": "half-life.p-two",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sample has 400 undecayed nuclei. The half-life is 1 hour. How many are left after 2 hours?",
      "options": [
        {
          "text": "200",
          "feedback": "That's after 1 hour."
        },
        {
          "text": "0",
          "feedback": "Each half-life halves what is left."
        },
        {
          "text": "100",
          "correct": true,
          "feedback": "Yes. 400 → 200 → 100."
        },
        {
          "text": "50",
          "feedback": "That's after 3 hours."
        }
      ]
    },
    {
      "id": "half-life.p-def-half",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define half-life.",
      "modelAnswer": "The time taken for half the nuclei of a particular isotope in a sample to decay.",
      "form": "definition"
    },
    {
      "id": "half-life.p-calc-left",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A sample contains 8000 undecayed nuclei. Its half-life is 3 hours. Calculate the number left after 9 hours.",
      "modelAnswer": "9 hours = 3 half-lives.\n8000 → 4000 → 2000 → 1000 nuclei.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Nuclei left",
            "value": 1000.0
          }
        ],
        "method": [
          {
            "text": "9 hours is 3 half-lives (8000 → 4000 → 2000)",
            "value": 4000.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-calc-hl",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The count rate of a source falls from 600 counts/minute to 150 counts/minute in 10 days. Calculate the half-life.",
      "modelAnswer": "600 → 300 → 150 is 2 half-lives.\nHalf-life = 10 ÷ 2 = 5 days.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Half-life",
            "value": 5.0,
            "unit": "days"
          }
        ],
        "method": [
          {
            "text": "600 → 300 → 150 is 2 half-lives",
            "value": 300.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-calc-fraction",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An isotope has a half-life of 2 years. Calculate the fraction of a sample left after 6 years.",
      "modelAnswer": "6 years = 3 half-lives.\nFraction = 1/2 × 1/2 × 1/2 = 1/8.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Fraction left",
            "value": 0.125
          }
        ],
        "method": [
          {
            "text": "6 years is 3 half-lives",
            "sub": "6/2",
            "value": 3.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-desc-curve",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to find the half-life from a graph of count rate against time.",
      "modelAnswer": "Read the count rate at the start (time 0).\nFind half of this value on the count-rate axis and go across to the curve.\nRead down to the time axis: that time is the half-life.",
      "form": "descriptive"
    },
    {
      "id": "half-life.p-x-hl-read",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Use the decay curve to find the half-life of the source.",
      "answer": 6,
      "tolerance": 0.3,
      "explanation": "The count rate falls from 800 to 400 counts/minute in 6 hours (and from 400 to 200 in the next 6 hours): half-life = 6 hours.",
      "form": "practical",
      "unit": "hours",
      "units": [
        "h",
        "hr",
        "hrs",
        "hour"
      ],
      "figure": {
        "alt": "Decay curve: count rate falls from 800 counts/minute at time 0, to 400 at 6 hours, 200 at 12 hours and 100 at 18 hours.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / hours",
              "max": 24,
              "ticks": [
                0,
                6,
                12,
                18,
                24
              ]
            },
            "y": {
              "label": "count rate / counts per minute",
              "max": 800,
              "ticks": [
                0,
                200,
                400,
                600,
                800
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    800.0
                  ],
                  [
                    0.5,
                    755.1
                  ],
                  [
                    1.0,
                    712.72
                  ],
                  [
                    1.5,
                    672.72
                  ],
                  [
                    2.0,
                    634.96
                  ],
                  [
                    2.5,
                    599.32
                  ],
                  [
                    3.0,
                    565.69
                  ],
                  [
                    3.5,
                    533.94
                  ],
                  [
                    4.0,
                    503.97
                  ],
                  [
                    4.5,
                    475.68
                  ],
                  [
                    5.0,
                    448.98
                  ],
                  [
                    5.5,
                    423.79
                  ],
                  [
                    6.0,
                    400.0
                  ],
                  [
                    6.5,
                    377.55
                  ],
                  [
                    7.0,
                    356.36
                  ],
                  [
                    7.5,
                    336.36
                  ],
                  [
                    8.0,
                    317.48
                  ],
                  [
                    8.5,
                    299.66
                  ],
                  [
                    9.0,
                    282.84
                  ],
                  [
                    9.5,
                    266.97
                  ],
                  [
                    10.0,
                    251.98
                  ],
                  [
                    10.5,
                    237.84
                  ],
                  [
                    11.0,
                    224.49
                  ],
                  [
                    11.5,
                    211.89
                  ],
                  [
                    12.0,
                    200.0
                  ],
                  [
                    12.5,
                    188.77
                  ],
                  [
                    13.0,
                    178.18
                  ],
                  [
                    13.5,
                    168.18
                  ],
                  [
                    14.0,
                    158.74
                  ],
                  [
                    14.5,
                    149.83
                  ],
                  [
                    15.0,
                    141.42
                  ],
                  [
                    15.5,
                    133.48
                  ],
                  [
                    16.0,
                    125.99
                  ],
                  [
                    16.5,
                    118.92
                  ],
                  [
                    17.0,
                    112.25
                  ],
                  [
                    17.5,
                    105.95
                  ],
                  [
                    18.0,
                    100.0
                  ],
                  [
                    18.5,
                    94.39
                  ],
                  [
                    19.0,
                    89.09
                  ],
                  [
                    19.5,
                    84.09
                  ],
                  [
                    20.0,
                    79.37
                  ],
                  [
                    20.5,
                    74.92
                  ],
                  [
                    21.0,
                    70.71
                  ],
                  [
                    21.5,
                    66.74
                  ],
                  [
                    22.0,
                    63.0
                  ],
                  [
                    22.5,
                    59.46
                  ],
                  [
                    23.0,
                    56.12
                  ],
                  [
                    23.5,
                    52.97
                  ],
                  [
                    24.0,
                    50.0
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
      "id": "half-life.p-d-curve",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows the decay of a radioactive source. What is the count rate after 12 hours?",
      "options": [
        {
          "text": "200 counts/minute",
          "correct": true,
          "feedback": "Yes. Two half-lives: 800 → 400 → 200."
        },
        {
          "text": "100 counts/minute",
          "feedback": "That's at 18 hours."
        },
        {
          "text": "400 counts/minute",
          "feedback": "That's at 6 hours."
        },
        {
          "text": "0",
          "feedback": "It never reaches zero."
        }
      ],
      "figure": {
        "alt": "Decay curve: count rate falls from 800 counts/minute at time 0, to 400 at 6 hours, 200 at 12 hours and 100 at 18 hours.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / hours",
              "max": 24,
              "ticks": [
                0,
                6,
                12,
                18,
                24
              ]
            },
            "y": {
              "label": "count rate / counts per minute",
              "max": 800,
              "ticks": [
                0,
                200,
                400,
                600,
                800
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    800.0
                  ],
                  [
                    0.5,
                    755.1
                  ],
                  [
                    1.0,
                    712.72
                  ],
                  [
                    1.5,
                    672.72
                  ],
                  [
                    2.0,
                    634.96
                  ],
                  [
                    2.5,
                    599.32
                  ],
                  [
                    3.0,
                    565.69
                  ],
                  [
                    3.5,
                    533.94
                  ],
                  [
                    4.0,
                    503.97
                  ],
                  [
                    4.5,
                    475.68
                  ],
                  [
                    5.0,
                    448.98
                  ],
                  [
                    5.5,
                    423.79
                  ],
                  [
                    6.0,
                    400.0
                  ],
                  [
                    6.5,
                    377.55
                  ],
                  [
                    7.0,
                    356.36
                  ],
                  [
                    7.5,
                    336.36
                  ],
                  [
                    8.0,
                    317.48
                  ],
                  [
                    8.5,
                    299.66
                  ],
                  [
                    9.0,
                    282.84
                  ],
                  [
                    9.5,
                    266.97
                  ],
                  [
                    10.0,
                    251.98
                  ],
                  [
                    10.5,
                    237.84
                  ],
                  [
                    11.0,
                    224.49
                  ],
                  [
                    11.5,
                    211.89
                  ],
                  [
                    12.0,
                    200.0
                  ],
                  [
                    12.5,
                    188.77
                  ],
                  [
                    13.0,
                    178.18
                  ],
                  [
                    13.5,
                    168.18
                  ],
                  [
                    14.0,
                    158.74
                  ],
                  [
                    14.5,
                    149.83
                  ],
                  [
                    15.0,
                    141.42
                  ],
                  [
                    15.5,
                    133.48
                  ],
                  [
                    16.0,
                    125.99
                  ],
                  [
                    16.5,
                    118.92
                  ],
                  [
                    17.0,
                    112.25
                  ],
                  [
                    17.5,
                    105.95
                  ],
                  [
                    18.0,
                    100.0
                  ],
                  [
                    18.5,
                    94.39
                  ],
                  [
                    19.0,
                    89.09
                  ],
                  [
                    19.5,
                    84.09
                  ],
                  [
                    20.0,
                    79.37
                  ],
                  [
                    20.5,
                    74.92
                  ],
                  [
                    21.0,
                    70.71
                  ],
                  [
                    21.5,
                    66.74
                  ],
                  [
                    22.0,
                    63.0
                  ],
                  [
                    22.5,
                    59.46
                  ],
                  [
                    23.0,
                    56.12
                  ],
                  [
                    23.5,
                    52.97
                  ],
                  [
                    24.0,
                    50.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "half-life.p-d-nuclei",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows the number of undecayed nuclei in a sample. What is the half-life?",
      "options": [
        {
          "text": "500 days",
          "feedback": "That's a number of nuclei, not a time."
        },
        {
          "text": "3 days",
          "correct": true,
          "feedback": "Yes. 1000 → 500 in 3 days."
        },
        {
          "text": "6 days",
          "feedback": "That's two half-lives."
        },
        {
          "text": "12 days",
          "feedback": "That's the length of the graph."
        }
      ],
      "figure": {
        "alt": "Graph of the number of undecayed nuclei against time: 1000 at the start, 500 at 3 days, 250 at 6 days, 125 at 9 days.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / days",
              "max": 12,
              "ticks": [
                0,
                3,
                6,
                9,
                12
              ]
            },
            "y": {
              "label": "undecayed nuclei",
              "max": 1000,
              "ticks": [
                0,
                250,
                500,
                750,
                1000
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    1000.0
                  ],
                  [
                    0.25,
                    943.87
                  ],
                  [
                    0.5,
                    890.9
                  ],
                  [
                    0.75,
                    840.9
                  ],
                  [
                    1.0,
                    793.7
                  ],
                  [
                    1.25,
                    749.15
                  ],
                  [
                    1.5,
                    707.11
                  ],
                  [
                    1.75,
                    667.42
                  ],
                  [
                    2.0,
                    629.96
                  ],
                  [
                    2.25,
                    594.6
                  ],
                  [
                    2.5,
                    561.23
                  ],
                  [
                    2.75,
                    529.73
                  ],
                  [
                    3.0,
                    500.0
                  ],
                  [
                    3.25,
                    471.94
                  ],
                  [
                    3.5,
                    445.45
                  ],
                  [
                    3.75,
                    420.45
                  ],
                  [
                    4.0,
                    396.85
                  ],
                  [
                    4.25,
                    374.58
                  ],
                  [
                    4.5,
                    353.55
                  ],
                  [
                    4.75,
                    333.71
                  ],
                  [
                    5.0,
                    314.98
                  ],
                  [
                    5.25,
                    297.3
                  ],
                  [
                    5.5,
                    280.62
                  ],
                  [
                    5.75,
                    264.87
                  ],
                  [
                    6.0,
                    250.0
                  ],
                  [
                    6.25,
                    235.97
                  ],
                  [
                    6.5,
                    222.72
                  ],
                  [
                    6.75,
                    210.22
                  ],
                  [
                    7.0,
                    198.43
                  ],
                  [
                    7.25,
                    187.29
                  ],
                  [
                    7.5,
                    176.78
                  ],
                  [
                    7.75,
                    166.85
                  ],
                  [
                    8.0,
                    157.49
                  ],
                  [
                    8.25,
                    148.65
                  ],
                  [
                    8.5,
                    140.31
                  ],
                  [
                    8.75,
                    132.43
                  ],
                  [
                    9.0,
                    125.0
                  ],
                  [
                    9.25,
                    117.98
                  ],
                  [
                    9.5,
                    111.36
                  ],
                  [
                    9.75,
                    105.11
                  ],
                  [
                    10.0,
                    99.21
                  ],
                  [
                    10.25,
                    93.64
                  ],
                  [
                    10.5,
                    88.39
                  ],
                  [
                    10.75,
                    83.43
                  ],
                  [
                    11.0,
                    78.75
                  ],
                  [
                    11.25,
                    74.33
                  ],
                  [
                    11.5,
                    70.15
                  ],
                  [
                    11.75,
                    66.22
                  ],
                  [
                    12.0,
                    62.5
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "half-life.p-d-sketch",
      "kind": "sketch",
      "marks": 3,
      "level": "easy",
      "question": "A source has a count rate of 400 counts/minute at the start and a half-life of 2 hours. Sketch the count rate against time for 8 hours.",
      "x": {
        "label": "time / hours",
        "max": 8,
        "ticks": [
          0,
          2,
          4,
          6,
          8
        ]
      },
      "y": {
        "label": "count rate",
        "max": 400,
        "ticks": [
          0,
          100,
          200,
          300,
          400
        ]
      },
      "segments": [
        {
          "from": 0.3,
          "to": 7.7,
          "shape": "fall",
          "label": "Falls, quickly at first, then more slowly"
        }
      ],
      "model": [
        [
          0,
          400
        ],
        [
          2,
          200
        ],
        [
          4,
          100
        ],
        [
          6,
          50
        ],
        [
          8,
          25
        ]
      ],
      "explanation": "A curve falling from 400, halving every 2 hours (200 at 2 h, 100 at 4 h), getting less steep and never reaching zero.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 400,
          "tolX": 0.5,
          "tolY": 40,
          "label": "Starts at 400"
        },
        {
          "x": 2,
          "y": 200,
          "tolX": 0.6,
          "tolY": 40,
          "label": "Halved after 2 hours"
        }
      ],
      "modelSmooth": true
    },
    {
      "id": "half-life.p-st-sample",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A sample of an isotope has a half-life of 4 days. At the start it contains 1600 undecayed nuclei.",
      "parts": [
        {
          "kind": "written",
          "id": "half-life.p-st-sample-1",
          "question": "Calculate the number of undecayed nuclei after 8 days.",
          "modelAnswer": "8 days = 2 half-lives.\n1600 → 800 → 400 nuclei.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Nuclei left",
                "value": 400.0
              }
            ],
            "method": [
              {
                "text": "8 days is 2 half-lives (1600 → 800)",
                "value": 800.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "half-life.p-st-sample-2",
          "question": "Calculate how long it takes until 200 nuclei are left.",
          "modelAnswer": "1600 → 800 → 400 → 200 is 3 half-lives = 12 days.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Time",
                "value": 12.0,
                "unit": "days"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "half-life.p-st-sample-3",
          "question": "Can you predict exactly which nucleus will decay next?",
          "options": [
            {
              "text": "Yes: the largest one",
              "feedback": "It's random."
            },
            {
              "text": "No: decay is random",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Yes: the oldest one",
              "feedback": "Decay is random."
            },
            {
              "text": "Yes: the one nearest the surface",
              "feedback": "It's random."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "half-life.p-fraction-4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What fraction of a radioactive sample remains after 4 half-lives?",
      "options": [
        {
          "text": "1/2",
          "feedback": "That's after 1."
        },
        {
          "text": "1/8",
          "feedback": "That's after 3."
        },
        {
          "text": "1/4",
          "feedback": "That's after 2."
        },
        {
          "text": "1/16",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "half-life.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An isotope has a half-life of 8 days. How long until a sample's activity falls to 1/8 of its starting value?",
      "options": [
        {
          "text": "8 days",
          "feedback": "That's 1/2."
        },
        {
          "text": "64 days",
          "feedback": "1/8 is 3 half-lives, not 8."
        },
        {
          "text": "24 days",
          "correct": true,
          "feedback": "Yes. 3 half-lives."
        },
        {
          "text": "16 days",
          "feedback": "That's 1/4."
        }
      ]
    },
    {
      "id": "half-life.p-independent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Does the half-life of an isotope depend on the size of the sample?",
      "options": [
        {
          "text": "Only for gamma emitters",
          "feedback": "It's always independent."
        },
        {
          "text": "Yes: bigger samples have longer half-lives",
          "feedback": "It's independent of size."
        },
        {
          "text": "Yes: bigger samples decay faster",
          "feedback": "Half-life doesn't change."
        },
        {
          "text": "No: it is the same for any sample of that isotope",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "half-life.p-calc-time",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "An isotope has a half-life of 5.0 minutes. Calculate how long it takes for the count rate to fall from 960 to 60 counts/minute.",
      "modelAnswer": "960 → 480 → 240 → 120 → 60 is 4 half-lives.\nTime = 4 × 5.0 = 20 minutes.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 20.0,
            "unit": "minutes"
          }
        ],
        "method": [
          {
            "text": "960 → 480 → 240 → 120 → 60 is 4 half-lives",
            "value": 4.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-calc-mass",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 64 g sample of a radioactive isotope has a half-life of 2 days. Calculate the mass of the isotope left undecayed after 10 days.",
      "modelAnswer": "10 days = 5 half-lives.\nMass = 64 ÷ 2⁵ = 2.0 g.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Mass left",
            "value": 2.0,
            "unit": "g"
          }
        ],
        "method": [
          {
            "text": "10 days is 5 half-lives",
            "sub": "10/2",
            "value": 5.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-x-hl-n",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Use the graph of undecayed nuclei to find how long it takes for the number to fall to 125.",
      "answer": 9,
      "tolerance": 0.4,
      "explanation": "1000 → 500 → 250 → 125 is 3 half-lives of 3 days: 9 days.",
      "form": "practical",
      "unit": "days",
      "units": [
        "day",
        "d"
      ],
      "figure": {
        "alt": "Graph of the number of undecayed nuclei against time: 1000 at the start, 500 at 3 days, 250 at 6 days, 125 at 9 days.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / days",
              "max": 12,
              "ticks": [
                0,
                3,
                6,
                9,
                12
              ]
            },
            "y": {
              "label": "undecayed nuclei",
              "max": 1000,
              "ticks": [
                0,
                250,
                500,
                750,
                1000
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    1000.0
                  ],
                  [
                    0.25,
                    943.87
                  ],
                  [
                    0.5,
                    890.9
                  ],
                  [
                    0.75,
                    840.9
                  ],
                  [
                    1.0,
                    793.7
                  ],
                  [
                    1.25,
                    749.15
                  ],
                  [
                    1.5,
                    707.11
                  ],
                  [
                    1.75,
                    667.42
                  ],
                  [
                    2.0,
                    629.96
                  ],
                  [
                    2.25,
                    594.6
                  ],
                  [
                    2.5,
                    561.23
                  ],
                  [
                    2.75,
                    529.73
                  ],
                  [
                    3.0,
                    500.0
                  ],
                  [
                    3.25,
                    471.94
                  ],
                  [
                    3.5,
                    445.45
                  ],
                  [
                    3.75,
                    420.45
                  ],
                  [
                    4.0,
                    396.85
                  ],
                  [
                    4.25,
                    374.58
                  ],
                  [
                    4.5,
                    353.55
                  ],
                  [
                    4.75,
                    333.71
                  ],
                  [
                    5.0,
                    314.98
                  ],
                  [
                    5.25,
                    297.3
                  ],
                  [
                    5.5,
                    280.62
                  ],
                  [
                    5.75,
                    264.87
                  ],
                  [
                    6.0,
                    250.0
                  ],
                  [
                    6.25,
                    235.97
                  ],
                  [
                    6.5,
                    222.72
                  ],
                  [
                    6.75,
                    210.22
                  ],
                  [
                    7.0,
                    198.43
                  ],
                  [
                    7.25,
                    187.29
                  ],
                  [
                    7.5,
                    176.78
                  ],
                  [
                    7.75,
                    166.85
                  ],
                  [
                    8.0,
                    157.49
                  ],
                  [
                    8.25,
                    148.65
                  ],
                  [
                    8.5,
                    140.31
                  ],
                  [
                    8.75,
                    132.43
                  ],
                  [
                    9.0,
                    125.0
                  ],
                  [
                    9.25,
                    117.98
                  ],
                  [
                    9.5,
                    111.36
                  ],
                  [
                    9.75,
                    105.11
                  ],
                  [
                    10.0,
                    99.21
                  ],
                  [
                    10.25,
                    93.64
                  ],
                  [
                    10.5,
                    88.39
                  ],
                  [
                    10.75,
                    83.43
                  ],
                  [
                    11.0,
                    78.75
                  ],
                  [
                    11.25,
                    74.33
                  ],
                  [
                    11.5,
                    70.15
                  ],
                  [
                    11.75,
                    66.22
                  ],
                  [
                    12.0,
                    62.5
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
      "id": "half-life.p-prac-plan",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how to measure the half-life of a radioactive source with a short half-life (a few minutes).",
      "modelAnswer": "Measure the background count rate first with no source present.\nPlace the source a fixed distance from the detector and record the count rate every 30 s (or minute) for several half-lives.\nSubtract the background, plot count rate against time and read off the time for the count rate to halve (repeat for several halvings and average).",
      "form": "practical"
    },
    {
      "id": "half-life.p-d-curve-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "From the decay curve, how long does it take for the count rate to fall from 800 to 100 counts/minute?",
      "options": [
        {
          "text": "18 hours",
          "correct": true,
          "feedback": "Yes. 3 half-lives of 6 hours."
        },
        {
          "text": "24 hours",
          "feedback": "100 is reached at 18 hours."
        },
        {
          "text": "12 hours",
          "feedback": "That's two."
        },
        {
          "text": "6 hours",
          "feedback": "That's one half-life."
        }
      ],
      "figure": {
        "alt": "Decay curve: count rate falls from 800 counts/minute at time 0, to 400 at 6 hours, 200 at 12 hours and 100 at 18 hours.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / hours",
              "max": 24,
              "ticks": [
                0,
                6,
                12,
                18,
                24
              ]
            },
            "y": {
              "label": "count rate / counts per minute",
              "max": 800,
              "ticks": [
                0,
                200,
                400,
                600,
                800
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    800.0
                  ],
                  [
                    0.5,
                    755.1
                  ],
                  [
                    1.0,
                    712.72
                  ],
                  [
                    1.5,
                    672.72
                  ],
                  [
                    2.0,
                    634.96
                  ],
                  [
                    2.5,
                    599.32
                  ],
                  [
                    3.0,
                    565.69
                  ],
                  [
                    3.5,
                    533.94
                  ],
                  [
                    4.0,
                    503.97
                  ],
                  [
                    4.5,
                    475.68
                  ],
                  [
                    5.0,
                    448.98
                  ],
                  [
                    5.5,
                    423.79
                  ],
                  [
                    6.0,
                    400.0
                  ],
                  [
                    6.5,
                    377.55
                  ],
                  [
                    7.0,
                    356.36
                  ],
                  [
                    7.5,
                    336.36
                  ],
                  [
                    8.0,
                    317.48
                  ],
                  [
                    8.5,
                    299.66
                  ],
                  [
                    9.0,
                    282.84
                  ],
                  [
                    9.5,
                    266.97
                  ],
                  [
                    10.0,
                    251.98
                  ],
                  [
                    10.5,
                    237.84
                  ],
                  [
                    11.0,
                    224.49
                  ],
                  [
                    11.5,
                    211.89
                  ],
                  [
                    12.0,
                    200.0
                  ],
                  [
                    12.5,
                    188.77
                  ],
                  [
                    13.0,
                    178.18
                  ],
                  [
                    13.5,
                    168.18
                  ],
                  [
                    14.0,
                    158.74
                  ],
                  [
                    14.5,
                    149.83
                  ],
                  [
                    15.0,
                    141.42
                  ],
                  [
                    15.5,
                    133.48
                  ],
                  [
                    16.0,
                    125.99
                  ],
                  [
                    16.5,
                    118.92
                  ],
                  [
                    17.0,
                    112.25
                  ],
                  [
                    17.5,
                    105.95
                  ],
                  [
                    18.0,
                    100.0
                  ],
                  [
                    18.5,
                    94.39
                  ],
                  [
                    19.0,
                    89.09
                  ],
                  [
                    19.5,
                    84.09
                  ],
                  [
                    20.0,
                    79.37
                  ],
                  [
                    20.5,
                    74.92
                  ],
                  [
                    21.0,
                    70.71
                  ],
                  [
                    21.5,
                    66.74
                  ],
                  [
                    22.0,
                    63.0
                  ],
                  [
                    22.5,
                    59.46
                  ],
                  [
                    23.0,
                    56.12
                  ],
                  [
                    23.5,
                    52.97
                  ],
                  [
                    24.0,
                    50.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "half-life.p-d-explain",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe the shape of a decay curve (count rate against time) and explain why it never reaches zero.",
      "modelAnswer": "The curve falls steeply at first and then less and less steeply.\nIn each half-life only half of the remaining nuclei decay, so some always remain.",
      "form": "diagram"
    },
    {
      "id": "half-life.p-st-curve",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The graph shows the count rate from a source.",
      "parts": [
        {
          "kind": "written",
          "id": "half-life.p-st-curve-1",
          "question": "State the count rate at the start.",
          "modelAnswer": "800 counts/minute.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "half-life.p-st-curve-2",
          "question": "Use the graph to find the half-life.",
          "modelAnswer": "6 hours.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "half-life.p-st-curve-3",
          "question": "Calculate the count rate after 30 hours.",
          "modelAnswer": "30 hours = 5 half-lives.\n800 ÷ 2⁵ = 25 counts/minute.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Count rate",
                "value": 25.0,
                "unit": "counts/minute"
              }
            ],
            "method": [
              {
                "text": "30 hours is 5 half-lives",
                "sub": "30/6",
                "value": 5.0
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Decay curve: count rate falls from 800 counts/minute at time 0, to 400 at 6 hours, 200 at 12 hours and 100 at 18 hours.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / hours",
              "max": 24,
              "ticks": [
                0,
                6,
                12,
                18,
                24
              ]
            },
            "y": {
              "label": "count rate / counts per minute",
              "max": 800,
              "ticks": [
                0,
                200,
                400,
                600,
                800
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    800.0
                  ],
                  [
                    0.5,
                    755.1
                  ],
                  [
                    1.0,
                    712.72
                  ],
                  [
                    1.5,
                    672.72
                  ],
                  [
                    2.0,
                    634.96
                  ],
                  [
                    2.5,
                    599.32
                  ],
                  [
                    3.0,
                    565.69
                  ],
                  [
                    3.5,
                    533.94
                  ],
                  [
                    4.0,
                    503.97
                  ],
                  [
                    4.5,
                    475.68
                  ],
                  [
                    5.0,
                    448.98
                  ],
                  [
                    5.5,
                    423.79
                  ],
                  [
                    6.0,
                    400.0
                  ],
                  [
                    6.5,
                    377.55
                  ],
                  [
                    7.0,
                    356.36
                  ],
                  [
                    7.5,
                    336.36
                  ],
                  [
                    8.0,
                    317.48
                  ],
                  [
                    8.5,
                    299.66
                  ],
                  [
                    9.0,
                    282.84
                  ],
                  [
                    9.5,
                    266.97
                  ],
                  [
                    10.0,
                    251.98
                  ],
                  [
                    10.5,
                    237.84
                  ],
                  [
                    11.0,
                    224.49
                  ],
                  [
                    11.5,
                    211.89
                  ],
                  [
                    12.0,
                    200.0
                  ],
                  [
                    12.5,
                    188.77
                  ],
                  [
                    13.0,
                    178.18
                  ],
                  [
                    13.5,
                    168.18
                  ],
                  [
                    14.0,
                    158.74
                  ],
                  [
                    14.5,
                    149.83
                  ],
                  [
                    15.0,
                    141.42
                  ],
                  [
                    15.5,
                    133.48
                  ],
                  [
                    16.0,
                    125.99
                  ],
                  [
                    16.5,
                    118.92
                  ],
                  [
                    17.0,
                    112.25
                  ],
                  [
                    17.5,
                    105.95
                  ],
                  [
                    18.0,
                    100.0
                  ],
                  [
                    18.5,
                    94.39
                  ],
                  [
                    19.0,
                    89.09
                  ],
                  [
                    19.5,
                    84.09
                  ],
                  [
                    20.0,
                    79.37
                  ],
                  [
                    20.5,
                    74.92
                  ],
                  [
                    21.0,
                    70.71
                  ],
                  [
                    21.5,
                    66.74
                  ],
                  [
                    22.0,
                    63.0
                  ],
                  [
                    22.5,
                    59.46
                  ],
                  [
                    23.0,
                    56.12
                  ],
                  [
                    23.5,
                    52.97
                  ],
                  [
                    24.0,
                    50.0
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
      "id": "half-life.p-two-sources",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Source A has a half-life of 2 hours; source B has a half-life of 6 hours. Both start with the same count rate. After 6 hours, how do they compare?",
      "options": [
        {
          "text": "A is at 1/3",
          "feedback": "Count half-lives: 3 for A."
        },
        {
          "text": "A's count rate is 1/8 of its start; B's is 1/2",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both are at 1/2",
          "feedback": "A has had 3 half-lives."
        },
        {
          "text": "B is at 1/8",
          "feedback": "B has had only 1 half-life."
        }
      ]
    },
    {
      "id": "half-life.p-15-16",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long does it take for 15/16 of a sample to decay, if the half-life is 3 years?",
      "options": [
        {
          "text": "45 years",
          "feedback": "15/16 decayed means 1/16 left: 4 half-lives."
        },
        {
          "text": "9 years",
          "feedback": "That leaves 1/8."
        },
        {
          "text": "3 years",
          "feedback": "That's half."
        },
        {
          "text": "12 years",
          "correct": true,
          "feedback": "Yes. 1/16 remains after 4 half-lives."
        }
      ]
    },
    {
      "id": "half-life.p-age",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A sample of old wood has 1/4 of the carbon-14 activity of new wood. Carbon-14 has a half-life of 5700 years. How old is the wood?",
      "options": [
        {
          "text": "About 11 400 years",
          "correct": true,
          "feedback": "Yes. 2 half-lives."
        },
        {
          "text": "5700 years",
          "feedback": "That gives 1/2."
        },
        {
          "text": "1425 years",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "22 800 years",
          "feedback": "That gives 1/16."
        }
      ]
    },
    {
      "id": "half-life.p-def-curve",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State why a decay curve never reaches zero.",
      "modelAnswer": "In each half-life only half of the remaining nuclei decay, so some always remain.",
      "form": "definition"
    },
    {
      "id": "half-life.p-calc-bg-hl",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a source's measured count rates are 335 counts/minute at the start and 95 counts/minute after 24 minutes. The background is 15 counts/minute. Calculate the half-life.",
      "modelAnswer": "Corrected: 335 − 15 = 320 and 95 − 15 = 80 counts/minute.\n320 → 160 → 80 is 2 half-lives.\nHalf-life = 24 ÷ 2 = 12 minutes.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Half-life",
            "value": 12.0,
            "unit": "minutes"
          }
        ],
        "method": [
          {
            "text": "Corrected start: 335 − 15 = 320",
            "sub": "335-15",
            "value": 320.0
          },
          {
            "text": "Corrected end: 95 − 15 = 80",
            "sub": "95-15",
            "value": 80.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-calc-age",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A rock sample contains 1/8 of the original amount of a radioactive isotope. The isotope's half-life is 1.3 × 10⁹ years. Calculate the age of the rock.",
      "modelAnswer": "1/8 left means 3 half-lives.\nAge = 3 × 1.3 × 10⁹ = 3.9 × 10⁹ years.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Age",
            "value": 3900000000.0,
            "unit": "years"
          }
        ],
        "method": [
          {
            "text": "1/8 left means 3 half-lives",
            "value": 3.0
          }
        ]
      }
    },
    {
      "id": "half-life.p-x-bg-curve",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the graph shows measured count rates (background not subtracted). The background is 40 counts/minute. Find the half-life.",
      "answer": 10,
      "tolerance": 0.5,
      "explanation": "Corrected count rate at the start = 640 − 40 = 600. Half of this is 300, so look for a measured value of 340: this is at 10 minutes. Half-life = 10 minutes.",
      "form": "practical",
      "unit": "minutes",
      "units": [
        "min",
        "mins",
        "minute"
      ],
      "figure": {
        "alt": "Decay curve that includes background: count rate falls from 640 counts/minute at time 0 towards a steady 40 counts/minute; it is 340 at 10 minutes, 190 at 20 minutes and 115 at 30 minutes.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / minutes",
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
              "label": "count rate / counts per minute",
              "max": 700,
              "ticks": [
                0,
                100,
                200,
                300,
                400,
                500,
                600,
                700
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    640.0
                  ],
                  [
                    1.25,
                    590.2
                  ],
                  [
                    2.5,
                    544.54
                  ],
                  [
                    3.75,
                    502.66
                  ],
                  [
                    5.0,
                    464.26
                  ],
                  [
                    6.25,
                    429.05
                  ],
                  [
                    7.5,
                    396.76
                  ],
                  [
                    8.75,
                    367.15
                  ],
                  [
                    10.0,
                    340.0
                  ],
                  [
                    11.25,
                    315.1
                  ],
                  [
                    12.5,
                    292.27
                  ],
                  [
                    13.75,
                    271.33
                  ],
                  [
                    15.0,
                    252.13
                  ],
                  [
                    16.25,
                    234.53
                  ],
                  [
                    17.5,
                    218.38
                  ],
                  [
                    18.75,
                    203.58
                  ],
                  [
                    20.0,
                    190.0
                  ],
                  [
                    21.25,
                    177.55
                  ],
                  [
                    22.5,
                    166.13
                  ],
                  [
                    23.75,
                    155.67
                  ],
                  [
                    25.0,
                    146.07
                  ],
                  [
                    26.25,
                    137.26
                  ],
                  [
                    27.5,
                    129.19
                  ],
                  [
                    28.75,
                    121.79
                  ],
                  [
                    30.0,
                    115.0
                  ],
                  [
                    31.25,
                    108.78
                  ],
                  [
                    32.5,
                    103.07
                  ],
                  [
                    33.75,
                    97.83
                  ],
                  [
                    35.0,
                    93.03
                  ],
                  [
                    36.25,
                    88.63
                  ],
                  [
                    37.5,
                    84.6
                  ],
                  [
                    38.75,
                    80.89
                  ],
                  [
                    40.0,
                    77.5
                  ],
                  [
                    41.25,
                    74.39
                  ],
                  [
                    42.5,
                    71.53
                  ],
                  [
                    43.75,
                    68.92
                  ],
                  [
                    45.0,
                    66.52
                  ],
                  [
                    46.25,
                    64.32
                  ],
                  [
                    47.5,
                    62.3
                  ],
                  [
                    48.75,
                    60.45
                  ],
                  [
                    50.0,
                    58.75
                  ],
                  [
                    51.25,
                    57.19
                  ],
                  [
                    52.5,
                    55.77
                  ],
                  [
                    53.75,
                    54.46
                  ],
                  [
                    55.0,
                    53.26
                  ],
                  [
                    56.25,
                    52.16
                  ],
                  [
                    57.5,
                    51.15
                  ],
                  [
                    58.75,
                    50.22
                  ],
                  [
                    60.0,
                    49.38
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "half-life.p-x-sample",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A radioactive sample has an activity of 2400 counts/s. Its half-life is 15 minutes. Calculate its activity after 1 hour.",
      "answer": 150,
      "tolerance": 1,
      "explanation": "1 hour = 4 half-lives: 2400 → 1200 → 600 → 300 → 150 counts/s.",
      "form": "practical",
      "unit": "counts/s",
      "units": [
        "counts/sec",
        "count/s",
        "/s",
        "counts per second"
      ]
    },
    {
      "id": "half-life.p-x-hl-short",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is it hard to measure the half-life of an isotope with a half-life of thousands of years by watching the count rate fall?",
      "options": [
        {
          "text": "It decays too fast",
          "feedback": "It decays very slowly."
        },
        {
          "text": "Its radiation can't be detected",
          "feedback": "It can; the change is too small to measure."
        },
        {
          "text": "The count rate changes far too little during an experiment",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its half-life changes",
          "feedback": "Half-life is constant."
        }
      ],
      "form": "practical"
    },
    {
      "id": "half-life.p-d-bg-curve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** on the graph of measured count rate, what is the count rate due to the source alone at 30 minutes?",
      "options": [
        {
          "text": "155 counts/minute",
          "feedback": "Subtract, don't add."
        },
        {
          "text": "40 counts/minute",
          "feedback": "That's the background."
        },
        {
          "text": "115 counts/minute",
          "feedback": "Subtract the background."
        },
        {
          "text": "75 counts/minute",
          "correct": true,
          "feedback": "Yes. 115 − 40 background."
        }
      ],
      "figure": {
        "alt": "Decay curve that includes background: count rate falls from 640 counts/minute at time 0 towards a steady 40 counts/minute; it is 340 at 10 minutes, 190 at 20 minutes and 115 at 30 minutes.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / minutes",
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
              "label": "count rate / counts per minute",
              "max": 700,
              "ticks": [
                0,
                100,
                200,
                300,
                400,
                500,
                600,
                700
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    640.0
                  ],
                  [
                    1.25,
                    590.2
                  ],
                  [
                    2.5,
                    544.54
                  ],
                  [
                    3.75,
                    502.66
                  ],
                  [
                    5.0,
                    464.26
                  ],
                  [
                    6.25,
                    429.05
                  ],
                  [
                    7.5,
                    396.76
                  ],
                  [
                    8.75,
                    367.15
                  ],
                  [
                    10.0,
                    340.0
                  ],
                  [
                    11.25,
                    315.1
                  ],
                  [
                    12.5,
                    292.27
                  ],
                  [
                    13.75,
                    271.33
                  ],
                  [
                    15.0,
                    252.13
                  ],
                  [
                    16.25,
                    234.53
                  ],
                  [
                    17.5,
                    218.38
                  ],
                  [
                    18.75,
                    203.58
                  ],
                  [
                    20.0,
                    190.0
                  ],
                  [
                    21.25,
                    177.55
                  ],
                  [
                    22.5,
                    166.13
                  ],
                  [
                    23.75,
                    155.67
                  ],
                  [
                    25.0,
                    146.07
                  ],
                  [
                    26.25,
                    137.26
                  ],
                  [
                    27.5,
                    129.19
                  ],
                  [
                    28.75,
                    121.79
                  ],
                  [
                    30.0,
                    115.0
                  ],
                  [
                    31.25,
                    108.78
                  ],
                  [
                    32.5,
                    103.07
                  ],
                  [
                    33.75,
                    97.83
                  ],
                  [
                    35.0,
                    93.03
                  ],
                  [
                    36.25,
                    88.63
                  ],
                  [
                    37.5,
                    84.6
                  ],
                  [
                    38.75,
                    80.89
                  ],
                  [
                    40.0,
                    77.5
                  ],
                  [
                    41.25,
                    74.39
                  ],
                  [
                    42.5,
                    71.53
                  ],
                  [
                    43.75,
                    68.92
                  ],
                  [
                    45.0,
                    66.52
                  ],
                  [
                    46.25,
                    64.32
                  ],
                  [
                    47.5,
                    62.3
                  ],
                  [
                    48.75,
                    60.45
                  ],
                  [
                    50.0,
                    58.75
                  ],
                  [
                    51.25,
                    57.19
                  ],
                  [
                    52.5,
                    55.77
                  ],
                  [
                    53.75,
                    54.46
                  ],
                  [
                    55.0,
                    53.26
                  ],
                  [
                    56.25,
                    52.16
                  ],
                  [
                    57.5,
                    51.15
                  ],
                  [
                    58.75,
                    50.22
                  ],
                  [
                    60.0,
                    49.38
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
      "id": "half-life.p-d-sketch-bg",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a source gives 500 counts/minute above a background of 50 counts/minute at the start, and has a half-life of 10 minutes. Sketch the measured count rate (including background) for 50 minutes.",
      "x": {
        "label": "time / minutes",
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
      "y": {
        "label": "count rate",
        "max": 600,
        "ticks": [
          0,
          100,
          200,
          300,
          400,
          500,
          600
        ]
      },
      "segments": [
        {
          "from": 0.5,
          "to": 49.5,
          "shape": "fall",
          "label": "Falls, getting less steep, levelling towards 50"
        }
      ],
      "model": [
        [
          0,
          550
        ],
        [
          10,
          300
        ],
        [
          20,
          175
        ],
        [
          30,
          112
        ],
        [
          40,
          81
        ],
        [
          50,
          66
        ]
      ],
      "explanation": "Starts at 550, falls to 300 at 10 minutes and 175 at 20 minutes, and levels off towards the background of 50 counts/minute (not zero).",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 550,
          "tolX": 1,
          "tolY": 50,
          "label": "Starts at 550"
        },
        {
          "x": 10,
          "y": 300,
          "tolX": 1.5,
          "tolY": 40,
          "label": "300 after one half-life"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "half-life.p-st-bg-half",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a student records measured count rates from a source: 0 min, 410; 4 min, 230; 8 min, 140; 12 min, 95 counts/minute. The background is 50 counts/minute.",
      "parts": [
        {
          "kind": "written",
          "id": "half-life.p-st-bg-half-1",
          "question": "Calculate the corrected count rate at 0 minutes and at 8 minutes.",
          "modelAnswer": "0 min: 410 − 50 = 360.\n8 min: 140 − 50 = 90.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Corrected count rate at 0 min",
                "value": 360.0,
                "unit": "counts/minute"
              },
              {
                "label": "Corrected count rate at 8 min",
                "value": 90.0,
                "unit": "counts/minute"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "half-life.p-st-bg-half-2",
          "question": "Use these values to find the half-life.",
          "modelAnswer": "360 → 180 → 90 is 2 half-lives in 8 minutes.\nHalf-life = 4 minutes.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "half-life.p-st-bg-half-3",
          "question": "Explain why the count rates don't fall smoothly in practice.",
          "modelAnswer": "Radioactive decay is random, so counts fluctuate.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
