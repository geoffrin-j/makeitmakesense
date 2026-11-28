import type { Topic } from "../../schema";

export const moments: Topic = {
  id: "moments",
  title: "Moments and the principle of moments",
  summary: "Why is a door handle on the far side from the hinges, and how does a small child balance a big adult on a see-saw?",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You push a heavy door at right angles to it, first near the hinges, then at the handle, with the same force."],
      question: {
        kind: "mcq",
        id: "moments.door",
        question: "Where does the door turn more easily?",
        options: [
          { text: "At the handle, far from the hinges", correct: true, feedback: "Yes. The same force further from the pivot has a bigger turning effect." },
          { text: "Near the hinges", feedback: "Near the hinges the turning effect is tiny. Try it: it's very hard." },
          { text: "It's the same everywhere", feedback: "The turning effect depends on the distance from the pivot, not just the force." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The turning effect of a force is called its **moment**. It depends on the size of the force **and** how far it acts from the pivot.",
        "Everyday examples: a spanner turning a nut (a longer spanner helps), a wheelbarrow, a bottle opener, scissors, a see-saw, your forearm lifting a cup.",
        "The distance must be the **perpendicular** distance from the pivot to the line of the force. Push at an angle and part of your effort is wasted.",
      ],
    },
    {
      type: "name-it",
      term: "Moment of a force",
      statement: "The moment of a force is a measure of its turning effect.",
      formula: "\\text{moment} = \\text{force} \\times \\text{perpendicular distance from the pivot} \\qquad \\text{unit: N m}",
    },
    {
      type: "visual",
      visual: "lever-balance",
      caption: "Move the lighter child until the see-saw balances: mass × distance (and so weight × distance) on each side becomes equal.",
    },
    {
      type: "chat",
      messages: [
        "If a beam is balanced, the turning effects in each direction cancel. That's the **principle of moments**: for an object in equilibrium, the sum of clockwise moments about any point equals the sum of anticlockwise moments about that point.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "moments.seesaw",
        question: "On a see-saw, a 600 N adult sits 1.0 m from the pivot. A 300 N child sits on the other side. How far from the pivot must the child sit to balance?",
        options: [
          { text: "2.0 m", correct: true, feedback: "Yes. 600 × 1.0 = 300 × d, so d = 2.0 m. Half the force needs twice the distance." },
          { text: "0.5 m", feedback: "That would make the child's moment much smaller. The lighter person needs to sit further out." },
          { text: "1.0 m", feedback: "Equal distances balance only equal weights." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An object is in **equilibrium** when there is no resultant force **and** no resultant moment: it doesn't speed up and doesn't start turning.",
        "**Extended:** with several forces on each side, add up all the clockwise moments and all the anticlockwise moments, then set them equal. Remember the beam's own weight acts at its centre of gravity.",
        "**Extended experiment:** balance a metre rule on a pivot, hang known weights at different distances on each side until it balances again, and check that total clockwise moment = total anticlockwise moment. That demonstrates there's no resultant moment in equilibrium.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "moments.plank",
        question: "A uniform plank is balanced at its middle. A 20 N weight hangs 0.30 m to the left of the pivot and a 10 N weight hangs 0.60 m to the right. Is the plank balanced?",
        options: [
          { text: "Yes: both moments are 6.0 N m", correct: true, feedback: "Yes. 20 × 0.30 = 6.0 N m anticlockwise; 10 × 0.60 = 6.0 N m clockwise. Equal, so it balances." },
          { text: "No: 20 N is more than 10 N, so the left side goes down", feedback: "Balance depends on moments, not forces alone. The 10 N weight is twice as far out." },
        ],
      },
    },
    {
      type: "worked",
      problem:
        "Extended. A uniform 1.0 m rule of weight 1.5 N is pivoted at the 30 cm mark. A 2.0 N weight hangs at the 10 cm mark. Where must a 1.0 N weight hang to balance it?",
      steps: [
        "Anticlockwise (left of pivot): 2.0 N at 20 cm from the pivot: 2.0 × 0.20 = 0.40 N m.",
        "The rule's weight acts at its centre (50 cm), 20 cm right of the pivot: 1.5 × 0.20 = 0.30 N m clockwise.",
        "Clockwise total must equal 0.40 N m, so the 1.0 N weight provides 0.10 N m: distance = 0.10 ÷ 1.0 = 0.10 m right of the pivot.",
      ],
      answer: "At the 40 cm mark (10 cm to the right of the pivot).",
    },
    {
      type: "explain-it",
      id: "moments.teach",
      prompt: "Teach it: explain what the moment of a force is, how to calculate it, and how to use the principle of moments to balance a see-saw.",
      modelAnswer:
        "The moment of a force is its turning effect about a pivot: moment = force × perpendicular distance from the pivot, in N m. The principle of moments says that when an object is balanced (in equilibrium), the total clockwise moment about a point equals the total anticlockwise moment about the same point. On a see-saw, weight × distance on one side must equal weight × distance on the other, so a lighter person must sit further from the pivot. In equilibrium there is also no resultant force.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "moments.exam-spanner",
          question: "A force of 40 N is applied at right angles to a spanner, 0.25 m from the centre of a nut. What is the moment about the nut?",
          options: [
            { text: "10 N m", correct: true, feedback: "Yes. 40 × 0.25 = 10 N m." },
            { text: "160 N m", feedback: "That divides 40 by 0.25. Moment = force × distance." },
            { text: "40.25 N m", feedback: "Multiply, don't add." },
            { text: "0.0063 N m", feedback: "That's 0.25 ÷ 40. Multiply force by distance." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "moments.exam-equilibrium",
          question: "State the two conditions for an object to be in equilibrium. [2]",
          modelAnswer: "There is no resultant force on the object.\nThere is no resultant moment (turning effect) on the object.",
        },
        {
          format: "practical",
          kind: "written",
          id: "moments.exam-experiment",
          question:
            "Extended. Describe an experiment to show that there is no resultant moment on an object in equilibrium. [4]",
          modelAnswer:
            "Balance a metre rule at its centre on a pivot (knife edge).\nHang known weights at measured distances on both sides of the pivot and adjust their positions until the rule balances (is horizontal).\nCalculate the total clockwise moment (force × perpendicular distance) and the total anticlockwise moment.\nThe two totals are equal (within experimental error), so the resultant moment is zero; repeat with other weights and positions.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Moment of a force", meaning: "A measure of the turning effect of a force; force × perpendicular distance from the pivot." },
        { term: "Principle of moments", meaning: "For an object in equilibrium, the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about the same point." },
        { term: "Equilibrium", meaning: "The state of an object when there is no resultant force and no resultant moment on it." },
      ],
      formulas: [{ tex: "\\text{moment} = F \\times d", note: "d is the perpendicular distance from the pivot to the line of the force.", units: "N m" }],
      points: [
        "Longer spanners, door handles far from hinges: bigger moment for the same force.",
        "Balanced beam: total clockwise moment = total anticlockwise moment.",
        "A uniform beam's weight acts at its centre.",
        "Extended: several forces each side; the pivot's reaction has no moment about the pivot.",
      ],
      mistakes: [
        "Don't use the distance along the beam if the force is at an angle: use the perpendicular distance.",
        "Don't forget the beam's own weight in a moments problem.",
        "Don't mix cm and m: keep the same unit throughout.",
      ],
      examTips: [
        "Write \"sum of clockwise moments = sum of anticlockwise moments\", then substitute.",
        "Take moments about the pivot so the pivot force drops out.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "moments.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A mechanic pushes with a force of 50 N at right angles to a spanner, 0.20 m from the nut. What is the moment about the nut?",
      "options": [
        {
          "text": "50.2 N m",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "250 N m",
          "feedback": "That's 50 ÷ 0.20. Multiply force by distance."
        },
        {
          "text": "10 N m",
          "correct": true,
          "feedback": "Yes. Moment = 50 × 0.20 = 10 N m."
        },
        {
          "text": "0.004 N m",
          "feedback": "That's 0.20 ÷ 50."
        }
      ]
    },
    {
      "id": "moments.p-def-moment",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define the moment of a force.",
      "modelAnswer": "The moment of a force is the force × the perpendicular distance from the pivot (a measure of its turning effect).",
      "form": "definition"
    },
    {
      "id": "moments.p-calc-door",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A girl pushes a door at right angles with a force of 25 N, 0.40 m from the hinges. Calculate the moment of her force about the hinges.",
      "modelAnswer": "Moment = force × perpendicular distance = 25 × 0.40.\nSo the moment of her force is 10 N m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Moment",
            "value": 10.0,
            "unit": "N m"
          }
        ],
        "method": [
          {
            "text": "Moment = force × perpendicular distance: 25 × 0.40",
            "eq": "moment",
            "sub": "25*0.4"
          }
        ]
      }
    },
    {
      "id": "moments.p-calc-seesaw",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "On a see-saw, a 450 N man sits 1.2 m from the pivot. Calculate how far from the pivot a 360 N child must sit on the other side to balance him.",
      "modelAnswer": "For balance, clockwise moment = anticlockwise moment: 450 × 1.2 = 360 × d.\nSo the child must sit d = 540 ÷ 360 = 1.5 m from the pivot.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Distance of the child from the pivot",
            "value": 1.5,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Principle of moments: 450 × 1.2 = 360 × d",
            "eq": "moment",
            "sub": "540/360",
            "value": 540.0
          }
        ]
      }
    },
    {
      "id": "moments.p-prac-balance",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A student balances a metre rule on a pivot at its centre, then hangs a 2.0 N weight 20 cm to the left of the pivot. Describe how she could find where a 1.0 N weight must hang to balance the rule, and what result she should expect.",
      "modelAnswer": "She hangs the 1.0 N weight on the right of the pivot and slides it along until the rule is horizontal and balanced.\nShe then measures the distance of the 1.0 N weight from the pivot with the scale on the rule.\nBy the principle of moments she should find 40 cm, because 2.0 × 20 = 1.0 × 40.",
      "form": "practical"
    },
    {
      "id": "moments.p-st-seesaw",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "The diagram shows two children balanced on a see-saw.",
      "parts": [
        {
          "kind": "written",
          "id": "moments.p-st-seesaw-1",
          "question": "Calculate the moment of the 300 N child about the pivot.",
          "modelAnswer": "Moment = force × distance = 300 × 1.6.\nSo the moment of the 300 N child is 480 N m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Moment",
                "value": 480.0,
                "unit": "N m"
              }
            ],
            "method": [
              {
                "text": "Moment = force × distance: 300 × 1.6",
                "eq": "moment",
                "sub": "300*1.6"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "moments.p-st-seesaw-2",
          "question": "State the principle of moments.",
          "modelAnswer": "When an object is balanced, the sum of the clockwise moments about a point\nequals the sum of the anticlockwise moments about the same point.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "moments.p-st-seesaw-3",
          "question": "Calculate the distance d.",
          "modelAnswer": "400 × d = 480 (balanced moments).\nSo the distance d is 480 ÷ 400 = 1.2 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance d",
                "value": 1.2,
                "unit": "m",
                "ecf": "p1 / 400"
              }
            ],
            "method": [
              {
                "text": "Balances the moments: 400 × d = 480",
                "eq": "moment",
                "sub": "480/400"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "A see-saw pivoted at its centre. A child of weight 300 N sits 1.6 m to the left of the pivot. A second child of weight 400 N sits a distance d to the right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 110,
            "items": [
              {
                "line": [
                  20,
                  60,
                  220,
                  60
                ]
              },
              {
                "poly": [
                  [
                    110,
                    60
                  ],
                  [
                    100,
                    85
                  ],
                  [
                    120,
                    85
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  36,
                  60,
                  36,
                  95
                ],
                "arrow": true
              },
              {
                "text": "300 N",
                "at": [
                  36,
                  108
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  190,
                  60,
                  190,
                  95
                ],
                "arrow": true
              },
              {
                "text": "400 N",
                "at": [
                  190,
                  108
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  36,
                  40,
                  110,
                  40
                ],
                "thin": true,
                "dashed": true
              },
              {
                "text": "1.6 m",
                "at": [
                  73,
                  34
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  110,
                  40,
                  190,
                  40
                ],
                "thin": true,
                "dashed": true
              },
              {
                "text": "d",
                "at": [
                  150,
                  34
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "moments.p-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A uniform plank is balanced at its centre. A 60 N box is placed 0.50 m left of the centre. Where must a 40 N box be placed to balance it?",
      "options": [
        {
          "text": "0.33 m right of the centre",
          "feedback": "The lighter box must be further out, not closer in."
        },
        {
          "text": "0.75 m right of the centre",
          "correct": true,
          "feedback": "Yes. 60 × 0.50 = 40 × d, so d = 0.75 m."
        },
        {
          "text": "0.50 m right of the centre",
          "feedback": "Equal distances balance only equal weights."
        },
        {
          "text": "0.75 m left of the centre",
          "feedback": "It must be on the other side to balance."
        }
      ]
    },
    {
      "id": "moments.p-def-principle",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "State the principle of moments.",
      "modelAnswer": "For an object in equilibrium, the sum of the clockwise moments about any point\nequals the sum of the anticlockwise moments about the same point.",
      "form": "definition"
    },
    {
      "id": "moments.p-short-spanner",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A mechanic cannot undo a tight nut with a short spanner. Explain why a longer spanner helps.",
      "modelAnswer": "Moment = force × perpendicular distance from the pivot (the nut).\nWith a longer spanner the force acts further from the nut, so the same force gives a larger moment.",
      "form": "short"
    },
    {
      "id": "moments.p-calc-wheelbarrow",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A wheelbarrow pivots on its wheel. Its load of 600 N acts 0.40 m from the wheel. The gardener lifts the handles 1.2 m from the wheel. Calculate the upward force he must apply.",
      "modelAnswer": "Taking moments about the wheel: clockwise moment of the load = 600 × 0.40 = 240 N m.\nAnticlockwise moment of his force = F × 1.2.\nFor balance, F = 240 ÷ 1.2, so he must apply 200 N.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Upward force",
            "value": 200.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Moment of the load: 600 × 0.40 = 240 N m",
            "eq": "moment",
            "value": 240.0
          },
          {
            "text": "Principle of moments: F × 1.2 = 240",
            "sub": "240/1.2"
          }
        ]
      }
    },
    {
      "id": "moments.p-desc-experiment",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe an experiment to show that there is no resultant moment on an object in equilibrium.",
      "modelAnswer": "Balance a metre rule on a pivot at its centre.\nHang different weights at measured distances on both sides, moving them until the rule balances horizontally.\nCalculate the total clockwise moment and the total anticlockwise moment (force × distance from the pivot).\nThe two totals are equal, so the resultant moment is zero; repeat with different arrangements.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "moments.p-prac-check",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student balances a metre rule at its centre and records: 3.0 N at 15 cm left of the pivot balances 1.5 N at 29 cm right. Explain whether the results support the principle of moments.",
      "modelAnswer": "Anticlockwise moment = 3.0 × 0.15 = 0.45 N m, and clockwise moment = 1.5 × 0.29 = 0.435 N m.\nThe two moments are almost equal, so the results support the principle of moments.\nThe small difference can be explained by experimental error, such as judging when the rule is exactly level.",
      "form": "practical"
    },
    {
      "id": "moments.p-st-wheelbarrow",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A wheelbarrow carrying soil pivots on its wheel. The total weight of the barrow and soil is 900 N, acting 0.50 m from the wheel. The handles are 1.5 m from the wheel.",
      "parts": [
        {
          "kind": "written",
          "id": "moments.p-st-wheelbarrow-1",
          "question": "Calculate the moment of the weight about the wheel.",
          "modelAnswer": "Moment = force × perpendicular distance = 900 × 0.50.\nSo the moment of the weight is 450 N m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Moment of the weight",
                "value": 450.0,
                "unit": "N m"
              }
            ],
            "method": [
              {
                "text": "Moment = force × perpendicular distance: 900 × 0.50",
                "eq": "moment",
                "sub": "900*0.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "moments.p-st-wheelbarrow-2",
          "question": "Calculate the upward force needed at the handles to hold the barrow still.",
          "modelAnswer": "F × 1.5 = 450 (principle of moments).\nSo the upward force needed is F = 450 ÷ 1.5 = 300 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Upward force at the handles",
                "value": 300.0,
                "unit": "N",
                "ecf": "p1 / 1.5"
              }
            ],
            "method": [
              {
                "text": "Principle of moments: F × 1.5 = 450",
                "eq": "moment",
                "sub": "450/1.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "moments.p-st-wheelbarrow-3",
          "question": "Suggest, with a reason, how the soil should be loaded to make the barrow easier to lift.",
          "modelAnswer": "The soil should be loaded close to the wheel (the pivot).\nThe weight then acts at a smaller distance from the pivot, so its moment is smaller and a smaller lifting force is needed.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "moments.p-beam-two",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A uniform rod is pivoted at its centre. On the left, 4.0 N hangs 30 cm from the pivot. On the right, 2.0 N hangs 20 cm from the pivot. Where must a 1.0 N weight be hung on the right to balance the rod?",
      "options": [
        {
          "text": "120 cm from the pivot",
          "feedback": "That ignores the 2.0 N weight already on the right."
        },
        {
          "text": "80 cm from the pivot",
          "correct": true,
          "feedback": "Yes. Left: 4.0 × 30 = 120 N cm. Right: 2.0 × 20 + 1.0 × d = 120, so d = 80 cm."
        },
        {
          "text": "40 cm from the pivot",
          "feedback": "The 2.0 N weight provides 40 N cm; the 1.0 N weight must provide 80 N cm."
        },
        {
          "text": "It cannot be balanced",
          "feedback": "Adding moments on the right can balance it."
        }
      ],
      "extended": true
    },
    {
      "id": "moments.p-def-equilibrium",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "State the two conditions for an object to be in equilibrium. A bridge rests on two supports with a lorry on it. Explain how both conditions apply.",
      "modelAnswer": "An object is in equilibrium when there is no resultant force and no resultant moment on it.\nNo resultant force: the upward forces from the two supports add up to the weight of the bridge and the lorry.\nNo resultant moment: about any point, the clockwise moments of these forces equal the anticlockwise moments, so the bridge does not turn.",
      "form": "definition"
    },
    {
      "id": "moments.p-calc-beam",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "The diagram shows a uniform 4.0 m beam of weight 200 N on a pivot 1.0 m from its left end, with a 50 N force at the right end. Calculate the load W at the left end needed to balance it.",
      "modelAnswer": "Clockwise moments about the pivot: beam weight 200 × 1.0 = 200 N m, and the end force 50 × 3.0 = 150 N m.\nTotal clockwise moment = 200 + 150 = 350 N m.\nAnticlockwise moment = W × 1.0.\nFor balance, W × 1.0 = 350, so the load W is 350 N.",
      "figure": {
        "alt": "A uniform beam 4.0 m long and of weight 200 N rests on a pivot 1.0 m from its left end. A load of weight W hangs from the left end. The beam's weight acts at its centre, 1.0 m to the right of the pivot. A 50 N force acts downwards at the right end, 3.0 m from the pivot.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 100,
            "items": [
              {
                "line": [
                  20,
                  50,
                  220,
                  50
                ]
              },
              {
                "poly": [
                  [
                    70,
                    50
                  ],
                  [
                    60,
                    75
                  ],
                  [
                    80,
                    75
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  20,
                  50,
                  20,
                  85
                ],
                "arrow": true
              },
              {
                "text": "W",
                "at": [
                  20,
                  97
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  120,
                  50,
                  120,
                  85
                ],
                "arrow": true,
                "dashed": true
              },
              {
                "text": "200 N",
                "at": [
                  120,
                  97
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  220,
                  50,
                  220,
                  85
                ],
                "arrow": true
              },
              {
                "text": "50 N",
                "at": [
                  220,
                  97
                ],
                "anchor": "middle"
              },
              {
                "text": "1.0 m",
                "at": [
                  45,
                  40
                ],
                "anchor": "middle"
              },
              {
                "text": "1.0 m",
                "at": [
                  95,
                  40
                ],
                "anchor": "middle"
              },
              {
                "text": "2.0 m",
                "at": [
                  170,
                  40
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Load W",
            "value": 350.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Beam's weight acts at its centre, 1.0 m from the pivot: 200 × 1.0 = 200 N m",
            "sub": [
              "200*1"
            ]
          },
          {
            "text": "Moment of the 50 N force: 50 × 3.0 = 150 N m",
            "value": 150.0
          },
          {
            "text": "Clockwise = anticlockwise: W × 1.0 = 350",
            "eq": "moment"
          }
        ]
      }
    },
    {
      "id": "moments.p-calc-crane",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A crane's jib is balanced on its tower. A 12 000 N load hangs 15 m from the tower on one side. The counterweight is 6.0 m from the tower on the other side. Calculate the counterweight needed, and the new position if the load is reduced to 8000 N.",
      "modelAnswer": "Moment of the load = 12 000 × 15 = 180 000 N m.\nCounterweight = 180 000 ÷ 6.0 = 30 000 N.\nWith an 8000 N load, its moment = 8000 × 15 = 120 000 N m.\nThe counterweight must be moved to 120 000 ÷ 30 000 = 4.0 m from the tower.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Counterweight",
            "value": 30000.0,
            "unit": "N"
          },
          {
            "label": "New position of the counterweight",
            "value": 4.0,
            "unit": "m",
            "ecf": "8000 * 15 / a1"
          }
        ],
        "method": [
          {
            "text": "Moment of the load: 12 000 × 15 = 180 000 N m",
            "value": 180000.0
          },
          {
            "text": "New moment of the load: 8000 × 15 = 120 000 N m",
            "value": 120000.0,
            "for": 1
          }
        ]
      }
    },
    {
      "id": "moments.p-prac-evaluate",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student tests the principle of moments with two weights on one side of a pivoted rule and one on the other. Her totals are 0.58 N m clockwise and 0.52 N m anticlockwise. Suggest three reasons for the difference and how to reduce them.",
      "modelAnswer": "The rule may not have been balanced exactly at its centre at the start, so its own weight added a moment; check its balance point first.\nThe distances may have been measured to the edge of the hanger instead of the point where the force acts; measure to the hanging loop.\nThe rule may not have been exactly horizontal when she recorded the balance; use a spirit level or look carefully at eye level.\nRepeating with different arrangements and averaging would also reduce random errors.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "moments.p-st-crane",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A tower crane lifts a 9000 N load. The load hangs 20 m from the tower. A 36 000 N counterweight can be moved along the short arm on the other side of the tower.",
      "parts": [
        {
          "kind": "written",
          "id": "moments.p-st-crane-1",
          "question": "Calculate the moment of the load about the tower.",
          "modelAnswer": "Moment = force × perpendicular distance = 9000 × 20.\nSo the moment of the load is 180 000 N m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Moment of the load",
                "value": 180000.0,
                "unit": "N m"
              }
            ],
            "method": [
              {
                "text": "Moment = force × perpendicular distance: 9000 × 20",
                "eq": "moment",
                "sub": "9000*20"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "moments.p-st-crane-2",
          "question": "Calculate where the counterweight must be placed for the crane to balance.",
          "modelAnswer": "36 000 × d = 180 000.\nSo the counterweight must be d = 5.0 m from the tower.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance of the counterweight",
                "value": 5.0,
                "unit": "m",
                "ecf": "p1 / 36000"
              }
            ],
            "method": [
              {
                "text": "Balances the moments: 36 000 × d = 180 000",
                "eq": "moment",
                "sub": [
                  "180000/36000",
                  "36000*|180000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "moments.p-st-crane-3",
          "question": "State the two conditions for the crane to be in equilibrium.",
          "modelAnswer": "There must be no resultant force on the crane.\nThere must be no resultant moment on the crane.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "moments.p-st-crane-4",
          "question": "Explain what could happen if the load were moved out to 30 m without moving the counterweight.",
          "modelAnswer": "The load's moment would increase to 270 000 N m, larger than the counterweight's moment of 180 000 N m.\nThere would be a resultant moment, and the crane could tip over (its centre of gravity moving outside its base).",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "moments.p-m-moment",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A force of 20 N acts at right angles 0.50 m from a pivot. What is its moment?",
      "options": [
        {
          "text": "20.5 N m",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "40 N m",
          "feedback": "That divides; moment = force × distance."
        },
        {
          "text": "10 N m",
          "correct": true,
          "feedback": "Yes. 20 × 0.50."
        },
        {
          "text": "0.025 N m",
          "feedback": "That's distance ÷ force."
        }
      ]
    },
    {
      "id": "moments.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the unit of the moment of a force?",
      "options": [
        {
          "text": "J/s",
          "feedback": "That's power."
        },
        {
          "text": "N/m",
          "feedback": "That's a unit for spring constant."
        },
        {
          "text": "N",
          "feedback": "That's force alone."
        },
        {
          "text": "N m",
          "correct": true,
          "feedback": "Yes: newtons × metres."
        }
      ]
    },
    {
      "id": "moments.p-m-door",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where should you push a heavy door, at right angles, to open it with the least force?",
      "options": [
        {
          "text": "It doesn't matter",
          "feedback": "The moment depends on distance from the pivot."
        },
        {
          "text": "Next to the hinges",
          "feedback": "The distance from the pivot is tiny there."
        },
        {
          "text": "In the middle of the door",
          "feedback": "Further from the hinges is better."
        },
        {
          "text": "At the edge furthest from the hinges",
          "correct": true,
          "feedback": "Yes. Largest distance from the pivot gives the largest moment."
        }
      ]
    },
    {
      "id": "moments.p-m-seesaw",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 400 N child sits 2.0 m from the pivot of a see-saw. Where must an 800 N adult sit on the other side to balance?",
      "options": [
        {
          "text": "1.0 m from the pivot",
          "correct": true,
          "feedback": "Yes. 400 × 2.0 = 800 × d, so d = 1.0 m."
        },
        {
          "text": "4.0 m from the pivot",
          "feedback": "The heavier person must sit closer, not further."
        },
        {
          "text": "2.0 m from the pivot",
          "feedback": "Equal distances only balance equal weights."
        },
        {
          "text": "0.5 m from the pivot",
          "feedback": "800 × 0.5 = 400 N m, only half of 800 N m."
        }
      ]
    },
    {
      "id": "moments.p-m-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A beam is balanced at its centre. A 30 N weight hangs 0.40 m to the left. Where must a 20 N weight hang to balance it?",
      "options": [
        {
          "text": "0.60 m to the left",
          "feedback": "It must be on the other side."
        },
        {
          "text": "0.27 m to the right",
          "feedback": "The lighter weight must be further out."
        },
        {
          "text": "0.40 m to the right",
          "feedback": "Equal distances only balance equal weights."
        },
        {
          "text": "0.60 m to the right",
          "correct": true,
          "feedback": "Yes. 30 × 0.40 = 20 × d, so d = 0.60 m."
        }
      ]
    },
    {
      "id": "moments.p-m-barrow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A wheelbarrow's load of 400 N acts 0.50 m from the wheel. The handles are 1.5 m from the wheel. What upward force at the handles holds it still?",
      "options": [
        {
          "text": "1200 N",
          "feedback": "That uses the distances the wrong way round."
        },
        {
          "text": "400 N",
          "feedback": "The longer handle means less force is needed."
        },
        {
          "text": "133 N",
          "correct": true,
          "feedback": "Yes. F × 1.5 = 400 × 0.50 = 200 N m, so F ≈ 133 N."
        },
        {
          "text": "200 N",
          "feedback": "That's the moment in N m; divide by 1.5 m."
        }
      ]
    },
    {
      "id": "moments.p-m-equilibrium",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An object is in equilibrium. Which statement must be true?",
      "options": [
        {
          "text": "It has no resultant moment, but there may be a resultant force",
          "feedback": "Both must be zero."
        },
        {
          "text": "There is no resultant force and no resultant moment on it",
          "correct": true,
          "feedback": "Yes. Both conditions are needed."
        },
        {
          "text": "It must be at rest",
          "feedback": "It could move at constant velocity."
        },
        {
          "text": "There are no forces acting on it",
          "feedback": "Forces can act but cancel."
        }
      ]
    },
    {
      "id": "moments.p-m-two-left",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A rod is pivoted at its centre. On the left, 2.0 N hangs at 30 cm and 3.0 N at 10 cm. Where must a 1.5 N weight hang on the right to balance it?",
      "options": [
        {
          "text": "20 cm from the pivot",
          "feedback": "That only balances the 3.0 N weight."
        },
        {
          "text": "33 cm from the pivot",
          "feedback": "Add both left moments first."
        },
        {
          "text": "40 cm from the pivot",
          "feedback": "That only balances the 2.0 N weight."
        },
        {
          "text": "60 cm from the pivot",
          "correct": true,
          "feedback": "Yes. Left moments: 60 + 30 = 90 N cm; 90 ÷ 1.5 = 60 cm."
        }
      ],
      "extended": true
    },
    {
      "id": "moments.p-m-uniform",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A uniform 1.0 m rule weighing 10 N is pivoted at its 30 cm mark. What weight hung at the 0 cm mark balances it?",
      "options": [
        {
          "text": "15 N",
          "feedback": "That swaps the two distances."
        },
        {
          "text": "3.3 N",
          "feedback": "Use the rule's weight acting at its centre, 20 cm from the pivot."
        },
        {
          "text": "6.7 N",
          "correct": true,
          "feedback": "Yes. The rule's weight acts at 50 cm, 20 cm from the pivot: 10 × 20 = W × 30, so W ≈ 6.7 N."
        },
        {
          "text": "10 N",
          "feedback": "The distances from the pivot are different."
        }
      ],
      "extended": true
    },
    {
      "id": "moments.p-m-crane",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A crane holds a 6000 N load 12 m from its tower. Its counterweight is 4.0 m from the tower on the other side. What counterweight balances the load?",
      "options": [
        {
          "text": "72 000 N",
          "feedback": "That's the moment in N m; divide by 4.0 m."
        },
        {
          "text": "18 000 N",
          "correct": true,
          "feedback": "Yes. 6000 × 12 = W × 4.0, so W = 18 000 N."
        },
        {
          "text": "6000 N",
          "feedback": "Equal forces only balance at equal distances."
        },
        {
          "text": "2000 N",
          "feedback": "The counterweight is closer, so it must be heavier."
        }
      ]
    },
    {
      "id": "moments.p-x-moments",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A metre rule balances at its centre with a 2.0 N weight 30.0 cm to the left and an unknown weight 20.0 cm to the right. Calculate the unknown weight.",
      "answer": 3.0,
      "tolerance": 0.02,
      "explanation": "Clockwise moment = anticlockwise moment: F × 20.0 = 2.0 × 30.0, so F = 60 ÷ 20.0 = 3.0 N.",
      "form": "practical",
      "unit": "N",
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "moments.p-d-seesaw",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which way will the see-saw shown turn when it is released?",
      "options": [
        {
          "text": "It stays balanced",
          "feedback": "The moments are 600 N m and 400 N m: not equal."
        },
        {
          "text": "Anticlockwise (the left side goes down)",
          "correct": true,
          "feedback": "Yes. Left: 300 × 2.0 = 600 N m. Right: 400 × 1.0 = 400 N m. The larger moment wins."
        },
        {
          "text": "It can't be predicted",
          "feedback": "Compare the moments: force × distance."
        },
        {
          "text": "Clockwise (the right side goes down)",
          "feedback": "The right side has the larger force but the smaller moment: 400 N m against 600 N m."
        }
      ],
      "figure": {
        "alt": "A see-saw pivoted at its centre. A 300 N weight sits 2.0 m to the left of the pivot and a 400 N weight sits 1.0 m to the right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 110,
            "items": [
              {
                "line": [
                  20,
                  60,
                  220,
                  60
                ]
              },
              {
                "poly": [
                  [
                    120,
                    60
                  ],
                  [
                    110,
                    85
                  ],
                  [
                    130,
                    85
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  40,
                  60,
                  40,
                  95
                ],
                "arrow": true
              },
              {
                "text": "300 N",
                "at": [
                  40,
                  108
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  160,
                  60,
                  160,
                  95
                ],
                "arrow": true
              },
              {
                "text": "400 N",
                "at": [
                  160,
                  108
                ],
                "anchor": "middle"
              },
              {
                "text": "2.0 m",
                "at": [
                  80,
                  52
                ],
                "anchor": "middle"
              },
              {
                "text": "1.0 m",
                "at": [
                  140,
                  52
                ],
                "anchor": "middle"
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
