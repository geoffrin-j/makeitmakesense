import type { Topic } from "../../schema";

export const forceMassAcceleration: Topic = {
  id: "force-mass-acceleration",
  title: "Force, mass and acceleration: F = ma",
  summary: "Extended. Push an empty trolley and a full one equally hard: the empty one shoots off. F = ma puts numbers on it.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You push an empty supermarket trolley (10 kg) and then a full one (40 kg) with the same force."],
      question: {
        kind: "mcq",
        id: "force-mass-acceleration.trolley",
        question: "How does the full trolley's acceleration compare?",
        options: [
          { text: "A quarter as big", correct: true, feedback: "Yes. Four times the mass, same force: a quarter of the acceleration." },
          { text: "Four times as big", feedback: "More mass makes it harder to speed up, so the acceleration is smaller." },
          { text: "The same", feedback: "The same force on more mass gives less acceleration." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two things decide how quickly an object speeds up: the **resultant force** on it (bigger force, bigger acceleration) and its **mass** (bigger mass, smaller acceleration).",
        "Put together: resultant force = mass × acceleration. One newton is the force that gives a 1 kg mass an acceleration of 1 m/s².",
        "The acceleration is always in the **same direction** as the resultant force. A resultant force backwards gives a backwards acceleration: the object slows down.",
      ],
    },
    {
      type: "name-it",
      term: "F = ma",
      intro: "Extended",
      statement:
        "The resultant force on an object equals its mass multiplied by its acceleration. The force and the acceleration are in the same direction.",
      formula: "F = ma",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "force-mass-acceleration.car",
        question: "A 1200 kg car has a forward driving force of 3000 N and total resistance of 600 N. What is its acceleration?",
        options: [
          { text: "2.0 m/s²", correct: true, feedback: "Yes. Resultant = 3000 − 600 = 2400 N; a = 2400 ÷ 1200 = 2.0 m/s²." },
          { text: "2.5 m/s²", feedback: "That uses the driving force alone. F = ma uses the **resultant** force: subtract the resistance first." },
          { text: "3.0 m/s²", feedback: "That adds the forces, but they act in opposite directions. Subtract." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "F = ma connects to everything else in this unit. Find the resultant force (from the forces on a diagram), then the acceleration, then use $a = \\Delta v / \\Delta t$ or a speed–time graph for speeds and times.",
        "Or work backwards: from a speed–time graph, get the acceleration (gradient), then the force needed (F = ma).",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "force-mass-acceleration.ball",
        question: "A ball is thrown upwards. While it rises, the only force on it (ignoring air resistance) is its weight. Which way is its acceleration while it rises?",
        options: [
          { text: "Downwards", correct: true, feedback: "Yes. The resultant force (weight) is downwards, so the acceleration is downwards: the ball slows as it rises." },
          { text: "Upwards, because it's moving up", feedback: "Acceleration follows the resultant force, not the motion. Weight points down, so the acceleration does too." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 65 kg sprinter accelerates from rest to 9.0 m/s in 1.5 s. Find the average resultant force on her.",
      steps: [
        "Acceleration: $a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{9.0}{1.5}$ $= 6.0$ m/s².",
        "Resultant force: $F = ma = 65 \\times 6.0$ $= 390$ N.",
        "This force (forwards push from the track) is in the direction of her acceleration.",
      ],
      answer: "F = 390 N forwards.",
    },
    {
      type: "explain-it",
      id: "force-mass-acceleration.teach",
      prompt: "Teach it: explain F = ma to a friend, including what F means and how mass affects acceleration, with an example.",
      modelAnswer:
        "F = ma says the resultant force on an object equals its mass times its acceleration, and the acceleration is in the direction of the resultant force. F must be the resultant (overall) force, so you subtract opposing forces first. For the same force, a larger mass gives a smaller acceleration; for the same mass, a larger force gives a larger acceleration. For example, a resultant force of 2400 N on a 1200 kg car gives an acceleration of 2.0 m/s².",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "force-mass-acceleration.exam-mass",
          question: "A resultant force of 12 N gives an object an acceleration of 3.0 m/s². What is its mass?",
          options: [
            { text: "4.0 kg", correct: true, feedback: "Yes. m = F ÷ a = 12 ÷ 3.0." },
            { text: "36 kg", feedback: "That multiplies F by a. m = F ÷ a." },
            { text: "0.25 kg", feedback: "That's a ÷ F. m = F ÷ a." },
            { text: "15 kg", feedback: "Divide, don't add." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "force-mass-acceleration.exam-rocket",
          question:
            "A rocket of mass 2.0 × 10⁴ kg has an upward thrust of 3.0 × 10⁵ N. Calculate its acceleration at lift-off. ($g$ = 9.8 N/kg) [3]",
          modelAnswer:
            "Weight = mg = 2.0 × 10⁴ × 9.8 = 1.96 × 10⁵ N.\nResultant force = 3.0 × 10⁵ − 1.96 × 10⁵ = 1.04 × 10⁵ N upwards.\na = F ÷ m = 1.04 × 10⁵ ÷ 2.0 × 10⁴ = 5.2 m/s².",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "force-mass-acceleration.exam-direction",
          question: "State the relationship between the direction of the resultant force on an object and the direction of its acceleration. [1]",
          modelAnswer: "They are in the same direction.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Newton (N)", meaning: "The force that gives a mass of 1 kg an acceleration of 1 m/s²." }],
      formulas: [{ tex: "F = ma", note: "F is the resultant force; a is in the same direction as F (Extended).", units: "N" }],
      points: [
        "Bigger resultant force: bigger acceleration. Bigger mass: smaller acceleration.",
        "Find the resultant force first, then use F = ma.",
        "A backwards resultant force gives a deceleration.",
      ],
      mistakes: [
        "Don't use one force (e.g. driving force) when others act: use the resultant.",
        "Don't forget the weight when a force acts vertically (rockets, lifts).",
      ],
      examTips: [
        "Write F = ma, substitute, give the unit: three easy marks.",
        "Rearrange as a = F/m or m = F/a.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "force-mass-acceleration.p-calc-fma",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 0.50 kg toy car has a resultant force of 2.0 N on it. Calculate its acceleration.",
      "modelAnswer": "a = F ÷ m = 2.0 ÷ 0.50.\nSo the acceleration of the toy car is 4.0 m/s².",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Acceleration",
            "value": 4.0,
            "unit": "m/s²"
          }
        ],
        "method": [
          {
            "text": "Uses a = F ÷ m: 2.0 ÷ 0.50",
            "eq": "fma",
            "sub": "2/0.5"
          }
        ]
      }
    },
    {
      "id": "force-mass-acceleration.p-acc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 1500 kg car has a driving force of 4500 N and resistive forces of 1500 N. What is its acceleration?",
      "options": [
        {
          "text": "0.5 m/s²",
          "feedback": "That's m ÷ F."
        },
        {
          "text": "3.0 m/s²",
          "feedback": "That ignores the resistive forces. Use the resultant force."
        },
        {
          "text": "4.0 m/s²",
          "feedback": "That adds the forces."
        },
        {
          "text": "2.0 m/s²",
          "correct": true,
          "feedback": "Yes. Resultant = 3000 N; a = 3000 ÷ 1500."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-calc-push",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Two students push a 40 kg trolley with forces of 60 N and 50 N in the same direction. Friction is 30 N. Calculate the trolley's acceleration.",
      "modelAnswer": "Resultant force = 60 + 50 − 30 = 80 N.\nUsing a = F ÷ m = 80 ÷ 40.\nSo the trolley's acceleration is 2.0 m/s².",
      "form": "calculation",
      "extended": true,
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
            "text": "Resultant force = 60 + 50 − 30 = 80 N",
            "value": 80.0
          },
          {
            "text": "Uses a = F ÷ m: 80 ÷ 40",
            "eq": "fma",
            "sub": "80/40"
          }
        ]
      }
    },
    {
      "id": "force-mass-acceleration.p-st-lift",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A lift and its passengers have a total mass of 800 kg. The cable pulls upwards with a tension of 8640 N. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-lift-1",
          "question": "Calculate the weight of the lift and passengers.",
          "modelAnswer": "W = mg = 800 × 9.8.\nSo the weight of the lift and passengers is 7840 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 7840.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 800 × 9.8",
                "eq": "weight",
                "sub": "800*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-lift-2",
          "question": "Calculate the resultant force on the lift and give its direction.",
          "modelAnswer": "Resultant force = 8640 − 7840.\nSo the resultant force is 800 N upwards.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resultant force",
                "value": 800.0,
                "unit": "N",
                "ecf": "8640 - p1"
              },
              {
                "label": "Direction",
                "choices": [
                  "Upwards",
                  "Downwards"
                ],
                "correct": 0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-lift-3",
          "question": "Calculate the acceleration of the lift.",
          "modelAnswer": "a = F ÷ m = 800 ÷ 800.\nSo the acceleration of the lift is 1.0 m/s² upwards.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Acceleration",
                "value": 1.0,
                "unit": "m/s²",
                "ecf": "p2 / 800"
              }
            ],
            "method": [
              {
                "text": "Uses a = F ÷ m: 800 ÷ 800",
                "eq": "fma",
                "sub": "800/800"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-lift-4",
          "question": "Later the tension equals the weight. Describe the motion of the lift if it was moving upwards.",
          "modelAnswer": "The resultant force is zero, so the lift keeps moving upwards at a constant speed.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-rocket",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 50 kg model-rocket stage has an upward thrust of 740 N. Taking $g$ = 9.8 N/kg, what is its acceleration at lift-off?",
      "options": [
        {
          "text": "9.8 m/s² upwards",
          "feedback": "That's g; find the resultant force first."
        },
        {
          "text": "24.6 m/s² upwards",
          "feedback": "The weight acts downwards, against the thrust."
        },
        {
          "text": "14.8 m/s² upwards",
          "feedback": "That ignores the weight. Use the resultant force."
        },
        {
          "text": "5.0 m/s² upwards",
          "correct": true,
          "feedback": "Yes. Weight = 490 N; resultant = 740 − 490 = 250 N; a = 250 ÷ 50."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-def-newton",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Using the equation F = ma, define the newton, and state the relationship between the directions of the resultant force and the acceleration.",
      "modelAnswer": "One newton is the resultant force that gives a mass of 1 kg an acceleration of 1 m/s².\nThe acceleration is always in the same direction as the resultant force.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-short-truck",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The same braking force is applied to a lorry when it is empty and when it is fully loaded, both moving at the same speed. Explain which stops in the shorter distance.",
      "modelAnswer": "The empty lorry has a smaller mass.\nBy F = ma, the same braking force gives the smaller mass a larger deceleration.\nSo the empty lorry slows down more quickly and stops in a shorter distance.",
      "form": "short",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-calc-brake",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A 1400 kg car slows from 25 m/s to 10 m/s in 3.0 s. Calculate the average braking force.",
      "modelAnswer": "Deceleration a = (25 − 10) ÷ 3.0 = 5.0 m/s².\nUsing F = ma = 1400 × 5.0.\nSo the average braking force is 7000 N.\nThe force acts opposite to the car's motion.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Average braking force",
            "value": 7000.0,
            "unit": "N"
          },
          {
            "label": "Direction of the force",
            "choices": [
              "Opposite to the car's motion",
              "In the direction of motion"
            ],
            "correct": 0
          }
        ],
        "method": [
          {
            "text": "Deceleration = (25 − 10) ÷ 3.0 = 5.0 m/s²",
            "eq": "acceleration",
            "sub": [
              "15/3",
              "(25-10)/3"
            ]
          },
          {
            "text": "Uses F = ma: 1400 × 5.0",
            "eq": "fma",
            "sub": "1400*5"
          }
        ]
      }
    },
    {
      "id": "force-mass-acceleration.p-desc-car-motion",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A car starts from rest and the driver keeps the engine's driving force constant. Describe and explain the car's motion until it reaches a constant speed, using the ideas of resultant force and F = ma.",
      "modelAnswer": "At the start the car is at rest, so there is no air resistance and the resultant force equals the driving force.\nBy F = ma, this large resultant force gives a large acceleration.\nAs the car speeds up, air resistance increases, so the resultant force decreases.\nThe acceleration therefore decreases, although the speed still increases.\nWhen the air resistance and friction equal the driving force, the resultant force is zero, so the acceleration is zero and the car moves at a constant speed.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-prac-trolley",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to investigate how the acceleration of a trolley depends on the resultant force on it, using a runway, light gates, a pulley and slotted masses.",
      "modelAnswer": "The independent variable is the resultant force, produced by different masses hanging from a string over the pulley; the dependent variable is the trolley's acceleration.\nKeep the total mass of the system constant by moving slotted masses from the trolley to the hanger, and tilt the runway slightly to compensate for friction.\nUse two light gates and a card of known length to measure the speeds at two points and the time between the gates, so a = (v − u) ÷ t.\nRepeat each force three times and average, using at least five different forces.\nPlot acceleration against force: a straight line through the origin shows the acceleration is proportional to the resultant force.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-st-car-bend",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A 1000 kg car accelerates from 10 m/s to 20 m/s in 5.0 s along a straight road, then goes round a bend at a constant 20 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-car-bend-1",
          "question": "Calculate the car's acceleration along the straight road.",
          "modelAnswer": "a = Δv ÷ Δt = (20 − 10) ÷ 5.0.\nSo the car's acceleration is 2.0 m/s².",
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
                "text": "Uses a = Δv ÷ Δt: (20 − 10) ÷ 5.0",
                "eq": "acceleration",
                "sub": [
                  "10/5",
                  "(20-10)/5"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-car-bend-2",
          "question": "Calculate the resultant force on the car during this acceleration.",
          "modelAnswer": "F = ma = 1000 × 2.0.\nSo the resultant force on the car is 2000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resultant force",
                "value": 2000.0,
                "unit": "N",
                "ecf": "1000 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses F = ma: 1000 × 2.0",
                "eq": "fma",
                "sub": "1000*2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-car-bend-3",
          "question": "Explain why there is a resultant force on the car on the bend, even though its speed is constant.",
          "modelAnswer": "The car's direction is changing, so its velocity is changing and it is accelerating.\nThis needs a resultant force towards the centre of the bend, provided by friction on the tyres.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "force-mass-acceleration.p-st-car-bend-4",
          "question": "State and explain one way the driver could reduce the risk of skidding on the bend.",
          "modelAnswer": "Drive more slowly round the bend.\nA lower speed needs a smaller force towards the centre, which friction is more likely to be able to provide.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-fma",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A resultant force acts on a 2.0 kg trolley, giving it an acceleration of 3.0 m/s². What is the force?",
      "options": [
        {
          "text": "1.5 N",
          "feedback": "That's a ÷ m."
        },
        {
          "text": "5.0 N",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "6.0 N",
          "correct": true,
          "feedback": "Yes. F = ma = 2.0 × 3.0."
        },
        {
          "text": "0.67 N",
          "feedback": "That's m ÷ a."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-car",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 1000 kg car has a driving force of 3000 N and a drag of 1000 N. What is its acceleration?",
      "options": [
        {
          "text": "3.0 m/s²",
          "feedback": "Use the resultant, not the driving force."
        },
        {
          "text": "4.0 m/s²",
          "feedback": "Subtract the drag, don't add it."
        },
        {
          "text": "2.0 m/s²",
          "correct": true,
          "feedback": "Yes. Resultant = 2000 N; a = 2000 ÷ 1000."
        },
        {
          "text": "0.50 m/s²",
          "feedback": "That's m ÷ F."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A resultant force of 12 N gives an object an acceleration of 4.0 m/s². What is its mass?",
      "options": [
        {
          "text": "0.33 kg",
          "feedback": "That's a ÷ F."
        },
        {
          "text": "8.0 kg",
          "feedback": "Divide, don't subtract."
        },
        {
          "text": "3.0 kg",
          "correct": true,
          "feedback": "Yes. m = F ÷ a."
        },
        {
          "text": "48 kg",
          "feedback": "That multiplies F and a."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-rocket",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 2000 kg rocket has an upward thrust of 30 000 N. What is its acceleration at lift-off? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "9.8 m/s² upwards",
          "feedback": "Work out the resultant force first."
        },
        {
          "text": "25 m/s² upwards",
          "feedback": "Weight acts downwards: subtract it."
        },
        {
          "text": "5.2 m/s² upwards",
          "correct": true,
          "feedback": "Yes. Weight 19 600 N; resultant 10 400 N; a = 10 400 ÷ 2000."
        },
        {
          "text": "15 m/s² upwards",
          "feedback": "That ignores the weight."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-truck",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 5000 kg truck slows uniformly from 20 m/s to rest in 4.0 s. What is the braking force?",
      "options": [
        {
          "text": "1000 N",
          "feedback": "That divides the mass by the time."
        },
        {
          "text": "100 000 N",
          "feedback": "That's 5000 × 20; use the deceleration."
        },
        {
          "text": "20 000 N",
          "feedback": "F = ma with a = 5.0 m/s²."
        },
        {
          "text": "25 000 N",
          "correct": true,
          "feedback": "Yes. a = 20 ÷ 4.0 = 5.0 m/s²; F = 5000 × 5.0."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-m-double",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The same resultant force acts on a trolley, then on a trolley of twice the mass. How does the second acceleration compare?",
      "options": [
        {
          "text": "It is half as big",
          "correct": true,
          "feedback": "Yes. a = F ÷ m, so doubling m halves a."
        },
        {
          "text": "It is four times as big",
          "feedback": "a is inversely proportional to m."
        },
        {
          "text": "It is the same",
          "feedback": "a depends on the mass."
        },
        {
          "text": "It is twice as big",
          "feedback": "More mass means less acceleration."
        }
      ],
      "extended": true
    },
    {
      "id": "force-mass-acceleration.p-d-forces-pull",
      "kind": "forces",
      "marks": 3,
      "level": "average",
      "question": "The block is pulled along the rough floor and is speeding up. Draw the forces on the block.",
      "scene": {
        "type": "scene",
        "w": 260,
        "h": 200,
        "items": [
          {
            "line": [
              10,
              140,
              250,
              140
            ]
          },
          {
            "poly": [
              [
                100,
                104
              ],
              [
                150,
                104
              ],
              [
                150,
                140
              ],
              [
                100,
                140
              ]
            ],
            "closed": true,
            "fill": "soft"
          },
          {
            "line": [
              150,
              122,
              200,
              122
            ],
            "thin": true
          },
          {
            "text": "rope",
            "at": [
              204,
              126
            ]
          }
        ]
      },
      "alt": "A wooden block on a rough horizontal floor, pulled to the right by a rope.",
      "origin": [
        125,
        122
      ],
      "names": [
        "weight",
        "contact force",
        "tension",
        "friction",
        "air resistance"
      ],
      "expected": [
        {
          "name": "weight",
          "angle": 270
        },
        {
          "name": "contact force",
          "angle": 90
        },
        {
          "name": "tension",
          "angle": 0
        },
        {
          "name": "friction",
          "angle": 180
        }
      ],
      "explanation": "The block accelerates to the right, so the pull of the rope (tension) is larger than friction. Vertically there is no acceleration, so the weight equals the contact force.",
      "form": "diagram",
      "sizes": [
        {
          "a": "tension",
          "b": "friction",
          "relation": "larger"
        },
        {
          "a": "weight",
          "b": "contact force",
          "relation": "equal"
        }
      ]
    },
    {
      "id": "force-mass-acceleration.p-d-forces-lift",
      "kind": "forces",
      "marks": 3,
      "level": "difficult",
      "question": "The lift is accelerating upwards. Draw the forces acting on the lift car.",
      "scene": {
        "type": "scene",
        "w": 240,
        "h": 200,
        "items": [
          {
            "line": [
              120,
              6,
              120,
              66
            ]
          },
          {
            "poly": [
              [
                96,
                66
              ],
              [
                144,
                66
              ],
              [
                144,
                130
              ],
              [
                96,
                130
              ]
            ],
            "closed": true,
            "fill": "soft"
          }
        ]
      },
      "alt": "A lift car hanging from a vertical cable.",
      "origin": [
        120,
        100
      ],
      "names": [
        "weight",
        "tension",
        "air resistance",
        "contact force"
      ],
      "expected": [
        {
          "name": "weight",
          "angle": 270
        },
        {
          "name": "tension",
          "angle": 90
        }
      ],
      "explanation": "An upward acceleration needs an upward resultant force, so the tension in the cable is larger than the weight.",
      "form": "diagram",
      "sizes": [
        {
          "a": "tension",
          "b": "weight",
          "relation": "larger"
        }
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
