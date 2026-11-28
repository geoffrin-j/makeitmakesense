import type { Topic } from "../../schema";

export const momentumImpulse: Topic = {
  id: "momentum-impulse",
  title: "Momentum, impulse and force",
  summary: "Extended. Airbags, crumple zones and bending your knees when you land all work the same way: they make a collision last longer.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A 0.06 kg tennis ball and a 1500 kg car are both moving at 20 m/s."],
      question: {
        kind: "mcq",
        id: "momentum-impulse.which",
        question: "Which would be harder to stop?",
        options: [
          { text: "The car", correct: true, feedback: "Yes. Same velocity, but far more mass: it has much more momentum." },
          { text: "Both equally, because they have the same speed", feedback: "Speed isn't everything: mass matters too. The car has 25 000 times the mass." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Momentum** combines mass and velocity: $p = mv$. The car's momentum is 1500 × 20 = 30 000 kg m/s; the ball's only 0.06 × 20 = 1.2 kg m/s.",
        "Momentum is a **vector**: it has the direction of the velocity. Two identical trolleys moving towards each other at the same speed have equal and **opposite** momenta.",
      ],
    },
    {
      type: "name-it",
      term: "Momentum",
      intro: "Extended",
      statement: "Momentum is mass × velocity.",
      formula: "p = mv \\qquad \\text{unit: kg m/s}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "momentum-impulse.cricket",
        question: "A 0.16 kg cricket ball is bowled at 30 m/s. What is its momentum?",
        options: [
          { text: "4.8 kg m/s", correct: true, feedback: "Yes. p = mv = 0.16 × 30 = 4.8 kg m/s, in the direction of its velocity." },
          { text: "72 J", feedback: "That's its kinetic energy (½mv²). Momentum is mv, in kg m/s." },
          { text: "190 kg m/s", feedback: "That divides 30 by 0.16. Momentum = mass × velocity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To change an object's momentum you apply a force for some time. The product **force × time** is called the **impulse**, and it equals the change in momentum.",
        "Rearranged, it gives a powerful version of Newton's second law: resultant force = change in momentum ÷ time taken.",
      ],
    },
    {
      type: "name-it",
      term: "Impulse and resultant force",
      intro: "Extended",
      statement:
        "Impulse is force × time for which the force acts, and it equals the change in momentum. Resultant force is the change in momentum per unit time.",
      formula: "\\text{impulse} = F\\Delta t = \\Delta(mv) \\qquad F = \\frac{\\Delta p}{\\Delta t}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "momentum-impulse.cushion",
        question: "A 70 kg stunt person falls and hits the ground at 8.0 m/s. On concrete she stops in 0.01 s; on a big air cushion she stops in 0.8 s. Why is the air cushion safer?",
        options: [
          { text: "The same change in momentum happens over a longer time, so the force is much smaller", correct: true, feedback: "Yes. Δp = 560 kg m/s either way. F = Δp/Δt: 56 000 N on concrete, only 700 N on the cushion." },
          { text: "The cushion reduces her change in momentum", feedback: "She goes from 8.0 m/s to 0 either way, so Δp is the same. The time is what changes." },
          { text: "The cushion makes her mass smaller", feedback: "Her mass doesn't change. It's the longer stopping time that reduces the force." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "That idea saves lives. **Crumple zones**, **airbags**, **seat belts** (which stretch slightly), cycle helmets and padded playground floors all **increase the time** of the collision, so the force on the body is smaller for the same change in momentum.",
        "Sports use it too: a goalkeeper pulls the hands back while catching; you bend your knees when landing from a jump.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "momentum-impulse.bounce",
        question: "A 0.50 kg ball hits a wall at 6.0 m/s and bounces straight back at 4.0 m/s. What is the size of its change in momentum?",
        options: [
          { text: "5.0 kg m/s", correct: true, feedback: "Yes. Taking the original direction as positive: 0.50 × (−4.0) − 0.50 × 6.0 = −5.0 kg m/s. The direction reversal adds up." },
          { text: "1.0 kg m/s", feedback: "That subtracts the speeds as if both were in the same direction. Velocity reverses, so use −4.0 m/s." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A footballer kicks a stationary 0.43 kg ball. Her foot is in contact for 0.010 s and the ball leaves at 25 m/s. Find the impulse and the average force on the ball.",
      steps: [
        "Change in momentum: $\\Delta p = mv - mu = 0.43 \\times 25 - 0$ $= 10.75$ kg m/s.",
        "Impulse = change in momentum = 10.75 N s ≈ 11 N s.",
        "Average force: $F = \\dfrac{\\Delta p}{\\Delta t} = \\dfrac{10.75}{0.010}$ $\\approx 1100$ N.",
      ],
      answer: "Impulse ≈ 11 N s; average force ≈ 1100 N (1.1 × 10³ N).",
    },
    {
      type: "explain-it",
      id: "momentum-impulse.teach",
      prompt: "Teach it: use momentum and impulse to explain why a car's crumple zone reduces the force on passengers in a crash.",
      modelAnswer:
        "Momentum is mass × velocity. In a crash the car and passengers lose all their momentum, so the change in momentum is fixed by their mass and speed. Resultant force = change in momentum ÷ time (F = Δp/Δt), and impulse FΔt = Δ(mv). The crumple zone crushes gradually, which increases the time taken for the car and passengers to stop. With the same change in momentum spread over a longer time, the force on the passengers is smaller, so injuries are less serious.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "momentum-impulse.exam-unit",
          question: "Which is a correct unit for impulse?",
          options: [
            { text: "N s", correct: true, feedback: "Yes. Force × time: N s, which is the same as kg m/s." },
            { text: "N/s", feedback: "Impulse is force multiplied by time, not divided." },
            { text: "kg m/s²", feedback: "That's the newton, the unit of force." },
            { text: "J", feedback: "That's the unit of energy." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "momentum-impulse.exam-define",
          question: "Define (a) momentum, (b) impulse. [2]",
          modelAnswer: "(a) Momentum is mass × velocity.\n(b) Impulse is force × time for which the force acts (equal to the change in momentum).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "momentum-impulse.exam-truck",
          question:
            "A 3000 kg truck slows from 20 m/s to 5.0 m/s in 6.0 s. Calculate (a) the change in momentum, (b) the average braking force. [4]",
          modelAnswer:
            "(a) Δp = m(v − u) = 3000 × (5.0 − 20).\nΔp = −45 000 kg m/s (a decrease of 4.5 × 10⁴ kg m/s).\n(b) F = Δp ÷ Δt = 45 000 ÷ 6.0.\nF = 7500 N (7.5 × 10³ N), opposite to the motion.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Momentum", meaning: "Mass × velocity." },
        { term: "Impulse", meaning: "Force × time for which the force acts; equal to the change in momentum." },
        { term: "Resultant force (Extended)", meaning: "The change in momentum per unit time." },
      ],
      formulas: [
        { tex: "p = mv", note: "Vector, in the direction of the velocity.", units: "kg m/s" },
        { tex: "F\\Delta t = \\Delta(mv)", note: "Impulse = change in momentum.", units: "N s" },
        { tex: "F = \\frac{\\Delta p}{\\Delta t}", note: "Resultant force from rate of change of momentum.", units: "N" },
      ],
      points: [
        "Longer collision time → smaller force for the same change in momentum.",
        "Safety: crumple zones, airbags, seat belts, helmets, crash mats.",
        "When a velocity reverses, the change in momentum adds the two sizes.",
      ],
      mistakes: [
        "Don't forget that momentum has direction: a bounce reverses its sign.",
        "Don't say airbags reduce the change in momentum: they increase the time.",
      ],
      examTips: [
        "Safety-feature answers need all three ideas: same Δp, longer time, smaller force.",
        "N s and kg m/s are both accepted for impulse and momentum change.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "momentum-impulse.p-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 0.15 kg cricket ball moves at 20 m/s. What is its momentum?",
      "options": [
        {
          "text": "133 kg m/s",
          "feedback": "That's 20 ÷ 0.15. Multiply mass by velocity."
        },
        {
          "text": "30 J",
          "feedback": "That's ½mv², the kinetic energy, in joules."
        },
        {
          "text": "20.15 kg m/s",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "3.0 kg m/s",
          "correct": true,
          "feedback": "Yes. p = mv = 0.15 × 20."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-def-momentum",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define momentum.",
      "modelAnswer": "Momentum is mass × velocity.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-def-impulse",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define impulse.",
      "modelAnswer": "Impulse is force × the time for which the force acts (equal to the change in momentum).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-short-airbag",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State how an airbag reduces the force on a driver's head in a crash.",
      "modelAnswer": "The airbag increases the time taken for the head to stop.\nFor the same change in momentum, a longer time means a smaller force.",
      "form": "short",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-calc-truck",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 2000 kg truck moves at 15 m/s. Calculate its momentum.",
      "modelAnswer": "p = mv = 2000 × 15.\nSo the momentum of the truck is 30 000 kg m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Momentum",
            "value": 30000.0,
            "unit": "kg m/s"
          }
        ],
        "method": [
          {
            "text": "Uses p = mv: 2000 × 15",
            "eq": "momentum",
            "sub": "2000*15"
          }
        ]
      }
    },
    {
      "id": "momentum-impulse.p-calc-impulse",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A golfer's club exerts an average force of 2000 N on a ball for 0.0005 s. Calculate the impulse on the ball.",
      "modelAnswer": "Impulse = FΔt = 2000 × 0.0005.\nSo the impulse on the ball is 1.0 N s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Impulse",
            "value": 1.0,
            "unit": "N s"
          }
        ],
        "method": [
          {
            "text": "Uses impulse = FΔt: 2000 × 0.0005",
            "eq": "impulse",
            "sub": "2000*0.0005"
          }
        ]
      }
    },
    {
      "id": "momentum-impulse.p-desc-crumple",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how the crumple zone at the front of a car protects the passengers in a collision.",
      "modelAnswer": "In a crash the car and passengers lose their momentum, a fixed change in momentum.\nThe crumple zone squashes gradually, increasing the time taken for the car to stop.\nSince force = change in momentum ÷ time, the longer time means a smaller force on the passengers.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-prac-speed",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "To find the momentum of a moving trolley, a student needs two measured quantities. State them and the instruments used to measure them.",
      "modelAnswer": "The mass of the trolley, measured with a balance.\nIts velocity, found from a light gate (or from distance and time measured with a ruler and stopwatch).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-st-tennis",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A 0.058 kg tennis ball is served from rest and leaves the racket at 50 m/s. The racket and ball are in contact for 0.0050 s.",
      "parts": [
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-tennis-1",
          "question": "Calculate the momentum of the ball as it leaves the racket.",
          "modelAnswer": "p = mv = 0.058 × 50.\nSo the momentum of the ball is 2.9 kg m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Momentum",
                "value": 2.9,
                "unit": "kg m/s"
              }
            ],
            "method": [
              {
                "text": "Uses p = mv: 0.058 × 50",
                "eq": "momentum",
                "sub": "0.058*50"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-tennis-2",
          "question": "State the impulse given to the ball.",
          "modelAnswer": "The impulse equals the change in momentum, 2.9 N s.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Impulse",
                "value": 2.9,
                "unit": "N s",
                "ecf": "p1"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-tennis-3",
          "question": "Calculate the average force of the racket on the ball.",
          "modelAnswer": "F = Δp ÷ Δt = 2.9 ÷ 0.0050.\nSo the average force on the ball is 580 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average force",
                "value": 580.0,
                "unit": "N",
                "ecf": "p1 / 0.005"
              }
            ],
            "method": [
              {
                "text": "Force = change in momentum ÷ time: 2.9 ÷ 0.0050",
                "eq": "impulse",
                "sub": "2.9/0.005"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which unit is the same as kg m/s?",
      "options": [
        {
          "text": "N/s",
          "feedback": "Force divided by time isn't momentum."
        },
        {
          "text": "J",
          "feedback": "J = kg m²/s²."
        },
        {
          "text": "N s",
          "correct": true,
          "feedback": "Yes. Impulse (N s) equals change in momentum (kg m/s)."
        },
        {
          "text": "W",
          "feedback": "W = J/s."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-force",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 0.40 kg ball's momentum changes by 6.0 kg m/s in 0.030 s. What is the average force on it?",
      "options": [
        {
          "text": "15 N",
          "feedback": "That's Δp ÷ m, a change in velocity in m/s."
        },
        {
          "text": "2.4 N",
          "feedback": "Divide Δp by the time."
        },
        {
          "text": "0.18 N",
          "feedback": "That multiplies Δp by Δt."
        },
        {
          "text": "200 N",
          "correct": true,
          "feedback": "Yes. F = Δp ÷ Δt = 6.0 ÷ 0.030."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-def-force",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define resultant force in terms of momentum, and write the equation.",
      "modelAnswer": "The resultant force on an object is the change in its momentum per unit time.\nIn symbols, F = Δp ÷ Δt.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-def-vector",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define momentum and explain why it is a vector quantity.",
      "modelAnswer": "Momentum is mass × velocity.\nVelocity has a direction, so momentum also has a direction (and a size): it is a vector.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-short-catch",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A wicketkeeper pulls her hands backwards as she catches a fast ball. Explain why this reduces the force on her hands.",
      "modelAnswer": "Moving the hands back increases the time over which the ball is stopped.\nThe change in momentum is the same, so by F = Δp ÷ Δt the force on her hands is smaller.",
      "form": "short",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-calc-wall",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 0.50 kg ball hits a wall at 8.0 m/s and rebounds at 6.0 m/s along the same line. Calculate the change in momentum of the ball.",
      "modelAnswer": "Taking the original direction as positive, initial momentum = 0.50 × 8.0 = 4.0 kg m/s.\nFinal momentum = 0.50 × (−6.0) = −3.0 kg m/s.\nSo the change in momentum is −3.0 − 4.0 = −7.0 kg m/s (7.0 kg m/s away from the wall).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Size of the change in momentum",
            "value": 7.0,
            "unit": "kg m/s"
          }
        ],
        "method": [
          {
            "text": "Initial momentum = 0.50 × 8.0 = 4.0 kg m/s",
            "eq": "momentum",
            "sub": "0.5*8"
          },
          {
            "text": "The rebound is in the opposite direction, so the change is 4.0 + 3.0",
            "sub": [
              "4+3",
              "3+4",
              "-3-4",
              "0.5*14",
              "0.5*(8+6)"
            ]
          }
        ]
      }
    },
    {
      "id": "momentum-impulse.p-desc-safety",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Explain, using momentum, why a seat belt that stretches slightly is safer than a completely rigid strap.",
      "modelAnswer": "In a crash the passenger's momentum must be reduced to zero, so the change in momentum is fixed.\nA belt that stretches makes the passenger stop over a longer time.\nResultant force = change in momentum ÷ time, so a longer time gives a smaller force.\nA smaller force on the body causes less injury than the large force from a rigid strap.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-prac-force",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student drops an egg onto different surfaces from the same height. Suggest how to use the results to show that the surface affects the stopping force, and which variables to control.",
      "modelAnswer": "Control the drop height (so the impact speed and change in momentum are the same) and use similar eggs.\nCompare surfaces such as concrete, a towel and foam: softer surfaces stop the egg over a longer time.\nIf eggs survive on softer surfaces, it shows the longer stopping time gave a smaller force.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-st-force-time",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "The graph shows how the force of a racket on a 0.060 kg tennis ball changes during a shot. The ball was initially at rest.",
      "parts": [
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-force-time-1",
          "question": "The impulse equals the area under the force–time graph. Calculate the impulse.",
          "modelAnswer": "Area of the triangle = ½ × 0.010 × 400.\nSo the impulse on the ball is 2.0 N s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Impulse",
                "value": 2.0,
                "unit": "N s"
              }
            ],
            "method": [
              {
                "text": "Area of the triangle: ½ × 0.010 × 400",
                "sub": [
                  "0.5*0.01*400",
                  "0.5*400*0.01"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-force-time-2",
          "question": "Calculate the speed of the ball after the shot.",
          "modelAnswer": "Change in momentum = impulse = 2.0 kg m/s, so v = 2.0 ÷ 0.060.\nSo the ball leaves the racket at about 33 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed of the ball",
                "value": 33.3333,
                "unit": "m/s",
                "ecf": "p1 / 0.06"
              }
            ],
            "method": [
              {
                "text": "Change in momentum = impulse, so v = 2.0 ÷ 0.060",
                "eq": "momentum",
                "sub": "2/0.06"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-force-time-3",
          "question": "Calculate the average force on the ball during the contact.",
          "modelAnswer": "Average force = impulse ÷ time = 2.0 ÷ 0.010.\nSo the average force on the ball is 200 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average force",
                "value": 200.0,
                "unit": "N",
                "ecf": "p1 / 0.01"
              }
            ],
            "method": [
              {
                "text": "Force = impulse ÷ time: 2.0 ÷ 0.010",
                "eq": "impulse",
                "sub": "2/0.01"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Force–time graph for a tennis racket hitting a ball: the force rises from 0 to a peak of 400 N at 0.005 s and falls back to 0 at 0.010 s, forming a triangle.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.011,
              "ticks": [
                0,
                0.002,
                0.004,
                0.006,
                0.008,
                0.01
              ]
            },
            "y": {
              "label": "force / N",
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
                    0.005,
                    400
                  ],
                  [
                    0.01,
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
      "id": "momentum-impulse.p-bounce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two identical balls hit a wall at the same speed. Ball A sticks to the wall; ball B bounces back at the same speed. How does the impulse on B compare with that on A?",
      "options": [
        {
          "text": "Half as large",
          "feedback": "Bouncing gives a bigger change in momentum, not smaller."
        },
        {
          "text": "The same",
          "feedback": "B's momentum reverses, so its change is twice as big."
        },
        {
          "text": "Twice as large",
          "correct": true,
          "feedback": "Yes. A: Δp = mv. B: from +mv to −mv, Δp = 2mv."
        },
        {
          "text": "Zero, because B leaves at the same speed",
          "feedback": "B's velocity reverses direction, so its momentum changes a lot."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-def-impulse-eq",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define impulse and show that it equals the change in momentum, starting from the equation resultant force = change in momentum ÷ time.",
      "modelAnswer": "Impulse is the force multiplied by the time for which it acts, FΔt.\nFrom F = Δp ÷ Δt, multiplying both sides by Δt gives FΔt = Δp, so impulse equals the change in momentum.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-short-gymnast",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Gymnasts land on thick mats, but a sprinter's starting blocks are rigid. Explain both choices using the relationship between force, change in momentum and time.",
      "modelAnswer": "When a gymnast lands, her change in momentum is fixed; the soft mat increases the stopping time, so the force on her is smaller and safer.\nA sprinter needs a large forward force to gain momentum quickly.\nRigid blocks let her push hard over a short time, giving a large force and a fast start.",
      "form": "short",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-calc-hose",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A fire hose shoots 20 kg of water each second at 25 m/s horizontally against a wall, where the water stops. Calculate the force of the water on the wall.",
      "modelAnswer": "Each second, 20 kg of water loses a velocity of 25 m/s.\nChange in momentum each second = 20 × 25 = 500 kg m/s.\nForce = change in momentum ÷ time = 500 ÷ 1.0.\nSo the water exerts a force of 500 N on the wall.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Force on the wall",
            "value": 500.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Uses momentum = mass × velocity",
            "eq": "momentum"
          },
          {
            "text": "Change in momentum each second: 20 × 25 = 500 kg m/s",
            "sub": "20*25"
          },
          {
            "text": "Force = change in momentum ÷ time",
            "eq": "impulse"
          }
        ]
      }
    },
    {
      "id": "momentum-impulse.p-desc-helmet",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A cyclist's helmet has a hard outer shell and a crushable foam lining. Explain, using momentum and impulse, how the helmet reduces head injuries in a fall.",
      "modelAnswer": "When the head hits the ground, its momentum is reduced to zero, so the change in momentum (the impulse) is fixed by its mass and speed.\nThe crushable foam squashes gradually, increasing the time over which the head stops.\nSince impulse = force × time, a longer time means a smaller average force on the head.\nThe hard shell spreads the force over a larger area of the foam, so the foam can absorb it evenly.\nA smaller force on the head and skull means less injury.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-prac-evaluate",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student finds the force of a kick on a ball by measuring its mass, its speed after the kick with a light gate, and the contact time from a video at 30 frames per second. Evaluate the method.",
      "modelAnswer": "The mass and the speed (from the light gate) can be measured accurately.\nThe contact time is very short (a few thousandths of a second), but a video at 30 frames per second only shows intervals of about 0.03 s.\nSo the contact time cannot be measured accurately, and the calculated force (Δp ÷ Δt) could be very wrong.\nA high-speed camera (thousands of frames per second) or a force sensor would give a much better value for the contact time.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-st-crash-test",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "In a crash test, a 1200 kg car travelling at 15 m/s hits a barrier and stops. Without a crumple zone it stops in 0.050 s; with a crumple zone, in 0.30 s.",
      "parts": [
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-crash-test-1",
          "question": "Calculate the change in momentum of the car.",
          "modelAnswer": "Δp = m(v − u) = 1200 × (0 − 15).\nSo the change in momentum is −18 000 kg m/s (a loss of 18 000 kg m/s).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Size of the change in momentum",
                "value": 18000.0,
                "unit": "kg m/s"
              }
            ],
            "method": [
              {
                "text": "Uses Δp = m(v − u): 1200 × 15",
                "eq": "momentum",
                "sub": [
                  "1200*15",
                  "1200*(0-15)"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-crash-test-2",
          "question": "Calculate the average force on the car without the crumple zone.",
          "modelAnswer": "F = Δp ÷ Δt = 18 000 ÷ 0.050.\nSo the average force without a crumple zone is 360 000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average force",
                "value": 360000.0,
                "unit": "N",
                "ecf": "p1 / 0.05"
              }
            ],
            "method": [
              {
                "text": "Force = change in momentum ÷ time: 18 000 ÷ 0.050",
                "eq": "impulse",
                "sub": "18000/0.05"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-crash-test-3",
          "question": "Calculate the average force with the crumple zone.",
          "modelAnswer": "F = 18 000 ÷ 0.30.\nSo the average force with a crumple zone is 60 000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average force",
                "value": 60000.0,
                "unit": "N",
                "ecf": "p1 / 0.3"
              }
            ],
            "method": [
              {
                "text": "Force = change in momentum ÷ time: 18 000 ÷ 0.30",
                "eq": "impulse",
                "sub": "18000/0.3"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "momentum-impulse.p-st-crash-test-4",
          "question": "Explain why the crumple zone makes the crash safer for the occupants.",
          "modelAnswer": "The crumple zone increases the time taken to stop, while the change in momentum is the same.\nSo the force is six times smaller, and the occupants experience much smaller forces.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the momentum of a 3.0 kg ball moving at 4.0 m/s?",
      "options": [
        {
          "text": "0.75 kg m/s",
          "feedback": "That's m ÷ v."
        },
        {
          "text": "24 J",
          "feedback": "That's ½mv², kinetic energy."
        },
        {
          "text": "12 kg m/s",
          "correct": true,
          "feedback": "Yes. p = mv."
        },
        {
          "text": "7.0 kg m/s",
          "feedback": "Multiply, don't add."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a unit of momentum?",
      "options": [
        {
          "text": "kg m/s",
          "correct": true,
          "feedback": "Yes: mass × velocity."
        },
        {
          "text": "N/s",
          "feedback": "That's not a unit of momentum."
        },
        {
          "text": "J",
          "feedback": "That's energy."
        },
        {
          "text": "kg/m s",
          "feedback": "Momentum is kg multiplied by m/s."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-impulse",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The impulse on an object is equal to its",
      "options": [
        {
          "text": "change in momentum",
          "correct": true,
          "feedback": "Yes. FΔt = Δ(mv)."
        },
        {
          "text": "change in kinetic energy",
          "feedback": "That's the work done."
        },
        {
          "text": "mass",
          "feedback": "Impulse is force × time."
        },
        {
          "text": "acceleration",
          "feedback": "Impulse is force × time, which equals Δp."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-airbag",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How does an airbag reduce the force on a driver in a crash?",
      "options": [
        {
          "text": "It increases the driver's speed",
          "feedback": "It slows the driver more gently."
        },
        {
          "text": "It reduces the driver's change in momentum",
          "feedback": "The driver still stops, so Δp is the same."
        },
        {
          "text": "It reduces the driver's mass",
          "feedback": "Mass doesn't change."
        },
        {
          "text": "It increases the time taken for the driver to stop",
          "correct": true,
          "feedback": "Yes. Same change in momentum over a longer time: smaller force."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-f",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An object's momentum changes by 20 kg m/s in 0.50 s. What is the average resultant force on it?",
      "options": [
        {
          "text": "10 N",
          "feedback": "That multiplies Δp by Δt."
        },
        {
          "text": "0.025 N",
          "feedback": "That's Δt ÷ Δp."
        },
        {
          "text": "40 N",
          "correct": true,
          "feedback": "Yes. F = Δp ÷ Δt."
        },
        {
          "text": "20 N",
          "feedback": "Divide by the time, 0.50 s."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-ft",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 200 N force acts on a ball for 0.050 s. What is the impulse?",
      "options": [
        {
          "text": "10 N s",
          "correct": true,
          "feedback": "Yes. 200 × 0.050."
        },
        {
          "text": "200 N s",
          "feedback": "Multiply by the time."
        },
        {
          "text": "4000 N s",
          "feedback": "That's 200 ÷ 0.050."
        },
        {
          "text": "0.00025 N s",
          "feedback": "That's 0.050 ÷ 200."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-bounce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 0.20 kg ball hits a wall at 10 m/s and rebounds at 8.0 m/s. What is the size of its change in momentum?",
      "options": [
        {
          "text": "3.6 kg m/s",
          "correct": true,
          "feedback": "Yes. From +2.0 to −1.6 kg m/s: a change of 3.6 kg m/s."
        },
        {
          "text": "2.0 kg m/s",
          "feedback": "That's only the momentum before."
        },
        {
          "text": "0.40 kg m/s",
          "feedback": "The velocity reverses, so the sizes add."
        },
        {
          "text": "18 kg m/s",
          "feedback": "Multiply by the 0.20 kg mass."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-m-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A crash stops a car in 0.10 s; with a crumple zone it would stop in 0.50 s. How does the force compare?",
      "options": [
        {
          "text": "The crumple zone makes the force 5 times smaller",
          "correct": true,
          "feedback": "Yes. Same Δp; time × 5, so force ÷ 5."
        },
        {
          "text": "The force is 25 times smaller",
          "feedback": "Force is inversely proportional to time: 5 times."
        },
        {
          "text": "The force is the same",
          "feedback": "F = Δp ÷ Δt depends on the time."
        },
        {
          "text": "The force is 5 times larger with the crumple zone",
          "feedback": "A longer time means a smaller force."
        }
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-x-p",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A 0.50 kg trolley carries a 10.0 cm card through a light gate, which records 0.25 s. Calculate the momentum of the trolley.",
      "answer": 0.2,
      "tolerance": 0.005,
      "explanation": "Speed = 0.100 m ÷ 0.25 s = 0.40 m/s. Momentum = mv = 0.50 × 0.40 = 0.20 kg m/s.",
      "form": "practical",
      "unit": "kg m/s",
      "units": [
        "N s",
        "kgms⁻¹"
      ],
      "sigFigs": [
        2,
        3
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-x-measure",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To find the momentum of a moving trolley, which two quantities must be measured?",
      "options": [
        {
          "text": "Its velocity and the time taken",
          "feedback": "You also need its mass."
        },
        {
          "text": "Its weight and its height",
          "feedback": "Those give gravitational potential energy."
        },
        {
          "text": "Its mass and its height",
          "feedback": "Height doesn't affect momentum."
        },
        {
          "text": "Its mass and its velocity",
          "correct": true,
          "feedback": "Yes. Momentum = mass × velocity."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "momentum-impulse.p-x-force",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A force sensor shows that a ball's momentum changes by 0.40 kg m/s during a collision lasting 0.050 s. Calculate the average force on the ball.",
      "answer": 8.0,
      "tolerance": 0.05,
      "explanation": "F = Δp ÷ Δt = 0.40 ÷ 0.050 = 8.0 N.",
      "form": "practical",
      "unit": "N",
      "sigFigs": [
        2,
        3
      ],
      "extended": true
    },
    {
      "id": "momentum-impulse.p-d-impulse-area",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "The graph shows how the force on a ball changes during a collision. The impulse is the area under the graph. Calculate it.",
      "answer": 3.0,
      "tolerance": 0.05,
      "explanation": "Area of the triangle = ½ × 0.02 s × 300 N = 3.0 N s.",
      "form": "diagram",
      "unit": "N s",
      "units": [
        "kg m/s",
        "Ns"
      ],
      "figure": {
        "alt": "Force–time graph for a collision: a triangle rising from 0 to 300 N at 0.01 s and back to 0 at 0.02 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.022,
              "ticks": [
                0,
                0.01,
                0.02
              ]
            },
            "y": {
              "label": "force / N",
              "max": 330,
              "ticks": [
                0,
                100,
                200,
                300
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
                    0.01,
                    300
                  ],
                  [
                    0.02,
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
      "id": "momentum-impulse.p-d-two-impulses",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows the force during two collisions, A and B. How do their impulses compare?",
      "options": [
        {
          "text": "They are equal",
          "correct": true,
          "feedback": "Yes. Area A = ½ × 0.01 × 400 = 2.0 N s; area B = ½ × 0.04 × 100 = 2.0 N s."
        },
        {
          "text": "They can't be compared",
          "feedback": "Compare the areas under the graphs."
        },
        {
          "text": "B's is larger, because it lasts longer",
          "feedback": "Its force is smaller; compare the areas."
        },
        {
          "text": "A's is larger, because its force is larger",
          "feedback": "Impulse is the area: force × time."
        }
      ],
      "figure": {
        "alt": "Force–time graphs for two collisions, A and B. A: a tall, narrow triangle peaking at 400 N, lasting 0.01 s. B: a low, wide triangle peaking at 100 N, lasting 0.04 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.045,
              "ticks": [
                0,
                0.01,
                0.02,
                0.03,
                0.04
              ]
            },
            "y": {
              "label": "force / N",
              "max": 420,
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
                    0.005,
                    400
                  ],
                  [
                    0.01,
                    0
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
                    0.02,
                    100
                  ],
                  [
                    0.04,
                    0
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.006,
                  380
                ],
                "text": "A"
              },
              {
                "at": [
                  0.022,
                  104
                ],
                "text": "B"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "momentum-impulse.p-d-rect",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "The graph shows a constant force acting on a 2.0 kg trolley, initially at rest. Calculate the trolley's speed afterwards.",
      "answer": 5.0,
      "tolerance": 0.05,
      "explanation": "Impulse = area = 40 N × 0.25 s = 10 N s = change in momentum. Speed = 10 ÷ 2.0 = 5.0 m/s.",
      "form": "diagram",
      "unit": "m/s",
      "units": [
        "ms⁻¹"
      ],
      "figure": {
        "alt": "Force–time graph: a constant force of 40 N from 0 to 0.25 s, then zero.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.3,
              "ticks": [
                0,
                0.1,
                0.2,
                0.3
              ]
            },
            "y": {
              "label": "force / N",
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
            "lines": [
              {
                "points": [
                  [
                    0,
                    40
                  ],
                  [
                    0.25,
                    40
                  ],
                  [
                    0.25,
                    0
                  ],
                  [
                    0.3,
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
      "id": "momentum-impulse.p-d-sketch-p",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "A constant force pushes a trolley from rest for 2 s, then stops acting. Ignoring friction, sketch the trolley's momentum against time from 0 to 6 s.",
      "x": {
        "label": "time / s",
        "max": 6,
        "ticks": [
          0,
          2,
          4,
          6
        ]
      },
      "y": {
        "label": "momentum",
        "max": 10
      },
      "segments": [
        {
          "from": 0,
          "to": 2,
          "shape": "rise",
          "label": "Constant force: momentum increases steadily"
        },
        {
          "from": 2,
          "to": 6,
          "shape": "flat",
          "label": "No force: momentum stays constant"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          2,
          8
        ],
        [
          6,
          8
        ]
      ],
      "explanation": "Force = rate of change of momentum, so a constant force gives a straight rising line. With no force, momentum is constant.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.3,
          "tolY": 1,
          "label": "Starts at zero"
        }
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
