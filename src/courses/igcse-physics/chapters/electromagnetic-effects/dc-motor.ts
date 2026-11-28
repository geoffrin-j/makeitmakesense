import type { Topic } from "../../schema";

export const dcMotor: Topic = {
  id: "dc-motor",
  title: "The d.c. motor",
  summary: "Electric toothbrushes, drones and fans all spin because of the motor effect. What makes a coil turn in a magnetic field, how to make it turn harder, and (Extended) the split-ring commutator.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A battery-powered fan spins faster when you put in fresh batteries."],
      question: {
        kind: "mcq",
        id: "dc-motor.fan",
        question: "Why does the fan's motor turn faster?",
        options: [
          { text: "The bigger current makes a bigger turning effect on the coil", correct: true, feedback: "Yes. A bigger current increases the forces on the coil." },
          { text: "New batteries have stronger magnets", feedback: "The magnets are in the motor, not the batteries." },
          { text: "The coil gets more turns", feedback: "The coil is unchanged; the current is bigger." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **current-carrying coil** in a magnetic field can experience a **turning effect**: the current flows one way along one side of the coil and the opposite way along the other side, so the forces on the two sides are in **opposite directions** (one up, one down). Together they make the coil turn.",
        "The turning effect is **increased** by increasing:\n- the **number of turns** on the coil\n- the **current**\n- the **strength of the magnetic field**.",
      ],
    },
    {
      type: "visual",
      visual: "dc-motor",
      caption: "Change the current, the turns and the magnets.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: how a d.c. motor keeps turning.** If the current in the coil always flowed the same way, the coil would turn until it was vertical and then rock back. A **split-ring commutator** fixes this: it is a ring split into two halves, attached to the ends of the coil and turning with it. Two **brushes** (carbon blocks) press against it and connect it to the supply.",
        "Every **half turn**, just as the coil passes the vertical position, the gaps in the commutator pass the brushes and the **current in the coil reverses**. So the force on the side that is now on the left always pushes the same way, and the coil keeps turning in one direction. The coil's momentum carries it past the vertical position, where there is no turning effect.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student builds a motor but joins the coil to two complete slip rings instead of a split ring. The coil turns a little and then just rocks back and forth."],
      question: {
        kind: "mcq",
        id: "dc-motor.slip",
        question: "Why?",
        options: [
          { text: "The current in the coil never reverses, so after half a turn the forces push it back", correct: true, feedback: "Yes. A split-ring commutator reverses the current every half turn." },
          { text: "Slip rings stop the current completely", feedback: "Current flows, but always the same way round the coil." },
          { text: "The magnet is too weak", feedback: "The problem is that the current doesn't reverse." },
          { text: "Motors need a.c.", feedback: "D.c. motors need a commutator, not a.c." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "dc-motor.teach",
      prompt: "Teach it (Extended): explain why the coil of a d.c. motor turns, and why it keeps turning in the same direction.",
      modelAnswer:
        "Current flows in opposite directions along the two sides of the coil, which sit in a magnetic field. So by the motor effect one side is pushed up and the other down, making a turning effect. Every half turn, the split-ring commutator, which turns with the coil, swaps its connections to the brushes, reversing the current in the coil. This means the side of the coil on each side of the motor always has the force in the same direction, so the coil keeps rotating the same way. Its momentum carries it past the vertical position.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "dc-motor.exam-increase",
          question: "Which change would NOT increase the turning effect on a motor coil?",
          options: [
            { text: "Reversing the current", correct: true, feedback: "Yes. That reverses the direction of turning, not its size." },
            { text: "Increasing the current", feedback: "That increases it." },
            { text: "Using a stronger magnet", feedback: "That increases it." },
            { text: "Adding more turns", feedback: "That increases it." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "dc-motor.exam-commutator",
          question: "**Extended:** state the purpose of the split-ring commutator in a d.c. motor. [2]",
          modelAnswer: "It reverses the current in the coil every half turn.\nSo the coil keeps turning in the same direction.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Opposite currents in the two sides of the coil → opposite forces → turning effect.",
        "Bigger turning effect: more turns, more current, stronger field.",
        "Extended: split-ring commutator reverses the current every half turn; brushes connect it to the supply.",
      ],
      mistakes: ["Motors use a split ring; a.c. generators use slip rings."],
      examTips: ["Mention the half turn and the vertical position when explaining the commutator."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dc-motor.p-turns",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which change increases the turning effect on the coil of a motor?",
      "options": [
        {
          "text": "Increasing the current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Using a weaker magnet",
          "feedback": "Weaker magnets give less."
        },
        {
          "text": "Reducing the number of turns",
          "feedback": "Fewer turns give less."
        },
        {
          "text": "Reversing the current",
          "feedback": "That reverses the direction."
        }
      ]
    },
    {
      "id": "dc-motor.p-why-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does a current-carrying coil turn in a magnetic field?",
      "options": [
        {
          "text": "The current heats it",
          "feedback": "It's the motor effect."
        },
        {
          "text": "The forces on its two sides are in opposite directions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both sides are pushed the same way",
          "feedback": "That would move it, not turn it."
        },
        {
          "text": "The coil is attracted to the N pole",
          "feedback": "It's the motor effect on each side."
        }
      ]
    },
    {
      "id": "dc-motor.p-short-turning",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two ways to increase the turning effect on a motor's coil, apart from increasing the current.",
      "modelAnswer": "Increase the number of turns on the coil.\nIncrease the strength of the magnetic field (stronger magnets).",
      "form": "short"
    },
    {
      "id": "dc-motor.p-x-model",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student builds a simple motor. Which change makes it spin faster?",
      "options": [
        {
          "text": "Reversing the battery",
          "feedback": "That reverses the direction."
        },
        {
          "text": "Using a weaker magnet",
          "feedback": "That slows it."
        },
        {
          "text": "Adding more turns of wire to the coil",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Using a smaller current",
          "feedback": "That slows it."
        }
      ],
      "form": "practical"
    },
    {
      "id": "dc-motor.p-st-fan",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A small electric fan uses a d.c. motor.",
      "parts": [
        {
          "kind": "written",
          "id": "dc-motor.p-st-fan-1",
          "question": "State the effect that makes the motor turn.",
          "modelAnswer": "The motor effect (force on a current-carrying conductor in a magnetic field).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "dc-motor.p-st-fan-2",
          "question": "State three ways of making the motor turn faster.",
          "modelAnswer": "Increase the current.\nIncrease the number of turns on the coil.\nUse a stronger magnet.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "dc-motor.p-st-fan-3",
          "question": "How can the fan be made to turn the other way?",
          "options": [
            {
              "text": "Add more turns",
              "feedback": "That makes it faster."
            },
            {
              "text": "Reverse the current",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Increase the current",
              "feedback": "That makes it faster."
            },
            {
              "text": "Use a stronger magnet",
              "feedback": "That makes it faster."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "dc-motor.p-commutator",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what does the split-ring commutator in a d.c. motor do?",
      "options": [
        {
          "text": "Reverses the current in the coil every half turn",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Makes the current alternate in the supply",
          "feedback": "It reverses the current in the coil only."
        },
        {
          "text": "Holds the magnets",
          "feedback": "It reverses the current."
        },
        {
          "text": "Increases the current",
          "feedback": "It reverses it."
        }
      ],
      "extended": true
    },
    {
      "id": "dc-motor.p-brushes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what do the brushes in a d.c. motor do?",
      "options": [
        {
          "text": "Clean the coil",
          "feedback": "They make electrical contact."
        },
        {
          "text": "Reverse the current",
          "feedback": "The commutator does that."
        },
        {
          "text": "Connect the spinning commutator to the supply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hold the magnets",
          "feedback": "They connect to the supply."
        }
      ],
      "extended": true
    },
    {
      "id": "dc-motor.p-short-commutator",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why a d.c. motor needs a split-ring commutator.",
      "modelAnswer": "Without it, the current in the coil would stay the same, so after half a turn the forces would turn it back.\nThe commutator reverses the current every half turn, so the coil keeps turning the same way.",
      "form": "short",
      "extended": true
    },
    {
      "id": "dc-motor.p-st-motor",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a simple d.c. motor has a rectangular coil between two magnets, with a split-ring commutator and brushes.",
      "parts": [
        {
          "kind": "written",
          "id": "dc-motor.p-st-motor-1",
          "question": "Explain why the coil starts to turn when a current flows.",
          "modelAnswer": "The current flows in opposite directions in the two sides of the coil.\nSo the forces on the two sides are in opposite directions, making a turning effect.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "dc-motor.p-st-motor-2",
          "question": "Explain the purpose of the split-ring commutator.",
          "modelAnswer": "It reverses the current in the coil every half turn.\nSo the coil keeps turning in the same direction.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "dc-motor.p-st-motor-3",
          "question": "What do the brushes do?",
          "options": [
            {
              "text": "Hold the coil in place",
              "feedback": "They make electrical contact."
            },
            {
              "text": "Connect the turning commutator to the supply",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Produce the magnetic field",
              "feedback": "The magnets do that."
            },
            {
              "text": "Reverse the current",
              "feedback": "The commutator does that."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "dc-motor.p-vertical",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why doesn't a d.c. motor's coil stop at the vertical position, where the turning effect is zero?",
      "options": [
        {
          "text": "The brushes push it",
          "feedback": "Brushes only make contact."
        },
        {
          "text": "Its momentum carries it past, and then the commutator has reversed the current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It does always stop there",
          "feedback": "Momentum carries it on."
        },
        {
          "text": "The magnets push it past",
          "feedback": "At vertical the turning effect is zero; momentum carries it."
        }
      ],
      "extended": true
    },
    {
      "id": "dc-motor.p-speed-control",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How can the speed of a d.c. motor in a toy car be controlled?",
      "options": [
        {
          "text": "With a variable resistor that changes the current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By reversing the battery",
          "feedback": "That reverses the direction."
        },
        {
          "text": "With a transformer",
          "feedback": "Transformers need a.c."
        },
        {
          "text": "With a fuse",
          "feedback": "A fuse only protects."
        }
      ]
    },
    {
      "id": "dc-motor.p-desc-motor",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe the operation of a d.c. electric motor, including the split-ring commutator and brushes.",
      "modelAnswer": "Current flows in opposite directions along the two sides of a coil in a magnetic field.\nSo the forces on the two sides are opposite (one up, one down), making a turning effect.\nThe brushes connect the supply to a split-ring commutator that turns with the coil.\nEvery half turn the commutator reverses the current in the coil, so the coil keeps turning the same way.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "dc-motor.p-st-motor-design",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** an engineer is designing a d.c. motor for a drone.",
      "parts": [
        {
          "kind": "written",
          "id": "dc-motor.p-st-motor-design-1",
          "question": "State three changes that would increase the turning effect on the coil.",
          "modelAnswer": "More turns on the coil.\nA larger current.\nA stronger magnetic field (stronger magnets).",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "dc-motor.p-st-motor-design-2",
          "question": "Explain what would happen if the split-ring commutator were replaced with two slip rings.",
          "modelAnswer": "The current in the coil would not reverse every half turn.\nSo the coil would turn half a turn and then be pushed back (it would rock/stop instead of spinning).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "dc-motor.p-st-motor-design-3",
          "question": "State how the drone's controller could make the motor spin the other way.",
          "modelAnswer": "Reverse the current (the connections to the supply).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
