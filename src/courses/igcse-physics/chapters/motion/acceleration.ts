import type { Topic } from "../../schema";

export const acceleration: Topic = {
  id: "acceleration",
  title: "Acceleration",
  summary: "An electric car reaches 100 km/h in 3 s; a bus takes 20 s. Acceleration measures that difference. Equation: Extended.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Car A goes from 0 to 20 m/s in 4 s. Car B goes from 0 to 20 m/s in 10 s."],
      question: {
        kind: "mcq",
        id: "acceleration.cars",
        question: "Which car has the greater acceleration?",
        options: [
          { text: "Car A", correct: true, feedback: "Yes. Same change in speed, in less time: A gains 5 m/s every second; B gains only 2 m/s every second." },
          { text: "Car B", feedback: "B takes longer to reach the same speed, so it gains speed more slowly." },
          { text: "They're the same, because they reach the same speed", feedback: "Acceleration is about how quickly the speed changes, not the final speed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Acceleration** tells you how quickly velocity changes. Car A's velocity goes up by 5 m/s every second, so its acceleration is 5 m/s per second, written 5 m/s².",
        "To find it: change in velocity ÷ time taken. Car A: (20 − 0) ÷ 4 = 5 m/s².",
        "Because velocity is a vector, acceleration is a vector too. It points the way the velocity is changing.",
      ],
    },
    {
      type: "name-it",
      term: "Acceleration",
      intro: "Extended",
      statement:
        "Acceleration is the change in velocity per unit time. Here $\\Delta v$ = final velocity − initial velocity.",
      formula: "a = \\frac{\\Delta v}{\\Delta t} \\qquad \\text{unit: m/s}^2",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "acceleration.brake",
        question: "A cyclist brakes from 12 m/s to 4 m/s in 2.0 s. What is her acceleration?",
        options: [
          { text: "−4.0 m/s²", correct: true, feedback: "Yes. Δv = 4 − 12 = −8 m/s; −8 ÷ 2.0 = −4.0 m/s². The minus sign means she is slowing down." },
          { text: "+4.0 m/s²", feedback: "Her speed fell, so Δv is negative: final − initial = 4 − 12." },
          { text: "8.0 m/s²", feedback: "That's the change in velocity. Divide by the 2.0 s." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Slowing down is called **deceleration**. It's simply a **negative acceleration**: an acceleration of −4 m/s² is a deceleration of 4 m/s².",
        "Acceleration doesn't need a change in speed. A car going round a bend at a steady speed is accelerating, because its direction (so its velocity) is changing.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "acceleration.top",
        question: "A ball is thrown straight up. At the very top of its flight, it is momentarily at rest. What is its acceleration at that moment?",
        options: [
          { text: "About 9.8 m/s² downwards", correct: true, feedback: "Yes. Its velocity is zero for an instant but still changing (from up to down), so it is still accelerating." },
          { text: "Zero, because it's not moving", feedback: "Zero velocity isn't zero acceleration. The velocity is changing at that instant, from upwards to downwards." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A train leaves a station and reaches 30 m/s in 75 s. Later it slows from 30 m/s to rest in 50 s. Find each acceleration.",
      steps: [
        "Speeding up: $a = \\dfrac{30 - 0}{75}$ $= 0.40$ m/s².",
        "Slowing down: $a = \\dfrac{0 - 30}{50}$ $= -0.60$ m/s².",
        "The minus sign shows a deceleration of 0.60 m/s².",
      ],
      answer: "+0.40 m/s² leaving the station; −0.60 m/s² (a deceleration of 0.60 m/s²) when stopping.",
    },
    {
      type: "explain-it",
      id: "acceleration.teach",
      prompt: "Teach it: explain what an acceleration of 3 m/s² means, and what a negative acceleration means, using a car as the example.",
      modelAnswer:
        "Acceleration is the change in velocity per unit time. An acceleration of 3 m/s² means the car's velocity increases by 3 m/s every second, for example 0, 3, 6, 9 m/s after 0, 1, 2, 3 s. A negative acceleration (deceleration) means the velocity decreases each second, for example when the car brakes. It is found from a = Δv/Δt, where Δv = final velocity − initial velocity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "acceleration.exam-unit",
          question: "Which is the unit of acceleration?",
          options: [
            { text: "m/s²", correct: true, feedback: "Yes: (m/s) ÷ s." },
            { text: "m/s", feedback: "That's speed or velocity." },
            { text: "m²/s", feedback: "Velocity change (m/s) divided by time (s) gives m/s²." },
            { text: "N/kg", feedback: "That's the unit of gravitational field strength (numerically equal to m/s², but not the unit asked for here)." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acceleration.exam-define",
          question: "Define acceleration. [1]",
          modelAnswer: "Acceleration is the change in velocity per unit time.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acceleration.exam-plane",
          question:
            "An aircraft accelerates along a runway from rest to 75 m/s in 30 s. Calculate its average acceleration. [2]",
          modelAnswer: "a = Δv ÷ Δt = (75 − 0) ÷ 30.\na = 2.5 m/s².",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Acceleration", meaning: "The change in velocity per unit time." },
        { term: "Deceleration", meaning: "A negative acceleration: the velocity decreases with time." },
      ],
      formulas: [{ tex: "a = \\frac{\\Delta v}{\\Delta t}", note: "Δv = final velocity − initial velocity (Extended).", units: "m/s²" }],
      points: [
        "Acceleration is a vector.",
        "A negative value means slowing down (deceleration).",
        "Changing direction at constant speed is still an acceleration.",
        "At the top of a throw, velocity is zero but acceleration is still about 9.8 m/s² downwards.",
      ],
      mistakes: [
        "Don't calculate initial − final: Δv is final − initial.",
        "Don't write the unit as m/s: acceleration is m/s².",
      ],
      examTips: [
        "If the answer to \"calculate the deceleration\" comes out negative, state the deceleration as a positive number.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acceleration.p-def-acc",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A sports car is advertised for its rapid acceleration. Define acceleration.",
      "modelAnswer": "Acceleration is the change in velocity per unit time.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "acceleration.p-calc-acc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A car accelerates from rest to 24 m/s in 8.0 s. Calculate its acceleration.",
      "modelAnswer": "a = Δv ÷ Δt = (24 − 0) ÷ 8.0.\nSo the acceleration of the car is 3.0 m/s².",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Acceleration",
            "value": 3.0,
            "unit": "m/s²"
          }
        ],
        "method": [
          {
            "text": "Uses a = Δv ÷ Δt: 24 ÷ 8.0",
            "eq": "acceleration",
            "sub": [
              "24/8",
              "(24-0)/8"
            ]
          }
        ]
      }
    },
    {
      "id": "acceleration.p-decel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A runner slows from 8.0 m/s to 2.0 m/s in 3.0 s. What is her acceleration?",
      "options": [
        {
          "text": "−6.0 m/s²",
          "feedback": "That's the change in velocity. Divide by 3.0 s."
        },
        {
          "text": "−2.0 m/s²",
          "correct": true,
          "feedback": "Yes. (2.0 − 8.0) ÷ 3.0 = −2.0 m/s²: a deceleration."
        },
        {
          "text": "+2.0 m/s²",
          "feedback": "Final minus initial is negative here: she is slowing down."
        },
        {
          "text": "3.3 m/s²",
          "feedback": "That uses the final speed only. Use the change in velocity."
        }
      ],
      "extended": true
    },
    {
      "id": "acceleration.p-def-decel",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define acceleration, and state what is meant by a deceleration of 4 m/s².",
      "modelAnswer": "Acceleration is the change in velocity per unit time.\nA deceleration of 4 m/s² is a negative acceleration: the velocity decreases by 4 m/s every second.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "acceleration.p-calc-final",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A cyclist moving at 4.0 m/s accelerates at 2.5 m/s² for 6.0 s. Calculate her final speed.",
      "modelAnswer": "Change in velocity Δv = a × Δt = 2.5 × 6.0 = 15 m/s.\nFinal speed = initial speed + change = 4.0 + 15.\nSo her final speed is 19 m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Final speed",
            "value": 19.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Change in velocity = a × Δt = 2.5 × 6.0 = 15 m/s",
            "eq": "acceleration",
            "sub": "2.5*6",
            "value": 15.0
          },
          {
            "text": "Adds the initial speed: 4.0 + 15",
            "sub": [
              "4+15",
              "15+4"
            ]
          }
        ]
      }
    },
    {
      "id": "acceleration.p-st-plane",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "An aircraft starts from rest at one end of a runway and accelerates uniformly. After 40 s it reaches its take-off speed of 80 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "acceleration.p-st-plane-1",
          "question": "Calculate the acceleration of the aircraft.",
          "modelAnswer": "a = Δv ÷ Δt = 80 ÷ 40.\nSo the acceleration is 2.0 m/s².",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Acceleration",
                "value": 2.0,
                "unit": "m/s²"
              }
            ],
            "method": [
              {
                "text": "Uses a = Δv ÷ Δt: 80 ÷ 40",
                "eq": "acceleration",
                "sub": "80/40"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "acceleration.p-st-plane-2",
          "question": "Calculate the distance it travels along the runway before take-off.",
          "modelAnswer": "Distance = area under the speed–time graph = ½ × 40 × 80.\nSo the aircraft travels 1600 m before take-off.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance along the runway",
                "value": 1600.0,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Area under the speed–time graph: ½ × 40 × 80",
                "sub": [
                  "0.5*40*80",
                  "0.5*80*40",
                  "40*80/2",
                  "40*40"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "acceleration.p-st-plane-3",
          "question": "The runway is 2.5 km long. Suggest why runways are built much longer than the take-off distance.",
          "modelAnswer": "The aircraft might need more distance if it is heavily loaded or the air is hot, so its acceleration is smaller.\nIf take-off is abandoned, the aircraft needs extra distance to decelerate and stop safely.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "acceleration.p-def-acc-circle",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define acceleration. Explain how a car moving at a constant speed can still be accelerating.",
      "modelAnswer": "Acceleration is the change in velocity per unit time.\nIf the car changes direction (for example on a bend), its velocity changes even at constant speed, so it is accelerating.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "acceleration.p-prac-light-gates",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to measure the acceleration of a trolley rolling down a slope using two light gates, a card of known length and a data logger.",
      "modelAnswer": "Fix a card of measured length L (for example 10.0 cm) on the trolley so that it passes through both light gates placed some way apart on the slope.\nRelease the trolley from rest at the same point each time; the data logger records the time t₁ and t₂ that the card blocks each gate, and the time t between the gates.\nCalculate the speed at each gate: u = L ÷ t₁ and v = L ÷ t₂.\nCalculate the acceleration a = (v − u) ÷ t.\nRepeat several times and average, keeping the slope angle, trolley and release point the same.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "acceleration.p-m-acc2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A car's speed rises from 0 to 20 m/s in 10 s. What is its acceleration?",
      "options": [
        {
          "text": "20 m/s²",
          "feedback": "Divide the change in speed by the time."
        },
        {
          "text": "200 m/s²",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "0.50 m/s²",
          "feedback": "That's time ÷ speed."
        },
        {
          "text": "2.0 m/s²",
          "correct": true,
          "feedback": "Yes. 20 ÷ 10."
        }
      ],
      "extended": true
    },
    {
      "id": "acceleration.p-m-decel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A cyclist slows from 15 m/s to rest in 5.0 s. What is her acceleration?",
      "options": [
        {
          "text": "−75 m/s²",
          "feedback": "Divide by the time."
        },
        {
          "text": "+3.0 m/s²",
          "feedback": "She's slowing down, so the acceleration is negative."
        },
        {
          "text": "−3.0 m/s²",
          "correct": true,
          "feedback": "Yes. (0 − 15) ÷ 5.0."
        },
        {
          "text": "−0.33 m/s²",
          "feedback": "That's time ÷ change in speed."
        }
      ],
      "extended": true
    },
    {
      "id": "acceleration.p-m-final",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A trolley moving at 2.0 m/s accelerates at 3.0 m/s² for 4.0 s. What is its final speed?",
      "options": [
        {
          "text": "14 m/s",
          "correct": true,
          "feedback": "Yes. Δv = 3.0 × 4.0 = 12 m/s; 2.0 + 12 = 14 m/s."
        },
        {
          "text": "9.0 m/s",
          "feedback": "Multiply a by t, don't add."
        },
        {
          "text": "12 m/s",
          "feedback": "That's the change in speed; add the starting 2.0 m/s."
        },
        {
          "text": "24 m/s",
          "feedback": "Δv = a × t = 12 m/s."
        }
      ],
      "extended": true
    },
    {
      "id": "acceleration.p-m-grad",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the acceleration between 2 s and 6 s on the speed–time graph?",
      "options": [
        {
          "text": "3.0 m/s²",
          "correct": true,
          "feedback": "Yes. (18 − 6) ÷ (6 − 2) = 12 ÷ 4."
        },
        {
          "text": "3.0 m/s",
          "feedback": "Right number, wrong unit: acceleration is in m/s²."
        },
        {
          "text": "4.5 m/s²",
          "feedback": "That's 18 ÷ 4; subtract the starting speed."
        },
        {
          "text": "48 m/s²",
          "feedback": "That multiplies; acceleration is Δv ÷ Δt."
        }
      ],
      "figure": {
        "alt": "Speed–time graph: a straight line from (2 s, 6 m/s) to (6 s, 18 m/s).",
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
              "max": 20,
              "ticks": [
                0,
                6,
                12,
                18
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
                    6
                  ],
                  [
                    6,
                    18
                  ]
                ]
              }
            ],
            "guides": [
              [
                2,
                6
              ],
              [
                6,
                18
              ]
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "acceleration.p-m-stop-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car travelling at 25 m/s brakes with a deceleration of 5.0 m/s². How long does it take to stop?",
      "options": [
        {
          "text": "20 s",
          "feedback": "Divide the speed by the deceleration."
        },
        {
          "text": "0.20 s",
          "feedback": "That's a ÷ Δv."
        },
        {
          "text": "5.0 s",
          "correct": true,
          "feedback": "Yes. t = Δv ÷ a = 25 ÷ 5.0."
        },
        {
          "text": "125 s",
          "feedback": "Divide, don't multiply."
        }
      ],
      "extended": true
    },
    {
      "id": "acceleration.p-d-gradient",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Use the speed–time graph to find the acceleration of the object.",
      "answer": 3.0,
      "tolerance": 0.1,
      "explanation": "Acceleration = gradient = 24 m/s ÷ 8 s = 3.0 m/s².",
      "form": "diagram",
      "unit": "m/s²",
      "units": [
        "ms⁻²"
      ],
      "figure": {
        "alt": "Speed–time graph: a straight line from (0 s, 0 m/s) to (8 s, 24 m/s).",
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
              "max": 26,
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
                    8,
                    24
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
  ],
  // practice-bank:end
};
