import type { Topic } from "../../schema";
import { ar } from "../shared";

export const impulse: Topic = {
  id: "impulse",
  title: "Impulse",
  summary: "Bat meets ball for a thousandth of a second. You can't measure the force, but you can measure what it did.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A batter drives the ball straight back past the bowler. Bat and ball touch for about a millisecond."],
      question: {
        kind: "mcq",
        id: "impulse.contact",
        question: "What's easiest to work out about that hit?",
        options: [
          {
            text: "The change in the ball's momentum",
            correct: true,
            feedback: "Yes. Measure the ball's velocity before and after. The force and contact time are hard to measure separately, but their product is that change.",
          },
          { text: "The exact force at each instant", feedback: "That changes wildly during a millisecond and is very hard to measure. The total effect is easier." },
          { text: "The contact time", feedback: "A millisecond is hard to time. The momentum change is much easier to find." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a hit, the force rises and falls within a millisecond. Nobody can measure it moment by moment.",
        "But the second law says force × time equals the change in momentum, and momentum before and after is easy to measure. So for short, sharp hits we treat force × time as one quantity.",
      ],
    },
    {
      type: "name-it",
      term: "Impulse",
      statement:
        "Impulse = force × time for which it acts = change in momentum. A large force acting for a very short time, producing a finite change in momentum, is called an **impulsive force**. Impulse is a vector, in the direction of the change in momentum.",
      formula: "\\vec J = \\vec F\\,\\Delta t = \\Delta\\vec p",
    },
    {
      type: "derivation",
      title: "Impulse equals change in momentum",
      steps: [
        "Second law: $F = \\frac{dp}{dt}$, so $F\\,dt = dp$.",
        "For a constant (or average) force acting for time $t$: $Ft = p_f - p_i$.",
        "So impulse, force × time, equals the change in momentum. The same change spread over a longer time needs a smaller force: that's why a fielder draws the hands back.",
      ],
      result: "J = Ft = \\Delta p",
    },
    {
      type: "predict",
      messages: ["A 0.15 kg ball comes to the bat at 12 m/s and goes straight back at 12 m/s."],
      question: {
        kind: "mcq",
        id: "impulse.batsman",
        question: "What impulse does the bat give the ball?",
        options: [
          { text: "3.6 N s, towards the bowler", correct: true, feedback: "Yes. $0.15 \\times 12 - (0.15 \\times -12) = 3.6$ N s. Reversing the velocity doubles the change." },
          { text: "1.8 N s", feedback: "That's $mv$ once. The ball reverses, so the change is from $-mv$ to $+mv$: $2mv$." },
          { text: "Zero, since the speed didn't change", feedback: "The speed is the same, but the velocity reversed. Momentum is a vector, so it changed a lot." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Identical balls hit a wall at the same speed: one head-on, one at 30° to the normal. Both bounce off at the same speed and angle."],
      question: {
        kind: "mcq",
        id: "impulse.angled",
        question: "Which way is the force on the wall in the angled case?",
        options: [
          {
            text: "Normal (perpendicular) to the wall, just like the head-on case",
            correct: true,
            feedback: "Yes. Only the component of momentum perpendicular to the wall reverses; the parallel part is unchanged. So the impulse is normal to the wall.",
          },
          { text: "At 30° to the normal, along the ball's path", feedback: "The change in momentum is what matters. The parallel component doesn't change, so there's no force along the wall." },
        ],
      },
      after: ["Ratio of impulses, head-on : angled $= 2mu : 2mu\\cos 30° = 2/\\sqrt 3 \\approx 1.2$."],
    },
    {
      type: "chat",
      messages: [
        "Same change in momentum, longer time → smaller force. Airbags, crumple zones, the sand in a long-jump pit and a goalkeeper's soft gloves all stretch the stopping time.",
      ],
    },
    {
      type: "worked",
      problem: "A 0.5 kg football coming at 10 m/s is kicked straight back at 20 m/s. Foot and ball touch for 0.05 s. Find the impulse and the average force.",
      steps: [
        "Momentum is a vector, so pick a direction: take the direction of the kick as positive. Before: $p_i = 0.5 \\times (-10) = -5$ kg m s⁻¹.",
        "After: $p_f = 0.5 \\times 20 = +10$ kg m s⁻¹.",
        "Impulse $= p_f - p_i = 10 - (-5) = 15$ N s. (Forgetting the sign would give 5 N s, a common mistake.)",
        "Average force $= \\frac{\\text{impulse}}{\\text{time}} = \\frac{15}{0.05}$.",
      ],
      answer: "Impulse 15 N s; average force 300 N, in the direction of the kick.",
    },
    {
      type: "explain-it",
      id: "impulse.explain-sand",
      prompt: "Why do long jumpers land in a pit of loose sand instead of on hard ground?",
      modelAnswer:
        "On landing, the jumper's momentum must drop to zero, so the impulse (change in momentum) is the same either way. Impulse = force × time. Sand gives way and makes the stopping time much longer than hard ground does, so the force on the jumper's body is much smaller, reducing the chance of injury.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "impulse.exam-unit",
          question: "Give the SI unit of impulse and state what it equals.",
          modelAnswer: "N s (equivalently kg m s⁻¹). It equals the change in momentum.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "impulse.exam-ar-catch",
          question:
            "**Assertion (A):** A cricketer lowers their hands while catching a ball.\n**Reason (R):** Increasing the time of impact reduces the force for the same change in momentum.",
          options: ar(0, [
            "Correct.",
            "R explains A: $F = \\Delta p/\\Delta t$.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "impulse.exam-wall",
          question: "A 0.5 kg ball hits a wall at 10 m/s and rebounds at 6 m/s along the same line. Contact lasts 0.02 s. Find the impulse and the average force on the ball.",
          modelAnswer:
            "Take the rebound direction as positive. $\\Delta p = 0.5 \\times 6 - 0.5 \\times (-10) = 8$ N s, away from the wall.\nAverage force $= 8/0.02 = 400$ N, away from the wall.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "impulse.exam-graph",
          question: "A force–time graph is a triangle: force rises from 0 to 100 N in 0.01 s and falls back to 0 in the next 0.01 s. What is the impulse?",
          options: [
            { text: "1 N s", correct: true, feedback: "Yes. Impulse = area under the F–t graph = ½ × 0.02 × 100 = 1 N s." },
            { text: "2 N s", feedback: "That's force × total time. The force isn't 100 N throughout; take the triangle's area." },
            { text: "0.5 N s", feedback: "Use the whole base, 0.02 s: ½ × 0.02 × 100." },
            { text: "100 N s", feedback: "Multiply by the (very short) time, using the area of the triangle." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Impulse", meaning: "Product of force and time = change in momentum; unit N s." },
      ],
      formulas: [
        { tex: "J = F_{av}\\,\\Delta t = \\Delta p", note: "Impulse–momentum theorem.", units: "N s = kg m s⁻¹, $[MLT^{-1}]$" },
      ],
      points: [
        "Same change in momentum over a longer time means a smaller force.",
        "Catching a ball with moving hands, sand pits, airbags and helmets all increase $\\Delta t$.",
        "Area under the F–t graph = impulse.",
        "Rebound doubles the change in momentum: $\\Delta p = 2mv$ for an elastic bounce.",
      ],
      mistakes: [
        "Don't ignore the sign of velocity when the ball rebounds.",
        "Don't say airbags reduce the change in momentum; they increase the time.",
        "Don't confuse impulse (N s) with force (N).",
      ],
      examTips: [
        "Take direction into account: $\\Delta p = m(v - u)$ with signs.",
        "Explain safety devices with 'increase time, reduce force'.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "impulse.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of impulse is",
      "options": [
        {
          "text": "kg m s⁻²",
          "feedback": "That is the newton, the unit of force."
        },
        {
          "text": "N m",
          "feedback": "That is the unit of work or torque."
        },
        {
          "text": "N s",
          "correct": true,
          "feedback": "Impulse = force × time."
        },
        {
          "text": "N",
          "feedback": "That is the unit of force."
        }
      ]
    },
    {
      "id": "impulse.p-airbags",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Airbags reduce injuries in a crash because they",
      "options": [
        {
          "text": "absorb all the momentum at once",
          "feedback": "They spread the stopping over a longer time."
        },
        {
          "text": "reduce the passenger's mass",
          "feedback": "Mass doesn't change."
        },
        {
          "text": "reduce the change in momentum",
          "feedback": "The passenger still comes to rest, so the change in momentum is the same."
        },
        {
          "text": "increase the time taken to stop the passenger, reducing the force",
          "correct": true,
          "feedback": "Same change in momentum, longer time, smaller force."
        }
      ]
    },
    {
      "id": "impulse.p-ft-area",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The area under a force–time graph gives",
      "options": [
        {
          "text": "the power",
          "feedback": "Power isn't an area under F–t."
        },
        {
          "text": "the impulse (change in momentum)",
          "correct": true,
          "feedback": "Area = ∫F dt."
        },
        {
          "text": "the acceleration",
          "feedback": "Acceleration is F/m at each instant."
        },
        {
          "text": "the work done",
          "feedback": "Work is the area under a force–displacement graph."
        }
      ]
    },
    {
      "id": "impulse.p-bat-ball",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 0.15 kg ball moving at 20 m s⁻¹ is hit straight back at 30 m s⁻¹. Find the impulse, and the average force if the contact lasts 0.01 s.",
      "modelAnswer": "Taking the return direction as positive, the change in momentum is $0.15 \\times (30 + 20) = 7.5$ N s, which is the impulse.\nThe average force during contact is $7.5/0.01 = 750$ N."
    },
    {
      "id": "impulse.p-sand",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is a person jumping from a height hurt less on soft sand than on concrete?",
      "modelAnswer": "In both cases the momentum must be brought to zero, so the impulse $F\\Delta t$ is the same.\nSand gives way and makes the stopping time longer, so the force on the body is smaller."
    },
    {
      "id": "impulse.p-machine-gun",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A machine gun fires 10 bullets per second, each of mass 50 g, at 500 m s⁻¹. What force is needed to hold the gun steady?",
      "modelAnswer": "Each second the gun gives momentum $10 \\times 0.05 \\times 500 = 250$ kg m s⁻¹ to the bullets.\nThe force on the gun is the rate of change of momentum, 250 N backwards, so 250 N must be applied forwards to hold it."
    },
    {
      "id": "impulse.p-impulse-momentum",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is impulse? Show that impulse equals the change in momentum, and give one example.",
      "modelAnswer": "Impulse is the product of a force and the time for which it acts, $F\\Delta t$.\nFrom the second law, $F = \\Delta p/\\Delta t$, so $F\\Delta t = \\Delta p$: impulse equals the change in momentum.\nExample: when a bat hits a ball, the large force for a short time gives the ball its change in momentum."
    },
    {
      "id": "impulse.p-wall-bounce",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 0.2 kg ball hits a wall head-on at 10 m s⁻¹ and bounces straight back at 8 m s⁻¹. Find the impulse on the ball and the average force if the contact lasts 0.05 s.",
      "modelAnswer": "Taking the rebound direction as positive, the momentum changes from $-2$ to $+1.6$ kg m s⁻¹.\nSo the impulse on the ball is $3.6$ N s, directed away from the wall.\nThe average force during contact is $3.6/0.05 = 72$ N, also away from the wall."
    },
    {
      "id": "impulse.p-f-equals-6t",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A force $F = 6t$ newtons (t in seconds) acts on a 2 kg body at rest, from $t = 0$ to $t = 2$ s. Find the impulse and the final speed.",
      "modelAnswer": "For a varying force the impulse is the area under the force–time graph, $\\int_0^2 6t\\,dt = 3t^2\\big|_0^2 = 12$ N s.\nThis impulse equals the change in momentum: $12 = 2v - 0$.\nSo the final speed of the body is $v = 6$ m s⁻¹."
    },
    {
      "id": "impulse.p-impulse-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define impulse and show that it equals the change in momentum. (b) Explain why vehicles have crumple zones and why high jumpers land on foam beds. (c) A 0.5 kg ball moving at 10 m s⁻¹ is stopped in 0.1 s. Find the average force.",
      "modelAnswer": "(a) Impulse is the product of a force and the time it acts, $F\\Delta t$.\nBy the second law $F = \\Delta p/\\Delta t$, so $F\\Delta t = \\Delta p$: impulse equals the change in momentum.\n(b) A crumple zone makes a collision last longer, so the same change in momentum needs a smaller force on the passengers.\nA foam bed lets the jumper stop over a longer time, which reduces the force on the body in the same way.\n(c) The change in momentum is $0.5 \\times 10 = 5$ N s, so the average force is $5/0.1 = 50$ N."
    },
    {
      "id": "impulse.p-triangle-graph",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A 0.1 kg ball at rest is struck; the force–time graph of the blow is shown. Find (a) the impulse, (b) the ball's speed after the hit, (c) the average force. (d) Why is the impulse the area under the graph?",
      "modelAnswer": "(a) The force–time graph is a triangle, so the impulse is its area: $\\tfrac12 \\times 0.02 \\times 200 = 2$ N s.\n(b) The impulse equals the change in momentum, so $0.1v = 2$.\nTherefore the ball leaves at $v = 20$ m s⁻¹.\n(c) The average force is the impulse divided by the time, $2/0.02 = 100$ N.\n(d) Each thin strip of the graph has area $F\\,\\Delta t$, the impulse in that short time, and adding all the strips gives the total impulse.",
      "figure": {
        "alt": "Force–time graph: the force rises in a straight line from 0 to 200 N at t = 0.01 s, then falls in a straight line back to 0 at t = 0.02 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 0.024,
              "ticks": [
                0.01,
                0.02
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 240,
              "ticks": [
                100,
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
                    0.01,
                    200
                  ],
                  [
                    0.02,
                    0
                  ]
                ]
              }
            ],
            "guides": [
              [
                0.01,
                200
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "impulse.p-water-jet",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A horizontal jet of water of cross-section 2 cm² hits a wall at 10 m s⁻¹ and stops dead. The density of water is 1000 kg m⁻³. Find (a) the mass of water hitting the wall per second, (b) the force on the wall, (c) the force if the water bounced straight back at the same speed, (d) the pressure in case (b).",
      "modelAnswer": "(a) Each second, a column of water 10 m long hits the wall, so the mass per second is $\\rho Av = 1000 \\times 2 \\times 10^{-4} \\times 10 = 2$ kg s⁻¹.\n(b) Each second this water loses momentum $2 \\times 10 = 20$ kg m s⁻¹.\nSo the force on the wall, the rate of change of momentum, is 20 N.\n(c) If it bounced back, the change of velocity per kilogram would be 20 m s⁻¹, doubling the force to 40 N.\n(d) The pressure in case (b) is $20/(2 \\times 10^{-4}) = 10^5$ Pa."
    },
    {
      "id": "impulse.p-ar-units",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Impulse and momentum have the same units.\n**Reason (R):** Impulse is a vector quantity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. They share units because impulse equals change in momentum."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "impulse.p-ar-catch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A fielder pulls the hands back while catching a fast ball.\n**Reason (R):** Pulling the hands back reduces the change in the ball's momentum.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The change in momentum is the same; the longer time reduces the force."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The change in momentum is the same; the longer time reduces the force."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "impulse.p-ar-area",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The area under a force–time graph gives the change in momentum.\n**Reason (R):** Impulse is $\\int F\\,dt$, which equals the change in momentum.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
      "id": "impulse.p-case-sand",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 0.5 kg ball hits the ground at 10 m s⁻¹ and comes to rest without bouncing.",
      "parts": [
        {
          "kind": "mcq",
          "id": "impulse.p-case-sand-1",
          "question": "The impulse on the ball is",
          "options": [
            {
              "text": "10 N s",
              "feedback": "Multiply by the mass."
            },
            {
              "text": "0.5 N s",
              "feedback": "Multiply by the speed."
            },
            {
              "text": "5 N s",
              "correct": true,
              "feedback": "Change in momentum = 0.5 × 10."
            },
            {
              "text": "50 N s",
              "feedback": "0.5 × 10 = 5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-sand-2",
          "question": "If it stops in 0.01 s on hard ground, the average force is",
          "options": [
            {
              "text": "5 N",
              "feedback": "That's the impulse."
            },
            {
              "text": "50 N",
              "feedback": "Divide by 0.01."
            },
            {
              "text": "500 N",
              "correct": true,
              "feedback": "5 ÷ 0.01."
            },
            {
              "text": "5000 N",
              "feedback": "5 ÷ 0.01 = 500."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-sand-3",
          "question": "If it stops in 0.1 s on soft sand, the average force is",
          "options": [
            {
              "text": "0.5 N",
              "feedback": "5 ÷ 0.1 = 50."
            },
            {
              "text": "50 N",
              "correct": true,
              "feedback": "5 ÷ 0.1."
            },
            {
              "text": "500 N",
              "feedback": "Longer time, smaller force."
            },
            {
              "text": "5 N",
              "feedback": "Divide 5 by 0.1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-sand-4",
          "question": "Sand reduces the force because it",
          "options": [
            {
              "text": "reduces the change in momentum",
              "feedback": "The ball still stops."
            },
            {
              "text": "pushes the ball up",
              "feedback": "It slows the ball more gently."
            },
            {
              "text": "makes the stopping time longer",
              "correct": true,
              "feedback": "Same impulse over more time."
            },
            {
              "text": "reduces the ball's mass",
              "feedback": "Mass doesn't change."
            }
          ]
        }
      ]
    },
    {
      "id": "impulse.p-case-ft",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 0.2 kg ball at rest is kicked. The force on it varies with time as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "impulse.p-case-ft-1",
          "question": "The impulse given to the ball is",
          "options": [
            {
              "text": "4 N s",
              "feedback": "It's a triangle: halve the rectangle."
            },
            {
              "text": "0.02 N s",
              "feedback": "Area = ½ × base × height."
            },
            {
              "text": "2 N s",
              "correct": true,
              "feedback": "Triangle area $\\tfrac12 \\times 0.04 \\times 100$."
            },
            {
              "text": "100 N s",
              "feedback": "Multiply by the time."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-ft-2",
          "question": "The ball leaves with a speed of",
          "options": [
            {
              "text": "0.4 m s⁻¹",
              "feedback": "Divide, don't multiply."
            },
            {
              "text": "10 m s⁻¹",
              "correct": true,
              "feedback": "2 ÷ 0.2."
            },
            {
              "text": "2 m s⁻¹",
              "feedback": "Divide by the mass."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "Impulse ÷ mass = 10."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-ft-3",
          "question": "The average force during the kick is",
          "options": [
            {
              "text": "100 N",
              "feedback": "That's the peak force."
            },
            {
              "text": "200 N",
              "feedback": "Divide the impulse by the time."
            },
            {
              "text": "25 N",
              "feedback": "2 ÷ 0.04 = 50."
            },
            {
              "text": "50 N",
              "correct": true,
              "feedback": "2 N s ÷ 0.04 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-ft-4",
          "question": "The largest force on the ball is",
          "options": [
            {
              "text": "2 N",
              "feedback": "That's the impulse."
            },
            {
              "text": "200 N",
              "feedback": "The peak is 100 N."
            },
            {
              "text": "100 N",
              "correct": true,
              "feedback": "Read the peak of the graph."
            },
            {
              "text": "50 N",
              "feedback": "That's the average."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Force–time graph: the force rises in a straight line from 0 to 100 N at t = 0.02 s, then falls in a straight line to 0 at t = 0.04 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 0.046,
              "ticks": [
                0.02,
                0.04
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 120,
              "ticks": [
                50,
                100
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
                    0.02,
                    100
                  ],
                  [
                    0.04,
                    0
                  ]
                ]
              }
            ],
            "guides": [
              [
                0.02,
                100
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "impulse.p-case-conveyor",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Sand falls steadily onto a conveyor belt at 2 kg every second. The belt moves at a constant 3 m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "impulse.p-case-conveyor-1",
          "question": "The momentum given to the sand each second is",
          "options": [
            {
              "text": "zero",
              "feedback": "The sand speeds up to 3 m s⁻¹."
            },
            {
              "text": "3 kg m s⁻¹",
              "feedback": "Multiply by the 2 kg per second."
            },
            {
              "text": "9 kg m s⁻¹",
              "feedback": "2 × 3 = 6."
            },
            {
              "text": "6 kg m s⁻¹",
              "correct": true,
              "feedback": "2 kg × 3 m s⁻¹ every second."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-conveyor-2",
          "question": "The extra force needed to keep the belt moving is",
          "options": [
            {
              "text": "2 N",
              "feedback": "Force = (2 kg s⁻¹)(3 m s⁻¹)."
            },
            {
              "text": "6 N",
              "correct": true,
              "feedback": "The rate of change of momentum."
            },
            {
              "text": "18 N",
              "feedback": "That's the power in watts."
            },
            {
              "text": "0",
              "feedback": "Each second new sand must be speeded up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-conveyor-3",
          "question": "The extra power needed is",
          "options": [
            {
              "text": "9 W",
              "feedback": "That's the kinetic energy given per second."
            },
            {
              "text": "6 W",
              "feedback": "Multiply the force by the speed."
            },
            {
              "text": "36 W",
              "feedback": "6 × 3 = 18."
            },
            {
              "text": "18 W",
              "correct": true,
              "feedback": "$Fv = 6 \\times 3$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "impulse.p-case-conveyor-4",
          "question": "Only 9 J per second becomes kinetic energy of the sand. The rest",
          "options": [
            {
              "text": "is stored in the belt",
              "feedback": "The belt's speed is constant."
            },
            {
              "text": "is impossible: it must be 18 J",
              "feedback": "Kinetic energy is $\\tfrac12 \\times 2 \\times 9 = 9$ J per second."
            },
            {
              "text": "is turned into heat by friction as the sand slips on the belt",
              "correct": true,
              "feedback": "Half the work is lost as heat."
            },
            {
              "text": "goes into the sand's potential energy",
              "feedback": "The belt is level."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
