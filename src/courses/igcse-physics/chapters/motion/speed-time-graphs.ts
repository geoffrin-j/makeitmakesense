import type { Topic } from "../../schema";

export const speedTimeGraphs: Topic = {
  id: "speed-time-graphs",
  title: "Speed–time graphs",
  summary: "A lift's speed–time graph hides how far it travelled. The trick: the distance is the area under the line.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A speed–time graph of a car is a horizontal line at 20 m/s for 10 s."],
      question: {
        kind: "mcq",
        id: "speed-time-graphs.flat",
        question: "What is the car doing?",
        options: [
          { text: "Moving at a constant 20 m/s", correct: true, feedback: "Yes. On a speed–time graph, flat means the speed isn't changing. It's not at rest; it's going steadily." },
          { text: "Standing still", feedback: "That's a flat line on a distance–time graph. Here the line is flat at 20 m/s, so the car moves steadily." },
          { text: "Speeding up", feedback: "Speeding up would make the line slope upwards." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Always check the axes first. On a **speed–time graph**, a horizontal line means constant speed, and a line on the time axis (speed zero) means at rest.",
        "A straight line sloping **up** means the speed rises by the same amount every second: **constant acceleration**. Sloping **down** means constant deceleration.",
        "The steeper the slope, the bigger the acceleration. A curved line means the acceleration is **changing**: a curve that flattens out means the acceleration is getting smaller.",
      ],
    },
    {
      type: "name-it",
      term: "Reading a speed–time graph",
      statement:
        "The area under the line is the distance travelled. (Extended:) the gradient is the acceleration.",
      formula: "\\text{distance} = \\text{area under the graph} \\qquad a = \\text{gradient} = \\frac{\\Delta v}{\\Delta t}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "speed-time-graphs.shape",
        question: "On a speed–time graph, which line shows constant deceleration?",
        options: [
          { text: "A straight line sloping downwards", correct: true, feedback: "Yes. The speed falls by the same amount every second." },
          { text: "A horizontal line", feedback: "That's constant speed: no change in speed." },
          { text: "A curve getting less steep", feedback: "A curve means the acceleration is changing, not constant." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why is the distance the area? At a steady 20 m/s for 10 s you go 20 × 10 = 200 m, and that's exactly the area of the rectangle under the line.",
        "For constant acceleration from rest, the area is a triangle: ½ × base × height. Speeding up from 0 to 10 m/s in 5 s covers ½ × 5 × 10 = 25 m.",
        "Split a complicated graph into rectangles and triangles, find each area, and add them.",
      ],
    },
    {
      type: "visual",
      visual: "speed-time-area",
      caption: "Drag the time. The shaded area is the distance the bus has covered so far.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "speed-time-graphs.area",
        question: "A speed–time graph rises in a straight line from 0 to 12 m/s in 4 s, then stays at 12 m/s until 10 s. How far does the object travel in the 10 s?",
        options: [
          { text: "96 m", correct: true, feedback: "Yes. Triangle: ½ × 4 × 12 = 24 m. Rectangle: 6 × 12 = 72 m. Total 96 m." },
          { text: "120 m", feedback: "That treats the whole 10 s as 12 m/s. During the first 4 s it was slower: that part is a triangle." },
          { text: "3 m/s²", feedback: "That's the acceleration in the first part (12 ÷ 4). The question asks for the distance: the area." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "speed-time-graphs.curve",
        question: "A speed–time graph is a curve that starts steep and gets flatter, like a sprinter leaving the blocks. What is happening to the sprinter?",
        options: [
          { text: "Speeding up, with the acceleration getting smaller", correct: true, feedback: "Yes. The speed still rises (the line goes up), but each second it rises less (the slope decreases)." },
          { text: "Slowing down", feedback: "The line still goes up, so the speed is still increasing. It's the acceleration that is decreasing." },
          { text: "Constant acceleration", feedback: "Constant acceleration is a straight sloping line. A curve means the acceleration changes." },
        ],
      },
    },
    {
      type: "worked",
      problem:
        "A lift starts from rest, reaches 4.0 m/s in 2.0 s, moves at 4.0 m/s for 6.0 s, then slows to rest in 2.0 s. Find (a) the acceleration at the start, (b) the total distance.",
      steps: [
        "(a) Gradient of the first section: $a = \\dfrac{4.0 - 0}{2.0}$ $= 2.0$ m/s².",
        "(b) First triangle: ½ × 2.0 × 4.0 = 4.0 m. Rectangle: 6.0 × 4.0 = 24 m.",
        "Last triangle: ½ × 2.0 × 4.0 = 4.0 m. Total distance = 4.0 + 24 + 4.0 = 32 m.",
      ],
      answer: "(a) 2.0 m/s²; (b) 32 m, the total area under the graph.",
    },
    {
      type: "explain-it",
      id: "speed-time-graphs.teach",
      prompt: "Teach it: explain how to get the distance travelled and the acceleration from a speed–time graph, and what a horizontal line and a sloping line mean.",
      modelAnswer:
        "On a speed–time graph, a horizontal line means constant speed, a straight line sloping up means constant acceleration, a straight line sloping down means constant deceleration, and a curve means the acceleration is changing. The distance travelled is the area under the line, found by splitting it into rectangles (speed × time) and triangles (½ × base × height) and adding them. The acceleration is the gradient: change in speed ÷ change in time.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "speed-time-graphs.exam-rest",
          question: "Which part of a speed–time graph shows an object at rest?",
          options: [
            { text: "A line along the time axis, at zero speed", correct: true, feedback: "Yes. Speed zero for a period of time means at rest." },
            { text: "Any horizontal line", feedback: "A horizontal line above the axis is constant speed, not rest." },
            { text: "A line sloping downwards", feedback: "That's deceleration." },
            { text: "A line sloping upwards", feedback: "That's acceleration." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "speed-time-graphs.exam-bus",
          question:
            "A bus accelerates uniformly from rest to 15 m/s in 10 s, travels at 15 m/s for 30 s, then decelerates uniformly to rest in 5 s. (a) Calculate the deceleration. (b) Calculate the total distance travelled. [5]",
          modelAnswer:
            "(a) Deceleration = change in speed ÷ time = 15 ÷ 5.\nDeceleration = 3.0 m/s².\n(b) Areas: ½ × 10 × 15 = 75 m; 30 × 15 = 450 m; ½ × 5 × 15 = 37.5 m.\nDistance = area under the speed–time graph (sum of the three areas).\nTotal distance = 75 + 450 + 37.5 = 562.5 m ≈ 560 m.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "speed-time-graphs.exam-shape",
          question: "Describe the shape of the speed–time graph for an object moving with changing acceleration that is increasing. [1]",
          modelAnswer: "A curve that gets steeper as time increases (its gradient increases).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Constant acceleration", meaning: "Velocity changes by equal amounts in equal times; a straight sloping line on a speed–time graph." },
      ],
      formulas: [
        { tex: "\\text{distance} = \\text{area under speed–time graph}", note: "Rectangles: v × t. Triangles: ½ × base × height.", units: "m" },
        { tex: "a = \\frac{\\Delta v}{\\Delta t}", note: "Gradient of a speed–time graph (Extended).", units: "m/s²" },
      ],
      points: [
        "Horizontal line above the axis: constant speed. Line along the axis: at rest.",
        "Straight line up: constant acceleration. Straight line down: constant deceleration.",
        "Curve: changing acceleration (steeper = larger acceleration).",
        "Split areas into rectangles and triangles and add.",
      ],
      mistakes: [
        "Don't calculate distance as final speed × total time when the speed changes: use the area.",
        "Don't confuse the shapes with a distance–time graph: check the y-axis label.",
        "Don't forget the ½ for triangular areas.",
      ],
      examTips: [
        "Show each area separately, then the total, so you get method marks.",
        "Give the deceleration as a positive number if the question says \"deceleration\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "speed-time-graphs.p-short-area",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what each of these represents on a speed–time graph of a moving car: (a) a horizontal line above the time axis, (b) the area under the line.",
      "modelAnswer": "(a) A horizontal line means the car is moving at a constant speed.\n(b) The area under the line represents the distance the car has travelled.",
      "form": "short"
    },
    {
      "id": "speed-time-graphs.p-calc-area",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A car's speed–time graph is a horizontal line at 15 m/s from 0 s to 40 s. Calculate the distance travelled.",
      "modelAnswer": "Distance = area under the graph = 15 m/s × 40 s.\nSo the car travels a distance of 600 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Distance",
            "value": 600.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Area under the graph: 15 × 40",
            "sub": "15*40"
          }
        ]
      }
    },
    {
      "id": "speed-time-graphs.p-desc-bus",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The speed–time graph shows a bus travelling between two stops. Describe the motion of the bus from 0 s to 70 s.",
      "modelAnswer": "From 0 to 10 s the bus speeds up steadily (constant acceleration) from rest to 12 m/s.\nFrom 10 s to 40 s it travels at a constant speed of 12 m/s.\nFrom 40 s to 50 s it slows down steadily to rest, and from 50 s to 70 s it is stationary.",
      "figure": {
        "alt": "Speed–time graph of a bus: speed rises steadily from 0 to 12 m/s in 10 s, stays at 12 m/s until 40 s, falls steadily to zero at 50 s, then stays at zero until 70 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 75,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50,
                60,
                70
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 14,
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
                    10,
                    12
                  ],
                  [
                    40,
                    12
                  ],
                  [
                    50,
                    0
                  ],
                  [
                    70,
                    0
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
      "id": "speed-time-graphs.p-st-lift",
      "kind": "case",
      "marks": 7,
      "level": "easy",
      "passage": "The speed–time graph shows a lift moving from the ground floor to the top floor of a building.",
      "parts": [
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-lift-1",
          "question": "Describe the motion of the lift in the three stages of its journey.",
          "modelAnswer": "From 0 to 2 s the lift speeds up steadily from rest to 3.0 m/s.\nFrom 2 s to 10 s it moves at a constant speed of 3.0 m/s.\nFrom 10 s to 13 s it slows down steadily and stops.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-lift-2",
          "question": "Calculate the distance the lift travels at constant speed.",
          "modelAnswer": "Distance = speed × time = 3.0 × (10 − 2).\nSo the lift travels 24 m at constant speed.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance at constant speed",
                "value": 24.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Speed × time at constant speed: 3.0 × 8.0",
                "sub": [
                  "3*8",
                  "3*(10-2)"
                ],
                "value": 8.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-lift-3",
          "question": "Calculate the total distance travelled by the lift.",
          "modelAnswer": "Area of the two triangles = ½ × 2 × 3.0 + ½ × 3 × 3.0 = 3.0 + 4.5 = 7.5 m.\nSo the total distance is 24 + 7.5 = 31.5 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Total distance",
                "value": 31.5,
                "unit": "m",
                "ecf": "p2 + 7.5"
              }
            ],
            "method": [
              {
                "text": "Adds the two triangles: ½ × 2 × 3.0 + ½ × 3 × 3.0 = 7.5 m",
                "value": 7.5
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Speed–time graph of a lift: speed rises steadily from 0 to 3.0 m/s in the first 2 s, stays at 3.0 m/s until 10 s, then falls steadily to zero at 13 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 14,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10,
                12
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 3.6,
              "ticks": [
                0,
                1,
                2,
                3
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
                    2,
                    3
                  ],
                  [
                    10,
                    3
                  ],
                  [
                    13,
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
      "id": "speed-time-graphs.p-triangle",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The speed–time graph shows a car pulling away from traffic lights. How far does it travel in the 8 s?",
      "options": [
        {
          "text": "64 m",
          "correct": true,
          "feedback": "Yes. Area of the triangle = ½ × 8 × 16 = 64 m."
        },
        {
          "text": "128 m",
          "feedback": "That's 8 × 16, the rectangle. The area under a sloping line from zero is a triangle: halve it."
        },
        {
          "text": "24 m",
          "feedback": "Distance is the area, not the sum of the numbers."
        },
        {
          "text": "2.0 m",
          "feedback": "That's the acceleration (16 ÷ 8) in m/s², not the distance."
        }
      ],
      "figure": {
        "alt": "Speed–time graph: a straight line from (0 s, 0 m/s) to (8 s, 16 m/s).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 9,
              "ticks": [
                0,
                2,
                4,
                6,
                8
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 18,
              "ticks": [
                0,
                4,
                8,
                12,
                16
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
                    16
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "speed-time-graphs.p-short-curve",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A speed–time graph for a car is a curve that rises but becomes less steep with time. State what is happening to (a) the car's speed, (b) its acceleration.",
      "modelAnswer": "(a) The car's speed is increasing (the line rises).\n(b) Its acceleration is decreasing (the gradient of the line gets smaller).",
      "form": "short",
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-calc-trapezium",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A motorbike speeds up steadily from 10 m/s to 20 m/s in 8.0 s. Use a speed–time graph to calculate the distance it travels in this time.",
      "modelAnswer": "The area under the graph is a rectangle (10 m/s × 8.0 s = 80 m) plus a triangle on top.\nThe triangle has area ½ × 8.0 × 10 = 40 m.\nSo the total distance travelled is 80 + 40 = 120 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Distance",
            "value": 120.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Rectangle: 10 × 8.0 = 80 m",
            "sub": "10*8",
            "value": 80.0
          },
          {
            "text": "Triangle: ½ × 8.0 × 10 = 40 m (or average speed 15 m/s × 8.0 s)",
            "sub": [
              "0.5*8*10",
              "0.5*10*8",
              "15*8",
              "0.5*(10+20)*8"
            ],
            "value": 40.0
          }
        ]
      }
    },
    {
      "id": "speed-time-graphs.p-desc-use-graph",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how a speed–time graph of a car journey can be used to find (a) the car's acceleration during one stage, (b) the total distance travelled.",
      "modelAnswer": "(a) For a straight sloping section, choose two points far apart on the line.\nThe acceleration is the gradient: change in speed ÷ change in time between those points.\n(b) The total distance is the area under the whole graph.\nSplit the area into rectangles and triangles, calculate each one, and add them up.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-st-sprinter",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "The speed–time graph shows a 100 m sprinter for the first 10 s of a race.",
      "parts": [
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-sprinter-1",
          "question": "Describe the sprinter's motion from 0 to 5 s.",
          "modelAnswer": "The sprinter's speed increases from 0 to 10 m/s.\nThe acceleration decreases with time, because the curve becomes less steep.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-sprinter-2",
          "question": "Calculate the distance run from 5 s to 10 s.",
          "modelAnswer": "Distance = area = 10 m/s × 5 s.\nSo the sprinter runs 50 m from 5 s to 10 s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance from 5 s to 10 s",
                "value": 50.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Area under the graph: 10 × 5",
                "sub": "10*5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-sprinter-3",
          "question": "Explain how the distance run in the first 5 s could be estimated from the graph.",
          "modelAnswer": "Find the area under the curve from 0 to 5 s.\nCount the squares under the curve (counting half or more as one) and multiply by the distance each square represents.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-sprinter-4",
          "question": "State the sprinter's acceleration between 5 s and 10 s.",
          "modelAnswer": "The acceleration is zero, because the speed is constant.",
          "marks": 1
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Speed–time graph of a sprinter: a curve rising steeply from 0 and levelling off, through (1 s, 4.0 m/s), (2 s, 6.8 m/s), (3 s, 8.6 m/s), (4 s, 9.6 m/s), reaching 10 m/s at 5 s; then horizontal at 10 m/s until 10 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 11,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 12,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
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
                    1,
                    4
                  ],
                  [
                    2,
                    6.8
                  ],
                  [
                    3,
                    8.6
                  ],
                  [
                    4,
                    9.6
                  ],
                  [
                    5,
                    10
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    5,
                    10
                  ],
                  [
                    10,
                    10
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
      "id": "speed-time-graphs.p-stopping",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A driver travelling at 25 m/s sees a hazard. After a reaction time of 0.60 s she brakes, and the car decelerates uniformly to rest in 5.0 s. What is the total stopping distance?",
      "options": [
        {
          "text": "140 m",
          "feedback": "That treats the whole 5.6 s at 25 m/s. While braking, the area is a triangle."
        },
        {
          "text": "15 m",
          "feedback": "That's only the thinking distance."
        },
        {
          "text": "62.5 m",
          "feedback": "That's only the braking distance. Add the 15 m travelled during the reaction time."
        },
        {
          "text": "77.5 m",
          "correct": true,
          "feedback": "Yes. Thinking: 25 × 0.60 = 15 m. Braking: ½ × 5.0 × 25 = 62.5 m. Total 77.5 m."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-calc-stopping",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A car travels at 30 m/s. The driver's reaction time is 0.50 s, after which the car decelerates uniformly at 6.0 m/s² until it stops. Calculate the total stopping distance.",
      "modelAnswer": "Thinking distance = speed × reaction time = 30 × 0.50 = 15 m.\nTime to stop = Δv ÷ a = 30 ÷ 6.0 = 5.0 s.\nBraking distance = area under the speed–time graph = ½ × 5.0 × 30 = 75 m.\nSo the total stopping distance is 15 + 75 = 90 m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Total stopping distance",
            "value": 90.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Thinking distance = 30 × 0.50 = 15 m",
            "sub": "30*0.5",
            "value": 15.0
          },
          {
            "text": "Time to stop = 30 ÷ 6.0 = 5.0 s",
            "eq": "acceleration",
            "sub": "30/6"
          },
          {
            "text": "Braking distance = area = ½ × 5.0 × 30 = 75 m",
            "value": 75.0
          }
        ]
      }
    },
    {
      "id": "speed-time-graphs.p-desc-shapes",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Describe how a speed–time graph shows (a) constant acceleration and (b) changing acceleration, and explain how the distance travelled is found when the graph is curved.",
      "modelAnswer": "(a) Constant acceleration is shown by a straight line with a constant gradient (sloping up, or down for deceleration).\n(b) Changing acceleration is shown by a curve whose gradient changes: steeper means greater acceleration.\nThe distance travelled is still the area under the curve.\nIt can be estimated by counting the squares under the curve and multiplying by the distance each square represents.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-st-train",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "The speed–time graph shows a train travelling between two stations.",
      "parts": [
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-train-1",
          "question": "Calculate the acceleration of the train during the first 60 s.",
          "modelAnswer": "a = Δv ÷ Δt = 24 ÷ 60.\nSo the acceleration of the train is 0.40 m/s².",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Acceleration",
                "value": 0.4,
                "unit": "m/s²"
              }
            ],
            "method": [
              {
                "text": "Uses a = Δv ÷ Δt: 24 ÷ 60",
                "eq": "acceleration",
                "sub": "24/60"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-train-2",
          "question": "Calculate the total distance between the two stations.",
          "modelAnswer": "Distance while speeding up = ½ × 60 × 24 = 720 m, and while slowing down = ½ × 60 × 24 = 720 m.\nDistance at constant speed = 24 × 180 = 4320 m.\nSo the total distance between the stations is 720 + 4320 + 720 = 5760 m.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Total distance",
                "value": 5760.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Each triangle: ½ × 60 × 24 = 720 m",
                "value": 720.0
              },
              {
                "text": "Rectangle: 24 × 180 = 4320 m",
                "value": 4320.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-train-3",
          "question": "Calculate the average speed of the train between the stations.",
          "modelAnswer": "Average speed = total distance ÷ total time = 5760 ÷ 300.\nSo the average speed of the train is 19.2 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average speed",
                "value": 19.2,
                "unit": "m/s",
                "ecf": "p2 / 300"
              }
            ],
            "method": [
              {
                "text": "Total distance ÷ total time (300 s)",
                "eq": "speed",
                "sub": "5760/300"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-train-4",
          "question": "Explain why the average speed is less than 24 m/s.",
          "modelAnswer": "For part of the journey (speeding up and slowing down) the train moves slower than 24 m/s.",
          "marks": 1
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Speed–time graph of a train: speed rises steadily from 0 to 24 m/s in 60 s, stays at 24 m/s until 240 s, then falls steadily to zero at 300 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 320,
              "ticks": [
                0,
                60,
                120,
                180,
                240,
                300
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 28,
              "ticks": [
                0,
                8,
                16,
                24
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
                    24
                  ],
                  [
                    240,
                    24
                  ],
                  [
                    300,
                    0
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
      "id": "speed-time-graphs.p-st-braking",
      "kind": "case",
      "marks": 9,
      "level": "difficult",
      "passage": "A driver is travelling at 20 m/s when a child runs into the road 60 m ahead. The driver's reaction time is 0.70 s. The brakes then decelerate the car uniformly at 5.0 m/s².",
      "parts": [
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-braking-1",
          "question": "Calculate the thinking distance.",
          "modelAnswer": "Thinking distance = speed × reaction time = 20 × 0.70.\nSo the car travels 14 m before the brakes are applied.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Thinking distance",
                "value": 14.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Speed × reaction time: 20 × 0.70",
                "sub": "20*0.7"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-braking-2",
          "question": "Calculate the time taken for the car to stop once braking starts.",
          "modelAnswer": "Time = change in speed ÷ deceleration = 20 ÷ 5.0.\nSo the car takes 4.0 s to stop once braking starts.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Time to stop",
                "value": 4.0,
                "unit": "s"
              }
            ],
            "method": [
              {
                "text": "Change in speed ÷ deceleration: 20 ÷ 5.0",
                "eq": "acceleration",
                "sub": "20/5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-braking-3",
          "question": "Calculate the braking distance and state whether the car stops before reaching the child.",
          "modelAnswer": "Braking distance = area under the speed–time graph = ½ × 4.0 × 20 = 40 m.\nTotal stopping distance = 14 + 40 = 54 m.\nThis is less than 60 m, so the car stops (6 m) before reaching the child.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Braking distance",
                "value": 40.0,
                "unit": "m",
                "ecf": "0.5 * p2 * 20"
              },
              {
                "label": "Does the car stop before reaching the child?",
                "choices": [
                  "Yes, it stops in time",
                  "No, it doesn't"
                ],
                "correct": 0,
                "ecf": "(p1 + a1) < 60 ? 0 : 1"
              }
            ],
            "method": [
              {
                "text": "Area under the graph: ½ × 4.0 × 20",
                "sub": [
                  "0.5*4*20",
                  "0.5*20*4",
                  "10*4"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-time-graphs.p-st-braking-4",
          "question": "The road is wet and the deceleration is only 4.0 m/s². Explain whether the car still stops in time.",
          "modelAnswer": "Braking time = 20 ÷ 4.0 = 5.0 s, so braking distance = ½ × 5.0 × 20 = 50 m.\nTotal = 14 + 50 = 64 m, which is more than 60 m, so the car does not stop in time.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-m-st-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "On a speed–time graph, what does a horizontal line above the time axis show?",
      "options": [
        {
          "text": "Constant speed",
          "correct": true,
          "feedback": "Yes. The speed isn't changing."
        },
        {
          "text": "Slowing down",
          "feedback": "That's a line sloping down."
        },
        {
          "text": "Constant acceleration",
          "feedback": "That's a straight sloping line."
        },
        {
          "text": "At rest",
          "feedback": "At rest is along the time axis (speed zero)."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-m-st-up",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "On a speed–time graph, a straight line sloping upwards shows",
      "options": [
        {
          "text": "decreasing speed",
          "feedback": "Sloping up means speeding up."
        },
        {
          "text": "speed increasing steadily (constant acceleration)",
          "correct": true,
          "feedback": "Yes. Equal speed gains in equal times."
        },
        {
          "text": "constant speed",
          "feedback": "That's a horizontal line."
        },
        {
          "text": "the object going uphill",
          "feedback": "The graph shows speed against time, not the path."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-m-area-rect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A van moves at a constant 10 m/s for 6.0 s. What distance does it travel?",
      "options": [
        {
          "text": "16 m",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "30 m",
          "feedback": "There's no ½: at constant speed the area is a rectangle."
        },
        {
          "text": "1.7 m",
          "feedback": "That divides; distance = speed × time."
        },
        {
          "text": "60 m",
          "correct": true,
          "feedback": "Yes. Area of the rectangle: 10 × 6.0."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-m-triangle",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How far does the object travel in the 6 s shown on the speed–time graph?",
      "options": [
        {
          "text": "18 m",
          "feedback": "Use ½ × base × height = ½ × 6 × 12."
        },
        {
          "text": "72 m",
          "feedback": "That's the rectangle; the area under a line from zero is a triangle."
        },
        {
          "text": "36 m",
          "correct": true,
          "feedback": "Yes. Area of the triangle = ½ × 6 × 12."
        },
        {
          "text": "2.0 m",
          "feedback": "That's the acceleration in m/s²."
        }
      ],
      "figure": {
        "alt": "Speed–time graph: a straight line from (0 s, 0 m/s) to (6 s, 12 m/s).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 7,
              "ticks": [
                0,
                2,
                4,
                6
              ]
            },
            "y": {
              "label": "speed / (m/s)",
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
      }
    },
    {
      "id": "speed-time-graphs.p-m-trap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A car speeds up steadily from 4.0 m/s to 10 m/s in 6.0 s. How far does it travel?",
      "options": [
        {
          "text": "60 m",
          "feedback": "That treats the whole 6 s at 10 m/s."
        },
        {
          "text": "18 m",
          "feedback": "That's only the triangle."
        },
        {
          "text": "42 m",
          "correct": true,
          "feedback": "Yes. Rectangle 4.0 × 6.0 = 24 m plus triangle ½ × 6.0 × 6.0 = 18 m."
        },
        {
          "text": "24 m",
          "feedback": "That's only the rectangle; add the triangle on top."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-m-avg-trap",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the average speed for the whole journey shown on the speed–time graph?",
      "options": [
        {
          "text": "4.0 m/s",
          "feedback": "That halves the top speed; find the area first."
        },
        {
          "text": "5.7 m/s",
          "correct": true,
          "feedback": "Yes. Distance = 16 + 48 + 16 = 80 m; 80 ÷ 14 ≈ 5.7 m/s."
        },
        {
          "text": "6.9 m/s",
          "feedback": "Divide the 80 m by the total time, 14 s."
        },
        {
          "text": "8.0 m/s",
          "feedback": "That's the top speed, not the average."
        }
      ],
      "figure": {
        "alt": "Speed–time graph: speed rises steadily from 0 to 8 m/s in 4 s, stays at 8 m/s until 10 s, then falls steadily to zero at 14 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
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
              "label": "speed / (m/s)",
              "max": 9,
              "ticks": [
                0,
                2,
                4,
                6,
                8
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
                    4,
                    8
                  ],
                  [
                    10,
                    8
                  ],
                  [
                    14,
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
      "id": "speed-time-graphs.p-m-less-steep",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which speed–time graph shape shows an object whose acceleration is decreasing but which is still speeding up?",
      "options": [
        {
          "text": "A rising curve that gets steeper",
          "feedback": "That means the acceleration is increasing."
        },
        {
          "text": "A curve sloping downwards",
          "feedback": "That's slowing down."
        },
        {
          "text": "A straight line sloping upwards",
          "feedback": "That's constant acceleration."
        },
        {
          "text": "A rising curve that gets less steep",
          "correct": true,
          "feedback": "Yes. Rising: speeding up. Less steep: acceleration decreasing."
        }
      ],
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-m-stopping",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A driver at 20 m/s reacts after 0.50 s, then brakes uniformly to rest in 4.0 s. What is the total stopping distance?",
      "options": [
        {
          "text": "50 m",
          "correct": true,
          "feedback": "Yes. Thinking 20 × 0.50 = 10 m; braking ½ × 4.0 × 20 = 40 m."
        },
        {
          "text": "40 m",
          "feedback": "That's only the braking distance."
        },
        {
          "text": "90 m",
          "feedback": "That treats the 4.5 s at a constant 20 m/s."
        },
        {
          "text": "10 m",
          "feedback": "That's only the thinking distance."
        }
      ]
    },
    {
      "id": "speed-time-graphs.p-x-vt",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "Light gates record the speed of a trolley rolling down a slope at different times. Plot speed against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          0.1
        ],
        [
          0.5,
          0.35
        ],
        [
          1.0,
          0.62
        ],
        [
          1.5,
          0.85
        ],
        [
          2.0,
          1.11
        ],
        [
          2.5,
          1.36
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 3,
        "step": 0.5
      },
      "y": {
        "label": "speed / (m/s)",
        "max": 1.6,
        "step": 0.4
      },
      "gradientMeaning": "the acceleration of the trolley",
      "explanation": "The points lie on a straight line, so the acceleration is constant. The gradient of a speed–time graph is the acceleration: about 0.503 m/s². The line meets the speed axis at about 0.102 m/s, the trolley's speed when timing started.",
      "form": "practical",
      "table": [
        [
          "0.0",
          "0.10"
        ],
        [
          "0.5",
          "0.35"
        ],
        [
          "1.0",
          "0.62"
        ],
        [
          "1.5",
          "0.85"
        ],
        [
          "2.0",
          "1.11"
        ],
        [
          "2.5",
          "1.36"
        ]
      ],
      "gradientUnit": "m/s²",
      "minor": 4,
      "extended": true
    },
    {
      "id": "speed-time-graphs.p-d-sketch-bus",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "A bus accelerates uniformly from rest for 10 s, travels at a constant speed for 20 s, then decelerates uniformly to rest in 10 s. Sketch its speed–time graph.",
      "x": {
        "label": "time / s",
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
        "label": "speed",
        "max": 20
      },
      "segments": [
        {
          "from": 0,
          "to": 10,
          "shape": "rise",
          "label": "Uniform acceleration: straight line up from rest"
        },
        {
          "from": 10,
          "to": 30,
          "shape": "flat",
          "label": "Constant speed: horizontal line"
        },
        {
          "from": 30,
          "to": 40,
          "shape": "fall",
          "label": "Uniform deceleration: straight line down"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          10,
          15
        ],
        [
          30,
          15
        ],
        [
          40,
          0
        ]
      ],
      "explanation": "Uniform acceleration and deceleration are straight sloping lines on a speed–time graph; constant speed is a horizontal line.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 1.5,
          "tolY": 2,
          "label": "Starts from rest"
        },
        {
          "x": 40,
          "y": 0,
          "tolX": 1.5,
          "tolY": 2,
          "label": "Ends at rest"
        }
      ]
    },
  ],
  // practice-bank:end
};
