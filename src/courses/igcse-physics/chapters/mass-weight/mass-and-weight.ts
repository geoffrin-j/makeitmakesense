import type { Topic } from "../../schema";

export const massAndWeight: Topic = {
  id: "mass-and-weight",
  title: "Mass and weight",
  summary: "On the Moon you'd weigh a sixth as much, yet you'd be just as hard to push. Mass and weight are different things.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["An astronaut with a mass of 80 kg travels from the Earth to the Moon."],
      question: {
        kind: "mcq",
        id: "mass-and-weight.moon",
        question: "What happens to her mass on the Moon?",
        options: [
          { text: "It stays 80 kg", correct: true, feedback: "Yes. She is made of exactly the same amount of matter. What changes is her weight, the pull of gravity on her." },
          { text: "It falls to about 13 kg", feedback: "That's what a Moon bathroom scale might suggest, because it really measures weight. Her mass doesn't change." },
          { text: "It becomes zero", feedback: "Mass never disappears by moving somewhere. Even in deep space she still has 80 kg of matter." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Mass** is a measure of the quantity of matter in an object. It's measured in kilograms (kg), and it's the same wherever the object is.",
        "Mass also tells you how hard it is to change the object's motion. A loaded supermarket trolley is harder to start and stop than an empty one, on Earth, on the Moon or in space.",
        "**Weight** is different: it's a **force**, the gravitational pull on an object that has mass. Being a force, it's measured in newtons (N) and it acts downwards, towards the centre of the Earth (or Moon, or planet).",
      ],
    },
    {
      type: "name-it",
      term: "Mass and weight",
      statement:
        "Mass is a measure of the quantity of matter in an object at rest relative to the observer (unit: kg). Weight is a gravitational force on an object that has mass (unit: N).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "mass-and-weight.spring",
        question: "You hang a bag of apples on a spring balance (newton meter) on Earth, then on the Moon. What does the spring balance show on the Moon?",
        options: [
          { text: "A smaller reading", correct: true, feedback: "Yes. A spring balance measures weight (a force). The Moon pulls the apples less, so the spring stretches less." },
          { text: "The same reading", feedback: "That's true of a beam balance, which compares masses. A spring is stretched by the weight, which is less on the Moon." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **balance** compares weights, and so compares masses. On a beam balance (or a pan balance), the object is balanced against standard masses. Both sides are pulled by the same gravity, so the comparison works anywhere there is gravity.",
        "That's why the syllabus says weights (and masses) may be compared using a balance: at the same place, a bigger mass always has a bigger weight.",
        "Electronic kitchen scales actually measure the force on them and are set (calibrated) to show it as a mass for the Earth's gravity. On the Moon they'd show the wrong mass.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "mass-and-weight.diet",
        question: "Someone says: \"I'm on a diet; I want to lose 3 kg of weight.\" In physics terms, what do they actually want to lose?",
        options: [
          { text: "3 kg of mass, which would reduce their weight by about 29 N", correct: true, feedback: "Yes. Kilograms measure mass. Losing 3 kg of mass reduces weight by 3 × 9.8 ≈ 29 N." },
          { text: "3 kg of weight", feedback: "Weight is a force, measured in newtons. Kilograms are units of mass." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 2.5 kg bag of rice is weighed with a newton meter on Earth ($g$ = 9.8 N/kg). What does the newton meter read? What would a beam balance on the Moon need to balance it?",
      steps: [
        "The newton meter measures weight: $W = mg = 2.5 \\times 9.8$ $= 24.5$ N.",
        "A beam balance compares masses: both pans feel the Moon's weaker pull equally.",
        "So on the Moon it still balances against 2.5 kg of standard masses.",
      ],
      answer: "24.5 N on the newton meter; 2.5 kg of standard masses on the beam balance, even on the Moon.",
    },
    {
      type: "explain-it",
      id: "mass-and-weight.teach",
      prompt: "Teach it: your friend thinks mass and weight are the same thing. Explain the difference and how each is measured.",
      modelAnswer:
        "Mass is the quantity of matter in an object, measured in kilograms; it doesn't change from place to place. Weight is the gravitational force on an object that has mass, measured in newtons; it depends on the strength of gravity, so it is smaller on the Moon. Weight can be measured with a newton meter (spring balance). Masses (and weights) can be compared with a balance, which balances the object against known masses; since both sides feel the same gravity, a beam balance gives the same mass anywhere.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "mass-and-weight.exam-unit",
          question: "Which statement about weight is correct?",
          options: [
            { text: "It is a force, measured in newtons", correct: true, feedback: "Yes. Weight is the gravitational force on a mass." },
            { text: "It is the quantity of matter, measured in kilograms", feedback: "That describes mass." },
            { text: "It is the same everywhere in the Universe", feedback: "That's true of mass, not weight." },
            { text: "It is measured with a beam balance only", feedback: "A newton meter measures weight directly; a balance compares masses." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mass-and-weight.exam-state",
          question: "State what is meant by (a) mass, (b) weight. [2]",
          modelAnswer: "(a) Mass is a measure of the quantity of matter in an object.\n(b) Weight is the gravitational force on an object that has mass.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mass-and-weight.exam-space",
          question:
            "An astronaut takes a newton meter and a beam balance into orbit. Explain why neither can measure the mass of a rock while the astronaut floats freely in the spacecraft. [2]",
          modelAnswer:
            "In free fall (orbit) the rock and the instruments fall together, so the rock does not pull down on the spring or the pan: the newton meter reads zero.\nThe beam balance needs the rock and the standard masses to press down on the pans, so it cannot balance either; the mass is still there but these instruments can't detect it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass", meaning: "A measure of the quantity of matter in an object at rest relative to the observer." },
        { term: "Weight", meaning: "A gravitational force on an object that has mass." },
      ],
      formulas: [{ tex: "W = mg", note: "Weight from mass (see the next topic).", units: "N" }],
      points: [
        "Mass: kilograms (kg); the same everywhere.",
        "Weight: newtons (N); depends on where you are; acts towards the centre of the Earth.",
        "Newton meter (spring balance): measures weight. Balance: compares masses and weights.",
        "At the same place, a larger mass has a larger weight.",
      ],
      mistakes: [
        "Don't give weight in kg: it's a force, in N.",
        "Don't say mass changes on the Moon.",
      ],
      examTips: [
        "\"State what is meant by weight\": use the words \"gravitational force\".",
        "Kitchen and bathroom scales measure force but are labelled in kg for use on Earth.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mass-and-weight.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which unit is weight measured?",
      "options": [
        {
          "text": "N/kg",
          "feedback": "That's the unit of gravitational field strength."
        },
        {
          "text": "newton (N)",
          "correct": true,
          "feedback": "Yes. Weight is a force."
        },
        {
          "text": "kg/m³",
          "feedback": "That's the unit of density."
        },
        {
          "text": "kilogram (kg)",
          "feedback": "That's the unit of mass."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-moon-spring",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A bag of fruit is hung on a newton meter on Earth and then on the Moon. What happens to the reading on the Moon?",
      "options": [
        {
          "text": "It is the same",
          "feedback": "A newton meter measures weight, which depends on gravity."
        },
        {
          "text": "It is zero",
          "feedback": "The Moon still has gravity, about 1.6 N/kg."
        },
        {
          "text": "It is smaller",
          "correct": true,
          "feedback": "Yes. The Moon's gravitational pull is weaker, so the fruit's weight is less."
        },
        {
          "text": "It is larger",
          "feedback": "The Moon's gravity is weaker than the Earth's."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-def-mass",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the mass of an object.",
      "modelAnswer": "Mass is a measure of the quantity of matter in an object.",
      "form": "definition"
    },
    {
      "id": "mass-and-weight.p-short-astronaut",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An astronaut travels from the Earth to the Moon. State what happens to (a) her mass, (b) her weight.",
      "modelAnswer": "(a) Her mass stays the same, because the quantity of matter in her body doesn't change.\n(b) Her weight decreases, because the Moon's gravitational field is weaker than the Earth's.",
      "form": "short"
    },
    {
      "id": "mass-and-weight.p-short-beam",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A beam balance shows that a bag of rice balances 2.0 kg of standard masses on Earth. State what it would show on the Moon, and why.",
      "modelAnswer": "It would still balance against 2.0 kg of standard masses.\nBoth the rice and the standard masses are pulled by the Moon's weaker gravity equally, so the balance compares masses.",
      "form": "short"
    },
    {
      "id": "mass-and-weight.p-desc-mass-weight",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the differences between mass and weight, including their units and how each can be measured.",
      "modelAnswer": "Mass is the quantity of matter in an object, measured in kilograms; it is the same everywhere.\nWeight is the gravitational force on an object, measured in newtons; it depends on the strength of gravity.\nWeight can be measured with a newton meter, and masses (and weights) can be compared using a balance.",
      "form": "descriptive"
    },
    {
      "id": "mass-and-weight.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A post office worker has two parcels and a beam balance. Describe how she can find out which parcel has the greater mass.",
      "modelAnswer": "She places one parcel on each pan of the beam balance.\nThe pan with the parcel of greater mass (and so greater weight) moves down.\nAlternatively, she balances each parcel in turn against standard masses and compares the totals.",
      "form": "descriptive"
    },
    {
      "id": "mass-and-weight.p-prac-newton-meter",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to measure the weight of a stone using a newton meter.",
      "modelAnswer": "Check that the newton meter reads zero with nothing hanging on it (adjust it if necessary).\nHang the stone from the hook, wait until it is still, and read the scale with your eye level with the pointer.",
      "form": "practical"
    },
    {
      "id": "mass-and-weight.p-st-shopping",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A shopper hangs a bag of shopping on a newton meter at home. It reads 49 N. ($g$ on Earth = 9.8 N/kg; $g$ on the Moon = 1.6 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-shopping-1",
          "question": "State what quantity the newton meter measures.",
          "modelAnswer": "It measures the weight of the bag (the gravitational force on it).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-shopping-2",
          "question": "Calculate the mass of the shopping.",
          "modelAnswer": "m = W ÷ g = 49 ÷ 9.8.\nSo the mass of the shopping is 5.0 kg.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mass",
                "value": 5.0,
                "unit": "kg"
              }
            ],
            "method": [
              {
                "text": "Uses m = W ÷ g: 49 ÷ 9.8",
                "eq": "weight",
                "sub": "49/9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-shopping-3",
          "question": "Calculate the reading if the same bag were weighed on the Moon.",
          "modelAnswer": "W = mg = 5.0 × 1.6.\nSo the reading on the Moon would be 8.0 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Reading on the Moon",
                "value": 8.0,
                "unit": "N",
                "ecf": "p2 * 1.6"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 5.0 × 1.6",
                "eq": "weight",
                "sub": "5*1.6"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "mass-and-weight.p-instrument",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which instrument measures weight directly?",
      "options": [
        {
          "text": "A newton meter (spring balance)",
          "correct": true,
          "feedback": "Yes. Its spring stretches in proportion to the force on it."
        },
        {
          "text": "A metre rule",
          "feedback": "That measures length."
        },
        {
          "text": "A measuring cylinder",
          "feedback": "That measures volume."
        },
        {
          "text": "A beam balance",
          "feedback": "A beam balance compares an object with standard masses."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-def-weight",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define weight, and explain what is meant by the statement \"the man's weight is 600 N\".",
      "modelAnswer": "Weight is the gravitational force on an object that has mass.\nThe statement means that the gravitational pull of the Earth on the man is a force of 600 N, acting downwards.",
      "form": "definition"
    },
    {
      "id": "mass-and-weight.p-short-scales",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Bathroom scales show a reading in kilograms. An astronaut takes them to the Moon. Explain why they would show the wrong mass there.",
      "modelAnswer": "Bathroom scales actually measure the force (weight) pressing on them and are calibrated to show mass for the Earth's gravity.\nOn the Moon the weight is about a sixth as large, so the scales show about a sixth of the true mass.",
      "form": "short"
    },
    {
      "id": "mass-and-weight.p-desc-balances",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe the difference between a beam balance and a newton meter, and explain which one gives the same reading for an object on the Earth and on the Moon.",
      "modelAnswer": "A newton meter measures the weight of the object: the weight stretches a spring by an amount shown on the scale.\nA beam balance compares the object with standard masses on the other pan until the two sides balance.\nOn the Moon the object's weight is smaller, so the newton meter reading is smaller.\nThe beam balance reading is the same, because the object and the standard masses are both affected equally by the weaker gravity.",
      "form": "descriptive"
    },
    {
      "id": "mass-and-weight.p-moon-beam",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On Earth, a bag of flour exactly balances 1.0 kg of standard masses on a beam balance. On the Moon the same flour is placed on the same balance. What is needed to balance it?",
      "options": [
        {
          "text": "1.0 kg of standard masses",
          "correct": true,
          "feedback": "Yes. Both sides are weakened equally by the Moon's gravity, so the balance still compares masses."
        },
        {
          "text": "About 0.16 kg of standard masses",
          "feedback": "That's the ratio of the Moon's g to the Earth's, but both pans feel the same gravity."
        },
        {
          "text": "About 6 kg of standard masses",
          "feedback": "The balance compares like with like: the masses are unchanged."
        },
        {
          "text": "It cannot balance on the Moon",
          "feedback": "The Moon has gravity, so both pans are pulled down and it works."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-def-distinguish",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Distinguish between mass and weight, referring to their definitions, units, and whether each depends on location.",
      "modelAnswer": "Mass is a measure of the quantity of matter in an object; it is measured in kilograms.\nWeight is the gravitational force on an object that has mass; it is measured in newtons.\nMass does not depend on location, but weight depends on the gravitational field strength where the object is.",
      "form": "definition"
    },
    {
      "id": "mass-and-weight.p-short-mountain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The gravitational field strength at the top of a high mountain is very slightly less than at sea level. A climber weighs a bag of sugar with a newton meter and with a beam balance at both places. Explain how each reading changes.",
      "modelAnswer": "The newton meter measures weight, which equals mg, so its reading is very slightly smaller at the top.\nThe beam balance compares the sugar with standard masses, which are affected by the same gravitational field strength.\nSo the beam balance reading (in kg) is the same at both places.",
      "form": "short"
    },
    {
      "id": "mass-and-weight.p-st-crane",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A crane on a building site lifts loads with a steel cable. The cable can withstand a maximum tension of 12 000 N. A future version of the crane is planned for a base on Mars ($g$ = 3.7 N/kg). Take $g$ on Earth = 9.8 N/kg.",
      "parts": [
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-crane-1",
          "question": "Calculate the largest mass the crane can hold still on Earth.",
          "modelAnswer": "m = W ÷ g = 12 000 ÷ 9.8.\nSo the largest mass it can hold on Earth is about 1220 kg.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Largest mass on Earth",
                "value": 1224.49,
                "unit": "kg"
              }
            ],
            "method": [
              {
                "text": "Uses m = W ÷ g: 12 000 ÷ 9.8",
                "eq": "weight",
                "sub": "12000/9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-crane-2",
          "question": "Calculate the largest mass it can hold still on Mars.",
          "modelAnswer": "On Mars, m = W ÷ g = 12 000 ÷ 3.7.\nSo the largest mass it can hold on Mars is about 3240 kg.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Largest mass on Mars",
                "value": 3243.24,
                "unit": "kg"
              }
            ],
            "method": [
              {
                "text": "Uses m = W ÷ g: 12 000 ÷ 3.7",
                "eq": "weight",
                "sub": "12000/3.7"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-crane-3",
          "question": "A load of steel beams has a mass of 2000 kg. Explain why it can be lifted on Mars but not on Earth.",
          "modelAnswer": "Its weight on Mars is 2000 × 3.7 = 7400 N, less than 12 000 N, so the cable can hold it.\nIts weight on Earth is 2000 × 9.8 = 19 600 N, more than 12 000 N, so the cable would break.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "mass-and-weight.p-st-crane-4",
          "question": "Explain why the beams would be just as hard to start moving sideways on Mars as on Earth.",
          "modelAnswer": "Starting them moving depends on their mass, not their weight.\nTheir mass is 2000 kg on both planets, so the same force is needed for the same acceleration.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "mass-and-weight.p-m-changes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An astronaut travels from the Earth to the Moon. Which changes?",
      "options": [
        {
          "text": "Both her mass and her weight",
          "feedback": "Only the weight changes."
        },
        {
          "text": "Neither",
          "feedback": "Her weight decreases."
        },
        {
          "text": "Her weight",
          "correct": true,
          "feedback": "Yes. The Moon's gravitational field is weaker."
        },
        {
          "text": "Her mass",
          "feedback": "Her mass, the quantity of matter, stays the same."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-m-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a beam balance do?",
      "options": [
        {
          "text": "It compares the mass (and weight) of an object with standard masses",
          "correct": true,
          "feedback": "Yes. Both pans feel the same gravity."
        },
        {
          "text": "It measures the speed of an object",
          "feedback": "A balance doesn't measure speed."
        },
        {
          "text": "It measures the volume of an object",
          "feedback": "That needs a measuring cylinder."
        },
        {
          "text": "It measures only the weight in newtons",
          "feedback": "A newton meter does that; a balance compares masses."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-m-mars-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A rover has a mass of 70 kg on Earth. What is its mass on Mars?",
      "options": [
        {
          "text": "About 26 kg",
          "feedback": "That's the proportion its weight would change by; mass doesn't change."
        },
        {
          "text": "About 260 kg",
          "feedback": "Mass stays 70 kg."
        },
        {
          "text": "70 kg",
          "correct": true,
          "feedback": "Yes. Mass doesn't depend on location."
        },
        {
          "text": "Zero",
          "feedback": "It still has the same quantity of matter."
        }
      ]
    },
    {
      "id": "mass-and-weight.p-m-orbit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An astronaut floating inside an orbiting space station hangs a 1 kg mass on a newton meter. What does it read?",
      "options": [
        {
          "text": "1 kg",
          "feedback": "A newton meter reads force in N, and here it reads zero."
        },
        {
          "text": "Zero",
          "correct": true,
          "feedback": "Yes. The station and everything in it are in free fall together, so nothing pulls on the spring."
        },
        {
          "text": "9.8 N",
          "feedback": "That's on the Earth's surface."
        },
        {
          "text": "Slightly less than 9.8 N",
          "feedback": "That's the true gravitational pull there, but in free fall the meter can't show it."
        }
      ],
      "extended": true
    },
    {
      "id": "mass-and-weight.p-x-newton-meter",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A stone hangs from the newton meter shown. Record the weight of the stone.",
      "answer": 3.4,
      "tolerance": 0.05,
      "explanation": "The pointer is at the 3.4 N mark (each small mark is 0.2 N). Read with your eye level with the pointer, and give the unit.",
      "form": "practical",
      "unit": "N",
      "decimals": 1,
      "figure": {
        "alt": "A newton meter scale from 0 to 5 N, with small marks every 0.2 N and numbers every 1 N. The pointer is at 3.4 N.",
        "panels": [
          {
            "type": "scene",
            "w": 160,
            "h": 220,
            "items": [
              {
                "poly": [
                  [
                    58,
                    10
                  ],
                  [
                    130,
                    10
                  ],
                  [
                    130,
                    210
                  ],
                  [
                    58,
                    210
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  80,
                  20.0,
                  96,
                  20.0
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  74,
                  24.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  27.2,
                  86,
                  27.2
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  34.4,
                  86,
                  34.4
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  41.60000000000001,
                  86,
                  41.60000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  48.8,
                  86,
                  48.8
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  56.0,
                  96,
                  56.0
                ],
                "thin": true
              },
              {
                "text": "1",
                "at": [
                  74,
                  60.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  63.20000000000001,
                  86,
                  63.20000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  70.4,
                  86,
                  70.4
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  77.6,
                  86,
                  77.6
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  84.8,
                  86,
                  84.8
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  92.0,
                  96,
                  92.0
                ],
                "thin": true
              },
              {
                "text": "2",
                "at": [
                  74,
                  96.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  99.20000000000002,
                  86,
                  99.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  106.40000000000002,
                  86,
                  106.40000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  113.60000000000001,
                  86,
                  113.60000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  120.80000000000001,
                  86,
                  120.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  128.0,
                  96,
                  128.0
                ],
                "thin": true
              },
              {
                "text": "3",
                "at": [
                  74,
                  132.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  135.2,
                  86,
                  135.2
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  142.4,
                  86,
                  142.4
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  149.6,
                  86,
                  149.6
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  156.8,
                  86,
                  156.8
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  164.0,
                  96,
                  164.0
                ],
                "thin": true
              },
              {
                "text": "4",
                "at": [
                  74,
                  168.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  171.20000000000002,
                  86,
                  171.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  178.40000000000003,
                  86,
                  178.40000000000003
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  185.60000000000002,
                  86,
                  185.60000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  192.80000000000004,
                  86,
                  192.80000000000004
                ],
                "thin": true
              },
              {
                "line": [
                  80,
                  200.0,
                  96,
                  200.0
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  74,
                  204.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  78,
                  142.39999999999998,
                  128,
                  142.39999999999998
                ],
                "accent": true
              },
              {
                "text": "N",
                "at": [
                  74,
                  6
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "mass-and-weight.p-x-zero-error",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A newton meter reads 0.2 N with nothing hanging on it. With a stone hanging on it, it reads 3.6 N. What is the weight of the stone?",
      "answer": 3.4,
      "tolerance": 0.05,
      "explanation": "The newton meter has a zero error of +0.2 N, so subtract it: 3.6 − 0.2 = 3.4 N. Always check the reading with no load first.",
      "form": "practical",
      "unit": "N",
      "decimals": 1
    },
    {
      "id": "mass-and-weight.p-d-forces-book",
      "kind": "forces",
      "marks": 3,
      "level": "easy",
      "question": "Draw the forces acting on the book resting on the table.",
      "scene": {
        "type": "scene",
        "w": 240,
        "h": 200,
        "items": [
          {
            "line": [
              30,
              132,
              210,
              132
            ]
          },
          {
            "line": [
              50,
              132,
              50,
              190
            ]
          },
          {
            "line": [
              190,
              132,
              190,
              190
            ]
          },
          {
            "poly": [
              [
                92,
                104
              ],
              [
                148,
                104
              ],
              [
                148,
                132
              ],
              [
                92,
                132
              ]
            ],
            "closed": true,
            "fill": "soft"
          }
        ]
      },
      "alt": "A book resting on a horizontal table.",
      "origin": [
        120,
        118
      ],
      "names": [
        "weight",
        "contact force",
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
        }
      ],
      "explanation": "The book's weight acts down; the table pushes up with an equal contact (normal) force, so the book stays at rest.",
      "form": "diagram",
      "sizes": [
        {
          "a": "weight",
          "b": "contact force",
          "relation": "equal"
        }
      ]
    },
    {
      "id": "mass-and-weight.p-d-forces-spring",
      "kind": "forces",
      "marks": 3,
      "level": "difficult",
      "question": "Draw the forces acting on the mass hanging at rest from the spring.",
      "scene": {
        "type": "scene",
        "w": 240,
        "h": 200,
        "items": [
          {
            "poly": [
              [
                80,
                14
              ],
              [
                160,
                14
              ],
              [
                160,
                22
              ],
              [
                80,
                22
              ]
            ],
            "closed": true,
            "fill": "hatch"
          },
          {
            "spring": [
              120,
              22,
              120,
              82
            ]
          },
          {
            "poly": [
              [
                104,
                82
              ],
              [
                136,
                82
              ],
              [
                136,
                116
              ],
              [
                104,
                116
              ]
            ],
            "closed": true,
            "fill": "soft"
          }
        ]
      },
      "alt": "A mass hanging at rest from a spring attached to a support.",
      "origin": [
        120,
        100
      ],
      "names": [
        "weight",
        "tension",
        "contact force",
        "air resistance"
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
      "explanation": "The mass is at rest, so the upward pull of the spring (tension) equals its weight.",
      "form": "diagram",
      "sizes": [
        {
          "a": "weight",
          "b": "tension",
          "relation": "equal"
        }
      ]
    },
  ],
  // practice-bank:end
};
