import type { Topic } from "../../schema";

export const currentMagneticEffect: Topic = {
  id: "current-magnetic-effect",
  title: "Magnetic effect of a current",
  summary: "A compass needle twitches when a current is switched on in a nearby wire. The fields round straight wires and solenoids, how to plot them, and their use in relays and loudspeakers.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A compass sits next to a long straight wire. When a large current is switched on in the wire, the compass needle swings round."],
      question: {
        kind: "mcq",
        id: "current-magnetic-effect.compass",
        question: "What does this show?",
        options: [
          { text: "A current produces a magnetic field around the wire", correct: true, feedback: "Yes. Every current has a magnetic field." },
          { text: "The wire has become a permanent magnet", feedback: "Switch off the current and the field disappears." },
          { text: "The compass is attracted to copper", feedback: "Copper isn't magnetic; the field comes from the current." },
        ],
      },
    },
    {
      type: "visual",
      visual: "current-field",
      caption: "Compare a straight wire and a solenoid, and reverse the current.",
    },
    {
      type: "chat",
      messages: [
        "**Straight wire:** the field lines are **concentric circles** centred on the wire, in a plane at right angles to it. The direction is given by the **right-hand grip rule**: grip the wire with your right thumb along the current; your fingers curl the way the field goes.",
        "**Solenoid** (a long coil): the field **inside** is strong and almost uniform (parallel lines along the axis); **outside**, it is like the field of a **bar magnet**, with a N pole at one end and a S pole at the other. Grip the coil with your right fingers along the current: your thumb points to the N end.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Experiment to show the field pattern:** pass a vertical wire through a horizontal card. Sprinkle iron filings on the card, switch on a large current and tap the card: the filings form circles. Place plotting compasses on the card to find the **direction**. For a solenoid, thread the coil through the card (or lay it under a sheet) and do the same.",
        "**Extended:** the field is **strongest close to the wire** and gets weaker further away (the circles get further apart). For a solenoid, the field is strongest inside. **Increasing the current** makes the field stronger; **reversing the current** reverses the direction of the field (and swaps a solenoid's poles).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Uses:**\n- **Relay**: a current in a coil magnetises a soft-iron core, which attracts an iron armature and closes a switch in a second circuit. A small current (from a sensor or a car's ignition key) can safely switch on a large current (a starter motor, a street lamp).\n- **Loudspeaker**: an alternating current in a coil attached to a paper cone sits in the field of a permanent magnet. The coil is pushed back and forth as the current changes, so the cone vibrates and makes sound waves.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "current-magnetic-effect.reverse",
        question: "The current in a solenoid is reversed. What happens to the field?",
        options: [
          { text: "Its pattern stays the same but its direction reverses: the N and S ends swap", correct: true, feedback: "Yes." },
          { text: "It disappears", feedback: "It's still there; it points the other way." },
          { text: "It becomes stronger", feedback: "Only a bigger current makes it stronger." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "current-magnetic-effect.teach",
      prompt: "Teach it: explain how a relay lets a small current switch on a large current.",
      modelAnswer:
        "A relay has a coil wound on a soft-iron core in the first (small-current) circuit. When a small current flows in the coil, the core becomes an electromagnet and attracts an iron armature. The armature pivots and pushes two contacts together, closing a switch in a second circuit, so a large current flows there. When the small current stops, the core loses its magnetism and a spring opens the contacts again.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "current-magnetic-effect.exam-shape",
          question: "What is the shape of the magnetic field lines around a long straight current-carrying wire?",
          options: [
            { text: "Concentric circles around the wire", correct: true, feedback: "Yes." },
            { text: "Straight lines parallel to the wire", feedback: "They loop round the wire." },
            { text: "Straight lines out from the wire", feedback: "They're circles." },
            { text: "Like a bar magnet's field", feedback: "That's a solenoid." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "current-magnetic-effect.exam-solenoid",
          question: "**Extended:** describe how the strength of the magnetic field of a solenoid can be increased, and how its direction can be reversed. [2]",
          modelAnswer: "Increase the current (or the number of turns, or add an iron core).\nReverse the direction of the current.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Straight wire: concentric circles; right-hand grip rule gives the direction.",
        "Solenoid: uniform field inside; outside like a bar magnet.",
        "Plot with iron filings (pattern) and plotting compasses (direction).",
        "Extended: field strongest near the wire / inside the solenoid; bigger current → stronger; reversed current → reversed field.",
        "Relay: small current switches large current. Loudspeaker: a.c. in a coil in a magnet's field makes the cone vibrate.",
      ],
      mistakes: ["Field lines round a wire are circles, not straight lines.", "Reversing the current reverses the field direction, not its shape."],
      examTips: ["Draw the circles getting further apart as you go out from the wire."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "current-magnetic-effect.p-wire-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What shape are the magnetic field lines around a long straight wire carrying a current?",
      "options": [
        {
          "text": "Like a bar magnet's",
          "feedback": "That's a solenoid."
        },
        {
          "text": "Straight lines along the wire",
          "feedback": "They loop round it."
        },
        {
          "text": "Circles around the wire",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Straight lines out from the wire",
          "feedback": "They're circles."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-solenoid-like",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The field outside a solenoid is like the field of a…",
      "options": [
        {
          "text": "bar magnet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "horseshoe only",
          "feedback": "It's like a bar magnet."
        },
        {
          "text": "point charge",
          "feedback": "That's electric."
        },
        {
          "text": "straight wire",
          "feedback": "That's circles."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-relay-use",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which device uses the magnetic effect of a current to switch a large current with a small one?",
      "options": [
        {
          "text": "A transformer",
          "feedback": "A transformer changes voltages."
        },
        {
          "text": "A relay",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A thermistor",
          "feedback": "A thermistor senses temperature."
        },
        {
          "text": "A fuse",
          "feedback": "A fuse melts."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-speaker",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a loudspeaker, what makes the cone vibrate?",
      "options": [
        {
          "text": "A changing current in a coil in a magnet's field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Air pushing on the cone",
          "feedback": "The coil pushes the cone."
        },
        {
          "text": "Light from the amplifier",
          "feedback": "It's the motor effect."
        },
        {
          "text": "A steady current in the cone",
          "feedback": "It needs a changing current."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-def-solenoid",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what a solenoid is.",
      "modelAnswer": "A long coil of wire (which produces a magnetic field like a bar magnet's when a current flows).",
      "form": "definition"
    },
    {
      "id": "current-magnetic-effect.p-desc-relay",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a relay uses the magnetic effect of a current.",
      "modelAnswer": "A small current in the relay's coil magnetises its soft-iron core.\nThe core attracts an iron armature, which closes a switch.\nThis switches on a second circuit carrying a large current.",
      "form": "descriptive"
    },
    {
      "id": "current-magnetic-effect.p-x-filings",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How can the shape of the magnetic field around a straight wire be shown?",
      "options": [
        {
          "text": "Put the wire in water",
          "feedback": "Use filings or compasses."
        },
        {
          "text": "Use a voltmeter",
          "feedback": "Use filings or compasses."
        },
        {
          "text": "Wrap the wire round a nail",
          "feedback": "That makes an electromagnet."
        },
        {
          "text": "Pass the wire vertically through a card, sprinkle iron filings on the card and tap it while a current flows",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "current-magnetic-effect.p-prac-compass",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to find the direction of the magnetic field around a current-carrying wire.",
      "modelAnswer": "Place small plotting compasses on a card around the wire (passing vertically through it).\nSwitch on the current; each compass needle's N end shows the field direction at that point.",
      "form": "practical"
    },
    {
      "id": "current-magnetic-effect.p-d-solenoid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a solenoid with points X and Y. Where is the magnetic field stronger?",
      "options": [
        {
          "text": "At Y, outside",
          "feedback": "The field is strongest inside."
        },
        {
          "text": "The same at both",
          "feedback": "Inside is stronger."
        },
        {
          "text": "There is no field at X",
          "feedback": "There's a strong field inside."
        },
        {
          "text": "At X, inside the solenoid",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "A solenoid (a long coil) drawn side-on, with current entering at the left end. Points X (inside, at the centre) and Y (outside, beside the middle of the coil) are marked.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 120,
            "items": [
              {
                "poly": [
                  [
                    60,
                    30
                  ],
                  [
                    68,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    76,
                    30
                  ],
                  [
                    84,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    92,
                    30
                  ],
                  [
                    100,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    108,
                    30
                  ],
                  [
                    116,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    124,
                    30
                  ],
                  [
                    132,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    140,
                    30
                  ],
                  [
                    148,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    156,
                    30
                  ],
                  [
                    164,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    172,
                    30
                  ],
                  [
                    180,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    188,
                    30
                  ],
                  [
                    196,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    204,
                    30
                  ],
                  [
                    212,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  40,
                  30,
                  220,
                  30
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  40,
                  90,
                  220,
                  90
                ],
                "thin": true,
                "dashed": true
              },
              {
                "circle": [
                  130,
                  60,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "X",
                "at": [
                  138,
                  56
                ]
              },
              {
                "circle": [
                  130,
                  110,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "Y",
                "at": [
                  138,
                  114
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "current-magnetic-effect.p-grip",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A current flows upwards in a vertical wire. Seen from above, which way do the field lines go?",
      "options": [
        {
          "text": "Straight up",
          "feedback": "The lines circle the wire."
        },
        {
          "text": "Clockwise",
          "feedback": "That's for current flowing down."
        },
        {
          "text": "Anticlockwise",
          "correct": true,
          "feedback": "Yes. Right-hand grip: thumb up, fingers anticlockwise from above."
        },
        {
          "text": "Out from the wire",
          "feedback": "They're circles."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-strength-wire",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how does the magnetic field around a straight wire change as you move away from the wire?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "It weakens."
        },
        {
          "text": "It gets weaker",
          "correct": true,
          "feedback": "Yes. The circles get further apart."
        },
        {
          "text": "It gets stronger",
          "feedback": "It weakens with distance."
        },
        {
          "text": "It reverses",
          "feedback": "Only its strength changes."
        }
      ],
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-reverse-solenoid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the current in a solenoid is reversed. What happens to its field?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "It reverses."
        },
        {
          "text": "Its direction reverses: the N and S ends swap",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It disappears",
          "feedback": "It reverses."
        },
        {
          "text": "It gets stronger",
          "feedback": "Only bigger current does that."
        }
      ],
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-bigger-i",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the current in a straight wire is doubled. What happens to the magnetic field around it?",
      "options": [
        {
          "text": "It becomes stronger (in the same direction)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It reverses",
          "feedback": "That needs the current reversed."
        },
        {
          "text": "It becomes weaker",
          "feedback": "Bigger current, stronger field."
        },
        {
          "text": "It stays the same",
          "feedback": "It's stronger."
        }
      ],
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-short-wire-field",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe the magnetic field around a long straight wire carrying a current.",
      "modelAnswer": "Concentric circles centred on the wire (in planes at right angles to it).\nThe direction is given by the right-hand grip rule (reverses if the current reverses).",
      "form": "short"
    },
    {
      "id": "current-magnetic-effect.p-desc-plot",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe an experiment to show the pattern and direction of the magnetic field of a solenoid.",
      "modelAnswer": "Place the solenoid through (or under) a sheet of card and pass a current through it.\nSprinkle iron filings on the card and tap: they show the pattern (like a bar magnet's, parallel lines inside).\nPlace plotting compasses around it to find the direction (from the N end to the S end outside).",
      "form": "descriptive"
    },
    {
      "id": "current-magnetic-effect.p-d-compasses",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows compasses round a wire with current flowing up out of the card. Which way does the compass at Q (east of the wire) point?",
      "options": [
        {
          "text": "West, towards the wire",
          "feedback": "Field lines are circles round the wire."
        },
        {
          "text": "North (towards the top of the page)",
          "correct": true,
          "feedback": "Yes. Anticlockwise field from above: at the east side it points north."
        },
        {
          "text": "South",
          "feedback": "That's for current flowing down."
        },
        {
          "text": "East, away from the wire",
          "feedback": "Field lines are circles, not radial."
        }
      ],
      "figure": {
        "alt": "A vertical wire passes through a horizontal card, seen from above. The current flows up out of the card. Plotting compasses are placed at four points round the wire: north, east, south and west of it.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 160,
            "items": [
              {
                "circle": [
                  100,
                  80,
                  10
                ]
              },
              {
                "circle": [
                  100,
                  80,
                  3
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  100,
                  30,
                  9
                ]
              },
              {
                "circle": [
                  150,
                  80,
                  9
                ]
              },
              {
                "circle": [
                  100,
                  130,
                  9
                ]
              },
              {
                "circle": [
                  50,
                  80,
                  9
                ]
              },
              {
                "text": "P",
                "at": [
                  100,
                  14
                ],
                "anchor": "middle"
              },
              {
                "text": "Q",
                "at": [
                  172,
                  84
                ],
                "anchor": "middle"
              },
              {
                "text": "R",
                "at": [
                  100,
                  156
                ],
                "anchor": "middle"
              },
              {
                "text": "S",
                "at": [
                  28,
                  84
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "current-magnetic-effect.p-st-solenoid",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** a solenoid is connected to a d.c. supply.",
      "parts": [
        {
          "kind": "written",
          "id": "current-magnetic-effect.p-st-solenoid-1",
          "question": "Describe the magnetic field inside the solenoid.",
          "modelAnswer": "Strong and almost uniform: parallel field lines along its axis.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "current-magnetic-effect.p-st-solenoid-2",
          "question": "State two ways of making the field stronger.",
          "modelAnswer": "Increase the current.\nIncrease the number of turns (or add a soft-iron core).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "current-magnetic-effect.p-st-solenoid-3",
          "question": "State the effect on the field of reversing the current.",
          "modelAnswer": "The direction reverses (the N and S poles swap).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-strongest-solenoid",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** where is the magnetic field of a solenoid strongest?",
      "options": [
        {
          "text": "Inside the solenoid",
          "correct": true,
          "feedback": "Yes. The lines are closest together there."
        },
        {
          "text": "Far outside",
          "feedback": "It's weak outside."
        },
        {
          "text": "It's the same everywhere",
          "feedback": "It's strongest inside."
        },
        {
          "text": "At its middle, outside",
          "feedback": "Inside is strongest."
        }
      ],
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-two-wires",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A wire carries current into the page. A compass is placed directly below the wire. Which way does it point?",
      "options": [
        {
          "text": "To the right",
          "feedback": "Clockwise circles point left below the wire."
        },
        {
          "text": "Up, towards the wire",
          "feedback": "Field lines are circles, not radial."
        },
        {
          "text": "To the left",
          "correct": true,
          "feedback": "Yes. Into the page gives a clockwise field; below the wire, clockwise means pointing left."
        },
        {
          "text": "Down, away from the wire",
          "feedback": "They are circles round the wire."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-speaker-ac",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why must the current in a loudspeaker coil be alternating (changing)?",
      "options": [
        {
          "text": "So it doesn't overheat",
          "feedback": "It's so the cone vibrates."
        },
        {
          "text": "Because d.c. can't flow in coils",
          "feedback": "D.c. would push the cone one way only."
        },
        {
          "text": "To make the magnet stronger",
          "feedback": "The changing force makes the vibration."
        },
        {
          "text": "So the force on the coil keeps changing direction, making the cone vibrate",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "current-magnetic-effect.p-def-grip",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the right-hand grip rule for the field around a straight wire.",
      "modelAnswer": "Grip the wire with the right hand, thumb along the (conventional) current: the fingers curl in the direction of the field.",
      "form": "definition"
    },
    {
      "id": "current-magnetic-effect.p-short-speaker",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain how a loudspeaker produces sound.",
      "modelAnswer": "An alternating current in the coil, which sits in the field of a permanent magnet, makes a force on the coil that keeps reversing.\nThe coil and the attached cone vibrate, making the air vibrate (sound waves).",
      "form": "short"
    },
    {
      "id": "current-magnetic-effect.p-desc-strength",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe how the magnetic field around a straight wire varies with distance, and the effect of changing the size and direction of the current.",
      "modelAnswer": "The field is strongest close to the wire and gets weaker further away (circles further apart).\nIncreasing the current makes the field stronger at every point.\nReversing the current reverses the direction of the field.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "current-magnetic-effect.p-x-earth-field",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When plotting the field around a wire with compasses, a student finds the needles point north whatever the current. What should she do?",
      "options": [
        {
          "text": "Switch off the current",
          "feedback": "Then only the Earth's field acts."
        },
        {
          "text": "Move the compasses further away",
          "feedback": "That weakens the wire's field."
        },
        {
          "text": "Use a much larger current so the wire's field is stronger than the Earth's",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Use smaller compasses",
          "feedback": "The problem is the Earth's field being stronger."
        }
      ],
      "form": "practical"
    },
    {
      "id": "current-magnetic-effect.p-d-compass-s",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram, the current is reversed so that it flows down into the card. Which way does the compass at S (west of the wire) now point?",
      "options": [
        {
          "text": "Towards the wire",
          "feedback": "Field lines are circles."
        },
        {
          "text": "North (towards the top of the page)",
          "correct": true,
          "feedback": "Yes. Clockwise from above: at the west side it points north."
        },
        {
          "text": "South",
          "feedback": "That was for current flowing up."
        },
        {
          "text": "Away from the wire",
          "feedback": "Field lines are circles."
        }
      ],
      "figure": {
        "alt": "A vertical wire passes through a horizontal card, seen from above. The current flows up out of the card. Plotting compasses are placed at four points round the wire: north, east, south and west of it.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 160,
            "items": [
              {
                "circle": [
                  100,
                  80,
                  10
                ]
              },
              {
                "circle": [
                  100,
                  80,
                  3
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  100,
                  30,
                  9
                ]
              },
              {
                "circle": [
                  150,
                  80,
                  9
                ]
              },
              {
                "circle": [
                  100,
                  130,
                  9
                ]
              },
              {
                "circle": [
                  50,
                  80,
                  9
                ]
              },
              {
                "text": "P",
                "at": [
                  100,
                  14
                ],
                "anchor": "middle"
              },
              {
                "text": "Q",
                "at": [
                  172,
                  84
                ],
                "anchor": "middle"
              },
              {
                "text": "R",
                "at": [
                  100,
                  156
                ],
                "anchor": "middle"
              },
              {
                "text": "S",
                "at": [
                  28,
                  84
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
