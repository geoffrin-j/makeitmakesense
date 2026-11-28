import type { Topic } from "../../schema";

export const circuitComponents: Topic = {
  id: "circuit-components",
  title: "Circuit diagrams and components",
  summary: "A street light switches itself on at dusk, and a fridge thermostat keeps food cold. Circuit symbols, and how thermistors, LDRs, relays and (Extended) diodes and LEDs behave.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A street lamp switches itself on as it gets dark in the evening, with nobody pressing a switch."],
      question: {
        kind: "mcq",
        id: "circuit-components.street",
        question: "Which component senses the darkness?",
        options: [
          { text: "A light-dependent resistor (LDR)", correct: true, feedback: "Yes. Its resistance rises in the dark, which is used to switch the lamp on." },
          { text: "A fuse", feedback: "A fuse protects against too much current." },
          { text: "A thermistor", feedback: "A thermistor senses temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Circuit diagrams use standard symbols, joined by straight lines for wires:\n- **cell**: a long thin line (+) and a short thick line (−); a **battery** is two or more cells\n- **power supply** (d.c. or a.c.) and **generator** (a circle with a wavy line)\n- **switch** (open or closed), **lamp** (a circle with a cross), **fixed resistor** (a rectangle), **variable resistor** (a rectangle with an arrow through it), **heater**",
        "- **ammeter** (circle with A, in series), **voltmeter** (circle with V, in parallel), **motor** (circle with M), **bell**\n- **fuse** (a rectangle with a line through it), **magnetising coil**, **transformer** (two coils with lines between for the core), **relay** (a coil and a switch it operates)\n- **thermistor** and **LDR**, and the **potential divider** (two resistors in series across a supply).",
      ],
    },
    {
      type: "chat",
      messages: [
        "How the special components behave:\n- **Variable resistor**: its resistance can be changed, to control the current (e.g. dimming a lamp).\n- **Thermistor (NTC)**: its resistance **decreases** as its **temperature increases**. Used in fire alarms and thermostats.\n- **LDR**: its resistance **decreases** as the **light** on it gets **brighter**. Used in automatic lights and burglar alarms.",
        "- **Fuse**: a thin wire that melts if the current is too big, breaking the circuit.\n- **Relay**: a small current in its coil makes an electromagnet, which closes a switch in a separate circuit. A small, safe current can switch a large one.\n- **Magnetising coil**: a coil of wire that makes a magnetic field when current flows.",
      ],
    },
    {
      type: "name-it",
      term: "Diodes and LEDs",
      statement: "Extended: a diode lets current flow in one direction only (the direction its arrow-shaped symbol points); in reverse it has a very high resistance. A light-emitting diode (LED) is a diode that gives out light when current flows forwards through it. Diodes are used to change a.c. into d.c. (rectification).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "circuit-components.thermistor",
        question: "A thermistor is warmed with your hand. What happens to its resistance?",
        options: [
          { text: "It decreases", correct: true, feedback: "Yes. NTC: higher temperature, lower resistance." },
          { text: "It increases", feedback: "For an NTC thermistor resistance falls as it warms." },
          { text: "It stays the same", feedback: "That's the whole point of a thermistor: it changes with temperature." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["**Extended:** an LED is connected to a cell but doesn't light. The LED and cell both work."],
      question: {
        kind: "mcq",
        id: "circuit-components.led",
        question: "What is the most likely reason?",
        options: [
          { text: "It is connected the wrong way round, so it is reverse-biased", correct: true, feedback: "Yes. Turn it round so current flows in its forward direction." },
          { text: "LEDs need a.c.", feedback: "LEDs work on d.c. in the forward direction." },
          { text: "LEDs only light in the dark", feedback: "That would be an automatic light circuit with an LDR." },
          { text: "The current is too small for any LED", feedback: "LEDs need very little current; check the direction." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "circuit-components.teach",
      prompt: "Teach it: explain how a thermistor and an LDR behave, and give one use of each.",
      modelAnswer:
        "An NTC thermistor's resistance decreases as its temperature increases, so it can sense temperature: it's used in fire alarms and thermostats. An LDR's resistance decreases as the light falling on it gets brighter, so it can sense light: it's used in street lamps that switch on at dusk and in burglar alarms.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "circuit-components.exam-ldr",
          question: "What happens to the resistance of an LDR when a torch is shone on it?",
          options: [
            { text: "It decreases", correct: true, feedback: "Yes." },
            { text: "It increases", feedback: "Brighter light, lower resistance." },
            { text: "It stays the same", feedback: "It changes with light level." },
            { text: "It becomes infinite", feedback: "It falls." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "circuit-components.exam-relay",
          question: "State what a relay does and why it is useful. [2]",
          modelAnswer: "A current in the relay's coil makes an electromagnet that closes (or opens) a switch in a second circuit.\nSo a small current can safely switch on a circuit carrying a large current.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Thermistor (NTC)", meaning: "A resistor whose resistance decreases as temperature increases." },
        { term: "LDR", meaning: "A resistor whose resistance decreases as light intensity increases." },
        { term: "Relay", meaning: "A switch worked by an electromagnet, so one circuit can switch another." },
        { term: "Diode", meaning: "Extended: lets current flow in one direction only." },
      ],
      points: [
        "Ammeter in series; voltmeter in parallel.",
        "Variable resistor controls current; fuse melts if current is too big.",
        "Extended: LED = diode that emits light; works only forward-biased.",
      ],
      mistakes: ["Thermistor and LDR resistance both go down (hotter, brighter).", "Draw wires with a ruler; leave no gaps."],
      examTips: ["Learn every symbol in the syllabus list; examiners ask you to draw and to recognise them."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "circuit-components.p-sym-lamp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which component is shown by a circle with a cross inside it?",
      "options": [
        {
          "text": "A lamp",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A cell",
          "feedback": "A cell is a long and a short line."
        },
        {
          "text": "An ammeter",
          "feedback": "An ammeter is a circle with A."
        },
        {
          "text": "A resistor",
          "feedback": "A resistor is a rectangle."
        }
      ]
    },
    {
      "id": "circuit-components.p-sym-cell",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the symbol for a cell, which line is the positive terminal?",
      "options": [
        {
          "text": "The longer, thinner line",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Neither",
          "feedback": "The long line is positive."
        },
        {
          "text": "Both",
          "feedback": "One is positive, one negative."
        },
        {
          "text": "The shorter, thicker line",
          "feedback": "That's negative."
        }
      ]
    },
    {
      "id": "circuit-components.p-ldr-dark",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What happens to the resistance of an LDR when it gets darker?",
      "options": [
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It decreases",
          "feedback": "Brighter light lowers it; darkness raises it."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same",
          "feedback": "LDRs respond to light."
        }
      ]
    },
    {
      "id": "circuit-components.p-ntc-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What happens to the resistance of an NTC thermistor as it gets hotter?",
      "options": [
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same",
          "feedback": "It changes with temperature."
        },
        {
          "text": "It melts",
          "feedback": "It decreases."
        },
        {
          "text": "It increases",
          "feedback": "NTC: hotter, lower resistance."
        }
      ]
    },
    {
      "id": "circuit-components.p-var",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which component can be used to change the brightness of a lamp in a circuit?",
      "options": [
        {
          "text": "A switch",
          "feedback": "A switch only turns it on or off."
        },
        {
          "text": "A voltmeter",
          "feedback": "A voltmeter measures p.d."
        },
        {
          "text": "A fuse",
          "feedback": "A fuse protects the circuit."
        },
        {
          "text": "A variable resistor",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "circuit-components.p-def-thermistor",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State how the resistance of an NTC thermistor changes with temperature.",
      "modelAnswer": "Its resistance decreases as its temperature increases.",
      "form": "definition"
    },
    {
      "id": "circuit-components.p-def-ldr",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State how the resistance of a light-dependent resistor (LDR) changes with light intensity.",
      "modelAnswer": "Its resistance decreases as the light intensity increases.",
      "form": "definition"
    },
    {
      "id": "circuit-components.p-short-fuse-var",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what a fuse does and what a variable resistor does in a circuit.",
      "modelAnswer": "A fuse melts and breaks the circuit if the current is too large.\nA variable resistor changes the resistance, to control the current.",
      "form": "short"
    },
    {
      "id": "circuit-components.p-desc-symbols",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the circuit symbols for a cell, a lamp and a fixed resistor.",
      "modelAnswer": "Cell: a long thin line and a short thick line, side by side.\nLamp: a circle with a cross inside.\nFixed resistor: a small rectangle.",
      "form": "descriptive"
    },
    {
      "id": "circuit-components.p-desc-ldr-use",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how an LDR could be used so that a lamp turns on automatically at night.",
      "modelAnswer": "The LDR's resistance increases as it gets dark.\nThis change is used (in a potential divider) to give a bigger voltage in the dark.\nThe voltage switches on the lamp (e.g. through a relay).",
      "form": "descriptive"
    },
    {
      "id": "circuit-components.p-prac-thermistor",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to show that the resistance of a thermistor changes with temperature.",
      "modelAnswer": "Connect the thermistor in a circuit with a cell and an ammeter (or use an ohmmeter), and put it in water with a thermometer.\nHeat the water and record the current (or resistance) at different temperatures: the current rises (resistance falls) as it gets hotter.",
      "form": "practical"
    },
    {
      "id": "circuit-components.p-d-syms",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which symbol in the diagram is a light-dependent resistor?",
      "options": [
        {
          "text": "C",
          "feedback": "That's a diode."
        },
        {
          "text": "B",
          "correct": true,
          "feedback": "Yes. A resistor in a circle with arrows pointing in."
        },
        {
          "text": "A",
          "feedback": "That's a thermistor."
        },
        {
          "text": "D",
          "feedback": "That's a fuse."
        }
      ],
      "figure": {
        "alt": "Four circuit symbols labelled A to D. A: a rectangle with a diagonal line ending in a short horizontal line. B: a rectangle inside a circle with two arrows pointing in. C: a triangle pointing at a bar. D: a rectangle with a line through its length.",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 80,
            "items": [
              {
                "line": [
                  25,
                  45,
                  42.0,
                  45
                ]
              },
              {
                "line": [
                  78.0,
                  45,
                  95,
                  45
                ]
              },
              {
                "line": [
                  42.0,
                  45,
                  48.0,
                  45
                ]
              },
              {
                "line": [
                  72.0,
                  45,
                  78.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    48.0,
                    40
                  ],
                  [
                    72.0,
                    40
                  ],
                  [
                    72.0,
                    50
                  ],
                  [
                    48.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  46.0,
                  55,
                  70.0,
                  35
                ]
              },
              {
                "line": [
                  70.0,
                  35,
                  76.0,
                  35
                ]
              },
              {
                "line": [
                  25,
                  55,
                  95,
                  55
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  55
                ]
              },
              {
                "line": [
                  95,
                  45,
                  95,
                  55
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 120,
            "h": 80,
            "items": [
              {
                "line": [
                  25,
                  45,
                  42.0,
                  45
                ]
              },
              {
                "line": [
                  78.0,
                  45,
                  95,
                  45
                ]
              },
              {
                "line": [
                  42.0,
                  45,
                  48.0,
                  45
                ]
              },
              {
                "line": [
                  72.0,
                  45,
                  78.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    48.0,
                    40
                  ],
                  [
                    72.0,
                    40
                  ],
                  [
                    72.0,
                    50
                  ],
                  [
                    48.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  60.0,
                  45,
                  15
                ]
              },
              {
                "line": [
                  44.0,
                  19,
                  53.0,
                  30
                ],
                "arrow": true
              },
              {
                "line": [
                  54.0,
                  17,
                  63.0,
                  28
                ],
                "arrow": true
              },
              {
                "line": [
                  25,
                  55,
                  95,
                  55
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  55
                ]
              },
              {
                "line": [
                  95,
                  45,
                  95,
                  55
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 120,
            "h": 80,
            "items": [
              {
                "line": [
                  25,
                  45,
                  42.0,
                  45
                ]
              },
              {
                "line": [
                  78.0,
                  45,
                  95,
                  45
                ]
              },
              {
                "line": [
                  42.0,
                  45,
                  53.0,
                  45
                ]
              },
              {
                "line": [
                  67.0,
                  45,
                  78.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    53.0,
                    38
                  ],
                  [
                    53.0,
                    52
                  ],
                  [
                    67.0,
                    45
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  67.0,
                  38,
                  67.0,
                  52
                ]
              },
              {
                "line": [
                  25,
                  55,
                  95,
                  55
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  55
                ]
              },
              {
                "line": [
                  95,
                  45,
                  95,
                  55
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 120,
            "h": 80,
            "items": [
              {
                "line": [
                  25,
                  45,
                  42.0,
                  45
                ]
              },
              {
                "line": [
                  78.0,
                  45,
                  95,
                  45
                ]
              },
              {
                "line": [
                  42.0,
                  45,
                  78.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    48.0,
                    41
                  ],
                  [
                    72.0,
                    41
                  ],
                  [
                    72.0,
                    49
                  ],
                  [
                    48.0,
                    49
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  25,
                  55,
                  95,
                  55
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  55
                ]
              },
              {
                "line": [
                  95,
                  45,
                  95,
                  55
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "circuit-components.p-st-alarm",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A fire alarm uses a thermistor to detect a rise in temperature.",
      "parts": [
        {
          "kind": "written",
          "id": "circuit-components.p-st-alarm-1",
          "question": "State what happens to the resistance of the thermistor when there is a fire.",
          "modelAnswer": "It decreases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "circuit-components.p-st-alarm-2",
          "question": "Explain why this makes the current in the thermistor's circuit increase.",
          "modelAnswer": "Lower resistance lets more current flow for the same p.d.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "circuit-components.p-st-alarm-3",
          "question": "Which component senses light instead?",
          "options": [
            {
              "text": "An LDR",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A diode",
              "feedback": "A diode controls direction."
            },
            {
              "text": "A variable resistor",
              "feedback": "It's changed by hand."
            },
            {
              "text": "A fuse",
              "feedback": "A fuse protects against too much current."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "circuit-components.p-relay",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a relay used for?",
      "options": [
        {
          "text": "To measure current",
          "feedback": "That's an ammeter."
        },
        {
          "text": "To protect against overloading",
          "feedback": "That's a fuse."
        },
        {
          "text": "To make a.c. into d.c.",
          "feedback": "That's a diode."
        },
        {
          "text": "To let a small current switch on a circuit carrying a large current",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "circuit-components.p-diode-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what does a diode do in a circuit?",
      "options": [
        {
          "text": "Lets current flow both ways equally",
          "feedback": "It conducts one way."
        },
        {
          "text": "Stores charge",
          "feedback": "It conducts in one direction."
        },
        {
          "text": "Makes the current bigger",
          "feedback": "It allows one direction only."
        },
        {
          "text": "Lets current flow in one direction only",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "circuit-components.p-led-reverse",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an LED is connected the wrong way round. What happens?",
      "options": [
        {
          "text": "It lights more brightly",
          "feedback": "No current flows in reverse."
        },
        {
          "text": "It melts",
          "feedback": "It just doesn't conduct."
        },
        {
          "text": "It lights a different colour",
          "feedback": "It doesn't light."
        },
        {
          "text": "It doesn't light, because no current flows through it",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "circuit-components.p-ldr-use",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which device would use an LDR?",
      "options": [
        {
          "text": "A fire alarm",
          "feedback": "That would use a thermistor."
        },
        {
          "text": "A loudspeaker",
          "feedback": "That uses a coil and magnet."
        },
        {
          "text": "A kettle",
          "feedback": "A kettle uses a heating element."
        },
        {
          "text": "A security light that switches on at dusk",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "circuit-components.p-def-diode",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state the function of a diode in a circuit.",
      "modelAnswer": "It allows current to flow in one direction only.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "circuit-components.p-short-relay",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a car's starter motor is switched on using a relay.",
      "modelAnswer": "The starter motor needs a very large current.\nThe relay lets the small current from the ignition switch safely switch on the large current (thin wires can be used for the switch circuit).",
      "form": "short"
    },
    {
      "id": "circuit-components.p-x-ldr",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "To investigate how an LDR's resistance depends on light, which variable should be controlled?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "Keep other factors constant."
        },
        {
          "text": "The temperature of the LDR",
          "correct": true,
          "feedback": "Yes. Only the light should change."
        },
        {
          "text": "The distance from the lamp",
          "feedback": "That's the independent variable."
        },
        {
          "text": "The resistance",
          "feedback": "That's what is measured."
        }
      ],
      "form": "practical"
    },
    {
      "id": "circuit-components.p-d-diode",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows a lamp and a diode with a battery. The lamp lights. What happens if the battery is turned round?",
      "options": [
        {
          "text": "The diode lights instead",
          "feedback": "It's not an LED, and it blocks the current."
        },
        {
          "text": "The lamp goes out, because the diode blocks current in the reverse direction",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The lamp gets brighter",
          "feedback": "The diode blocks the reverse current."
        },
        {
          "text": "Nothing changes",
          "feedback": "The diode conducts one way only."
        }
      ],
      "figure": {
        "alt": "A circuit with a battery, a lamp and a diode in series. The diode's arrow points the same way as the conventional current from the battery's positive terminal.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  86.0,
                  45
                ]
              },
              {
                "line": [
                  104.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "circle": [
                  95.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  88.6,
                  38.6,
                  101.4,
                  51.4
                ]
              },
              {
                "line": [
                  88.6,
                  51.4,
                  101.4,
                  38.6
                ]
              },
              {
                "text": "L",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  158.0,
                  45
                ]
              },
              {
                "line": [
                  172.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    158.0,
                    38
                  ],
                  [
                    158.0,
                    52
                  ],
                  [
                    172.0,
                    45
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  172.0,
                  38,
                  172.0,
                  52
                ]
              },
              {
                "line": [
                  25,
                  145,
                  112.0,
                  145
                ]
              },
              {
                "line": [
                  148.0,
                  145,
                  235,
                  145
                ]
              },
              {
                "line": [
                  112.0,
                  145,
                  120.0,
                  145
                ]
              },
              {
                "line": [
                  140.0,
                  145,
                  148.0,
                  145
                ]
              },
              {
                "line": [
                  120.0,
                  131,
                  120.0,
                  159
                ]
              },
              {
                "line": [
                  126.0,
                  138,
                  126.0,
                  152
                ]
              },
              {
                "line": [
                  127.0,
                  138,
                  127.0,
                  152
                ]
              },
              {
                "line": [
                  127.0,
                  145,
                  133.0,
                  145
                ],
                "dashed": true
              },
              {
                "line": [
                  134.0,
                  131,
                  134.0,
                  159
                ]
              },
              {
                "line": [
                  140.0,
                  138,
                  140.0,
                  152
                ]
              },
              {
                "line": [
                  141.0,
                  138,
                  141.0,
                  152
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  145
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  145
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
      "id": "circuit-components.p-thermostat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which component would be most suitable as the sensor in a circuit that switches on a heater when a room gets cold?",
      "options": [
        {
          "text": "An NTC thermistor",
          "correct": true,
          "feedback": "Yes. Its resistance changes with temperature."
        },
        {
          "text": "An LDR",
          "feedback": "That senses light."
        },
        {
          "text": "A fuse",
          "feedback": "A fuse protects the circuit."
        },
        {
          "text": "A diode",
          "feedback": "A diode doesn't sense temperature."
        }
      ]
    },
    {
      "id": "circuit-components.p-generator-sym",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What does a generator in a circuit diagram provide?",
      "options": [
        {
          "text": "A resistance",
          "feedback": "It's a source."
        },
        {
          "text": "Protection from overloading",
          "feedback": "That's a fuse."
        },
        {
          "text": "A way to measure current",
          "feedback": "That's an ammeter."
        },
        {
          "text": "A source of e.m.f. (usually a.c.)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "circuit-components.p-rectify",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a diode is connected in series with an a.c. supply and a resistor. What is the current in the resistor like?",
      "options": [
        {
          "text": "It is a steady d.c.",
          "feedback": "It flows one way, but in pulses."
        },
        {
          "text": "It is zero",
          "feedback": "It flows for half of each cycle."
        },
        {
          "text": "It flows in one direction only, in pulses (half of each cycle)",
          "correct": true,
          "feedback": "Yes. The diode blocks the reverse half."
        },
        {
          "text": "It is unchanged a.c.",
          "feedback": "The diode blocks the reverse half."
        }
      ],
      "extended": true
    },
    {
      "id": "circuit-components.p-def-led",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what an LED is.",
      "modelAnswer": "A light-emitting diode: a diode that gives out light when current flows through it in the forward direction.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "circuit-components.p-desc-relay",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how a relay works.",
      "modelAnswer": "A current in the relay's coil magnetises its soft-iron core.\nThe core attracts an iron armature, which moves and closes (or opens) a pair of contacts in a second circuit.\nWhen the current stops, the core loses its magnetism and a spring returns the contacts.",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
