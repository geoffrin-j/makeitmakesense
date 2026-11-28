import type { Topic } from "../../schema";

export const motorEffect: Topic = {
  id: "motor-effect",
  title: "Force on a current-carrying conductor",
  summary: "Switch on a current in a loose wire between the poles of a magnet and the wire jumps. The motor effect, what reverses it, and (Extended) Fleming's left-hand rule and beams of charged particles.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A short loose copper rod rests on two metal rails between the poles of a horseshoe magnet. When a current flows through the rod, it rolls along the rails."],
      question: {
        kind: "mcq",
        id: "motor-effect.rails",
        question: "What happens if the current is reversed?",
        options: [
          { text: "The rod rolls the other way", correct: true, feedback: "Yes. Reversing the current reverses the force." },
          { text: "It rolls the same way, faster", feedback: "The force reverses." },
          { text: "It stops completely", feedback: "There's still a force, the other way." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **current-carrying conductor** in a **magnetic field** feels a **force**: this is the **motor effect**. It happens because the wire's own magnetic field interacts with the magnet's field.",
        "**Experiment:** place a wire (or the rolling rod) between the poles of a strong magnet, at right angles to the field, and connect it to a supply. Switch on: the wire moves. Then:\n- **reverse the current** → the force reverses\n- **reverse the field** (turn the magnet round) → the force reverses\n- reverse **both** → the force is in the original direction.",
        "The force is largest when the wire is at right angles to the field, and zero when the wire is parallel to it.",
      ],
    },
    {
      type: "visual",
      visual: "motor-force",
      caption: "Change the current and the field, and watch the force.",
    },
    {
      type: "name-it",
      term: "Fleming's left-hand rule",
      statement: "Extended: hold the thumb, first finger and second finger of your left hand at right angles. First finger = Field (N to S), seCond finger = Current (conventional, + to −), thuMb = Motion (the force).",
    },
    {
      type: "chat",
      messages: [
        "**Extended: beams of charged particles.** A beam of moving charges is a current, so it also feels a force in a magnetic field and its path curves. For a beam of **positive** particles, the current is in the direction they move. For **electrons** (negative), the conventional current is **opposite** to their motion, so point your second finger the opposite way to the electrons.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** an electron beam travels to the right through a magnetic field that points into the page. A student uses the left-hand rule with the second finger pointing to the right."],
      question: {
        kind: "mcq",
        id: "motor-effect.electrons",
        question: "What should the student have done?",
        options: [
          { text: "Pointed the second finger to the left, because conventional current is opposite to the electrons' motion", correct: true, feedback: "Yes. Then the thumb gives the force on the electrons." },
          { text: "Used the right hand", feedback: "The left-hand rule is right for forces; reverse the current direction for electrons." },
          { text: "Nothing: electrons follow the same rule", feedback: "Electrons are negative: the current is opposite to their motion." },
          { text: "Pointed the first finger to the right", feedback: "The first finger is the field (into the page)." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "motor-effect.teach",
      prompt: "Teach it: describe an experiment to show that a force acts on a current-carrying wire in a magnetic field, and what happens when the current and the field are reversed.",
      modelAnswer:
        "Place a straight wire between the poles of a horseshoe magnet, at right angles to the field, and connect it to a d.c. supply through a switch. When the current is switched on, the wire jumps (or a rod on rails rolls) in one direction, at right angles to both the field and the current. If the current is reversed, the wire moves the opposite way. If the magnet is turned round to reverse the field, it also moves the opposite way. If both are reversed, it moves in the original direction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "motor-effect.exam-both",
          question: "Both the current in a wire and the magnetic field are reversed. What happens to the force on the wire?",
          options: [
            { text: "It is in the same direction as before", correct: true, feedback: "Yes. Two reversals cancel out." },
            { text: "It reverses", feedback: "Each reversal flips it, so two flips cancel." },
            { text: "It becomes zero", feedback: "There's still a force." },
            { text: "It doubles", feedback: "The size is unchanged." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "motor-effect.exam-rule",
          question: "**Extended:** state what each finger represents in Fleming's left-hand rule. [3]",
          modelAnswer: "First finger: the direction of the (magnetic) field.\nSecond finger: the direction of the (conventional) current.\nThumb: the direction of the force (motion).",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Current in a magnetic field → force (motor effect).",
        "Reverse the current or the field → the force reverses; reverse both → same direction.",
        "Biggest force when the wire is at 90° to the field; none when parallel.",
        "Extended: left-hand rule: First finger Field, seCond finger Current, thuMb Motion.",
        "Extended: for electron beams, the current is opposite to their motion.",
      ],
      mistakes: ["Left hand for motors (force), right hand for generators (induced current).", "Conventional current, not electron flow, goes on the second finger."],
      examTips: ["State the result for each reversal separately."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "motor-effect.p-force",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A wire carrying a current is placed between the poles of a magnet. What happens?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "There's a force."
        },
        {
          "text": "It becomes a permanent magnet",
          "feedback": "It feels a force."
        },
        {
          "text": "It feels a force",
          "correct": true,
          "feedback": "Yes. The motor effect."
        },
        {
          "text": "The current stops",
          "feedback": "It feels a force."
        }
      ]
    },
    {
      "id": "motor-effect.p-reverse-i",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The current in a wire in a magnetic field is reversed. What happens to the force on the wire?",
      "options": [
        {
          "text": "It reverses",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same",
          "feedback": "Reversing the current reverses the force."
        },
        {
          "text": "It doubles",
          "feedback": "Its size is unchanged."
        },
        {
          "text": "It becomes zero",
          "feedback": "It reverses."
        }
      ]
    },
    {
      "id": "motor-effect.p-short-reverse",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A current-carrying wire in a magnetic field is pushed upwards. State the effect of (a) reversing the current and (b) reversing both the current and the field.",
      "modelAnswer": "(a) The force is downwards.\n(b) The force is upwards (unchanged).",
      "form": "short"
    },
    {
      "id": "motor-effect.p-desc-experiment",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to show that a force acts on a current-carrying wire in a magnetic field.",
      "modelAnswer": "Place a wire between the poles of a magnet, at right angles to the field, and connect it to a d.c. supply.\nSwitch on: the wire moves (jumps), showing a force.\nReversing the current (or the magnet) makes it move the opposite way.",
      "form": "descriptive"
    },
    {
      "id": "motor-effect.p-d-wire",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a current-carrying wire between two magnetic poles. The wire moves upwards. Which change would make it move downwards?",
      "options": [
        {
          "text": "Increasing the current",
          "feedback": "That makes the force bigger, same direction."
        },
        {
          "text": "Reversing the current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Using a stronger magnet",
          "feedback": "That makes it bigger, same direction."
        },
        {
          "text": "Reversing both the current and the field",
          "feedback": "Two reversals cancel."
        }
      ],
      "figure": {
        "alt": "End-on view of a wire between magnetic poles, N on the left and S on the right, so the field points to the right. The current in the wire is out of the page.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    10,
                    30
                  ],
                  [
                    50,
                    30
                  ],
                  [
                    50,
                    110
                  ],
                  [
                    10,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    190,
                    30
                  ],
                  [
                    230,
                    30
                  ],
                  [
                    230,
                    110
                  ],
                  [
                    190,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "N",
                "at": [
                  30,
                  76
                ],
                "anchor": "middle"
              },
              {
                "text": "S",
                "at": [
                  210,
                  76
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  120.0,
                  70,
                  10
                ]
              },
              {
                "line": [
                  55,
                  45,
                  185,
                  45
                ],
                "arrow": true,
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  55,
                  95,
                  185,
                  95
                ],
                "arrow": true,
                "thin": true,
                "dashed": true
              },
              {
                "circle": [
                  120.0,
                  70,
                  3
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "motor-effect.p-st-rod",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A copper rod rests on two metal rails between the poles of a horseshoe magnet. When a current is switched on, the rod rolls along the rails.",
      "parts": [
        {
          "kind": "written",
          "id": "motor-effect.p-st-rod-1",
          "question": "Explain why the rod moves.",
          "modelAnswer": "A current-carrying conductor in a magnetic field feels a force (motor effect).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "motor-effect.p-st-rod-2",
          "question": "State two changes that would make the rod roll the other way.",
          "modelAnswer": "Reverse the current.\nReverse the magnetic field (turn the magnet over).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "motor-effect.p-st-rod-3",
          "question": "What happens if both the current and the field are reversed?",
          "options": [
            {
              "text": "It rolls the same way as at first",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It rolls twice as fast",
              "feedback": "The size is unchanged."
            },
            {
              "text": "It stops",
              "feedback": "There's still a force."
            },
            {
              "text": "It rolls the other way",
              "feedback": "Two reversals cancel."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "motor-effect.p-lh-rule",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in Fleming's left-hand rule, the thumb shows the direction of…",
      "options": [
        {
          "text": "the field",
          "feedback": "That's the first finger."
        },
        {
          "text": "the current",
          "feedback": "That's the second finger."
        },
        {
          "text": "the induced e.m.f.",
          "feedback": "That's the right-hand rule."
        },
        {
          "text": "the force (motion)",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "motor-effect.p-parallel-wire",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A current-carrying wire lies along the direction of a magnetic field. What force acts on it?",
      "options": [
        {
          "text": "A force along the wire",
          "feedback": "There's no force."
        },
        {
          "text": "No force",
          "correct": true,
          "feedback": "Yes. The force is zero when the wire is parallel to the field."
        },
        {
          "text": "A force that reverses",
          "feedback": "No force."
        },
        {
          "text": "A maximum force",
          "feedback": "That's at right angles."
        }
      ]
    },
    {
      "id": "motor-effect.p-beam",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a beam of electrons passes through a magnetic field at right angles to it. What happens?",
      "options": [
        {
          "text": "It passes straight through",
          "feedback": "It feels a force."
        },
        {
          "text": "The beam is deflected (it curves)",
          "correct": true,
          "feedback": "Yes. Moving charges feel a force."
        },
        {
          "text": "It speeds up in a straight line",
          "feedback": "The force is sideways."
        },
        {
          "text": "It stops",
          "feedback": "It curves."
        }
      ],
      "extended": true
    },
    {
      "id": "motor-effect.p-def-motor-effect",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by the motor effect.",
      "modelAnswer": "A current-carrying conductor in a magnetic field experiences a force.",
      "form": "definition"
    },
    {
      "id": "motor-effect.p-desc-fleming",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe how Fleming's left-hand rule is used to find the direction of the force on a current-carrying wire.",
      "modelAnswer": "Hold the thumb, first finger and second finger of the left hand at right angles to each other.\nPoint the first finger along the field (N to S) and the second finger along the conventional current.\nThe thumb then points in the direction of the force (motion).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "motor-effect.p-x-safety",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a motor-effect experiment a large current flows through a thin wire. What is the main safety risk?",
      "options": [
        {
          "text": "There is no risk",
          "feedback": "The wire heats up."
        },
        {
          "text": "The wire becomes magnetic forever",
          "feedback": "The danger is heating."
        },
        {
          "text": "The wire gets very hot",
          "correct": true,
          "feedback": "Yes. Use a low voltage and don't touch it."
        },
        {
          "text": "The magnet becomes radioactive",
          "feedback": "Magnets aren't radioactive."
        }
      ],
      "form": "practical"
    },
    {
      "id": "motor-effect.p-d-force-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows a wire carrying current into the page between N (left) and S (right). Which way is the force on the wire?",
      "options": [
        {
          "text": "Upwards",
          "feedback": "That's for current out of the page."
        },
        {
          "text": "Downwards",
          "correct": true,
          "feedback": "Yes. Field right, current into the page: left-hand rule gives down."
        },
        {
          "text": "To the left",
          "feedback": "The force is at 90° to the field."
        },
        {
          "text": "To the right",
          "feedback": "The force is at 90° to the field."
        }
      ],
      "figure": {
        "alt": "End-on view of a wire between magnetic poles, N on the left and S on the right. The current in the wire is into the page.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    10,
                    30
                  ],
                  [
                    50,
                    30
                  ],
                  [
                    50,
                    110
                  ],
                  [
                    10,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    190,
                    30
                  ],
                  [
                    230,
                    30
                  ],
                  [
                    230,
                    110
                  ],
                  [
                    190,
                    110
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "N",
                "at": [
                  30,
                  76
                ],
                "anchor": "middle"
              },
              {
                "text": "S",
                "at": [
                  210,
                  76
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  120.0,
                  70,
                  10
                ]
              },
              {
                "line": [
                  55,
                  45,
                  185,
                  45
                ],
                "arrow": true,
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  55,
                  95,
                  185,
                  95
                ],
                "arrow": true,
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  114.0,
                  64,
                  126.0,
                  76
                ]
              },
              {
                "line": [
                  114.0,
                  76,
                  126.0,
                  64
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "motor-effect.p-beam-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a beam of electrons travels to the right through a magnetic field directed into the page. Which way is the beam deflected?",
      "options": [
        {
          "text": "Downwards",
          "correct": true,
          "feedback": "Yes. Conventional current is to the left; left-hand rule gives a force down."
        },
        {
          "text": "It isn't deflected",
          "feedback": "Moving charges in a field feel a force."
        },
        {
          "text": "Upwards",
          "feedback": "That's for positive charges moving right."
        },
        {
          "text": "Into the page",
          "feedback": "The force is at 90° to the field."
        }
      ],
      "extended": true
    },
    {
      "id": "motor-effect.p-force-factors",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which change does NOT increase the force on a current-carrying wire in a magnetic field?",
      "options": [
        {
          "text": "Turning the wire to lie along the field lines",
          "correct": true,
          "feedback": "Yes. That makes the force zero."
        },
        {
          "text": "Increasing the current",
          "feedback": "That increases it."
        },
        {
          "text": "Increasing the length of wire in the field",
          "feedback": "That increases it."
        },
        {
          "text": "Using a stronger magnet",
          "feedback": "That increases it."
        }
      ]
    },
    {
      "id": "motor-effect.p-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a beam of positive ions travels upwards through a field pointing to the right. Which way is the force?",
      "options": [
        {
          "text": "Downwards",
          "feedback": "The force is at 90° to the motion."
        },
        {
          "text": "To the left",
          "feedback": "The force is at 90° to the field."
        },
        {
          "text": "Into the page",
          "correct": true,
          "feedback": "Yes. Current up (second finger), field right (first finger): the thumb points into the page."
        },
        {
          "text": "Out of the page",
          "feedback": "Check the left-hand rule again: the thumb points into the page."
        }
      ],
      "extended": true
    },
    {
      "id": "motor-effect.p-def-lh",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in Fleming's left-hand rule, state what the first finger represents.",
      "modelAnswer": "The direction of the magnetic field (N to S).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "motor-effect.p-short-beam",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why a beam of electrons is deflected by a magnetic field, and how to find the direction of deflection.",
      "modelAnswer": "Moving electrons are a current, so they feel a force in a magnetic field (motor effect).\nUse the left-hand rule with the second finger pointing opposite to the electrons' motion (conventional current).",
      "form": "short",
      "extended": true
    },
    {
      "id": "motor-effect.p-st-beam",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "**Extended:** in a cathode-ray tube, a beam of electrons travels from left to right. A magnetic field is applied into the page.",
      "parts": [
        {
          "kind": "written",
          "id": "motor-effect.p-st-beam-1",
          "question": "State the direction of the conventional current represented by the beam.",
          "modelAnswer": "From right to left (opposite to the electrons).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "motor-effect.p-st-beam-2",
          "question": "Use the left-hand rule to find the direction of the force on the beam.",
          "modelAnswer": "Downwards (towards the bottom of the screen).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "motor-effect.p-st-beam-3",
          "question": "State the effect of reversing the field.",
          "modelAnswer": "The beam is deflected upwards instead.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "motor-effect.p-st-beam-4",
          "question": "What happens to the force if the field is made parallel to the beam?",
          "options": [
            {
              "text": "It stays the same",
              "feedback": "It becomes zero."
            },
            {
              "text": "It reverses",
              "feedback": "It becomes zero."
            },
            {
              "text": "It becomes zero",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It doubles",
              "feedback": "Parallel means no force."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
