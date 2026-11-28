import type { Topic } from "../../schema";

export const distanceTimeGraphs: Topic = {
  id: "distance-time-graphs",
  title: "Distance–time graphs",
  summary: "A delivery van's tracker draws a line as it moves. Flat means parked; steep means fast. Read the whole trip from one graph.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A phone app plots how far you've walked against time. For five minutes the line on the graph is perfectly flat."],
      question: {
        kind: "mcq",
        id: "distance-time-graphs.flat",
        question: "What were you doing in those five minutes?",
        options: [
          { text: "Standing still", correct: true, feedback: "Yes. Time went on but the distance didn't change, so you weren't moving." },
          { text: "Walking at a steady speed", feedback: "Then the distance would rise steadily: a sloping straight line, not a flat one." },
          { text: "Walking back home", feedback: "Distance travelled never goes down; walking back still adds distance. Flat means no distance added." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "On a **distance–time graph**, distance goes up the side and time goes along the bottom.",
        "A **straight sloping line** means equal distances in equal times: constant speed. A **steeper** line means more metres each second: a higher speed.",
        "A **horizontal** line means the object is at rest. A line that gets steeper (curves upwards) means the object is speeding up; one that gets less steep means it is slowing down.",
      ],
    },
    {
      type: "name-it",
      term: "Gradient = speed",
      statement:
        "The gradient (slope) of a straight-line section of a distance–time graph is the speed. Pick two points far apart on the line and divide the rise by the run.",
      formula: "\\text{speed} = \\text{gradient} = \\frac{\\Delta \\text{distance}}{\\Delta \\text{time}}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "distance-time-graphs.gradient",
        question: "A distance–time graph is a straight line from (0 s, 0 m) to (40 s, 200 m). What is the speed?",
        options: [
          { text: "5 m/s", correct: true, feedback: "Yes. Gradient = 200 m ÷ 40 s = 5 m/s." },
          { text: "8000 m/s", feedback: "That multiplies distance by time. Speed is distance ÷ time." },
          { text: "0.2 m/s", feedback: "That's time ÷ distance, upside down. Divide the distance change by the time change." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A journey graph is a story in sections. For each section, ask: is it flat (at rest), straight and sloping (constant speed), or curved (speeding up or slowing down)?",
        "For the **average** speed of the whole journey, use the overall distance and time: total distance ÷ total time, including any flat sections.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "distance-time-graphs.steeper",
        question: "Two lines on the same distance–time graph: line P is steeper than line Q, and both are straight. Which statement is correct?",
        options: [
          { text: "Both move at constant speed; P is faster", correct: true, feedback: "Yes. Straight lines mean constant speed, and the steeper line covers more distance each second." },
          { text: "P is accelerating because it is steeper", feedback: "Steepness shows how fast, not whether the speed changes. A straight line, however steep, is constant speed." },
          { text: "Q has travelled further", feedback: "At any given time, the steeper line P has the larger distance (if they started together)." },
        ],
      },
    },
    {
      type: "worked",
      problem:
        "A cyclist's graph: 0–100 s, a straight line from 0 to 600 m; 100–160 s, flat at 600 m; 160–260 s, a straight line from 600 m to 1400 m. Find the speed in each moving section and the average speed overall.",
      steps: [
        "First section: speed = 600 ÷ 100 = 6.0 m/s.",
        "Flat section: at rest for 60 s.",
        "Last section: speed = (1400 − 600) ÷ (260 − 160) = 800 ÷ 100 = 8.0 m/s.",
        "Average speed = total distance ÷ total time = 1400 ÷ 260 = 5.4 m/s.",
      ],
      answer: "6.0 m/s, at rest, then 8.0 m/s; average 5.4 m/s, lower than either moving speed because of the stop.",
    },
    {
      type: "explain-it",
      id: "distance-time-graphs.teach",
      prompt: "Teach it: show a friend how to read a distance–time graph. What does each shape mean, and how do you get a speed from it?",
      modelAnswer:
        "Distance is on the vertical axis and time on the horizontal. A horizontal line means the object is at rest. A straight sloping line means constant speed, and a steeper line means a faster speed. A curve getting steeper means speeding up (accelerating); a curve getting less steep means slowing down. The speed is the gradient of a straight section: change in distance divided by change in time, using two points far apart on the line.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "distance-time-graphs.exam-shape",
          question: "On a distance–time graph, which shape shows an object slowing down?",
          options: [
            { text: "A curve that becomes less steep", correct: true, feedback: "Yes. Less distance is added each second, so the speed is falling." },
            { text: "A straight line sloping upwards", feedback: "That's constant speed." },
            { text: "A horizontal line", feedback: "That's at rest." },
            { text: "A curve that becomes steeper", feedback: "That's speeding up." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "distance-time-graphs.exam-runner",
          question:
            "A runner's distance–time graph is a straight line through (10 s, 30 m) and (50 s, 230 m). Calculate the runner's speed. [2]",
          modelAnswer:
            "Speed = gradient = (230 − 30) ÷ (50 − 10).\nSpeed = 200 ÷ 40 = 5.0 m/s.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "distance-time-graphs.exam-describe",
          question:
            "A taxi's distance–time graph is a straight sloping line for 3 minutes, then horizontal for 2 minutes, then a straight line steeper than the first for 4 minutes. Describe the motion of the taxi. [3]",
          modelAnswer:
            "For the first 3 minutes the taxi moves at a constant speed.\nFor the next 2 minutes it is at rest (stationary).\nFor the last 4 minutes it moves at a constant speed that is greater than in the first section.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gradient (of a distance–time graph)", meaning: "Change in distance ÷ change in time; it equals the speed." },
      ],
      formulas: [
        { tex: "\\text{speed} = \\frac{\\Delta s}{\\Delta t}", note: "Gradient of a straight section of a distance–time graph.", units: "m/s" },
      ],
      points: [
        "Horizontal line: at rest.",
        "Straight sloping line: constant speed; steeper = faster.",
        "Curve getting steeper: accelerating. Curve getting less steep: decelerating.",
        "Average speed for a whole graph = total distance ÷ total time.",
      ],
      mistakes: [
        "Don't read the speed off the vertical axis: the speed is the gradient.",
        "Don't use points close together for a gradient: use a large triangle.",
        "Don't confuse distance–time and speed–time graphs: check the axis labels first.",
      ],
      examTips: [
        "Show the two points (or the triangle) you used for the gradient.",
        "When describing motion, mention every section and compare speeds (\"faster than before\").",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "distance-time-graphs.p-rest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows a cyclist's journey. What is the cyclist doing between B and C?",
      "options": [
        {
          "text": "Stopped (at rest)",
          "correct": true,
          "feedback": "Yes. The distance stays at 300 m while time passes."
        },
        {
          "text": "Moving at constant speed",
          "feedback": "Constant speed would be a sloping straight line. A horizontal line means no distance is added."
        },
        {
          "text": "Speeding up",
          "feedback": "Speeding up shows as a curve getting steeper."
        },
        {
          "text": "Going back home",
          "feedback": "Distance travelled never decreases; the line is flat, so the cyclist isn't moving."
        }
      ],
      "figure": {
        "alt": "Distance–time graph of a cyclist: a straight line from A (0 s, 0 m) to B (60 s, 300 m), horizontal from B to C (100 s, 300 m), then a steeper straight line from C to D (160 s, 900 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 175,
              "ticks": [
                0,
                40,
                80,
                120,
                160
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 1000,
              "ticks": [
                0,
                200,
                400,
                600,
                800,
                1000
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
                    60,
                    300
                  ],
                  [
                    100,
                    300
                  ],
                  [
                    160,
                    900
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  0,
                  0
                ],
                "text": "A"
              },
              {
                "at": [
                  60,
                  300
                ],
                "text": "B",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  100,
                  300
                ],
                "text": "C",
                "dot": true
              },
              {
                "at": [
                  160,
                  900
                ],
                "text": "D",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "distance-time-graphs.p-short-lines",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Two delivery vans are tracked. Each van's distance–time graph is a straight sloping line, but van X's line is steeper than van Y's. State what this tells you about the vans' motion.",
      "modelAnswer": "Both vans are moving at a constant speed, because their lines are straight.\nVan X is moving faster than van Y, because its line is steeper.",
      "form": "short"
    },
    {
      "id": "distance-time-graphs.p-desc-walk",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The graph shows a girl's walk to a friend's house. Describe her motion during the journey.",
      "modelAnswer": "From 0 to 120 s she walks at a constant speed (the line is straight).\nFrom 120 s to 300 s she is at rest (the line is horizontal).\nFrom 300 s to 400 s she moves at a constant speed that is greater than before (the line is steeper).",
      "figure": {
        "alt": "Distance–time graph of a girl walking: a straight line from (0 s, 0 m) to (120 s, 240 m), horizontal until 300 s, then a steeper straight line to (400 s, 600 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 430,
              "ticks": [
                0,
                100,
                200,
                300,
                400
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 650,
              "ticks": [
                0,
                200,
                400,
                600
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
                    120,
                    240
                  ],
                  [
                    300,
                    240
                  ],
                  [
                    400,
                    600
                  ]
                ]
              }
            ]
          }
        ]
      },
      "form": "descriptive"
    },
    {
      "id": "distance-time-graphs.p-st-cyclist",
      "kind": "case",
      "marks": 8,
      "level": "easy",
      "passage": "The distance–time graph shows a cyclist's ride from A to D.",
      "parts": [
        {
          "kind": "written",
          "id": "distance-time-graphs.p-st-cyclist-1",
          "question": "Describe the cyclist's motion from A to B and from B to C.",
          "modelAnswer": "From A to B the cyclist moves at a constant speed.\nFrom B to C the cyclist is at rest (stationary).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "distance-time-graphs.p-st-cyclist-2",
          "question": "Calculate the cyclist's speed between A and B.",
          "modelAnswer": "Speed = distance ÷ time = 300 ÷ 60.\nSo the speed between A and B is 5.0 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed from A to B",
                "value": 5.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses speed = distance ÷ time: 300 ÷ 60",
                "eq": "speed",
                "sub": "300/60"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "distance-time-graphs.p-st-cyclist-3",
          "question": "Calculate the cyclist's speed between C and D.",
          "modelAnswer": "Speed = (900 − 300) ÷ (160 − 100) = 600 ÷ 60.\nSo the speed between C and D is 10 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed from C to D",
                "value": 10.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Distance gone ÷ time taken: 600 ÷ 60",
                "sub": [
                  "600/60",
                  "(900-300)/(160-100)"
                ],
                "value": 600.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "distance-time-graphs.p-st-cyclist-4",
          "question": "Calculate the average speed for the whole ride.",
          "modelAnswer": "Average speed = total distance ÷ total time = 900 ÷ 160.\nSo the average speed is 5.6 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average speed",
                "value": 5.625,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Total distance ÷ total time: 900 ÷ 160",
                "sub": "900/160"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Distance–time graph of a cyclist: a straight line from A (0 s, 0 m) to B (60 s, 300 m), horizontal from B to C (100 s, 300 m), then a steeper straight line from C to D (160 s, 900 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 175,
              "ticks": [
                0,
                40,
                80,
                120,
                160
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 1000,
              "ticks": [
                0,
                200,
                400,
                600,
                800,
                1000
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
                    60,
                    300
                  ],
                  [
                    100,
                    300
                  ],
                  [
                    160,
                    900
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  0,
                  0
                ],
                "text": "A"
              },
              {
                "at": [
                  60,
                  300
                ],
                "text": "B",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  100,
                  300
                ],
                "text": "C",
                "dot": true
              },
              {
                "at": [
                  160,
                  900
                ],
                "text": "D",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "distance-time-graphs.p-gradient",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The graph shows the motion of a jogger. What is the jogger's speed?",
      "options": [
        {
          "text": "8.0 m/s",
          "correct": true,
          "feedback": "Yes. Gradient = 400 m ÷ 50 s = 8.0 m/s."
        },
        {
          "text": "400 m/s",
          "feedback": "That's the distance, not the speed."
        },
        {
          "text": "0.125 m/s",
          "feedback": "That's time ÷ distance."
        },
        {
          "text": "20 000 m/s",
          "feedback": "That multiplies distance and time."
        }
      ],
      "figure": {
        "alt": "Distance–time graph: a straight line from (0 s, 0 m) to (50 s, 400 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 55,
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
              "label": "distance / m",
              "max": 450,
              "ticks": [
                0,
                100,
                200,
                300,
                400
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
                    50,
                    400
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "distance-time-graphs.p-short-traffic",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A taxi's distance–time graph for a journey through a busy city has several horizontal sections and several sloping sections of different steepness. Explain these features.",
      "modelAnswer": "The horizontal sections show times when the taxi was stopped, for example at traffic lights.\nThe sloping sections of different steepness show the taxi moving at different speeds between stops.",
      "form": "short"
    },
    {
      "id": "distance-time-graphs.p-desc-runners",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "The graph shows two runners, P and Q, in a 200 m race. Describe and compare their motion.",
      "modelAnswer": "Runner P runs at a constant speed, because P's line is straight (5.0 m/s).\nRunner Q starts slowly and keeps speeding up, because Q's line is a curve that gets steeper.\nBoth cover 200 m in 40 s, so they finish together with the same average speed of 5.0 m/s.\nAt the finish Q is moving faster than P, because Q's line is steeper there.",
      "figure": {
        "alt": "Distance–time graph for two runners over 40 s. Runner P: a straight line from (0, 0) to (40 s, 200 m). Runner Q: a curve starting flat and getting steeper, through (10 s, 12.5 m), (20 s, 50 m), (30 s, 112.5 m) and ending at (40 s, 200 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 44,
              "ticks": [
                0,
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 220,
              "ticks": [
                0,
                50,
                100,
                150,
                200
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
                    40,
                    200
                  ]
                ]
              },
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    12.5
                  ],
                  [
                    20,
                    50
                  ],
                  [
                    30,
                    112.5
                  ],
                  [
                    40,
                    200
                  ]
                ],
                "smooth": true,
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  25,
                  125
                ],
                "text": "P",
                "anchor": "end"
              },
              {
                "at": [
                  32,
                  128
                ],
                "text": "Q"
              }
            ]
          }
        ]
      },
      "form": "descriptive"
    },
    {
      "id": "distance-time-graphs.p-prac-plot",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student records the distance travelled by a trolley at different times and wants to plot a distance–time graph to find its speed. State how the axes should be labelled, how the line should be drawn, and how the speed is found.",
      "modelAnswer": "The axes should be labelled with quantity and unit, such as time / s on the horizontal axis and distance / m on the vertical axis.\nA single, thin, best-fit straight line should be drawn through the points.\nThe speed is the gradient of the line, found using a large triangle drawn over at least half the length of the line.",
      "form": "practical"
    },
    {
      "id": "distance-time-graphs.p-short-tangent",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A distance–time graph for a car pulling away from traffic lights is a curve. Explain how the speed of the car at one particular instant can be found from the graph.",
      "modelAnswer": "Draw a tangent to the curve at the point for that instant.\nThe speed is the gradient of the tangent (change in distance ÷ change in time, using a large triangle).",
      "form": "short",
      "extended": true
    },
    {
      "id": "distance-time-graphs.p-m-steep",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "On a distance–time graph, a steep straight line shows that an object is",
      "options": [
        {
          "text": "at rest",
          "feedback": "At rest is a horizontal line."
        },
        {
          "text": "moving at a high constant speed",
          "correct": true,
          "feedback": "Yes. Straight: constant speed. Steep: fast."
        },
        {
          "text": "slowing down",
          "feedback": "Slowing down shows as a curve getting less steep."
        },
        {
          "text": "accelerating",
          "feedback": "Accelerating shows as a curve getting steeper."
        }
      ]
    },
    {
      "id": "distance-time-graphs.p-m-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "On a distance–time graph, what does a horizontal line show?",
      "options": [
        {
          "text": "Very high speed",
          "feedback": "A flat line means zero speed."
        },
        {
          "text": "Constant acceleration",
          "feedback": "That's a speed–time idea; here it means at rest."
        },
        {
          "text": "The object is at rest",
          "correct": true,
          "feedback": "Yes. Time passes but no distance is added."
        },
        {
          "text": "Constant speed",
          "feedback": "Constant speed is a sloping straight line."
        }
      ]
    },
    {
      "id": "distance-time-graphs.p-m-gradient",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the speed shown by the distance–time graph?",
      "options": [
        {
          "text": "60 m/s",
          "feedback": "That's the final distance, not the speed."
        },
        {
          "text": "0.33 m/s",
          "feedback": "That's time ÷ distance."
        },
        {
          "text": "3.0 m/s",
          "correct": true,
          "feedback": "Yes. Gradient = 60 ÷ 20."
        },
        {
          "text": "1200 m/s",
          "feedback": "Divide, don't multiply."
        }
      ],
      "figure": {
        "alt": "Distance–time graph: a straight line from (0 s, 0 m) to (20 s, 60 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 22,
              "ticks": [
                0,
                5,
                10,
                15,
                20
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 66,
              "ticks": [
                0,
                20,
                40,
                60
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
                    20,
                    60
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "distance-time-graphs.p-m-curve",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A distance–time graph is a curve that gets steeper. What is the object doing?",
      "options": [
        {
          "text": "Moving at constant speed",
          "feedback": "That's a straight line."
        },
        {
          "text": "At rest",
          "feedback": "That's a horizontal line."
        },
        {
          "text": "Speeding up",
          "correct": true,
          "feedback": "Yes. Each second it covers more distance than the last."
        },
        {
          "text": "Slowing down",
          "feedback": "Slowing down makes the curve get less steep."
        }
      ]
    },
    {
      "id": "distance-time-graphs.p-m-second",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The graph shows a runner's journey. What is the runner's speed between 10 s and 30 s?",
      "options": [
        {
          "text": "2.0 m/s",
          "feedback": "That's the speed in the first 10 s."
        },
        {
          "text": "4.0 m/s",
          "feedback": "That's the average for the whole 30 s."
        },
        {
          "text": "5.0 m/s",
          "correct": true,
          "feedback": "Yes. (120 − 20) ÷ (30 − 10) = 100 ÷ 20."
        },
        {
          "text": "6.0 m/s",
          "feedback": "That's 120 ÷ 20; subtract the starting distance."
        }
      ],
      "figure": {
        "alt": "Distance–time graph: a straight line from (0 s, 0 m) to (10 s, 20 m), then a steeper straight line to (30 s, 120 m).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 33,
              "ticks": [
                0,
                10,
                20,
                30
              ]
            },
            "y": {
              "label": "distance / m",
              "max": 130,
              "ticks": [
                0,
                40,
                80,
                120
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
                    10,
                    20
                  ],
                  [
                    30,
                    120
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "distance-time-graphs.p-x-dt",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student records the distance travelled by a trolley at different times. Plot distance against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          2,
          1.1
        ],
        [
          4,
          2.0
        ],
        [
          6,
          3.1
        ],
        [
          8,
          4.0
        ],
        [
          10,
          5.0
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 10,
        "step": 2
      },
      "y": {
        "label": "distance / m",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the speed of the trolley",
      "explanation": "The points lie on a straight line, so the trolley moves at a constant speed. The gradient of a distance–time graph is the speed: about 0.49 m/s.",
      "form": "practical",
      "table": [
        [
          "2",
          "1.1"
        ],
        [
          "4",
          "2.0"
        ],
        [
          "6",
          "3.1"
        ],
        [
          "8",
          "4.0"
        ],
        [
          "10",
          "5.0"
        ]
      ],
      "gradientUnit": "m/s"
    },
    {
      "id": "distance-time-graphs.p-d-sketch-dt",
      "kind": "sketch",
      "marks": 3,
      "level": "easy",
      "question": "A car waits at traffic lights for 10 s, then moves off at a constant speed for 20 s. Sketch its distance–time graph.",
      "x": {
        "label": "time / s",
        "max": 30,
        "ticks": [
          0,
          10,
          20,
          30
        ]
      },
      "y": {
        "label": "distance / m",
        "max": 70
      },
      "segments": [
        {
          "from": 0,
          "to": 10,
          "shape": "flat",
          "label": "At rest for the first 10 s (horizontal line)"
        },
        {
          "from": 10,
          "to": 30,
          "shape": "rise",
          "label": "Constant speed: a straight sloping line"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          10,
          0
        ],
        [
          30,
          60
        ]
      ],
      "explanation": "At rest, the distance doesn't change: a horizontal line. At constant speed the distance increases steadily: a straight line sloping up.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 1.5,
          "tolY": 6,
          "label": "Starts at the origin"
        }
      ]
    },
    {
      "id": "distance-time-graphs.p-d-dt-panels",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which distance–time graph shows an object moving at a constant speed?",
      "options": [
        {
          "text": "(d)",
          "feedback": "Getting less steep: slowing down."
        },
        {
          "text": "(b)",
          "correct": true,
          "feedback": "Yes. A straight sloping line: equal distances in equal times."
        },
        {
          "text": "(a)",
          "feedback": "A horizontal line means at rest."
        },
        {
          "text": "(c)",
          "feedback": "Getting steeper: speeding up."
        }
      ],
      "figure": {
        "alt": "Four distance–time graphs. (a) a horizontal line. (b) a straight line sloping up from the origin. (c) a curve getting steeper. (d) a curve getting less steep.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "d",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    5
                  ],
                  [
                    10,
                    5
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "d",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    9
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "d",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    4,
                    1.5
                  ],
                  [
                    7,
                    4.5
                  ],
                  [
                    10,
                    9
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "d",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    3,
                    4.5
                  ],
                  [
                    6,
                    7.5
                  ],
                  [
                    10,
                    9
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
  ],
  // practice-bank:end
};
