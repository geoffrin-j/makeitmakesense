import type { Topic } from "../../schema";

const AR_OPTIONS = [
  "Both A and R are true, and R is the correct explanation of A.",
  "Both A and R are true, but R is not the correct explanation of A.",
  "A is true, but R is false.",
  "A is false, but R is true.",
];

export const inertia: Topic = {
  id: "inertia",
  title: "Inertia and Newton's first law",
  summary: "Why you lurch forward when the bus brakes, even though nothing pushes you.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "You're standing in a bus, not holding the rail.",
        "The driver suddenly hits the brakes.",
      ],
      question: {
        kind: "mcq",
        id: "inertia.bus-brake",
        question: "Which way does your body lurch?",
        options: [
          { text: "Forward", correct: true, feedback: "Yes, everyone knows this one from experience." },
          { text: "Backward", feedback: "Think about the last time it happened. You stumble towards the front of the bus." },
          { text: "It doesn't move", feedback: "If only. Most people stumble towards the front of the bus." },
        ],
      },
      after: [
        "Forward. Now here's the strange part.",
        "**Nothing pushed you forward.** No hand, no wind, no seat. So why did you move?",
      ],
    },
    {
      type: "predict",
      messages: ["Here's an explanation a lot of people give."],
      question: {
        kind: "mcq",
        id: "inertia.brake-force",
        question: "\"The braking force pushed me forward.\" Is that right?",
        options: [
          {
            text: "Yes, that's what happens",
            feedback: "It feels that way, but let's check where the braking force actually acts.",
          },
          { text: "No, something else is going on", correct: true, feedback: "Good instinct. Let's work out what." },
          { text: "Not sure", feedback: "Fair. Let's work it out." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The brakes act on the wheels, so the braking force slows down the **bus**.",
        "But you aren't bolted to the bus. Before the brakes, you were moving forward at the same speed as the bus.",
        "When the bus slowed down, nothing slowed you down at first. Your body just kept doing what it was already doing: moving forward.",
        "So you weren't pushed forward. **The bus slowed down underneath you.**",
      ],
    },
    {
      type: "visual",
      visual: "bus-braking",
      caption: "The bus stops. The passenger keeps going for a moment, until the floor and their legs drag them to a stop too.",
    },
    {
      type: "predict",
      messages: ["Now flip it. The bus is standing still, and it suddenly starts moving."],
      question: {
        kind: "mcq",
        id: "inertia.bus-start",
        question: "Which way do you lurch now?",
        options: [
          {
            text: "Backward",
            correct: true,
            feedback: "Exactly. The bus moves forward, and your body tries to stay where it was.",
          },
          {
            text: "Forward",
            feedback: "Use the same idea as before: your body keeps doing what it was doing. Here it was standing still.",
          },
          { text: "It doesn't move", feedback: "Your feet move with the bus, but the rest of you tries to stay put." },
        ],
      },
      after: [
        "Same idea, other direction. Your feet are dragged along with the floor, but the rest of you tries to stay at rest. So you tip backward.",
      ],
    },
    {
      type: "name-it",
      intro: "Objects are lazy. They keep doing whatever they were already doing. Physics has a name for that.",
      term: "Inertia",
      statement:
        "**Newton's first law:** every body continues in its state of rest, or of uniform motion in a straight line, unless an external force acts on it.",
    },
    {
      type: "trap",
      messages: [
        "Now a harder one. Most people get this wrong the first time.",
        "A ball is rolling across a perfectly smooth floor. No friction, no air.",
      ],
      question: {
        kind: "mcq",
        id: "inertia.frictionless-ball",
        question: "Does the ball need a force to keep it moving?",
        options: [
          {
            text: "Yes, otherwise it will slow down and stop",
            feedback:
              "That's what everyday life teaches us, but in everyday life there's always friction. Take friction away and see what happens.",
          },
          { text: "No, it keeps rolling forever", correct: true, feedback: "Right, and this is the big idea of the whole chapter." },
        ],
      },
      after: [
        "In real life a rolling ball stops, which makes it feel as if motion needs a force to keep going. But it stops **because** of a force: friction. Friction is what changes its motion.",
        "Remove friction and nothing changes its motion, so it keeps going at the same speed, in the same direction.",
        "**Forces change motion. They aren't needed to keep it going.**",
      ],
    },
    {
      type: "predict",
      messages: ["One more thing. Picture two shopping trolleys rolling towards you at the same speed: one empty, one full of rice bags."],
      question: {
        kind: "mcq",
        id: "inertia.trolleys",
        question: "Which is harder to stop?",
        options: [
          { text: "The full one", correct: true, feedback: "Yes. And it was harder to get moving in the first place." },
          { text: "The empty one", feedback: "Try stopping a trolley full of rice bags. It keeps pushing into your hands much longer." },
          { text: "Both the same: same speed", feedback: "Same speed, but the full one has much more mass, and mass is what resists changes in motion." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "It resists changes in its motion more. More mass means more inertia.",
        "That's why physicists say **mass is a measure of inertia**.",
      ],
    },
    {
      type: "explain-it",
      id: "inertia.explain-tree",
      prompt:
        "Explain it to a younger cousin: why does shaking a mango tree branch make ripe mangoes fall?",
      modelAnswer:
        "When the branch is shaken, it suddenly moves. The mango tends to stay where it was because of its inertia. The ripe mango's stalk is weak and can't supply enough force to make the mango move with the branch, so the stalk breaks and the mango falls.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "short-answer",
          kind: "written",
          id: "inertia.exam-luggage",
          question: "Why is luggage on the roof of a bus tied down with a rope? Explain using inertia.",
          modelAnswer: "When the bus starts suddenly, the luggage tends to stay at rest (inertia of rest) and can slide backwards off the roof.\nWhen the bus stops or turns suddenly, the luggage tends to keep moving in its original direction (inertia of motion) and can slide forwards or sideways off.\nTying it makes the rope supply the force needed to change the luggage's motion along with the bus.",
        },
        {
          format: "1-mark",
          kind: "written",
          id: "inertia.exam-carpet",
          question: "Why does beating a carpet with a stick remove dust from it?",
          modelAnswer:
            "The carpet suddenly moves when it is hit, but the dust particles tend to stay at rest due to inertia, so they separate from the carpet and fall off.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "inertia.exam-ar-uniform",
          question:
            "**Assertion (A):** A force is needed to keep a body moving with uniform velocity.\n**Reason (R):** Friction opposes the motion of a body.",
          options: AR_OPTIONS.map((text, i) => ({
            text,
            correct: i === 3,
            feedback:
              i === 3
                ? "Correct. R is true, but A is the exact misconception from the frictionless ball."
                : "Check A against the frictionless ball. Is a force needed to keep it moving?",
          })),
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "inertia.exam-train-ball",
          question:
            "A ball is placed on the floor of a train moving at constant velocity. The train suddenly speeds up. Relative to the train, the ball will:",
          options: [
            { text: "Stay at rest", feedback: "The train changes speed, but nothing acts on the ball at first." },
            {
              text: "Roll towards the back of the train",
              correct: true,
              feedback: "Yes. The ball keeps its old velocity while the train speeds up, so the train moves ahead of it.",
            },
            { text: "Roll towards the front of the train", feedback: "That would happen if the train braked." },
            { text: "Jump upward", feedback: "No vertical force changes here." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Inertia", meaning: "The tendency of a body to resist a change in its state of rest or uniform motion; measured by mass." },
        { term: "Newton's first law", meaning: "A body stays at rest or in uniform motion in a straight line unless an external net force acts on it." },
      ],
      points: [
        "No net force is needed to keep a body moving at constant velocity.",
        "Galileo's inclined planes: with no friction, a ball would roll on forever.",
        "Passengers jerk forward when a bus brakes: their bodies keep moving.",
        "Zero net force ⇔ zero acceleration.",
      ],
      mistakes: [
        "Don't say a force is needed to keep a body moving at constant velocity.",
        "Don't call inertia a force.",
        "Don't say heavier bodies have less inertia: mass measures inertia.",
      ],
      examTips: [
        "Name the 'external' force when explaining everyday examples.",
        "Don't confuse inertia (a property) with a force.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "inertia.p-law-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Newton's first law of motion is also called the",
      "options": [
        {
          "text": "law of inertia",
          "correct": true,
          "feedback": "It says a body keeps its state of rest or uniform motion unless a net force acts."
        },
        {
          "text": "law of momentum",
          "feedback": "The second law is about the rate of change of momentum."
        },
        {
          "text": "law of gravitation",
          "feedback": "Gravitation is a separate law, not one of the three laws of motion."
        },
        {
          "text": "law of action and reaction",
          "feedback": "That is the third law."
        }
      ]
    },
    {
      "id": "inertia.p-bus-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Standing passengers fall backwards when a bus starts suddenly. This is due to",
      "options": [
        {
          "text": "friction from the floor",
          "feedback": "Friction moves the feet; the upper body lags because of inertia."
        },
        {
          "text": "inertia of motion",
          "feedback": "That explains falling forward when a bus stops."
        },
        {
          "text": "Newton's third law",
          "feedback": "No action–reaction pair explains this."
        },
        {
          "text": "inertia of rest",
          "correct": true,
          "feedback": "The upper body tends to stay at rest while the feet move with the bus."
        }
      ]
    },
    {
      "id": "inertia.p-train-drop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A passenger in a train moving with constant velocity drops a ball. As seen by the passenger, the ball",
      "options": [
        {
          "text": "falls backwards",
          "feedback": "It would fall back only if the train were speeding up."
        },
        {
          "text": "moves in a parabola",
          "feedback": "A person on the ground sees a parabola; the passenger sees a straight line."
        },
        {
          "text": "falls straight down",
          "correct": true,
          "feedback": "The ball keeps the train's horizontal velocity, so relative to the passenger it only falls."
        },
        {
          "text": "falls forwards",
          "feedback": "It would land ahead only if the train were slowing down."
        }
      ]
    },
    {
      "id": "inertia.p-first-law-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Newton's first law of motion and define inertia.",
      "modelAnswer": "First law: a body continues in its state of rest or of uniform motion in a straight line unless a net external force acts on it.\nInertia is the property of a body by which it resists any change in its state of rest or uniform motion; mass is its measure."
    },
    {
      "id": "inertia.p-three-kinds",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain inertia of rest, inertia of motion and inertia of direction with one example each.",
      "modelAnswer": "Inertia of rest: a body at rest resists being moved, e.g. dust falls off a carpet when it is beaten.\nInertia of motion: a moving body resists stopping, e.g. a passenger lurches forward when a bus brakes.\nInertia of direction: a moving body resists turning, e.g. passengers lean outwards when a car takes a sharp turn."
    },
    {
      "id": "inertia.p-first-law-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State Newton's first law of motion. (b) What is inertia, and what is its measure? (c) Explain three everyday examples of inertia.",
      "modelAnswer": "(a) A body stays at rest or in uniform motion in a straight line unless a net external force acts on it.\n(b) Inertia is the tendency of a body to resist a change in its state of rest or motion.\nThe mass of a body is the measure of its inertia: more mass means more inertia.\nSeat belts are needed because a passenger's body keeps moving forward when a car stops suddenly.\nBeating a carpet removes dust because the carpet moves but the dust stays at rest, and a long jumper runs up first so that inertia of motion carries them further."
    },
    {
      "id": "inertia.p-ar-bus",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Passengers fall backwards when a bus starts suddenly.\n**Reason (R):** Their bodies tend to stay at rest because of inertia.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Inertia of rest explains it."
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
      "id": "inertia.p-ar-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Mass is a measure of inertia.\n**Reason (R):** The weight of a body is $mg$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Mass measures inertia because more mass needs more force for the same acceleration."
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
      "id": "inertia.p-case-inertia",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Newton's first law says a body stays at rest or keeps moving uniformly in a straight line unless a net force acts on it. This tendency to resist change is called inertia. Seat belts, the jerk we feel when a bus starts or stops, and dust flying off a beaten carpet are all everyday signs of inertia.",
      "parts": [
        {
          "kind": "mcq",
          "id": "inertia.p-case-inertia-1",
          "question": "The property of a body that resists a change in its motion is",
          "options": [
            {
              "text": "inertia",
              "correct": true,
              "feedback": "That's the definition."
            },
            {
              "text": "friction",
              "feedback": "Friction is a force between surfaces."
            },
            {
              "text": "momentum",
              "feedback": "Momentum is mass × velocity."
            },
            {
              "text": "weight",
              "feedback": "Weight is the pull of gravity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inertia.p-case-inertia-2",
          "question": "A passenger lurches forward when a bus brakes suddenly because of",
          "options": [
            {
              "text": "inertia of rest",
              "feedback": "That is for a bus starting."
            },
            {
              "text": "the braking force on the passenger",
              "feedback": "The brakes act on the bus, not the passenger."
            },
            {
              "text": "gravity",
              "feedback": "Gravity acts downwards."
            },
            {
              "text": "inertia of motion",
              "correct": true,
              "feedback": "The body tends to keep moving."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inertia.p-case-inertia-3",
          "question": "The measure of a body's inertia is its",
          "options": [
            {
              "text": "volume",
              "feedback": "A large balloon has little inertia."
            },
            {
              "text": "mass",
              "correct": true,
              "feedback": "More mass, more inertia."
            },
            {
              "text": "weight",
              "feedback": "Weight depends on $g$; inertia doesn't."
            },
            {
              "text": "speed",
              "feedback": "Inertia doesn't depend on speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "inertia.p-case-inertia-4",
          "question": "Which has more inertia?",
          "options": [
            {
              "text": "A car",
              "feedback": "It has less mass than the loaded truck."
            },
            {
              "text": "Both equal",
              "feedback": "Inertia depends on mass."
            },
            {
              "text": "Whichever is faster",
              "feedback": "Inertia depends on mass, not speed."
            },
            {
              "text": "A loaded truck",
              "correct": true,
              "feedback": "It has much more mass."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
