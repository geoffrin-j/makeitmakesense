import type { Topic } from "../../schema";

export const workDone: Topic = {
  id: "work-done",
  title: "Work done",
  summary: "Holding a heavy bag still makes your arms ache, but in physics you've done no work on it. Work needs a force to move something.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You hold a 10 kg suitcase perfectly still at waist height for two minutes."],
      question: {
        kind: "mcq",
        id: "work-done.hold",
        question: "How much mechanical work do you do on the suitcase?",
        options: [
          { text: "None", correct: true, feedback: "Yes. The suitcase doesn't move, so no energy is transferred to it. (Your muscles do get warm: that's work inside your body.)" },
          { text: "A lot, because it's heavy", feedback: "Work is done on an object only when a force moves it. No movement, no work on the suitcase." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In physics, **work is done** when a force moves an object in the direction of the force. The work done equals the **energy transferred**.",
        "Push a crate 5 m across the floor with 200 N: you transfer 200 × 5 = 1000 J of energy. Work done = force × distance moved in the direction of the force.",
        "Electrical work is done when a current transfers energy, for example in a motor or a heater. Again, work done = energy transferred.",
      ],
    },
    {
      type: "name-it",
      term: "Work done",
      statement: "Mechanical or electrical work done is equal to the energy transferred. For a force moving an object:",
      formula: "W = Fd = \\Delta E \\qquad \\text{unit: joule (J) = N m}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "work-done.lift",
        question: "A weightlifter lifts a 900 N barbell from the floor to 2.0 m above it at a steady speed. How much work does she do on the barbell?",
        options: [
          { text: "1800 J", correct: true, feedback: "Yes. W = Fd = 900 × 2.0 = 1800 J, all going to the barbell's GPE store." },
          { text: "450 J", feedback: "That divides. Work = force × distance." },
          { text: "900 J", feedback: "That's the force. Multiply by the 2.0 m it moved." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One joule is the work done when a force of 1 N moves an object 1 m in the direction of the force.",
        "When you push against friction at a steady speed, the work you do ends up heating the surfaces. When you lift at steady speed, it goes to the gravitational potential store. Work done is always the energy transferred.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "work-done.orbit",
        question: "A satellite moves in a circular orbit. Gravity pulls it towards the centre, at right angles to its motion. How much work does gravity do on it each orbit?",
        options: [
          { text: "None: it never moves in the direction of the force", correct: true, feedback: "Yes. The force is always perpendicular to the motion, so no energy is transferred and its speed stays constant." },
          { text: "A lot, because gravity is a large force", feedback: "Work needs movement in the direction of the force. The satellite moves sideways to the pull." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A shopper pushes a trolley 45 m along an aisle with a steady force of 30 N. The trolley moves at a constant speed. Find the work done and say where the energy goes.",
      steps: [
        "$W = Fd = 30 \\times 45$ $= 1350$ J.",
        "Constant speed, so no gain in kinetic energy.",
        "The 1350 J is transferred, by work done against friction, to the internal (thermal) stores of the wheels, floor and air.",
      ],
      answer: "1350 J (1.35 kJ), ending up as heating because of friction.",
    },
    {
      type: "explain-it",
      id: "work-done.teach",
      prompt: "Teach it: explain what \"work done\" means in physics, how to calculate it, and give an example where a large force does no work.",
      modelAnswer:
        "Work is done when a force moves an object in the direction of the force, and the work done equals the energy transferred. It is calculated from W = F × d, where d is the distance moved in the direction of the force; the unit is the joule (1 J = 1 N m). Electrical work done is also energy transferred. A large force does no work if the object doesn't move, for example holding a heavy bag still, or if the force is at right angles to the motion, such as gravity on a satellite in a circular orbit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "work-done.exam-joule",
          question: "Which is equal to 1 joule?",
          options: [
            { text: "1 N m", correct: true, feedback: "Yes. 1 N moving through 1 m." },
            { text: "1 N/m", feedback: "That's a unit of spring constant." },
            { text: "1 N s", feedback: "That's a unit of impulse." },
            { text: "1 W s⁻¹", feedback: "1 J = 1 W × 1 s, not divided by s." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "work-done.exam-relation",
          question: "State the relationship between work done and energy transferred. [1]",
          modelAnswer: "The work done is equal to the energy transferred.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "work-done.exam-tow",
          question:
            "A tow truck pulls a broken-down car 1.2 km with an average horizontal force of 800 N. Calculate the work done. [2]",
          modelAnswer: "W = Fd = 800 × 1200.\nW = 960 000 J = 9.6 × 10⁵ J.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Work done", meaning: "The energy transferred when a force moves an object in the direction of the force (or by an electrical current)." },
        { term: "Joule", meaning: "The work done when a force of 1 N moves an object 1 m in the direction of the force." },
      ],
      formulas: [{ tex: "W = Fd = \\Delta E", note: "d is the distance moved in the direction of the force.", units: "J" }],
      points: [
        "Work done = energy transferred (mechanical or electrical).",
        "No movement, or movement at right angles to the force: no work done by that force.",
        "Work against friction ends up as heating.",
      ],
      mistakes: [
        "Don't use a distance in km or cm: convert to m.",
        "Don't confuse work (J) with power (W) or force (N).",
      ],
      examTips: [
        "Quote W = Fd and show the substitution.",
        "Say where the transferred energy goes: GPE store, KE store or heating.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "work-done.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A shopper pushes a trolley 4.0 m with a force of 50 N. How much work does she do?",
      "options": [
        {
          "text": "200 W",
          "feedback": "Work is measured in joules; watts are for power."
        },
        {
          "text": "54 J",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "12.5 J",
          "feedback": "That divides. Work = force × distance."
        },
        {
          "text": "200 J",
          "correct": true,
          "feedback": "Yes. W = Fd = 50 × 4.0."
        }
      ]
    },
    {
      "id": "work-done.p-def-work",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the relationship between the work done by a force and the energy transferred.",
      "modelAnswer": "The work done is equal to the energy transferred.",
      "form": "definition"
    },
    {
      "id": "work-done.p-calc-push-car",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Two people push a broken-down car 20 m along a road with a total force of 300 N. Calculate the work they do.",
      "modelAnswer": "W = Fd = 300 × 20.\nSo the work done pushing the car is 6000 J.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Work done",
            "value": 6000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses W = Fd: 300 × 20",
            "eq": "work",
            "sub": "300*20"
          }
        ]
      }
    },
    {
      "id": "work-done.p-prac-drag-box",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to measure the work done in dragging a box 3 m across a floor at a steady speed.",
      "modelAnswer": "Pull the box with a newton meter held horizontally at a steady speed, and read the force.\nMeasure the 3 m distance with a tape measure, and calculate work done = force × distance.",
      "form": "practical"
    },
    {
      "id": "work-done.p-def-joule",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "State the equation for mechanical work done, and use it to explain what one joule is.",
      "modelAnswer": "Work done = force × distance moved in the direction of the force (W = Fd).\nOne joule is the work done when a force of 1 N moves an object 1 m in the direction of the force (1 J = 1 N m).",
      "form": "definition"
    },
    {
      "id": "work-done.p-m-work",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 20 N force pushes a box 3.0 m along the floor. How much work is done?",
      "options": [
        {
          "text": "60 W",
          "feedback": "Work is in joules."
        },
        {
          "text": "23 J",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "6.7 J",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "60 J",
          "correct": true,
          "feedback": "Yes. W = Fd."
        }
      ]
    },
    {
      "id": "work-done.p-m-hold",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A girl holds a heavy box still above the ground. How much work does she do on the box?",
      "options": [
        {
          "text": "None",
          "correct": true,
          "feedback": "Yes. The box doesn't move, so no energy is transferred to it."
        },
        {
          "text": "Its weight × its height",
          "feedback": "That's its GPE, which isn't changing."
        },
        {
          "text": "A lot, because the box is heavy",
          "feedback": "Work needs movement in the direction of the force."
        },
        {
          "text": "It depends on how long she holds it",
          "feedback": "With no movement, no work is done on the box."
        }
      ]
    },
    {
      "id": "work-done.p-m-shelf",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 50 N box is lifted onto a shelf 1.2 m high at a steady speed. How much work is done on it?",
      "options": [
        {
          "text": "42 J",
          "feedback": "That's 50 ÷ 1.2."
        },
        {
          "text": "60 J",
          "correct": true,
          "feedback": "Yes. W = Fd = 50 × 1.2."
        },
        {
          "text": "600 J",
          "feedback": "Check the decimal: 50 × 1.2 = 60."
        },
        {
          "text": "51.2 J",
          "feedback": "Multiply, don't add."
        }
      ]
    },
    {
      "id": "work-done.p-m-brakes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A moving bicycle brakes to a stop. The work done by the brakes is equal to",
      "options": [
        {
          "text": "its gain in gravitational potential energy",
          "feedback": "On a level road its height doesn't change."
        },
        {
          "text": "zero, because the bicycle stops",
          "feedback": "The brakes transfer the kinetic energy."
        },
        {
          "text": "the kinetic energy the bicycle loses",
          "correct": true,
          "feedback": "Yes. Work done = energy transferred, here mostly to heating the brakes."
        },
        {
          "text": "the bicycle's weight",
          "feedback": "Work is energy, not a force."
        }
      ]
    },
    {
      "id": "work-done.p-m-km",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A horse pulls a cart 2.0 km with a steady force of 500 N. How much work is done?",
      "options": [
        {
          "text": "1.0 MJ",
          "correct": true,
          "feedback": "Yes. 500 × 2000 m = 1 000 000 J."
        },
        {
          "text": "1.0 kJ",
          "feedback": "500 × 2000 is a million joules."
        },
        {
          "text": "250 J",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "1000 J",
          "feedback": "Convert 2.0 km to 2000 m."
        }
      ]
    },
  ],
  // practice-bank:end
};
