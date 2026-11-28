import type { Topic } from "../../schema";

export const loadExtension: Topic = {
  id: "load-extension",
  title: "Stretching springs: load and extension",
  summary: "Bathroom scales, car suspensions and bungee cords all rely on how springs stretch. Double the load, double the stretch, up to a limit.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A spring is 10 cm long. Hang a 2 N weight on it and it becomes 14 cm long."],
      question: {
        kind: "mcq",
        id: "load-extension.extension",
        question: "What is its extension?",
        options: [
          { text: "4 cm", correct: true, feedback: "Yes. Extension = stretched length − original length = 14 − 10 = 4 cm." },
          { text: "14 cm", feedback: "That's the new length. Extension is how much **longer** it got." },
          { text: "24 cm", feedback: "Extension is a difference, not a sum: 14 − 10." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Forces can change an object's **size and shape**: squash a ball, bend a ruler, stretch a spring.",
        "For a spring, the force pulling it is the **load** (often the weight of masses hung on it). The increase in length is the **extension**: always stretched length minus original length.",
        "Plot load against extension and, for a spring, you get a straight line through the origin: double the load, double the extension. Extension is **proportional** to load.",
      ],
    },
    {
      type: "visual",
      visual: "spring-load",
      caption: "Add load. Up to 5 N the graph is straight; beyond the limit of proportionality it curves.",
    },
    {
      type: "name-it",
      term: "Spring constant",
      intro: "Extended",
      statement:
        "The spring constant is the force per unit extension. A stiff spring has a large k. The limit of proportionality is the point beyond which the load–extension graph is no longer a straight line.",
      formula: "k = \\frac{F}{x} \\qquad \\text{unit: N/m (or N/cm)}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "load-extension.predict",
        question: "A spring stretches 3.0 cm when the load is 1.5 N. It stays within its limit of proportionality. What extension does a 4.5 N load produce?",
        options: [
          { text: "9.0 cm", correct: true, feedback: "Yes. Three times the load gives three times the extension: k = 1.5 ÷ 3.0 = 0.50 N/cm, so x = 4.5 ÷ 0.50 = 9.0 cm." },
          { text: "4.5 cm", feedback: "The extension isn't equal to the load. It's proportional: triple the load, triple the extension." },
          { text: "6.0 cm", feedback: "That adds 3 cm for the extra 3 N, but the spring stretches 2 cm per newton." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The experiment.** Clamp a spring to a stand next to a vertical metre rule. Note the pointer's position with no load. Add masses (say 100 g = 0.98 N each), reading the pointer each time with your eye level with it. Extension = reading − original reading.",
        "Make it fair and accurate: let the spring stop bouncing before you read, use a set square or pointer to read the rule, and remove the masses again to check the spring returns to its original length.",
        "A rubber band gives a curved graph from the start: its extension is not proportional to load.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "load-extension.length",
        question: "A student plots stretched **length** against load instead of extension. What does the graph look like for a spring obeying proportionality?",
        options: [
          { text: "A straight line that does not pass through the origin", correct: true, feedback: "Yes. At zero load the length is the original length, not zero, so the line starts above the origin." },
          { text: "A straight line through the origin", feedback: "Only extension starts at zero. The length at zero load is the original length." },
          { text: "A curve", feedback: "Length = original length + extension, so it's still straight, just shifted up." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A trampoline spring has $k$ = 4500 N/m. A gymnast's landing stretches it by 0.12 m. Find the force on the spring. Then find the extension when the force is 270 N.",
      steps: [
        "$F = kx = 4500 \\times 0.12$ $= 540$ N.",
        "For 270 N: $x = \\dfrac{F}{k} = \\dfrac{270}{4500}$ $= 0.060$ m.",
        "Half the force, half the extension: as long as the spring stays below its limit of proportionality.",
      ],
      answer: "540 N; then 0.060 m (6.0 cm).",
    },
    {
      type: "explain-it",
      id: "load-extension.teach",
      prompt: "Teach it: describe how to investigate the extension of a spring with load, what the graph shows, and what the limit of proportionality is.",
      modelAnswer:
        "Hang the spring from a clamp beside a vertical metre rule and record the pointer reading with no load. Add equal masses one at a time, reading the rule each time at eye level once the spring is still, and calculate extension = reading − original reading. Plot load (N) against extension. For a spring the graph is a straight line through the origin, so extension is proportional to load; the gradient relates to the spring constant k = F/x. Beyond the limit of proportionality the graph curves, because extension is no longer proportional to load.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "load-extension.exam-k",
          question: "A spring extends by 5.0 cm under a load of 2.0 N. What is its spring constant?",
          options: [
            { text: "40 N/m", correct: true, feedback: "Yes. 5.0 cm = 0.050 m; k = 2.0 ÷ 0.050 = 40 N/m." },
            { text: "0.40 N/m", feedback: "Convert 5.0 cm to 0.050 m, then divide: 2.0 ÷ 0.050." },
            { text: "10 N/m", feedback: "k = F ÷ x, not F × x." },
            { text: "2.5 N/m", feedback: "That's x ÷ F in cm/N. k = F ÷ x." },
          ],
        },
        {
          format: "practical",
          kind: "written",
          id: "load-extension.exam-precautions",
          question:
            "In a spring experiment, suggest two precautions that would improve the accuracy of the extension readings. [2]",
          modelAnswer:
            "Read the scale with the eye level with the pointer (to avoid parallax error), and wait for the spring to stop oscillating before taking each reading.\nUse a pointer fixed to the bottom of the spring and a metre rule clamped vertically (checked with a set square), and repeat each reading while unloading to check.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "load-extension.exam-lop",
          question: "Define the limit of proportionality. [1]",
          modelAnswer: "The point beyond which the extension is no longer proportional to the load (the load–extension graph stops being a straight line).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Extension", meaning: "The increase in length of a spring or material: stretched length − original length." },
        { term: "Spring constant (Extended)", meaning: "Force per unit extension." },
        { term: "Limit of proportionality (Extended)", meaning: "The point beyond which the extension is no longer proportional to the load; the end of the straight-line section of a load–extension graph." },
      ],
      formulas: [{ tex: "k = \\frac{F}{x}", note: "F = kx; x = F/k (Extended).", units: "N/m" }],
      points: [
        "Forces can change the size and shape of an object.",
        "Spring: load–extension graph is a straight line through the origin, up to the limit of proportionality.",
        "Rubber band: a curve, not proportional.",
        "Stiffer spring: larger k, steeper load–extension graph (load on the y-axis).",
      ],
      mistakes: [
        "Don't use stretched length as extension.",
        "Don't forget to convert cm to m when k is in N/m.",
        "Don't confuse the limit of proportionality with the elastic limit (not needed at IGCSE).",
      ],
      examTips: [
        "Mark the limit of proportionality where the straight line ends and the curve begins.",
        "Describing the experiment: clamp, metre rule, pointer, add equal masses, read at eye level, calculate extension, plot graph.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "load-extension.p-ext",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A spring is 15.0 cm long. With a load on it, it is 18.6 cm long. What is its extension?",
      "options": [
        {
          "text": "15.0 cm",
          "feedback": "That's the original length."
        },
        {
          "text": "18.6 cm",
          "feedback": "That's the stretched length. Subtract the original length."
        },
        {
          "text": "33.6 cm",
          "feedback": "Extension is the difference, not the sum."
        },
        {
          "text": "3.6 cm",
          "correct": true,
          "feedback": "Yes. Extension = 18.6 − 15.0 = 3.6 cm."
        }
      ]
    },
    {
      "id": "load-extension.p-def-extension",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the extension of a spring.",
      "modelAnswer": "Extension is the increase in length of the spring: stretched length − original length.",
      "form": "definition"
    },
    {
      "id": "load-extension.p-short-effects",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Forces can change the size and shape of objects. Give two everyday examples of this.",
      "modelAnswer": "Squeezing a sponge or stress ball changes its shape (it is compressed).\nStretching a rubber band or a spring changes its size (it gets longer).",
      "form": "short"
    },
    {
      "id": "load-extension.p-calc-predict",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A spring's extension is proportional to the load. A 2.0 N load gives an extension of 5.0 cm. Calculate the extension for a 3.0 N load.",
      "modelAnswer": "The extension per newton is 5.0 ÷ 2.0 = 2.5 cm/N.\nSo the extension for a 3.0 N load is 3.0 × 2.5 = 7.5 cm.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Extension for 3.0 N",
            "value": 7.5,
            "unit": "cm"
          }
        ],
        "method": [
          {
            "text": "Extension per newton: 5.0 ÷ 2.0 = 2.5 cm/N (or scales by 3.0 ÷ 2.0)",
            "sub": [
              "3*2.5",
              "5*1.5",
              "5/2"
            ],
            "value": 2.5
          }
        ]
      }
    },
    {
      "id": "load-extension.p-desc-spring",
      "kind": "written",
      "marks": 4,
      "level": "easy",
      "question": "Describe an experiment to investigate how the extension of a spring depends on the load on it.",
      "modelAnswer": "Hang the spring from a clamp next to a vertical metre rule and record the position of its lower end (or a pointer) with no load.\nAdd masses one at a time (for example 100 g, which is about 1 N each) and record the new position each time.\nRead the rule at eye level, after the spring has stopped moving, and calculate each extension = new reading − original reading.\nPlot a graph of load against extension.",
      "form": "descriptive"
    },
    {
      "id": "load-extension.p-prac-read",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student reads the length of a stretched spring against a metre rule. Suggest two ways to make each reading accurate.",
      "modelAnswer": "Wait for the spring to stop bouncing before reading.\nRead the rule with the eye level with the pointer (to avoid parallax error), using a pointer attached to the bottom of the spring.",
      "form": "practical"
    },
    {
      "id": "load-extension.p-st-spring-table",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A student hangs loads on a spring and records its length: 0 N, 12.0 cm; 1.0 N, 14.5 cm; 2.0 N, 17.0 cm; 3.0 N, 19.5 cm; 4.0 N, 22.0 cm.",
      "parts": [
        {
          "kind": "written",
          "id": "load-extension.p-st-spring-table-1",
          "question": "Calculate the extension for each load.",
          "modelAnswer": "Extension = length − 12.0 cm for each load.\nThe extensions are 0, 2.5, 5.0, 7.5 and 10.0 cm.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-spring-table-2",
          "question": "State the relationship between the load and the extension, and explain how the data show it.",
          "modelAnswer": "The extension is proportional to the load.\nEach extra 1.0 N gives the same extra extension of 2.5 cm (doubling the load doubles the extension).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-spring-table-3",
          "question": "Predict the length of the spring with a 2.5 N load.",
          "modelAnswer": "Extension = 2.5 × 2.5 = 6.25 cm.\nSo the predicted length is 12.0 + 6.25 = 18.25 cm (about 18.3 cm).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Predicted length",
                "value": 18.25,
                "unit": "cm"
              }
            ],
            "method": [
              {
                "text": "Extension = 2.5 × 2.5 = 6.25 cm, added to 12.0 cm",
                "value": 6.25
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "load-extension.p-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A spring stretches by 4.0 cm when the load on it is 6.0 N. What is its spring constant?",
      "options": [
        {
          "text": "0.67 N/m",
          "feedback": "That's x ÷ F in cm/N."
        },
        {
          "text": "150 N/m",
          "correct": true,
          "feedback": "Yes. 4.0 cm = 0.040 m; k = 6.0 ÷ 0.040 = 150 N/m."
        },
        {
          "text": "24 N/m",
          "feedback": "k = F ÷ x, not F × x."
        },
        {
          "text": "1.5 N/m",
          "feedback": "Convert 4.0 cm to 0.040 m before dividing."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-def-k",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define the spring constant, and state what a large spring constant tells you about a spring.",
      "modelAnswer": "The spring constant is the force per unit extension (k = F ÷ x).\nA large spring constant means the spring is stiff: it needs a large force for a small extension.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "load-extension.p-def-lop",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define the limit of proportionality of a spring, and describe how it can be recognised on a load–extension graph.",
      "modelAnswer": "The limit of proportionality is the point beyond which the extension is no longer proportional to the load.\nOn the graph it is the point where the straight line through the origin ends and the line starts to curve.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "load-extension.p-calc-k-ext",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A car's suspension spring has a spring constant of 30 000 N/m. Calculate the extra compression when a 1200 N passenger sits in the car (within the limit of proportionality), in cm.",
      "modelAnswer": "x = F ÷ k = 1200 ÷ 30 000.\nSo the compression is 0.040 m.\nIn centimetres the spring is compressed by 4.0 cm.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Compression",
            "value": 4.0,
            "unit": "cm",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses x = F ÷ k: 1200 ÷ 30 000",
            "eq": "spring",
            "sub": "1200/30000"
          },
          {
            "text": "Compression 0.040 m",
            "value": 0.04
          }
        ]
      }
    },
    {
      "id": "load-extension.p-desc-graph",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "The load–extension graph is for a spring. Describe what the graph shows, and use it to find the spring constant.",
      "modelAnswer": "From the origin to point P the graph is a straight line, so the extension is proportional to the load.\nP is the limit of proportionality: beyond it the graph curves and the extension increases more for each extra newton.\nUp to P, the spring constant k = F ÷ x = 4.0 N ÷ 0.080 m.\nSo the spring constant is 50 N/m.",
      "figure": {
        "alt": "Load–extension graph for a spring: a straight line through the origin to (8.0 cm, 4.0 N), marked P; beyond P the line curves, reaching (14 cm, 5.0 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "extension / cm",
              "max": 15,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10,
                12,
                14
              ]
            },
            "y": {
              "label": "load / N",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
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
                    8,
                    4
                  ]
                ]
              },
              {
                "points": [
                  [
                    8,
                    4
                  ],
                  [
                    10,
                    4.5
                  ],
                  [
                    12,
                    4.8
                  ],
                  [
                    14,
                    5
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  8,
                  4
                ],
                "text": "P",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "load-extension.p-prac-two-springs",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to find out which of two springs is stiffer, and how to calculate their spring constants.",
      "modelAnswer": "Hang each spring in turn from a clamp beside a vertical metre rule and record its unstretched length.\nAdd the same set of loads (for example 1 N to 5 N) to each spring and record the extension each time.\nPlot load against extension for each spring; use the straight-line part to find k = F ÷ x (the gradient).\nThe spring with the larger spring constant (steeper load–extension line) is the stiffer one.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "load-extension.p-st-loadgraph",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "The graph shows the load–extension graph for a spring used in a toy.",
      "parts": [
        {
          "kind": "written",
          "id": "load-extension.p-st-loadgraph-1",
          "question": "State the name of point P.",
          "modelAnswer": "P is the limit of proportionality.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-loadgraph-2",
          "question": "Calculate the spring constant of the spring.",
          "modelAnswer": "k = F ÷ x = 4.0 ÷ 0.080.\nSo the spring constant is 50 N/m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Spring constant",
                "value": 50.0,
                "unit": "N/m"
              }
            ],
            "method": [
              {
                "text": "Uses k = F ÷ x with values from the line: 4.0 ÷ 0.080",
                "eq": "spring",
                "sub": [
                  "4/0.08",
                  "4/8"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-loadgraph-3",
          "question": "Calculate the extension produced by a load of 2.5 N.",
          "modelAnswer": "x = F ÷ k = 2.5 ÷ 50 = 0.050 m.\nSo the extension produced is 5.0 cm.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Extension",
                "value": 5.0,
                "unit": "cm",
                "ecf": "2.5 / p2 * 100"
              }
            ],
            "method": [
              {
                "text": "Uses x = F ÷ k: 2.5 ÷ 50",
                "eq": "spring",
                "sub": "2.5/50"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-loadgraph-4",
          "question": "Explain why the extension for a 5.0 N load cannot be calculated using the spring constant.",
          "modelAnswer": "A 5.0 N load is beyond the limit of proportionality.\nThere the extension is no longer proportional to the load, so k = F ÷ x no longer applies.",
          "marks": 2
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Load–extension graph for a spring: a straight line through the origin to (8.0 cm, 4.0 N), marked P; beyond P the line curves, reaching (14 cm, 5.0 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "extension / cm",
              "max": 15,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10,
                12,
                14
              ]
            },
            "y": {
              "label": "load / N",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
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
                    8,
                    4
                  ]
                ]
              },
              {
                "points": [
                  [
                    8,
                    4
                  ],
                  [
                    10,
                    4.5
                  ],
                  [
                    12,
                    4.8
                  ],
                  [
                    14,
                    5
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  8,
                  4
                ],
                "text": "P",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "load-extension.p-lop-read",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Using the load–extension graph, what extension does a 3.0 N load produce?",
      "options": [
        {
          "text": "4.5 cm",
          "feedback": "Use proportionality: 3.0 ÷ 4.0 × 8.0 cm."
        },
        {
          "text": "8.0 cm",
          "feedback": "That's the extension for 4.0 N."
        },
        {
          "text": "3.0 cm",
          "feedback": "The extension isn't equal to the load in newtons; read the graph or use k = 50 N/m."
        },
        {
          "text": "6.0 cm",
          "correct": true,
          "feedback": "Yes. Up to P, extension is proportional: 3.0 N is three-quarters of 4.0 N, so 0.75 × 8.0 cm."
        }
      ],
      "figure": {
        "alt": "Load–extension graph for a spring: a straight line through the origin to (8.0 cm, 4.0 N), marked P; beyond P the line curves, reaching (14 cm, 5.0 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "extension / cm",
              "max": 15,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10,
                12,
                14
              ]
            },
            "y": {
              "label": "load / N",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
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
                    8,
                    4
                  ]
                ]
              },
              {
                "points": [
                  [
                    8,
                    4
                  ],
                  [
                    10,
                    4.5
                  ],
                  [
                    12,
                    4.8
                  ],
                  [
                    14,
                    5
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  8,
                  4
                ],
                "text": "P",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "load-extension.p-def-proportional",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain what is meant by \"extension is proportional to load\", how this appears on a load–extension graph, and what the limit of proportionality is.",
      "modelAnswer": "It means that if the load is doubled, the extension doubles: the ratio of load to extension (the spring constant) stays the same.\nOn a load–extension graph this appears as a straight line through the origin.\nThe limit of proportionality is the point beyond which this is no longer true, where the line stops being straight.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "load-extension.p-calc-bungee",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A bungee cord behaves like a spring with $k$ = 80 N/m up to its limit of proportionality at an extension of 15 m. A 70 kg jumper hangs at rest on it. Calculate the extension and state whether it is within the limit. ($g$ = 9.8 N/kg)",
      "modelAnswer": "The jumper's weight = mg = 70 × 9.8 = 686 N, which equals the tension in the cord at rest.\nExtension x = F ÷ k = 686 ÷ 80.\nSo the extension of the cord is 8.6 m.\nThis is less than 15 m, so it is within the limit of proportionality.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Extension",
            "value": 8.575,
            "unit": "m"
          },
          {
            "label": "Is it within the limit of proportionality?",
            "choices": [
              "Yes, within the limit",
              "No, beyond it"
            ],
            "correct": 0,
            "ecf": "a1 < 15 ? 0 : 1"
          }
        ],
        "method": [
          {
            "text": "Weight of the jumper = 70 × 9.8 = 686 N",
            "eq": "weight",
            "value": 686.0
          },
          {
            "text": "Uses x = F ÷ k: 686 ÷ 80",
            "eq": "spring",
            "sub": "686/80"
          }
        ]
      }
    },
    {
      "id": "load-extension.p-prac-plan-lop",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to find the spring constant of a spring and its limit of proportionality. Include the measurements, precautions and how you would process the results.",
      "modelAnswer": "Clamp the spring vertically beside a metre rule fixed vertically, with a pointer on the spring, and record the pointer reading with no load.\nAdd 100 g masses (about 1 N) one at a time, recording the pointer reading each time at eye level once the spring is still.\nContinue well past the expected limit, and calculate each extension = reading − original reading.\nPlot load against extension and draw a best-fit line; the limit of proportionality is where the straight line starts to curve.\nThe spring constant is the gradient (load ÷ extension, in N/m) of the straight-line section; check for permanent stretch by unloading.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "load-extension.p-st-bungee",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A designer tests a bungee cord. It extends 2.0 m when a load of 300 N hangs from it, and follows a straight load–extension line up to 900 N.",
      "parts": [
        {
          "kind": "written",
          "id": "load-extension.p-st-bungee-1",
          "question": "Calculate the spring constant of the cord.",
          "modelAnswer": "k = F ÷ x = 300 ÷ 2.0.\nSo the spring constant of the cord is 150 N/m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Spring constant",
                "value": 150.0,
                "unit": "N/m"
              }
            ],
            "method": [
              {
                "text": "Uses k = F ÷ x: 300 ÷ 2.0",
                "eq": "spring",
                "sub": "300/2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-bungee-2",
          "question": "Calculate the extension when a 750 N jumper hangs at rest on the cord.",
          "modelAnswer": "x = F ÷ k = 750 ÷ 150.\nSo the extension when the jumper hangs at rest is 5.0 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Extension",
                "value": 5.0,
                "unit": "m",
                "ecf": "750 / p1"
              }
            ],
            "method": [
              {
                "text": "Uses x = F ÷ k: 750 ÷ 150",
                "eq": "spring",
                "sub": "750/150"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-bungee-3",
          "question": "State what is meant by the limit of proportionality, and give its value for this cord in newtons.",
          "modelAnswer": "It is the point beyond which the extension is no longer proportional to the load.\nFor this cord it is at a load of 900 N.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "load-extension.p-st-bungee-4",
          "question": "Explain why a heavier jumper, 1000 N, could not use this cord with the same calculation.",
          "modelAnswer": "A 1000 N load is beyond the limit of proportionality of 900 N.\nThe extension would no longer be proportional to the load, so x = F ÷ k could not be used to predict it.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "load-extension.p-m-ext",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A spring is 12.0 cm long. With a weight hanging on it, it is 15.5 cm long. What is the extension?",
      "options": [
        {
          "text": "27.5 cm",
          "feedback": "Subtract, don't add."
        },
        {
          "text": "3.5 cm",
          "correct": true,
          "feedback": "Yes. 15.5 − 12.0."
        },
        {
          "text": "12.0 cm",
          "feedback": "That's the original length."
        },
        {
          "text": "15.5 cm",
          "feedback": "That's the new length."
        }
      ]
    },
    {
      "id": "load-extension.p-m-effects",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these can a force do to an object?",
      "options": [
        {
          "text": "Change its mass",
          "feedback": "A force doesn't change the quantity of matter."
        },
        {
          "text": "Change its density by adding matter",
          "feedback": "Forces don't add matter."
        },
        {
          "text": "Change its size and shape",
          "correct": true,
          "feedback": "Yes, and change its speed or direction."
        },
        {
          "text": "Nothing, unless it is moving",
          "feedback": "Forces can squash, stretch or start things moving."
        }
      ]
    },
    {
      "id": "load-extension.p-m-predict",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A spring stretches 2.0 cm for each 1.0 N of load (below its limit of proportionality). What is the extension with a 3.0 N load?",
      "options": [
        {
          "text": "1.5 cm",
          "feedback": "That divides; the extension grows with the load."
        },
        {
          "text": "6.0 cm",
          "correct": true,
          "feedback": "Yes. Extension is proportional to load: 3 × 2.0 cm."
        },
        {
          "text": "3.0 cm",
          "feedback": "Each newton gives 2.0 cm, not 1.0 cm."
        },
        {
          "text": "5.0 cm",
          "feedback": "That adds instead of multiplying."
        }
      ]
    },
    {
      "id": "load-extension.p-m-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 5.0 N load stretches a spring by 0.10 m. What is its spring constant?",
      "options": [
        {
          "text": "50 N/m",
          "correct": true,
          "feedback": "Yes. k = F ÷ x = 5.0 ÷ 0.10."
        },
        {
          "text": "0.50 N/m",
          "feedback": "That multiplies F and x."
        },
        {
          "text": "0.020 N/m",
          "feedback": "That's x ÷ F."
        },
        {
          "text": "5.0 N/m",
          "feedback": "Divide by the extension, 0.10 m."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-m-lop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the limit of proportionality?",
      "options": [
        {
          "text": "The load at which the spring has no extension",
          "feedback": "That's zero load."
        },
        {
          "text": "The point beyond which extension is no longer proportional to load",
          "correct": true,
          "feedback": "Yes. Where the straight line on the load–extension graph ends."
        },
        {
          "text": "The largest load a spring can hold before breaking",
          "feedback": "That's the breaking point, not the limit of proportionality."
        },
        {
          "text": "The spring constant of the spring",
          "feedback": "That's k = F ÷ x."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-m-graph-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The load–extension graph is for a spring. What is its spring constant?",
      "options": [
        {
          "text": "72 N/m",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "50 N/m",
          "correct": true,
          "feedback": "Yes. k = 6.0 N ÷ 0.12 m = 50 N/m."
        },
        {
          "text": "0.50 N/m",
          "feedback": "Convert 12 cm to 0.12 m before dividing."
        },
        {
          "text": "2.0 N/m",
          "feedback": "That's extension (cm) ÷ load (N)."
        }
      ],
      "figure": {
        "alt": "Load–extension graph of a spring: a straight line from (0 N, 0 cm) to (6.0 N, 12 cm).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "load / N",
              "max": 6.6,
              "ticks": [
                0,
                2,
                4,
                6
              ]
            },
            "y": {
              "label": "extension / cm",
              "max": 13,
              "ticks": [
                0,
                4,
                8,
                12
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
                    6,
                    12
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "load-extension.p-m-ext-k",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A spring with spring constant 60 N/m carries a 3.0 N load (within its limit of proportionality). What is its extension?",
      "options": [
        {
          "text": "5.0 cm",
          "correct": true,
          "feedback": "Yes. x = F ÷ k = 3.0 ÷ 60 = 0.050 m."
        },
        {
          "text": "180 cm",
          "feedback": "That multiplies F and k."
        },
        {
          "text": "0.050 cm",
          "feedback": "0.050 m, which is 5.0 cm."
        },
        {
          "text": "20 cm",
          "feedback": "That's k ÷ F in m: 60 ÷ 3.0 = 20 isn't an extension."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-m-beyond",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A spring extends 4.0 cm for each 1.0 N up to its limit of proportionality at 5.0 N. A student predicts a 7.0 N load gives 28 cm. Why might she be wrong?",
      "options": [
        {
          "text": "Beyond 5.0 N extension is no longer proportional to load",
          "correct": true,
          "feedback": "Yes. Past the limit of proportionality the simple rule no longer applies."
        },
        {
          "text": "She should have used 7.0 × 5.0",
          "feedback": "That isn't how extension is found."
        },
        {
          "text": "The spring constant doubles at 7.0 N",
          "feedback": "The rule simply stops working; nothing doubles neatly."
        },
        {
          "text": "Springs never stretch more than 20 cm",
          "feedback": "There is no such general rule."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-m-table",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A spring's length is 20.0 cm with no load, 22.5 cm with 1.0 N and 25.0 cm with 2.0 N. What is its spring constant?",
      "options": [
        {
          "text": "2.5 N/m",
          "feedback": "That's cm per newton, upside down."
        },
        {
          "text": "40 N/m",
          "correct": true,
          "feedback": "Yes. 1.0 N gives 2.5 cm = 0.025 m; k = 1.0 ÷ 0.025."
        },
        {
          "text": "0.40 N/m",
          "feedback": "Convert 2.5 cm to 0.025 m."
        },
        {
          "text": "8.0 N/m",
          "feedback": "That uses the stretched length 25.0 cm instead of the extension."
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-x-pointer",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A pointer on a spring is next to a vertical metre rule, as shown. Record the reading.",
      "answer": 23.5,
      "tolerance": 0.05,
      "explanation": "The pointer is at 23.5 cm (each small mark is 1 mm). Read with your eye level with the pointer, to the nearest millimetre.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1,
      "figure": {
        "alt": "Part of a vertical metre rule from 20 cm to 27 cm, marked in millimetres, with numbers increasing downwards. A pointer on the spring points to 23.5 cm.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 216,
            "items": [
              {
                "poly": [
                  [
                    110,
                    8
                  ],
                  [
                    150,
                    8
                  ],
                  [
                    150,
                    212
                  ],
                  [
                    110,
                    212
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  110,
                  16.0,
                  124,
                  16.0
                ],
                "thin": true
              },
              {
                "text": "20",
                "at": [
                  128,
                  20.0
                ]
              },
              {
                "line": [
                  110,
                  18.685714285714322,
                  115,
                  18.685714285714322
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  21.371428571428552,
                  115,
                  21.371428571428552
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  24.05714285714288,
                  115,
                  24.05714285714288
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  26.742857142857105,
                  115,
                  26.742857142857105
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  29.428571428571427,
                  119,
                  29.428571428571427
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  32.11428571428576,
                  115,
                  32.11428571428576
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  34.79999999999998,
                  115,
                  34.79999999999998
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  37.48571428571431,
                  115,
                  37.48571428571431
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  40.171428571428535,
                  115,
                  40.171428571428535
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  42.857142857142854,
                  124,
                  42.857142857142854
                ],
                "thin": true
              },
              {
                "text": "21",
                "at": [
                  128,
                  46.857142857142854
                ]
              },
              {
                "line": [
                  110,
                  45.54285714285718,
                  115,
                  45.54285714285718
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  48.228571428571406,
                  115,
                  48.228571428571406
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  50.91428571428573,
                  115,
                  50.91428571428573
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  53.59999999999996,
                  115,
                  53.59999999999996
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  56.285714285714285,
                  119,
                  56.285714285714285
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  58.97142857142861,
                  115,
                  58.97142857142861
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  61.65714285714284,
                  115,
                  61.65714285714284
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  64.34285714285716,
                  115,
                  64.34285714285716
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  67.0285714285714,
                  115,
                  67.0285714285714
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  69.71428571428571,
                  124,
                  69.71428571428571
                ],
                "thin": true
              },
              {
                "text": "22",
                "at": [
                  128,
                  73.71428571428571
                ]
              },
              {
                "line": [
                  110,
                  72.40000000000003,
                  115,
                  72.40000000000003
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  75.08571428571426,
                  115,
                  75.08571428571426
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  77.7714285714286,
                  115,
                  77.7714285714286
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  80.45714285714281,
                  115,
                  80.45714285714281
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  83.14285714285714,
                  119,
                  83.14285714285714
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  85.82857142857146,
                  115,
                  85.82857142857146
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  88.51428571428569,
                  115,
                  88.51428571428569
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  91.20000000000002,
                  115,
                  91.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  93.88571428571424,
                  115,
                  93.88571428571424
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  96.57142857142857,
                  124,
                  96.57142857142857
                ],
                "thin": true
              },
              {
                "text": "23",
                "at": [
                  128,
                  100.57142857142857
                ]
              },
              {
                "line": [
                  110,
                  99.2571428571429,
                  115,
                  99.2571428571429
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  101.94285714285712,
                  115,
                  101.94285714285712
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  104.62857142857145,
                  115,
                  104.62857142857145
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  107.31428571428567,
                  115,
                  107.31428571428567
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  110.0,
                  119,
                  110.0
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  112.68571428571431,
                  115,
                  112.68571428571431
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  115.37142857142855,
                  115,
                  115.37142857142855
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  118.05714285714286,
                  115,
                  118.05714285714286
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  120.7428571428571,
                  115,
                  120.7428571428571
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  123.42857142857142,
                  124,
                  123.42857142857142
                ],
                "thin": true
              },
              {
                "text": "24",
                "at": [
                  128,
                  127.42857142857142
                ]
              },
              {
                "line": [
                  110,
                  126.11428571428576,
                  115,
                  126.11428571428576
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  128.79999999999995,
                  115,
                  128.79999999999995
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  131.48571428571432,
                  115,
                  131.48571428571432
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  134.17142857142852,
                  115,
                  134.17142857142852
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  136.85714285714286,
                  119,
                  136.85714285714286
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  139.5428571428572,
                  115,
                  139.5428571428572
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  142.2285714285714,
                  115,
                  142.2285714285714
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  144.91428571428574,
                  115,
                  144.91428571428574
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  147.59999999999997,
                  115,
                  147.59999999999997
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  150.28571428571428,
                  124,
                  150.28571428571428
                ],
                "thin": true
              },
              {
                "text": "25",
                "at": [
                  128,
                  154.28571428571428
                ]
              },
              {
                "line": [
                  110,
                  152.97142857142862,
                  115,
                  152.97142857142862
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  155.65714285714284,
                  115,
                  155.65714285714284
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  158.34285714285716,
                  115,
                  158.34285714285716
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  161.02857142857138,
                  115,
                  161.02857142857138
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  163.71428571428572,
                  119,
                  163.71428571428572
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  166.40000000000003,
                  115,
                  166.40000000000003
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  169.08571428571426,
                  115,
                  169.08571428571426
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  171.77142857142857,
                  115,
                  171.77142857142857
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  174.45714285714283,
                  115,
                  174.45714285714283
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  177.14285714285714,
                  124,
                  177.14285714285714
                ],
                "thin": true
              },
              {
                "text": "26",
                "at": [
                  128,
                  181.14285714285714
                ]
              },
              {
                "line": [
                  110,
                  179.82857142857148,
                  115,
                  179.82857142857148
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  182.51428571428568,
                  115,
                  182.51428571428568
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  185.20000000000002,
                  115,
                  185.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  187.88571428571424,
                  115,
                  187.88571428571424
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  190.57142857142858,
                  119,
                  190.57142857142858
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  193.2571428571429,
                  115,
                  193.2571428571429
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  195.94285714285712,
                  115,
                  195.94285714285712
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  198.62857142857143,
                  115,
                  198.62857142857143
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  201.3142857142857,
                  115,
                  201.3142857142857
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  204.0,
                  124,
                  204.0
                ],
                "thin": true
              },
              {
                "text": "27",
                "at": [
                  128,
                  208.0
                ]
              },
              {
                "line": [
                  40,
                  110.0,
                  126,
                  110.0
                ],
                "accent": true
              },
              {
                "text": "pointer",
                "at": [
                  40,
                  104.0
                ]
              },
              {
                "text": "cm",
                "at": [
                  128,
                  6
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "load-extension.p-x-extension",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "With no load, a spring's pointer reads 12.0 cm. With a load, it reads 15.6 cm. What is the extension?",
      "answer": 3.6,
      "tolerance": 0.05,
      "explanation": "Extension = 15.6 − 12.0 = 3.6 cm, recorded to the same precision as the readings.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1
    },
    {
      "id": "load-extension.p-x-ext-load",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student adds loads to a spring and measures the extension each time. Plot extension against load, draw the line of best fit and find its gradient.",
      "points": [
        [
          1,
          2.1
        ],
        [
          2,
          3.9
        ],
        [
          3,
          6.0
        ],
        [
          4,
          8.1
        ],
        [
          5,
          9.9
        ]
      ],
      "x": {
        "label": "load / N",
        "max": 6,
        "step": 1
      },
      "y": {
        "label": "extension / cm",
        "max": 12,
        "step": 2
      },
      "gradientMeaning": "the extension produced by each newton of load",
      "explanation": "A straight line through the origin shows extension is proportional to load. The gradient is about 1.98 cm per newton.",
      "form": "practical",
      "table": [
        [
          "1",
          "2.1"
        ],
        [
          "2",
          "3.9"
        ],
        [
          "3",
          "6.0"
        ],
        [
          "4",
          "8.1"
        ],
        [
          "5",
          "9.9"
        ]
      ],
      "gradientUnit": "cm/N"
    },
    {
      "id": "load-extension.p-x-load-ext-m",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student measures the extension of a spring (in metres) for different loads. Plot load against extension, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.02,
          1.0
        ],
        [
          0.041,
          2.0
        ],
        [
          0.059,
          3.0
        ],
        [
          0.08,
          4.0
        ],
        [
          0.101,
          5.0
        ]
      ],
      "x": {
        "label": "extension / m",
        "max": 0.12,
        "step": 0.02
      },
      "y": {
        "label": "load / N",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the spring constant, k",
      "explanation": "The gradient is load ÷ extension, which is the spring constant: about 49.7 N/m.",
      "form": "practical",
      "table": [
        [
          "0.020",
          "1.0"
        ],
        [
          "0.041",
          "2.0"
        ],
        [
          "0.059",
          "3.0"
        ],
        [
          "0.080",
          "4.0"
        ],
        [
          "0.101",
          "5.0"
        ]
      ],
      "gradientUnit": "N/m",
      "extended": true
    },
    {
      "id": "load-extension.p-d-sketch-lop",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "Sketch the graph of extension against load for a spring loaded beyond its limit of proportionality.",
      "x": {
        "label": "load / N",
        "max": 7,
        "ticks": [
          0,
          5
        ]
      },
      "y": {
        "label": "extension",
        "max": 20
      },
      "segments": [
        {
          "from": 0,
          "to": 5,
          "shape": "rise",
          "label": "Straight line from the origin: extension proportional to load"
        },
        {
          "from": 5,
          "to": 7,
          "shape": "rise-steepening",
          "label": "Beyond the limit of proportionality: curves upwards"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          5,
          10
        ],
        [
          6,
          13
        ],
        [
          7,
          18
        ]
      ],
      "explanation": "Up to the limit of proportionality the graph is a straight line through the origin. Beyond it, each extra newton gives more extension, so the line curves upwards.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.3,
          "tolY": 1.5,
          "label": "Starts at the origin"
        }
      ],
      "extended": true
    },
    {
      "id": "load-extension.p-d-k-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student measures the extension of a spring for different loads. Choose suitable scales, plot load against extension, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.8,
          1.0
        ],
        [
          1.6,
          2.0
        ],
        [
          2.4,
          3.0
        ],
        [
          3.2,
          4.0
        ],
        [
          4.0,
          5.0
        ]
      ],
      "x": {
        "label": "extension / cm",
        "max": 5,
        "step": 1
      },
      "y": {
        "label": "load / N",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the spring constant",
      "explanation": "Suitable scales are 1 cm and 1 N per large square. The gradient, load ÷ extension, is the spring constant: about 1.25 N/cm (125 N/m).",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          0.5,
          1,
          2
        ],
        "y": [
          0.5,
          1,
          2
        ],
        "squares": [
          5,
          6
        ]
      },
      "table": [
        [
          "0.8",
          "1.0"
        ],
        [
          "1.6",
          "2.0"
        ],
        [
          "2.4",
          "3.0"
        ],
        [
          "3.2",
          "4.0"
        ],
        [
          "4.0",
          "5.0"
        ]
      ],
      "gradientUnit": "N/cm",
      "extended": true
    },
  ],
  // practice-bank:end
};
