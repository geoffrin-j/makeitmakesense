import type { Topic } from "../../schema";
import { ar } from "../shared";

export const instantaneousVelocity: Topic = {
  id: "instantaneous-velocity",
  title: "Instantaneous velocity",
  summary: "A speedometer shows 60 km/h at one instant. But in an instant, no time passes. So what is it measuring?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Speed is distance ÷ time. Yet a bike's speedometer shows 60 km/h **at this very instant**, when no time at all goes by.",
      ],
      question: {
        kind: "mcq",
        id: "instantaneous-velocity.speedometer",
        question: "How can a speed belong to a single instant?",
        options: [
          {
            text: "Take the average over a shorter and shorter time interval, and see what it settles to",
            correct: true,
            feedback: "Yes. Shrink the interval around that instant; the average velocity approaches a fixed value. That's the velocity at the instant.",
          },
          { text: "It can't; the speedometer is really showing an average over the last hour", feedback: "It's not an hourly average: it changes the moment you brake. The trick is to shrink the interval towards zero." },
          { text: "Divide the distance so far by the time so far", feedback: "That's the average for the whole trip so far, not the speed right now." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Take a car whose position is $x = 0.08\\,t^3$ (in m, with $t$ in s). We want its velocity at $t = 4$ s.",
        "Average over 3 s to 5 s: 3.92 m/s. Over 3.5 s to 4.5 s: 3.86 m/s. Over a hundredth of a second: 3.840 m/s. The numbers are settling on **3.84 m/s**.",
      ],
    },
    {
      type: "visual",
      visual: "tangent-slope",
      caption: "Shrink the time interval. The chord's slope (average velocity) closes in on the tangent's slope (velocity at t = 4 s).",
    },
    {
      type: "name-it",
      term: "Instantaneous velocity",
      statement:
        "The limit of the average velocity as the time interval becomes infinitesimally small. On an x–t graph, it is the **slope of the tangent** at that instant. Its magnitude is the **instantaneous speed**.",
      formula: "v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}",
    },
    {
      type: "predict",
      messages: ["An object's position is $x = 8.5 + 2.5\\,t^2$ (in m, $t$ in s)."],
      question: {
        kind: "mcq",
        id: "instantaneous-velocity.derivative",
        question: "What is its velocity at $t = 2.0$ s?",
        options: [
          { text: "10 m/s", correct: true, feedback: "Yes. $v = dx/dt = 5.0\\,t$, so at 2.0 s, $v = 10$ m/s." },
          { text: "18.5 m/s", feedback: "That's the position at $t = 2$ s (8.5 + 10 = 18.5 m). Velocity is the rate of change: $dx/dt$." },
          { text: "5 m/s", feedback: "$dx/dt = 5.0\\,t$; you still need to put in $t = 2.0$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Over a trip, average speed can be bigger than the magnitude of average velocity."],
      question: {
        kind: "mcq",
        id: "instantaneous-velocity.speed-equals",
        question: "Is instantaneous speed ever bigger than the magnitude of instantaneous velocity?",
        options: [
          {
            text: "No, they're always equal",
            correct: true,
            feedback: "Yes. Over a vanishingly small interval, the object can't turn back, so path length equals the size of the displacement.",
          },
          { text: "Yes, just like the averages", feedback: "The averages differ because of turning back during the interval. Over an infinitesimal interval there's no time to turn back." },
        ],
      },
      after: ["So a velocity of +24 m/s and one of −24 m/s both mean a speed of 24 m/s."],
    },
    {
      type: "worked",
      problem: "A particle moves as $x = 5 + 3t + 2t^2$ (in m, $t$ in s). Find its velocity at $t = 2$ s, and its average velocity over the first 2 s.",
      steps: [
        "Instantaneous velocity is the derivative: $v = \\frac{dx}{dt} = 3 + 4t$.",
        "At $t = 2$ s: $v = 3 + 8 = 11$ m s⁻¹.",
        "Average velocity needs two positions: $x(0) = 5$ m and $x(2) = 5 + 6 + 8 = 19$ m. So $\\bar v = \\frac{19 - 5}{2} = 7$ m s⁻¹.",
      ],
      answer: "11 m s⁻¹ at $t = 2$ s; 7 m s⁻¹ on average. They differ because the particle is speeding up.",
    },
    {
      type: "explain-it",
      id: "instantaneous-velocity.explain-tangent",
      prompt: "Why is the velocity at an instant equal to the slope of the tangent to the x–t graph at that instant?",
      modelAnswer:
        "The average velocity over an interval is Δx/Δt, which is the slope of the straight line (chord) joining the two points on the x–t graph. As the interval shrinks towards zero around the instant, the two points come together and the chord turns into the tangent at that point. So the limiting value of the average velocity, which is the instantaneous velocity, equals the slope of the tangent.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "instantaneous-velocity.exam-slope",
          question: "What does the slope of a position–time graph give?",
          modelAnswer: "The velocity. (The slope of the tangent at a point gives the instantaneous velocity.)",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "instantaneous-velocity.exam-ar-two-places",
          question:
            "**Assertion (A):** An x–t graph that gives two different positions at the same time cannot represent real motion.\n**Reason (R):** A particle cannot be at two different places at the same instant.",
          options: ar(0, [
            "Correct.",
            "R is exactly why such a graph is impossible.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "instantaneous-velocity.exam-example",
          question:
            "Position $x = a + bt^2$, with $a = 8.5$ m and $b = 2.5$ m s⁻². Find the velocity at $t = 0$ and $t = 2.0$ s, and the average velocity between 2.0 s and 4.0 s.",
          modelAnswer:
            "$v = dx/dt = 2bt = 5.0\\,t$ m/s. At $t = 0$: 0 m/s. At $t = 2.0$ s: 10 m/s.\nAverage velocity = $[x(4) - x(2)]/2 = b(16 - 4)/2 = 6b = 15$ m/s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "instantaneous-velocity.exam-rest",
          question: "A particle moves as $x = 3t^2 - 2t^3$ (SI units). At what times is it momentarily at rest?",
          options: [
            { text: "$t = 0$ and $t = 1$ s", correct: true, feedback: "Yes. $v = 6t - 6t^2 = 6t(1 - t) = 0$ at $t = 0$ and $t = 1$ s." },
            { text: "$t = 1.5$ s only", feedback: "That's when $x = 0$ again. At rest means $v = dx/dt = 0$." },
            { text: "$t = 0.5$ s", feedback: "That's when the acceleration $6 - 12t$ is zero, not the velocity." },
            { text: "It is never at rest", feedback: "Set $dx/dt = 6t - 6t^2$ equal to zero." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Instantaneous velocity", meaning: "The limit of average velocity as the time interval tends to zero; the slope of the x–t graph at that instant." },
      ],
      formulas: [
        { tex: "v = \\lim_{\\Delta t \\to 0}\\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}", note: "Velocity at an instant.", units: "m s⁻¹" },
      ],
      points: [
        "Speed is the magnitude of instantaneous velocity.",
        "x–t graph: steeper slope → faster; negative slope → moving in −x; zero slope → momentarily at rest.",
        "For $x = at^n$: $v = nat^{n-1}$.",
      ],
      mistakes: [
        "Don't confuse speed (magnitude) with velocity (signed).",
      ],
      examTips: [
        "Differentiate the position function to get $v(t)$, then substitute $t$.",
        "Read velocity from an x–t graph as the tangent's slope, not the chord's.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "instantaneous-velocity.p-flat-xt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which position–time graph shows a body at rest?",
      "options": [
        {
          "text": "(d)",
          "feedback": "A vertical line would mean being at two places at once, which is impossible."
        },
        {
          "text": "(a)",
          "correct": true,
          "feedback": "A horizontal x–t line means the position doesn't change: the body is at rest."
        },
        {
          "text": "(c)",
          "feedback": "A curve getting steeper means the body is speeding up."
        },
        {
          "text": "(b)",
          "feedback": "A sloping straight line means constant velocity."
        }
      ],
      "figure": {
        "alt": "Four position–time graphs: (a) a horizontal line; (b) a straight line sloping up from the origin; (c) a curve from the origin getting steeper; (d) a vertical line.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "x",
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
                    9,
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
              "label": "x",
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
                    9,
                    8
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
              "label": "x",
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
                    9,
                    8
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
              "label": "x",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    4,
                    0
                  ],
                  [
                    4,
                    9
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "instantaneous-velocity.p-x-cubic",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The position of a particle is $x = 2t^3 - 3t^2$ (x in metres, t in seconds). Find its velocity and acceleration at $t = 2$ s.",
      "modelAnswer": "Velocity $v = dx/dt = 6t^2 - 6t$, which at $t = 2$ s is $24 - 12 = 12$ m s⁻¹.\nAcceleration $a = dv/dt = 12t - 6$, which at $t = 2$ s is $18$ m s⁻²."
    },
    {
      "id": "instantaneous-velocity.p-v-sqrt-x",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The velocity of a particle depends on its position as $v = 2\\sqrt{x}$ (SI units). Show that its acceleration is constant and find its value.",
      "modelAnswer": "Acceleration can be written in terms of position as $a = v\\,\\dfrac{dv}{dx}$, using the chain rule.\nSquaring the given relation gives $v^2 = 4x$, so $v\\,\\dfrac{dv}{dx} = \\tfrac12\\dfrac{d(v^2)}{dx} = \\tfrac12 \\times 4$.\nSo the acceleration is 2 m s⁻² at every position, which means it is constant."
    },
    {
      "id": "instantaneous-velocity.p-x-cubic-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A particle moves along the x-axis with $x = t^3 - 6t^2 + 9t$ (x in m, t in s). Find (a) its velocity as a function of time, (b) when it is momentarily at rest, (c) its acceleration at those instants, (d) the distance travelled and the displacement between $t = 0$ and $t = 3$ s.",
      "modelAnswer": "(a) Differentiating the position gives the velocity $v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$.\n(b) The particle is momentarily at rest when $v = 0$, which happens at $t = 1$ s and at $t = 3$ s.\n(c) The acceleration is $a = 6t - 12$, which is $-6$ m s⁻² at $t = 1$ s and $+6$ m s⁻² at $t = 3$ s.\n(d) The positions are $x(0) = 0$, $x(1) = 4$ m and $x(3) = 0$, so the particle goes out 4 m and comes back.\nSo the distance travelled is $4 + 4 = 8$ m, while the displacement is zero."
    },
    {
      "id": "instantaneous-velocity.p-case-xt",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The position–time graph of a toy car moving along a straight track is shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-1",
          "question": "Its velocity between 0 and 2 s is",
          "options": [
            {
              "text": "20 m s⁻¹",
              "feedback": "Slope = rise ÷ run."
            },
            {
              "text": "5 m s⁻¹",
              "correct": true,
              "feedback": "Slope = 10 m ÷ 2 s."
            },
            {
              "text": "2 m s⁻¹",
              "feedback": "Rise is 10 m over 2 s."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Divide by the 2 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-2",
          "question": "Its velocity at $t = 3$ s is",
          "options": [
            {
              "text": "10 m s⁻¹",
              "feedback": "10 m is the position, not the velocity."
            },
            {
              "text": "−5 m s⁻¹",
              "feedback": "It is not moving yet."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "The graph is flat: the position isn't changing."
            },
            {
              "text": "5 m s⁻¹",
              "feedback": "Between 2 s and 5 s the graph is horizontal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-3",
          "question": "Its velocity between 5 s and 7 s is",
          "options": [
            {
              "text": "−10 m s⁻¹",
              "feedback": "10 m in 2 s is 5 m s⁻¹."
            },
            {
              "text": "5 m s⁻¹",
              "feedback": "The position is decreasing, so the velocity is negative."
            },
            {
              "text": "−5 m s⁻¹",
              "correct": true,
              "feedback": "It returns 10 m in 2 s, in the negative direction."
            },
            {
              "text": "zero",
              "feedback": "The position changes from 10 m to 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-4",
          "question": "The total distance travelled in 7 s is",
          "options": [
            {
              "text": "30 m",
              "feedback": "There's no motion between 2 s and 5 s."
            },
            {
              "text": "10 m",
              "feedback": "Count the return trip as well."
            },
            {
              "text": "zero",
              "feedback": "That is the displacement."
            },
            {
              "text": "20 m",
              "correct": true,
              "feedback": "10 m out and 10 m back."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Position–time graph: x rises in a straight line from 0 to 10 m between t = 0 and 2 s, stays at 10 m until t = 5 s, then falls in a straight line to 0 at t = 7 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 8,
              "ticks": [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ]
            },
            "y": {
              "label": "x (m)",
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
                    2,
                    10
                  ],
                  [
                    5,
                    10
                  ],
                  [
                    7,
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
      "id": "instantaneous-velocity.p-case-xt-cubic",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A particle moves along the x-axis so that $x = 3t^2 - t^3$, with $x$ in metres and $t$ in seconds.",
      "parts": [
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-cubic-1",
          "question": "Its velocity at time $t$ is",
          "options": [
            {
              "text": "$6 - 6t$",
              "feedback": "That is the acceleration."
            },
            {
              "text": "$6t - t^2$",
              "feedback": "The derivative of $t^3$ is $3t^2$."
            },
            {
              "text": "$3t^2 - t^3$",
              "feedback": "That is the position."
            },
            {
              "text": "$6t - 3t^2$",
              "correct": true,
              "feedback": "Differentiate $x$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-cubic-2",
          "question": "It is momentarily at rest (other than at $t = 0$) at",
          "options": [
            {
              "text": "never",
              "feedback": "Solve $v = 0$."
            },
            {
              "text": "t = 1 s",
              "feedback": "At 1 s, $v = 3$ m s⁻¹."
            },
            {
              "text": "t = 3 s",
              "feedback": "At 3 s, $x = 0$, but $v \\ne 0$."
            },
            {
              "text": "t = 2 s",
              "correct": true,
              "feedback": "$6t - 3t^2 = 0$ gives $t = 2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-cubic-3",
          "question": "Its acceleration at that moment is",
          "options": [
            {
              "text": "−12 m s⁻²",
              "feedback": "$a = 6 - 6t$."
            },
            {
              "text": "−6 m s⁻²",
              "correct": true,
              "feedback": "$a = 6 - 6t = -6$."
            },
            {
              "text": "0",
              "feedback": "Velocity is zero, not acceleration."
            },
            {
              "text": "6 m s⁻²",
              "feedback": "Check the sign: $6 - 12$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "instantaneous-velocity.p-case-xt-cubic-4",
          "question": "Its position at that moment is",
          "options": [
            {
              "text": "12 m",
              "feedback": "Subtract $t^3 = 8$."
            },
            {
              "text": "0",
              "feedback": "$x(2) = 12 - 8$."
            },
            {
              "text": "4 m",
              "correct": true,
              "feedback": "12 − 8."
            },
            {
              "text": "8 m",
              "feedback": "$3(4) - 8 = 4$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
