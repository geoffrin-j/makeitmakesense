import type { Topic } from "../../schema";
import { ar } from "../shared";

export const thirdLaw: Topic = {
  id: "third-law",
  title: "Newton's third law",
  summary: "The Earth pulls a mango down. The mango pulls the Earth up, just as hard. So why does only the mango move?",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A ripe mango falls from a tree. The Earth pulls it down with a force of about 3 N."],
      question: {
        kind: "mcq",
        id: "third-law.mango",
        question: "Does the mango pull on the Earth?",
        options: [
          { text: "Yes, with exactly 3 N upward", correct: true, feedback: "Yes. Forces always come in pairs, equal and opposite. The Earth is so massive that 3 N barely accelerates it." },
          { text: "Yes, but much less than 3 N", feedback: "The two forces are exactly equal. What's tiny is the Earth's acceleration, because its mass is enormous." },
          { text: "No, small things don't pull big things", feedback: "They do. The pull is mutual and equal; the effect is just too small to notice on the Earth." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Forces never come alone. Push a wall and it pushes back on your hands; two skaters pulling on one rope both roll towards each other. Whenever one body pushes or pulls another, the second pushes or pulls the first.",
      ],
    },
    {
      type: "name-it",
      term: "Newton's third law",
      statement:
        "To every action, there is always an equal and opposite reaction. Put plainly: forces always occur in pairs. The force on A by B is equal and opposite to the force on B by A.",
      formula: "\\vec F_{AB} = -\\vec F_{BA}",
    },
    {
      type: "chat",
      messages: [
        "\"Action\" and \"reaction\" are both just forces, acting at the same instant; either can be called the action. And they act on **different** bodies. That's the key to most third-law questions.",
      ],
    },
    {
      type: "trap",
      messages: ["A horse pulls a cart. By the third law, the cart pulls back on the horse equally hard."],
      question: {
        kind: "mcq",
        id: "third-law.horse-cart",
        question: "So how can they ever move?",
        options: [
          {
            text: "The two forces act on different bodies, so they don't cancel",
            correct: true,
            feedback: "Yes. For the cart, only the horse's pull matters (and friction on the cart). The horse moves because the ground pushes it forward harder than the cart pulls back.",
          },
          { text: "The horse pulls a little harder than the cart pulls back", feedback: "The pair is always exactly equal. They don't cancel because they act on different bodies." },
          { text: "They can't; it's a paradox", feedback: "No paradox. To find the cart's motion, add only the forces on the cart." },
        ],
      },
      after: [
        "For a system taken together, like horse + cart, the pair become internal forces and do cancel. That's why internal forces never change a system's total motion.",
      ],
    },
    {
      type: "predict",
      messages: ["A book rests on a table. Its weight (Earth pulls book down) and the normal force (table pushes book up) are equal and opposite."],
      question: {
        kind: "mcq",
        id: "third-law.book",
        question: "Are they a third-law pair?",
        options: [
          {
            text: "No; they act on the same body",
            correct: true,
            feedback: "Yes. Both act on the book, and they balance by the first law. The partner of the weight is the book pulling the Earth up; the partner of the normal force is the book pushing down on the table.",
          },
          { text: "Yes, they're equal and opposite", feedback: "Equal and opposite isn't enough. A third-law pair acts on two different bodies; these both act on the book." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Back to the mango. It pulls the Earth up with the same 3 N. But $a = F/m$: for a 0.3 kg mango that's 10 m s⁻², and for the Earth, $6 \\times 10^{24}$ kg, it's about $5 \\times 10^{-25}$ m s⁻². Far too small to notice.",
        "Equal forces, very unequal accelerations: the third law and the second law working together.",
      ],
    },
    {
      type: "worked",
      problem: "Skaters of mass 60 kg and 40 kg stand on smooth ice and push each other apart with a force of 120 N for 0.5 s. How fast does each move off?",
      steps: [
        "Third law: each feels a 120 N push, in opposite directions, for the same 0.5 s.",
        "So each gets the same impulse: $120 \\times 0.5 = 60$ N s, starting from rest.",
        "Speed = impulse ÷ mass. 60 kg skater: $60/60 = 1$ m s⁻¹. 40 kg skater: $60/40 = 1.5$ m s⁻¹.",
      ],
      answer: "1 m s⁻¹ and 1.5 m s⁻¹, in opposite directions. The lighter skater moves faster, though the forces were equal.",
    },
    {
      type: "explain-it",
      id: "third-law.explain-walk",
      prompt: "Use the third law to explain how you are able to walk forward.",
      modelAnswer:
        "When you walk, your foot pushes backward on the ground (through friction). By the third law, the ground pushes forward on your foot with an equal and opposite force. This forward force from the ground is the external force that accelerates you forward. On a very slippery floor there's little friction, so you can't push back on the ground and can't walk.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "third-law.exam-state",
          question: "State Newton's third law of motion.",
          modelAnswer: "To every action there is an equal and opposite reaction; forces always occur in pairs, acting on two different bodies.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "third-law.exam-ar-cancel",
          question:
            "**Assertion (A):** Action and reaction never cancel each other.\n**Reason (R):** Action and reaction act on different bodies.",
          options: ar(0, [
            "Correct. Forces on different bodies can't be added to give a net force on one body.",
            "R is exactly why they don't cancel.",
            "R is true.",
            "A is true (when considering one body's motion).",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "third-law.exam-pairs",
          question: "A book rests on a table. Identify the forces on the book and the third-law partner of each.",
          modelAnswer:
            "On the book: (1) its weight, the Earth's pull downward; its partner is the book's upward pull on the Earth. (2) the normal force from the table, upward; its partner is the book's downward push on the table. The weight and the normal force are equal and opposite, but they are not a third-law pair because both act on the book.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "third-law.exam-skaters",
          question: "Two skaters at rest, of masses 40 kg and 60 kg, push each other apart. Compare the forces on them and their accelerations.",
          options: [
            { text: "Equal forces; the 40 kg skater accelerates 1.5 times as much", correct: true, feedback: "Yes. Third law: equal forces. $a = F/m$, so $a_{40}/a_{60} = 60/40 = 1.5$." },
            { text: "The 60 kg skater feels a bigger force", feedback: "The forces are always equal. Their accelerations differ because the masses do." },
            { text: "Equal forces and equal accelerations", feedback: "Equal forces, but $a = F/m$: the lighter skater accelerates more." },
            { text: "The 40 kg skater feels a bigger force", feedback: "Forces are equal and opposite by the third law." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Newton's third law", meaning: "To every action there is an equal and opposite reaction: forces always come in pairs." },
      ],
      formulas: [
        { tex: "\\vec F_{AB} = -\\vec F_{BA}", note: "Force on A by B is equal and opposite to force on B by A." },
      ],
      points: [
        "Action and reaction act on different bodies, so they never cancel each other.",
        "They act at the same instant and are of the same kind.",
        "Rocket, recoil of a gun, walking, swimming: all third-law pairs.",
        "Weight and normal force on a book are NOT a third-law pair (both act on the book).",
      ],
      mistakes: [
        "Don't say action and reaction cancel: they act on different bodies.",
        "Don't pair weight and normal force as action–reaction.",
        "Don't think the reaction comes after the action; they're simultaneous.",
      ],
      examTips: [
        "Identify the pair by swapping 'on' and 'by'.",
        "Say which body each force acts on.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "third-law.p-pairs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Action and reaction forces",
      "options": [
        {
          "text": "cancel each other",
          "feedback": "They can't cancel, because they act on different bodies."
        },
        {
          "text": "act on the same body",
          "feedback": "If they acted on the same body they would cancel, and nothing could ever accelerate."
        },
        {
          "text": "act one after the other",
          "feedback": "They act at the same instant."
        },
        {
          "text": "act on different bodies",
          "correct": true,
          "feedback": "That is why they never cancel each other."
        }
      ]
    },
    {
      "id": "third-law.p-horse-cart",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A horse pulls a cart and the cart pulls the horse back equally. These forces don't cancel because",
      "options": [
        {
          "text": "they are not really equal",
          "feedback": "Third-law pairs are always equal."
        },
        {
          "text": "the cart is heavier than the horse",
          "feedback": "Mass doesn't make the forces unequal."
        },
        {
          "text": "they act on different bodies",
          "correct": true,
          "feedback": "One acts on the cart, the other on the horse."
        },
        {
          "text": "friction cancels one of them",
          "feedback": "They don't cancel because they act on different bodies."
        }
      ]
    },
    {
      "id": "third-law.p-book-reaction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A book rests on a table. The reaction force to the book's weight is",
      "options": [
        {
          "text": "the force of the book on the table",
          "feedback": "That is the reaction to the table's normal force, not to the weight."
        },
        {
          "text": "the gravitational pull of the book on the Earth",
          "correct": true,
          "feedback": "Weight is the Earth pulling the book, so its pair is the book pulling the Earth."
        },
        {
          "text": "there is no reaction force",
          "feedback": "Every force has a reaction pair."
        },
        {
          "text": "the normal force of the table on the book",
          "feedback": "That force balances the weight, but it acts on the same body, so it isn't its reaction pair."
        }
      ]
    },
    {
      "id": "third-law.p-state-examples",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Newton's third law and give two everyday examples.",
      "modelAnswer": "To every action there is an equal and opposite reaction; the two forces act on different bodies.\nExamples: when we walk we push the ground backwards and it pushes us forwards; a rocket pushes gases out backwards and the gases push the rocket forwards."
    },
    {
      "id": "third-law.p-contact-force",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Blocks of 2 kg and 3 kg are in contact on a smooth floor. A 10 N force pushes the 2 kg block. Find the acceleration and the force each block exerts on the other.",
      "modelAnswer": "Both blocks move together, so the acceleration is $a = 10/(2 + 3) = 2$ m s⁻².\nThe 3 kg block is pushed only by the 2 kg block, so that force is $3 \\times 2 = 6$ N, and by the third law the 3 kg block pushes back on the 2 kg block with 6 N.",
      "figure": {
        "alt": "Blocks of 2 kg and 3 kg in contact on a smooth floor; a 10 N force pushes the 2 kg block from the left.",
        "panels": [
          {
            "type": "scene",
            "w": 230,
            "h": 110,
            "items": [
              {
                "line": [
                  5,
                  90,
                  225,
                  90
                ]
              },
              {
                "poly": [
                  [
                    70,
                    48
                  ],
                  [
                    122,
                    48
                  ],
                  [
                    122,
                    90
                  ],
                  [
                    70,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  96,
                  74
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    122,
                    48
                  ],
                  [
                    174,
                    48
                  ],
                  [
                    174,
                    90
                  ],
                  [
                    122,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "3 kg",
                "at": [
                  148,
                  74
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  20,
                  70,
                  68,
                  70
                ],
                "arrow": true
              },
              {
                "text": "10 N",
                "at": [
                  20,
                  62
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "third-law.p-rocket-space",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How can a rocket accelerate in space, where there is no air to push against?",
      "modelAnswer": "The rocket pushes hot exhaust gases backwards out of its nozzle; by the third law the gases push the rocket forwards with an equal force.\nThe force acts between the rocket and its own gases, so no air is needed."
    },
    {
      "id": "third-law.p-three-uses",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Use Newton's third law to explain (a) walking, (b) swimming, (c) the motion of a rocket.",
      "modelAnswer": "(a) Walking: the foot pushes the ground backwards, and the ground pushes the foot forwards.\n(b) Swimming: the swimmer pushes water backwards with the arms, and the water pushes the swimmer forwards.\n(c) Rocket: the rocket forces exhaust gases backwards, and the gases push the rocket forwards."
    },
    {
      "id": "third-law.p-rocket-thrust",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A rocket of mass 800 kg ejects gases at 5 kg s⁻¹ with a speed of 2000 m s⁻¹ relative to it. Find the thrust and the rocket's initial upward acceleration. Take $g = 10$ m s⁻².",
      "modelAnswer": "The thrust equals the rate of momentum given to the gases: $5 \\times 2000 = 10\\,000$ N upwards.\nThe weight of the rocket is $800 \\times 10 = 8000$ N, so the net upward force is 2000 N.\nSo the initial acceleration is $2000/800 = 2.5$ m s⁻² upwards."
    },
    {
      "id": "third-law.p-third-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State Newton's third law. (b) Write four properties of action–reaction pairs. (c) Identify the action–reaction pairs for a book lying on a table.",
      "modelAnswer": "(a) To every action there is an equal and opposite reaction.\n(b) Action and reaction are equal in magnitude and opposite in direction.\nThey act on two different bodies, so they never cancel each other.\nThey act at the same instant and are forces of the same kind.\n(c) The Earth pulls the book down (its weight), and the book pulls the Earth up with an equal force.\nThe book pushes down on the table, and the table pushes up on the book with an equal normal force."
    },
    {
      "id": "third-law.p-contact-both-ways",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Blocks of 4 kg and 6 kg are in contact on a frictionless floor. (a) A 20 N force pushes the 4 kg block. Find the acceleration and the contact force between them. (b) Name the action–reaction pair at the contact. (c) Find the contact force if the same 20 N pushes the 6 kg block from the other side instead.",
      "modelAnswer": "(a) The blocks move together, so the acceleration is $a = 20/(4 + 6) = 2$ m s⁻².\nThe 6 kg block is pushed only by the 4 kg block, so the contact force is $6 \\times 2 = 12$ N.\n(b) The 4 kg block pushes the 6 kg block forwards with 12 N, and the 6 kg block pushes the 4 kg block backwards with 12 N.\nThese two forces act on different blocks, so they form the action–reaction pair.\n(c) Pushing from the other side, the 4 kg block is now the one pushed by contact, so the contact force is $4 \\times 2 = 8$ N."
    },
    {
      "id": "third-law.p-rope-climb",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A rope can bear a tension of at most 840 N. A 60 kg climber goes up it. (a) Use the third law to explain how climbing works. (b) Find the greatest upward acceleration possible. (c) What is the tension when the climber moves at constant speed? (d) Can the rope break while the climber slides down with a downward acceleration? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The climber pulls down on the rope, and by the third law the rope pulls the climber up with an equal force, the tension.\n(b) For an upward acceleration, $T - mg = ma$, so the greatest acceleration is $(840 - 600)/60 = 4$ m s⁻².\n(c) At constant speed the tension just balances the weight, so $T = mg = 600$ N.\n(d) Accelerating downwards, $T = m(g - a)$, which is less than 600 N.\nSo the rope cannot break while the climber slides down with a downward acceleration."
    },
    {
      "id": "third-law.p-ar-cancel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Action and reaction forces never cancel each other.\n**Reason (R):** Action and reaction act on different bodies.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Forces on different bodies can't cancel."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason."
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
      "id": "third-law.p-ar-horse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A horse can't pull a cart, because the cart pulls back on the horse with an equal force.\n**Reason (R):** Action and reaction act on the same body.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: the forces act on different bodies."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: the pair acts on different bodies, so the horse and cart can accelerate."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "third-law.p-case-pairs",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Newton's third law says that forces always come in pairs: when body A pushes body B, B pushes A with an equal and opposite force. Walking, swimming and rockets all depend on this.",
      "parts": [
        {
          "kind": "mcq",
          "id": "third-law.p-case-pairs-1",
          "question": "When we walk, the forward force on us comes from",
          "options": [
            {
              "text": "the air",
              "feedback": "Air resistance pushes backwards."
            },
            {
              "text": "gravity",
              "feedback": "Gravity is vertical."
            },
            {
              "text": "the ground pushing our feet forwards",
              "correct": true,
              "feedback": "We push the ground back; it pushes us forward."
            },
            {
              "text": "our muscles alone",
              "feedback": "Internal forces can't move our centre of mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-pairs-2",
          "question": "A rocket accelerates because",
          "options": [
            {
              "text": "its engine has no reaction",
              "feedback": "Every force has a reaction."
            },
            {
              "text": "the air pushes it",
              "feedback": "Rockets work in space too."
            },
            {
              "text": "gravity pulls it up",
              "feedback": "Gravity pulls down."
            },
            {
              "text": "the exhaust gases push it forwards",
              "correct": true,
              "feedback": "It pushes the gases back; they push it forwards."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-pairs-3",
          "question": "An action–reaction pair always",
          "options": [
            {
              "text": "has unequal sizes",
              "feedback": "They're equal."
            },
            {
              "text": "acts on the same body",
              "feedback": "Then they would cancel."
            },
            {
              "text": "acts on two different bodies",
              "correct": true,
              "feedback": "That's why they never cancel."
            },
            {
              "text": "acts in the same direction",
              "feedback": "They're opposite."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-pairs-4",
          "question": "You push a wall with 50 N. The wall pushes you with",
          "options": [
            {
              "text": "less than 50 N",
              "feedback": "Third-law pairs are always equal."
            },
            {
              "text": "100 N",
              "feedback": "The forces are equal."
            },
            {
              "text": "50 N",
              "correct": true,
              "feedback": "Equal and opposite."
            },
            {
              "text": "0 N",
              "feedback": "The wall pushes back."
            }
          ]
        }
      ]
    },
    {
      "id": "third-law.p-case-contact",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Blocks of 3 kg and 2 kg are in contact on a smooth floor. A 15 N force pushes the 3 kg block, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "third-law.p-case-contact-1",
          "question": "The acceleration of the blocks is",
          "options": [
            {
              "text": "5 m s⁻²",
              "feedback": "Divide by the total mass, 5 kg."
            },
            {
              "text": "7.5 m s⁻²",
              "feedback": "Both blocks move together."
            },
            {
              "text": "3 m s⁻²",
              "correct": true,
              "feedback": "15 ÷ 5."
            },
            {
              "text": "15 m s⁻²",
              "feedback": "Divide by 5 kg."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-contact-2",
          "question": "The force of the 3 kg block on the 2 kg block is",
          "options": [
            {
              "text": "15 N",
              "feedback": "Part of the push accelerates the 3 kg block."
            },
            {
              "text": "9 N",
              "feedback": "That's the net force on the 3 kg block."
            },
            {
              "text": "3 N",
              "feedback": "$F = ma = 2 \\times 3$."
            },
            {
              "text": "6 N",
              "correct": true,
              "feedback": "2 × 3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-contact-3",
          "question": "The force of the 2 kg block on the 3 kg block is",
          "options": [
            {
              "text": "zero",
              "feedback": "Every action has a reaction."
            },
            {
              "text": "6 N, forwards",
              "feedback": "The reaction points the other way."
            },
            {
              "text": "15 N, backwards",
              "feedback": "It equals the contact force, 6 N."
            },
            {
              "text": "6 N, backwards",
              "correct": true,
              "feedback": "Equal and opposite (third law)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "third-law.p-case-contact-4",
          "question": "The net force on the 3 kg block is",
          "options": [
            {
              "text": "15 N",
              "feedback": "Subtract the 6 N reaction."
            },
            {
              "text": "21 N",
              "feedback": "The reaction acts backwards."
            },
            {
              "text": "6 N",
              "feedback": "15 − 6 = 9."
            },
            {
              "text": "9 N",
              "correct": true,
              "feedback": "15 − 6, which gives it 3 m s⁻²."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Blocks of 3 kg and 2 kg in contact on a smooth floor; a 15 N force pushes the 3 kg block from the left.",
        "panels": [
          {
            "type": "scene",
            "w": 230,
            "h": 110,
            "items": [
              {
                "line": [
                  5,
                  90,
                  225,
                  90
                ]
              },
              {
                "poly": [
                  [
                    70,
                    48
                  ],
                  [
                    122,
                    48
                  ],
                  [
                    122,
                    90
                  ],
                  [
                    70,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "3 kg",
                "at": [
                  96,
                  74
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    122,
                    48
                  ],
                  [
                    174,
                    48
                  ],
                  [
                    174,
                    90
                  ],
                  [
                    122,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  148,
                  74
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  20,
                  70,
                  68,
                  70
                ],
                "arrow": true
              },
              {
                "text": "15 N",
                "at": [
                  20,
                  62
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
