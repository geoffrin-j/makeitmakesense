import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vtGraphs: Topic = {
  id: "vt-graphs",
  title: "Velocity–time graphs",
  summary: "The area under a velocity–time graph is a distance. Here's why an area can be measured in metres.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "An autorickshaw starts from rest and speeds up steadily to 10 m/s in 5 s. Its velocity–time graph is a straight line from 0 to 10.",
      ],
      question: {
        kind: "mcq",
        id: "vt-graphs.auto",
        question: "How far does it travel in those 5 s?",
        options: [
          { text: "25 m", correct: true, feedback: "Yes. Its average velocity is 5 m/s, so 5 × 5 = 25 m. That's also the area of the triangle under the graph: ½ × 5 × 10." },
          { text: "50 m", feedback: "That would need 10 m/s the whole time. It started from rest, so its average velocity was only 5 m/s." },
          { text: "2 m", feedback: "That's the acceleration, in m s⁻². The distance needs the area under the graph." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Distance is velocity × time. On a v–t graph velocity is the height and time is the width, so velocity × time is an **area**: here a triangle, $\\tfrac12 \\times 5 \\times 10 = 25$ m.",
      ],
    },
    {
      type: "name-it",
      term: "Reading a v–t graph",
      statement:
        "The **slope** of a v–t graph is the acceleration. The **area** between the graph and the time axis is the displacement over that interval.",
    },
    {
      type: "chat",
      messages: [
        "Area below the time axis (negative velocity) counts as negative displacement: the object is moving backwards. For total path length, add all areas as positive.",
      ],
    },
    {
      type: "trap",
      messages: ["A v–t graph: +4 m/s for the first 3 s, then −4 m/s for the next 2 s."],
      question: {
        kind: "mcq",
        id: "vt-graphs.below-axis",
        question: "What is the displacement over the 5 s?",
        options: [
          { text: "4 m", correct: true, feedback: "Yes. +12 m, then −8 m. Path length is 20 m." },
          { text: "20 m", feedback: "That's the path length. The area below the axis is negative displacement: 12 − 8 = 4 m." },
          { text: "0 m", feedback: "It went back only 8 m of the 12 m. Displacement is 12 − 8 = 4 m." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Some graphs can't describe any real one-dimensional motion."],
      question: {
        kind: "mcq",
        id: "vt-graphs.impossible",
        question: "Which of these graphs is impossible?",
        options: [
          { text: "A speed–time graph that dips below zero", correct: true, feedback: "Yes. Speed is a magnitude, so it can't be negative. Velocity can; speed can't." },
          { text: "A velocity–time graph that dips below zero", feedback: "That's fine: the object is just moving in the negative direction." },
          { text: "A position–time graph that comes back down to zero", feedback: "That's fine too: the object returns to the origin." },
        ],
      },
      after: [
        "Other impossible graphs: one showing two positions at the same time, or a total path length that decreases. Real graphs are also smooth: velocity can't jump instantly.",
      ],
    },
    {
      type: "worked",
      problem: "A car starts from rest, speeds up uniformly to 20 m/s in 10 s, runs steadily for 20 s, then brakes uniformly to rest in 5 s. Find the total distance and the acceleration in each stage.",
      steps: [
        "Sketch the v–t graph: a rising line, a flat line at 20 m/s, a falling line. The area under it is the distance.",
        "Speeding up: triangle $\\tfrac12 \\times 10 \\times 20 = 100$ m. Steady: rectangle $20 \\times 20 = 400$ m. Braking: triangle $\\tfrac12 \\times 5 \\times 20 = 50$ m.",
        "Accelerations are the slopes: $20/10 = 2$ m s⁻², then 0, then $-20/5 = -4$ m s⁻².",
      ],
      answer: "550 m in total; accelerations 2 m s⁻², 0 and −4 m s⁻².",
    },
    {
      type: "explain-it",
      id: "vt-graphs.explain-shapes",
      prompt: "Describe the x–t and v–t graphs for (a) uniform motion and (b) uniformly accelerated motion.",
      modelAnswer:
        "(a) Uniform motion (constant velocity): the x–t graph is a straight line inclined to the time axis, and the v–t graph is a straight line parallel to the time axis. (b) Uniform acceleration: the x–t graph is a parabola, since x depends on t², and the v–t graph is a straight line inclined to the time axis, with slope equal to the acceleration.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vt-graphs.exam-area",
          question: "What does the area under a velocity–time graph represent?",
          modelAnswer: "The displacement of the object in that time interval.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vt-graphs.exam-ar-parabola",
          question:
            "**Assertion (A):** For uniformly accelerated motion, the x–t graph is a parabola.\n**Reason (R):** For uniform acceleration, $x = v_0 t + \\frac{1}{2}at^2$, which is quadratic in $t$.",
          options: ar(0, [
            "Correct.",
            "R explains A: a quadratic in $t$ gives a parabola.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vt-graphs.exam-trip",
          question:
            "A car speeds up uniformly from rest to 20 m/s in 4 s, moves at 20 m/s for 6 s, then slows uniformly to rest in 2 s. Sketch the v–t graph and find the total distance.",
          modelAnswer:
            "The graph is a trapezium: a rising line (0 to 4 s), a flat line at 20 m/s (4 to 10 s), and a falling line (10 to 12 s).\nDistance = area = ½ × 4 × 20 + 6 × 20 + ½ × 2 × 20 = 40 + 120 + 20 = 180 m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vt-graphs.exam-curve",
          question: "A v–t graph is a straight line with a negative slope that crosses the time axis at $t_1$. What happens at $t_1$?",
          options: [
            { text: "The object stops for an instant and turns back", correct: true, feedback: "Yes. Velocity passes through zero and changes sign; the acceleration stays the same throughout." },
            { text: "The acceleration becomes zero", feedback: "The slope (acceleration) is the same everywhere on a straight line. Only the velocity is zero at $t_1$." },
            { text: "The object returns to its starting point", feedback: "Not yet. At $t_1$ it's at its farthest point; it then starts coming back." },
            { text: "The object stops permanently", feedback: "The line carries on below the axis: it now moves the other way." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Velocity–time graph", meaning: "A graph of velocity against time; its slope gives the acceleration and the area under it gives the displacement." },
        { term: "Instantaneous velocity", meaning: "The velocity at a particular instant: the slope of the tangent to the position–time graph at that instant, $v = dx/dt$." },
      ],
      points: [
        "Slope of v–t graph = acceleration.",
        "Area under v–t graph = displacement (area below the axis counts negative).",
        "Area under |v|–t (speed) graph = distance.",
        "Slope of x–t graph = velocity; area under a–t graph = change in velocity.",
        "Horizontal v–t line: constant velocity; straight sloping line: constant acceleration.",
      ],
      mistakes: [
        "Don't read displacement from the height of a v–t graph; it's the area.",
        "Don't add areas below the axis as positive when finding displacement.",
        "Don't confuse x–t and v–t graph slopes.",
      ],
      examTips: [
        "Split areas into triangles and rectangles; mark negative areas.",
        "Distance from a v–t graph: add magnitudes of all areas.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vt-graphs.p-slope-vt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The slope of a velocity–time graph gives the",
      "options": [
        {
          "text": "distance",
          "feedback": "Distance is the area under the speed–time graph."
        },
        {
          "text": "acceleration",
          "correct": true,
          "feedback": "Slope = change in velocity ÷ time."
        },
        {
          "text": "displacement",
          "feedback": "Displacement is the area under the v–t graph, not its slope."
        },
        {
          "text": "velocity",
          "feedback": "Velocity is the slope of the position–time graph."
        }
      ]
    },
    {
      "id": "vt-graphs.p-area-trip",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The velocity–time graph of a body is shown. Find its acceleration in the first 4 s and its total displacement in 10 s.",
      "modelAnswer": "Acceleration in the first 4 s $= 10/4 = 2.5$ m s⁻² (slope of the v–t graph).\nDisplacement = area under the graph $= \\tfrac12 \\times 4 \\times 10 + 6 \\times 10 = 20 + 60 = 80$ m.",
      "figure": {
        "alt": "Velocity–time graph: velocity rises in a straight line from 0 at t = 0 to 10 m/s at t = 4 s, then stays at 10 m/s until t = 10 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 11,
              "ticks": [
                2,
                4,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "v (m s⁻¹)",
              "max": 12,
              "ticks": [
                5,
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
                    4,
                    10
                  ],
                  [
                    10,
                    10
                  ]
                ]
              }
            ],
            "guides": [
              [
                4,
                10
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "vt-graphs.p-xt-shapes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the shape of the position–time graph of a body (a) at rest, (b) moving with uniform velocity, (c) starting from rest with uniform acceleration.",
      "modelAnswer": "(a) At rest: a straight line parallel to the time axis.\n(b) Uniform velocity: a straight line inclined to the time axis, with slope equal to the velocity.\n(c) Uniform acceleration from rest: a parabola curving upwards, getting steeper with time."
    },
    {
      "id": "vt-graphs.p-trip-phases",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "The velocity–time graph of a car is shown. Find (a) its acceleration in the first and last phases, (b) the total distance, (c) the average speed.",
      "modelAnswer": "(a) First phase: $a = 20/10 = 2$ m s⁻². Last phase: $a = (0 - 20)/5 = -4$ m s⁻².\nDistance in the first phase (triangle) $= \\tfrac12 \\times 10 \\times 20 = 100$ m.\nDistance in the middle phase (rectangle) $= 20 \\times 20 = 400$ m.\nDistance in the last phase (triangle) $= \\tfrac12 \\times 5 \\times 20 = 50$ m, so the total is 550 m.\n(c) Average speed $= 550/35 \\approx 15.7$ m s⁻¹.",
      "figure": {
        "alt": "Velocity–time graph of a car: from 0 it rises in a straight line to 20 m/s at t = 10 s, stays at 20 m/s until t = 30 s, then falls in a straight line to 0 at t = 35 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 38,
              "ticks": [
                10,
                20,
                30,
                35
              ]
            },
            "y": {
              "label": "v (m s⁻¹)",
              "max": 24,
              "ticks": [
                10,
                20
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
                    20
                  ],
                  [
                    35,
                    0
                  ]
                ]
              }
            ],
            "guides": [
              [
                10,
                20
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "vt-graphs.p-a-t-graph",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A particle starts from rest; its acceleration–time graph is shown. (a) Find its velocity at 5 s, 10 s and 20 s. (b) Find its total displacement. (c) Describe the shape of its v–t graph.",
      "modelAnswer": "(a) The change in velocity is the area under the a–t graph: $v(5) = 2 \\times 5 = 10$ m s⁻¹.\nFrom 5 s to 10 s there is no acceleration, so $v(10) = 10$ m s⁻¹, and $v(20) = 10 - 1 \\times 10 = 0$.\n(b) Displacement from 0 to 5 s $= \\tfrac12 \\times 5 \\times 10 = 25$ m, and from 5 s to 10 s $= 10 \\times 5 = 50$ m.\nFrom 10 s to 20 s it is $\\tfrac12 \\times 10 \\times 10 = 50$ m, so the total displacement is 125 m.\n(c) The v–t graph rises in a straight line to 10 m s⁻¹, stays flat, then falls in a straight line to zero at 20 s.",
      "figure": {
        "alt": "Acceleration–time graph: acceleration is 2 m/s² from t = 0 to 5 s, zero from 5 s to 10 s, and −1 m/s² from 10 s to 20 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 22,
              "ticks": [
                5,
                10,
                15,
                20
              ]
            },
            "y": {
              "label": "a (m s⁻²)",
              "max": 3,
              "ticks": [
                -1,
                1,
                2
              ],
              "min": -2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    2
                  ],
                  [
                    5,
                    2
                  ]
                ]
              },
              {
                "points": [
                  [
                    5,
                    0
                  ],
                  [
                    10,
                    0
                  ]
                ]
              },
              {
                "points": [
                  [
                    10,
                    -1
                  ],
                  [
                    20,
                    -1
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "vt-graphs.p-ar-slope-area",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The slope of a position–time graph gives the velocity.\n**Reason (R):** The area under a velocity–time graph gives the displacement.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is a different (true) fact about another graph; it doesn't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but the area rule doesn't explain the slope rule."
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
      "id": "vt-graphs.p-ar-vertical",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A velocity–time graph can never be a vertical line.\n**Reason (R):** A body cannot have two different velocities at the same instant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. A vertical line would give many velocities at one time (an infinite acceleration)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why A is true."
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
      "id": "vt-graphs.p-case-vt",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The velocity–time graph of a scooter moving along a straight road is shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-vt-1",
          "question": "Its acceleration during the first 4 s is",
          "options": [
            {
              "text": "8 m s⁻²",
              "feedback": "Divide the change in velocity by the time."
            },
            {
              "text": "2 m s⁻²",
              "correct": true,
              "feedback": "Slope = 8 ÷ 4."
            },
            {
              "text": "32 m s⁻²",
              "feedback": "That multiplies instead of dividing."
            },
            {
              "text": "0.5 m s⁻²",
              "feedback": "Slope is Δv ÷ Δt, not Δt ÷ Δv."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-vt-2",
          "question": "Its displacement in the first 4 s is",
          "options": [
            {
              "text": "2 m",
              "feedback": "Use the area under the graph."
            },
            {
              "text": "16 m",
              "correct": true,
              "feedback": "Triangle area $\\tfrac12 \\times 4 \\times 8$."
            },
            {
              "text": "32 m",
              "feedback": "It's a triangle: halve the rectangle."
            },
            {
              "text": "8 m",
              "feedback": "Area, not the height of the graph."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-vt-3",
          "question": "Its total displacement in 12 s is",
          "options": [
            {
              "text": "48 m",
              "feedback": "Add the triangles too."
            },
            {
              "text": "96 m",
              "feedback": "The first and last parts are triangles."
            },
            {
              "text": "64 m",
              "feedback": "Include the last 2 s as well."
            },
            {
              "text": "72 m",
              "correct": true,
              "feedback": "16 + 48 + 8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-vt-4",
          "question": "Its deceleration in the last 2 s is",
          "options": [
            {
              "text": "16 m s⁻²",
              "feedback": "Divide, don't multiply."
            },
            {
              "text": "8 m s⁻²",
              "feedback": "Divide by the 2 s."
            },
            {
              "text": "2 m s⁻²",
              "feedback": "Speed falls by 8 m s⁻¹ in 2 s."
            },
            {
              "text": "4 m s⁻²",
              "correct": true,
              "feedback": "8 m s⁻¹ lost in 2 s."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Velocity–time graph: velocity rises in a straight line from 0 to 8 m/s between t = 0 and 4 s, stays at 8 m/s until t = 10 s, then falls in a straight line to 0 at t = 12 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 13,
              "ticks": [
                2,
                4,
                6,
                8,
                10,
                12
              ]
            },
            "y": {
              "label": "v (m s⁻¹)",
              "max": 10,
              "ticks": [
                4,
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
                    12,
                    0
                  ]
                ]
              }
            ],
            "guides": [
              [
                4,
                8
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "vt-graphs.p-case-throw-vt",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The velocity–time graph of a ball thrown straight up and caught again at the same height is shown (upwards positive).",
      "parts": [
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-throw-vt-1",
          "question": "Its acceleration is",
          "options": [
            {
              "text": "−5 m s⁻²",
              "feedback": "Read the slope: 10 m s⁻¹ lost in 1 s."
            },
            {
              "text": "−10 m s⁻², constant",
              "correct": true,
              "feedback": "The slope is −10 m s⁻¹ every second, the same all the way: it is $g$ downwards."
            },
            {
              "text": "+10 m s⁻²",
              "feedback": "The velocity is decreasing, so the slope is negative."
            },
            {
              "text": "zero at the top",
              "feedback": "The slope is the same at the top as everywhere else."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-throw-vt-2",
          "question": "It reaches its highest point at",
          "options": [
            {
              "text": "t = 0",
              "feedback": "At 0 it is moving fastest upwards."
            },
            {
              "text": "t = 2 s",
              "feedback": "At 2 s it is back where it started."
            },
            {
              "text": "t = 1 s",
              "correct": true,
              "feedback": "Where the velocity crosses zero."
            },
            {
              "text": "t = 0.5 s",
              "feedback": "The velocity is zero at 1 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-throw-vt-3",
          "question": "Its displacement from 0 to 2 s is",
          "options": [
            {
              "text": "20 m",
              "feedback": "The two triangles are 5 m each, opposite in sign."
            },
            {
              "text": "5 m",
              "feedback": "Add the areas with their signs."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "The areas above and below the axis cancel: it is back at the start."
            },
            {
              "text": "10 m",
              "feedback": "That is the distance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vt-graphs.p-case-throw-vt-4",
          "question": "The distance it travels from 0 to 2 s is",
          "options": [
            {
              "text": "20 m",
              "feedback": "Each triangle has area $\\tfrac12 \\times 1 \\times 10 = 5$ m."
            },
            {
              "text": "zero",
              "feedback": "That is the displacement."
            },
            {
              "text": "10 m",
              "correct": true,
              "feedback": "5 m up and 5 m down."
            },
            {
              "text": "5 m",
              "feedback": "Count the way down too."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Velocity–time graph: velocity falls in a straight line from +10 m/s at t = 0 through zero at t = 1 s to −10 m/s at t = 2 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 2.3,
              "ticks": [
                0.5,
                1,
                1.5,
                2
              ]
            },
            "y": {
              "label": "v (m s⁻¹)",
              "max": 12,
              "ticks": [
                -10,
                -5,
                5,
                10
              ],
              "min": -12
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    10
                  ],
                  [
                    2,
                    -10
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
