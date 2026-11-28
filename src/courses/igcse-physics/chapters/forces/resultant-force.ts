import type { Topic } from "../../schema";

export const resultantForce: Topic = {
  id: "resultant-force",
  title: "Resultant force and Newton's first law",
  summary: "A spacecraft coasts for years with its engines off. It doesn't need a force to keep moving, only to change how it moves.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A tug-of-war: team A pulls left with 1800 N, team B pulls right with 1650 N."],
      question: {
        kind: "mcq",
        id: "resultant-force.tug",
        question: "What is the resultant force on the rope?",
        options: [
          { text: "150 N to the left", correct: true, feedback: "Yes. Opposite directions: subtract, and the resultant points the way of the bigger force." },
          { text: "3450 N", feedback: "That adds forces that act in opposite directions. Subtract them." },
          { text: "Zero, because both teams pull", feedback: "Only if the pulls were equal. 1800 N beats 1650 N by 150 N." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When several forces act along the same straight line, combine them into one **resultant force**: add forces acting the same way, subtract forces acting the opposite way.",
        "A car's engine gives a forward force of 2000 N; air resistance and friction total 2000 N backwards. The resultant force is **zero**. The forces are **balanced**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resultant-force.balanced",
        question: "That car, with balanced forces, is already moving at 25 m/s along a straight road. What happens to its motion?",
        options: [
          { text: "It keeps going at 25 m/s in a straight line", correct: true, feedback: "Yes. With zero resultant force, nothing changes its velocity: same speed, same direction." },
          { text: "It slows down and stops", feedback: "Slowing down needs a resultant force backwards. Here the forces are balanced." },
          { text: "It speeds up, because the engine pushes", feedback: "The engine's push is cancelled by the resistance. Zero resultant: no change in speed." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Newton's first law",
      statement:
        "An object either remains at rest or continues in a straight line at constant speed unless acted on by a resultant force.",
    },
    {
      type: "visual",
      visual: "bus-braking",
      caption: "The bus brakes, but nothing pushes the passenger backwards, so she carries on forwards: her motion doesn't change until a force acts on her.",
    },
    {
      type: "chat",
      messages: [
        "So a resultant force is what **changes** motion. It can change the **speed** (speeding up or slowing down) or the **direction** of motion, or both.",
        "Kick a rolling football from the side: its speed may hardly change, but its direction does. That change in velocity needed a resultant force.",
        "On Earth, things seem to need a push to keep moving only because friction and air resistance act against them. Remove those, as in space, and they keep going.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "resultant-force.train",
        question: "A parcel sits still on the floor of a train moving at a steady 30 m/s in a straight line. What is the resultant force on the parcel?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. Its velocity is constant (30 m/s, straight line), so the resultant force is zero, even though it's moving fast." },
          { text: "A forward force, to keep it moving with the train", feedback: "No force is needed to keep a steady velocity. A force would be needed to change it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A boat's engine pushes forwards with 5200 N. Water drag is 4100 N and wind pushes backwards with 600 N. Find the resultant force and say how the boat's motion changes.",
      steps: [
        "Total backwards force = 4100 + 600 = 4700 N.",
        "Resultant = 5200 − 4700 = 500 N forwards.",
        "A forward resultant force makes the boat speed up (accelerate) in the forward direction.",
      ],
      answer: "500 N forwards: the boat speeds up.",
    },
    {
      type: "explain-it",
      id: "resultant-force.teach",
      prompt: "Teach it: a friend says \"a moving object needs a force to keep it moving\". Use Newton's first law to explain what's wrong, and what a resultant force actually does.",
      modelAnswer:
        "Newton's first law says an object stays at rest, or keeps moving in a straight line at constant speed, unless a resultant force acts on it. So no resultant force is needed to keep something moving at a constant velocity. Objects on Earth slow down because friction and air resistance provide a resultant force against the motion. A resultant force changes the velocity: it can change the speed (speeding up or slowing down) or the direction of motion.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "resultant-force.exam-zero",
          question: "The resultant force on a moving object becomes zero. What happens to the object?",
          options: [
            { text: "It continues at constant velocity", correct: true, feedback: "Yes: Newton's first law." },
            { text: "It stops immediately", feedback: "Stopping needs a resultant force opposite to the motion." },
            { text: "It slows down gradually", feedback: "Slowing down needs a resultant force." },
            { text: "It changes direction", feedback: "Changing direction needs a resultant force." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resultant-force.exam-ways",
          question: "State two ways in which a resultant force can change the velocity of an object. [2]",
          modelAnswer: "It can change the speed of the object (make it speed up or slow down).\nIt can change the direction of motion of the object.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resultant-force.exam-lift",
          question:
            "A lift is pulled up by a cable with a tension of 9500 N. The weight of the lift is 9500 N. The lift is moving upwards. Describe its motion, giving a reason. [2]",
          modelAnswer:
            "The upward and downward forces are equal, so the resultant force is zero.\nSo the lift continues to move upwards at a constant speed (constant velocity).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resultant force", meaning: "The single force that has the same effect as all the forces acting on an object." },
        { term: "Newton's first law", meaning: "An object remains at rest, or continues in a straight line at constant speed, unless acted on by a resultant force." },
      ],
      formulas: [{ tex: "F_{\\text{resultant}} = F_{\\text{forward}} - F_{\\text{backward}}", note: "For forces along one straight line.", units: "N" }],
      points: [
        "Same direction: add. Opposite directions: subtract; the resultant points the way of the larger total.",
        "Zero resultant: at rest stays at rest; moving keeps a constant velocity.",
        "A resultant force changes speed and/or direction.",
      ],
      mistakes: [
        "Don't say a moving object must have a forward resultant force: constant velocity needs none.",
        "Don't forget the direction of the resultant.",
      ],
      examTips: [
        "Explaining motion: first find the resultant force, then say what it does (zero → constant velocity).",
        "\"Balanced\" means the resultant force is zero, not that there are no forces.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resultant-force.p-tug",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sledge is pulled with 30 N to the right while friction acts with 20 N to the left. What is the resultant force?",
      "options": [
        {
          "text": "50 N to the right",
          "feedback": "The forces act in opposite directions, so subtract."
        },
        {
          "text": "10 N to the right",
          "correct": true,
          "feedback": "Yes. Opposite directions: subtract, pointing the way of the larger force."
        },
        {
          "text": "10 N to the left",
          "feedback": "The larger force is to the right."
        },
        {
          "text": "Zero",
          "feedback": "The forces are not equal."
        }
      ]
    },
    {
      "id": "resultant-force.p-def-resultant",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the resultant force on an object.",
      "modelAnswer": "The resultant force is the single force that has the same effect as all the forces acting on the object combined.",
      "form": "definition"
    },
    {
      "id": "resultant-force.p-short-ways",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A footballer kicks a moving ball. State two ways in which the resultant force from the kick can change the ball's velocity.",
      "modelAnswer": "It can change the ball's speed (making it faster or slower).\nIt can change the ball's direction of motion.",
      "form": "short"
    },
    {
      "id": "resultant-force.p-desc-puck",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "An ice hockey puck slides across very smooth ice, where friction is almost zero. Describe its motion after it leaves the stick, and explain it using Newton's first law.",
      "modelAnswer": "The puck keeps moving in a straight line at a nearly constant speed.\nNewton's first law says an object continues at constant speed in a straight line unless a resultant force acts on it.\nWith almost no friction, there is almost no resultant force on the puck, so its motion hardly changes.",
      "form": "descriptive"
    },
    {
      "id": "resultant-force.p-st-car-forces",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A car's engine provides a forward driving force of 2500 N. Air resistance is 900 N and friction from the road is 400 N, both acting backwards.",
      "parts": [
        {
          "kind": "written",
          "id": "resultant-force.p-st-car-forces-1",
          "question": "Calculate the total backward force.",
          "modelAnswer": "Total backward force = 900 + 400 = 1300 N.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Total backward force",
                "value": 1300.0,
                "unit": "N"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "resultant-force.p-st-car-forces-2",
          "question": "Calculate the resultant force on the car and give its direction.",
          "modelAnswer": "Resultant force = 2500 − 1300.\nSo the resultant force is 1200 N forwards.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resultant force",
                "value": 1200.0,
                "unit": "N",
                "ecf": "2500 - p1"
              },
              {
                "label": "Direction",
                "choices": [
                  "Forwards",
                  "Backwards"
                ],
                "correct": 0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "resultant-force.p-st-car-forces-3",
          "question": "Describe what happens to the car's speed.",
          "modelAnswer": "The car speeds up (accelerates forwards).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "resultant-force.p-st-car-forces-4",
          "question": "Later the car moves at a steady speed. State the size of the driving force then, if the backward forces total 1800 N.",
          "modelAnswer": "At a steady speed the resultant force is zero.\nSo the driving force must be 1800 N, equal to the backward forces.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "resultant-force.p-def-newton1",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "State Newton's first law of motion.",
      "modelAnswer": "An object remains at rest, or continues to move in a straight line at constant speed,\nunless it is acted on by a resultant force.",
      "form": "definition"
    },
    {
      "id": "resultant-force.p-short-parachute",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A parachutist falls at a constant speed. State the size of the resultant force on her, and explain how the forces on her compare.",
      "modelAnswer": "The resultant force on her is zero, because her speed is constant.\nSo the upward air resistance is equal in size to her downward weight.",
      "form": "short"
    },
    {
      "id": "resultant-force.p-calc-boat",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A boat's engine gives a forward force of 4000 N. Water resistance is 2600 N and a head wind exerts 900 N backwards. Calculate the resultant force and state what happens to the boat's speed.",
      "modelAnswer": "Total backward force = 2600 + 900 = 3500 N.\nResultant force = 4000 − 3500 = 500 N forwards.\nThe resultant force is forwards, so the boat speeds up.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Resultant force",
            "value": 500.0,
            "unit": "N"
          },
          {
            "label": "What happens to the boat's speed?",
            "choices": [
              "It increases",
              "It stays the same",
              "It decreases"
            ],
            "correct": 0
          }
        ],
        "method": [
          {
            "text": "Total backward force: 2600 + 900 = 3500 N",
            "value": 3500.0
          }
        ]
      }
    },
    {
      "id": "resultant-force.p-short-space",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An astronaut outside the space station lets go of a spanner that was moving at 0.5 m/s. Describe and explain the motion of the spanner afterwards, ignoring gravity.",
      "modelAnswer": "The spanner keeps moving at 0.5 m/s in a straight line.\nThere is no air resistance or friction in space, so there is no resultant force on it.\nBy Newton's first law, without a resultant force its velocity does not change.",
      "form": "short"
    },
    {
      "id": "resultant-force.p-m-res",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A box is pushed with 8.0 N to the right while friction acts with 3.0 N to the left. What is the resultant force?",
      "options": [
        {
          "text": "11 N to the right",
          "feedback": "The forces are opposite: subtract."
        },
        {
          "text": "5.0 N to the right",
          "correct": true,
          "feedback": "Yes. Opposite directions: subtract."
        },
        {
          "text": "Zero",
          "feedback": "The forces aren't equal."
        },
        {
          "text": "5.0 N to the left",
          "feedback": "The bigger force is to the right."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-balanced",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The forward and backward forces on a moving car are equal. What happens to the car?",
      "options": [
        {
          "text": "It continues at a constant speed in a straight line",
          "correct": true,
          "feedback": "Yes: zero resultant force, so no change in velocity."
        },
        {
          "text": "It speeds up",
          "feedback": "Speeding up needs a forward resultant force."
        },
        {
          "text": "It slows down and stops",
          "feedback": "Stopping needs a backward resultant force."
        },
        {
          "text": "It stops at once",
          "feedback": "Balanced forces don't change its motion."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-rest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A book lies on a table with no resultant force on it. What does Newton's first law say will happen?",
      "options": [
        {
          "text": "It starts moving at constant speed",
          "feedback": "It's at rest, so it stays at rest."
        },
        {
          "text": "It slowly slides off",
          "feedback": "That needs a resultant force."
        },
        {
          "text": "It accelerates downwards",
          "feedback": "The table's push balances its weight."
        },
        {
          "text": "It stays at rest",
          "correct": true,
          "feedback": "Yes. Without a resultant force, an object at rest stays at rest."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-lift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A lift moves upwards at a constant speed. How does the tension in the cable compare with the weight of the lift?",
      "options": [
        {
          "text": "It is less than the weight",
          "feedback": "That would slow the lift down."
        },
        {
          "text": "It is zero",
          "feedback": "The cable must hold the lift up."
        },
        {
          "text": "It is equal to the weight",
          "correct": true,
          "feedback": "Yes. Constant velocity means zero resultant force."
        },
        {
          "text": "It is greater than the weight",
          "feedback": "That would make the lift speed up."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-three",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A boat has a 50 N forward force, 20 N of water drag and 10 N of wind against it. What happens to the boat?",
      "options": [
        {
          "text": "It speeds up, with an 80 N resultant force",
          "feedback": "Subtract the backward forces."
        },
        {
          "text": "It speeds up, with a 20 N forward resultant force",
          "correct": true,
          "feedback": "Yes. 50 − 20 − 10 = 20 N forwards."
        },
        {
          "text": "It slows down",
          "feedback": "The forward force is bigger than the backward forces."
        },
        {
          "text": "It moves at constant speed",
          "feedback": "The forces aren't balanced."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-space",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A probe drifts through deep space far from any planet, with its engines off. What happens to its motion?",
      "options": [
        {
          "text": "It speeds up",
          "feedback": "Nothing acts to speed it up."
        },
        {
          "text": "It moves at a constant velocity",
          "correct": true,
          "feedback": "Yes. With no resultant force its velocity doesn't change."
        },
        {
          "text": "It moves in a circle",
          "feedback": "A circle needs a force towards the centre."
        },
        {
          "text": "It slows down and stops",
          "feedback": "Nothing acts to slow it down."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-chute",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Just after a skydiver opens her parachute, what is the resultant force on her?",
      "options": [
        {
          "text": "Equal to her weight",
          "feedback": "Air resistance now opposes and exceeds her weight."
        },
        {
          "text": "Zero, because she has reached terminal velocity",
          "feedback": "The forces are no longer balanced."
        },
        {
          "text": "Upwards, because air resistance is now greater than her weight",
          "correct": true,
          "feedback": "Yes. So she decelerates while still falling."
        },
        {
          "text": "Downwards, because she is still falling",
          "feedback": "The direction of motion doesn't tell you the resultant force."
        }
      ]
    },
    {
      "id": "resultant-force.p-m-moving-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The resultant force on a moving cyclist becomes zero. What happens?",
      "options": [
        {
          "text": "She stops immediately",
          "feedback": "That needs a huge resultant force."
        },
        {
          "text": "Her speed decreases steadily",
          "feedback": "That needs a resultant force."
        },
        {
          "text": "She continues at a constant velocity",
          "correct": true,
          "feedback": "Yes: Newton's first law."
        },
        {
          "text": "She slows to a stop",
          "feedback": "That needs a backward resultant force."
        }
      ]
    },
    {
      "id": "resultant-force.p-d-forces-car",
      "kind": "forces",
      "marks": 3,
      "level": "easy",
      "question": "The car moves along the level road at a constant speed. Draw the four forces acting on it.",
      "scene": {
        "type": "scene",
        "w": 260,
        "h": 200,
        "items": [
          {
            "line": [
              10,
              150,
              250,
              150
            ]
          },
          {
            "poly": [
              [
                70,
                112
              ],
              [
                100,
                92
              ],
              [
                160,
                92
              ],
              [
                190,
                112
              ],
              [
                200,
                112
              ],
              [
                200,
                136
              ],
              [
                60,
                136
              ],
              [
                60,
                112
              ]
            ],
            "closed": true,
            "fill": "soft"
          },
          {
            "circle": [
              90,
              140,
              10
            ],
            "fill": "solid"
          },
          {
            "circle": [
              172,
              140,
              10
            ],
            "fill": "solid"
          },
          {
            "line": [
              210,
              80,
              245,
              80
            ],
            "arrow": true,
            "thin": true
          },
          {
            "text": "motion",
            "at": [
              228,
              74
            ],
            "anchor": "middle"
          }
        ]
      },
      "alt": "A car on a straight, level road, moving to the right.",
      "origin": [
        130,
        116
      ],
      "names": [
        "weight",
        "contact force",
        "driving force",
        "air resistance",
        "thrust"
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
          "name": "driving force",
          "angle": 0
        },
        {
          "name": "air resistance",
          "angle": 180
        }
      ],
      "explanation": "At constant velocity the resultant force is zero: the driving force equals the resistive force (air resistance), and the weight equals the upward contact force from the road.",
      "form": "diagram",
      "sizes": [
        {
          "a": "driving force",
          "b": "air resistance",
          "relation": "equal"
        },
        {
          "a": "weight",
          "b": "contact force",
          "relation": "equal"
        }
      ]
    },
  ],
  // practice-bank:end
};
