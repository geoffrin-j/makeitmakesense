import type { Topic } from "../../schema";

export const mainsHazards: Topic = {
  id: "mains-hazards",
  title: "Mains electricity and its hazards",
  summary: "Five chargers plugged into one extension lead, behind the sofa, getting warm. The hazards of mains electricity, the live, neutral and earth wires, and why switches go in the live wire.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A heater, a kettle and a hair dryer are all plugged into one extension lead with a multi-socket adapter. The lead feels warm."],
      question: {
        kind: "mcq",
        id: "mains-hazards.overload",
        question: "What is the danger?",
        options: [
          { text: "The total current is too big for the lead, so it overheats and could start a fire", correct: true, feedback: "Yes. This is overloading." },
          { text: "The appliances will get less voltage and stop", feedback: "The danger is the excess current heating the cable." },
          { text: "There is no danger as long as the switches are on", feedback: "Overloading can melt insulation and cause a fire." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Mains electricity can kill. The hazards you need to know:\n- **Damaged insulation**: bare live wires can be touched, giving an **electric shock**, or can touch each other, causing a short circuit and **fire**.\n- **Overheating cables**: too much current in a cable that is too thin, or a coiled-up extension lead, heats the wires; the insulation can melt and cause a **fire**.\n- **Damp conditions**: water conducts electricity, so wet hands or water in sockets can carry current through a person: **shock**.\n- **Excess current from overloading** plugs, extension leads, and single or multiple sockets: too many appliances on one socket draw a large total current, so the cables **overheat**: **fire**.",
      ],
    },
    {
      type: "chat",
      messages: [
        "A mains circuit has three wires:\n- the **live wire** (also called the line wire) carries the alternating p.d. from the supply\n- the **neutral wire** completes the circuit and stays at about 0 V\n- the **earth wire** is a safety wire connected to the ground; it carries current only if there is a fault.",
        "**Switches** (and fuses) must be in the **live wire**. If the switch were in the neutral wire, turning it off would stop the current, but the appliance would still be connected to the live wire at a high p.d. Anyone touching a faulty part inside could still get a shock. With the switch in the live wire, switching off disconnects the appliance from the high voltage.",
      ],
    },
    {
      type: "trap",
      messages: ["An electrician fits a light switch in the neutral wire. The light switches on and off perfectly."],
      question: {
        kind: "mcq",
        id: "mains-hazards.neutral-switch",
        question: "Why is this still dangerous?",
        options: [
          { text: "When switched off, the lamp holder is still connected to the live wire, so changing the bulb could give a shock", correct: true, feedback: "Yes. The switch must be in the live wire." },
          { text: "The lamp will be dimmer", feedback: "Brightness is the same; the danger is the live connection when off." },
          { text: "The neutral wire will melt", feedback: "It's about the appliance staying live when switched off." },
          { text: "It isn't dangerous", feedback: "It is: the appliance stays live." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "mains-hazards.teach",
      prompt: "Teach it: name three hazards of using mains electricity and say what each could cause.",
      modelAnswer:
        "Damaged insulation can leave live wires exposed, so touching them gives an electric shock, or they can short-circuit and start a fire. Overloading a socket or extension lead with too many appliances draws too much current, so the cables overheat and could catch fire. Damp conditions are dangerous because water conducts, so current could pass through a person and give them a shock.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "mains-hazards.exam-switch",
          question: "In which wire must the switch of an appliance be connected?",
          options: [
            { text: "Live", correct: true, feedback: "Yes." },
            { text: "Neutral", feedback: "The appliance would stay live when switched off." },
            { text: "Earth", feedback: "The earth wire is only for safety." },
            { text: "Any of them", feedback: "It must be the live wire." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "mains-hazards.exam-overload",
          question: "Explain why plugging too many appliances into one multi-socket adapter is dangerous. [2]",
          modelAnswer: "The total current drawn is very large (excess current / overloading).\nThe cables and plug overheat, which can melt the insulation and start a fire.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Live wire", meaning: "Carries the alternating high p.d. from the supply." },
        { term: "Neutral wire", meaning: "Completes the circuit; at about 0 V." },
        { term: "Earth wire", meaning: "Safety wire connected to the ground; carries current only in a fault." },
      ],
      points: [
        "Hazards: damaged insulation (shock, fire), overheating cables (fire), damp (shock), overloading (overheating, fire).",
        "Switches and fuses go in the live wire, so switching off disconnects the high voltage.",
      ],
      mistakes: ["Don't say the neutral wire is the dangerous one: the live wire is."],
      examTips: ["For each hazard give the cause and the result (shock or fire)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mains-hazards.p-insulation",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the main danger of damaged insulation on a mains cable?",
      "options": [
        {
          "text": "The appliance uses more energy",
          "feedback": "The danger is shock or fire."
        },
        {
          "text": "Someone could touch a live wire and get an electric shock",
          "correct": true,
          "feedback": "Yes. It can also cause a fire."
        },
        {
          "text": "The cable becomes magnetic",
          "feedback": "It's about exposed live wires."
        },
        {
          "text": "The fuse gets bigger",
          "feedback": "Fuses don't change."
        }
      ]
    },
    {
      "id": "mains-hazards.p-damp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is it dangerous to use electrical appliances with wet hands?",
      "options": [
        {
          "text": "Water makes the appliance work faster",
          "feedback": "It's about conduction."
        },
        {
          "text": "Water conducts electricity, so current could pass through you",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Water is an insulator",
          "feedback": "Impure water conducts."
        },
        {
          "text": "Water stops the fuse working",
          "feedback": "The danger is a shock."
        }
      ]
    },
    {
      "id": "mains-hazards.p-overload",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What can happen if too many appliances are plugged into one extension lead?",
      "options": [
        {
          "text": "The current is too large and the cable overheats, which could cause a fire",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The appliances get too much voltage",
          "feedback": "The danger is excess current."
        },
        {
          "text": "Nothing: extension leads have no limit",
          "feedback": "They can overheat."
        },
        {
          "text": "The lead stops working safely",
          "feedback": "It overheats."
        }
      ]
    },
    {
      "id": "mains-hazards.p-wires",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which three wires make up a mains circuit?",
      "options": [
        {
          "text": "Live, neutral and earth",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Live, positive and neutral",
          "feedback": "Live, neutral and earth."
        },
        {
          "text": "Positive, negative and earth",
          "feedback": "Mains is a.c.: live, neutral and earth."
        },
        {
          "text": "North, south and earth",
          "feedback": "Those are magnetic poles."
        }
      ]
    },
    {
      "id": "mains-hazards.p-switch-live",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which wire should a switch be connected?",
      "options": [
        {
          "text": "The neutral wire",
          "feedback": "The appliance would stay live when off."
        },
        {
          "text": "Any wire",
          "feedback": "It must be the live wire."
        },
        {
          "text": "The live wire",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The earth wire",
          "feedback": "The earth wire is for safety only."
        }
      ]
    },
    {
      "id": "mains-hazards.p-def-earth",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the purpose of the earth wire.",
      "modelAnswer": "A safety wire that carries current to the ground if a fault makes the metal case live.",
      "form": "definition"
    },
    {
      "id": "mains-hazards.p-short-hazards",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two hazards of using mains electricity.",
      "modelAnswer": "Damaged insulation (electric shock or fire).\nOverloading sockets or extension leads (overheating, fire); also damp conditions, overheating cables.",
      "form": "short"
    },
    {
      "id": "mains-hazards.p-desc-overload",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain why overloading a multi-socket adapter is dangerous.",
      "modelAnswer": "Each appliance draws current, and the total current through the adapter and its cable is very large.\nThe large current heats the cable and plug.\nThe insulation could melt and a fire could start.",
      "form": "descriptive"
    },
    {
      "id": "mains-hazards.p-st-bathroom",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Electrical sockets aren't allowed near baths and showers in many countries.",
      "parts": [
        {
          "kind": "written",
          "id": "mains-hazards.p-st-bathroom-1",
          "question": "Explain why water near mains electricity is dangerous.",
          "modelAnswer": "Water (with dissolved impurities) conducts electricity.\nCurrent could flow through a wet person, giving them an electric shock.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "mains-hazards.p-st-bathroom-2",
          "question": "In which wire must the light switch be connected?",
          "options": [
            {
              "text": "Live",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Any",
              "feedback": "The live wire."
            },
            {
              "text": "Earth",
              "feedback": "The earth is for safety."
            },
            {
              "text": "Neutral",
              "feedback": "The light would stay live when off."
            }
          ]
        },
        {
          "kind": "written",
          "id": "mains-hazards.p-st-bathroom-3",
          "question": "Name the three wires in a mains circuit.",
          "modelAnswer": "Live, neutral and earth.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "mains-hazards.p-neutral-switch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is it dangerous to put an appliance's switch in the neutral wire?",
      "options": [
        {
          "text": "The appliance won't switch on",
          "feedback": "It works, but stays live when off."
        },
        {
          "text": "The neutral wire carries more current",
          "feedback": "The same current flows in both."
        },
        {
          "text": "When switched off, the appliance is still connected to the live wire",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It makes the fuse blow",
          "feedback": "The danger is the appliance staying live."
        }
      ]
    },
    {
      "id": "mains-hazards.p-cables-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does a thin cable overheat when it carries a large current?",
      "options": [
        {
          "text": "Thin cables have no resistance",
          "feedback": "Thin cables have more resistance."
        },
        {
          "text": "Its resistance makes the current transfer energy to heat in the cable",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Thin cables carry no current",
          "feedback": "They carry current and heat up."
        },
        {
          "text": "Heat flows in from the appliance",
          "feedback": "The cable itself heats up."
        }
      ]
    },
    {
      "id": "mains-hazards.p-coiled",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why should an extension lead be fully unwound when carrying a large current?",
      "options": [
        {
          "text": "Coiled leads become magnets that switch off",
          "feedback": "The danger is overheating."
        },
        {
          "text": "Coiled leads have less resistance",
          "feedback": "The problem is heat build-up."
        },
        {
          "text": "It makes the current smaller",
          "feedback": "Unwinding lets heat escape."
        },
        {
          "text": "A coiled lead can't lose heat easily, so it could overheat",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "mains-hazards.p-neutral-v",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement about the neutral wire is correct?",
      "options": [
        {
          "text": "It completes the circuit and is at about 0 V",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It carries the high alternating p.d.",
          "feedback": "That's the live wire."
        },
        {
          "text": "It only carries current in a fault",
          "feedback": "That's the earth wire."
        },
        {
          "text": "It contains the fuse",
          "feedback": "The fuse is in the live wire."
        }
      ]
    },
    {
      "id": "mains-hazards.p-def-live",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the function of the live wire.",
      "modelAnswer": "It carries the alternating (high) p.d. from the supply to the appliance.",
      "form": "definition"
    },
    {
      "id": "mains-hazards.p-short-switch-live",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the switch must be in the live wire for an appliance to be switched off safely.",
      "modelAnswer": "With the switch in the live wire, switching off disconnects the appliance from the high p.d.\nIf it were in the neutral wire, parts of the appliance would still be live when off, so touching them could give a shock.",
      "form": "short"
    },
    {
      "id": "mains-hazards.p-desc-damp-insulation",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the hazards of (a) damaged insulation and (b) damp conditions when using a mains supply.",
      "modelAnswer": "(a) Bare live wires can be touched, giving an electric shock.\n(a) Wires can touch each other (short circuit), causing overheating and fire.\n(b) Water conducts, so current can flow through a person: electric shock.",
      "form": "descriptive"
    },
    {
      "id": "mains-hazards.p-d-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows a heater with its fuse and switch. What is wrong?",
      "options": [
        {
          "text": "The heater is in parallel",
          "feedback": "The problem is the switch position."
        },
        {
          "text": "Nothing",
          "feedback": "The fuse and switch must be in the live wire."
        },
        {
          "text": "The fuse and switch are in the neutral wire, so the heater stays live when switched off",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There is no earth wire",
          "feedback": "The earth wire is connected to the case."
        }
      ],
      "figure": {
        "alt": "A mains circuit in which the fuse and the switch are in the neutral wire instead of the live wire. The earth wire is connected to the metal case.",
        "panels": [
          {
            "type": "scene",
            "w": 340,
            "h": 160,
            "items": [
              {
                "text": "live",
                "at": [
                  8,
                  34
                ],
                "small": true
              },
              {
                "text": "neutral",
                "at": [
                  8,
                  94
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  30,
                  250,
                  30
                ]
              },
              {
                "line": [
                  50,
                  90,
                  250,
                  90
                ]
              },
              {
                "poly": [
                  [
                    250,
                    15
                  ],
                  [
                    330,
                    15
                  ],
                  [
                    330,
                    105
                  ],
                  [
                    250,
                    105
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "metal case",
                "at": [
                  290,
                  125
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    270,
                    50
                  ],
                  [
                    310,
                    50
                  ],
                  [
                    310,
                    70
                  ],
                  [
                    270,
                    70
                  ]
                ],
                "closed": true
              },
              {
                "text": "heater",
                "at": [
                  290,
                  64
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  250,
                  30,
                  270,
                  55
                ]
              },
              {
                "line": [
                  250,
                  90,
                  270,
                  65
                ]
              },
              {
                "poly": [
                  [
                    90,
                    86
                  ],
                  [
                    120,
                    86
                  ],
                  [
                    120,
                    94
                  ],
                  [
                    90,
                    94
                  ]
                ],
                "closed": true
              },
              {
                "text": "fuse",
                "at": [
                  105,
                  80
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  160,
                  90,
                  178,
                  80
                ]
              },
              {
                "text": "switch",
                "at": [
                  170,
                  108
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "earth",
                "at": [
                  8,
                  148
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  144,
                  300,
                  144
                ]
              },
              {
                "line": [
                  300,
                  144,
                  300,
                  105
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "mains-hazards.p-st-extension",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A student plugs a 2.0 kW heater, a 2.2 kW kettle and a 1.0 kW toaster into one extension lead on a 230 V supply. The lead is rated at 13 A.",
      "parts": [
        {
          "kind": "written",
          "id": "mains-hazards.p-st-extension-1",
          "question": "Calculate the total current drawn.",
          "modelAnswer": "Total power = 5.2 kW; I = 5200 ÷ 230.\nI = 23 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Total current",
                "value": 22.6087,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Total power 5200 W; I = 5200 ÷ 230",
                "eq": "pvi",
                "sub": "5200/230"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "mains-hazards.p-st-extension-2",
          "question": "Explain why this is dangerous.",
          "modelAnswer": "The current (23 A) is much bigger than the lead's rating (13 A).\nThe lead overheats, which could melt the insulation and start a fire.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "mains-hazards.p-st-extension-3",
          "question": "Suggest one way to use these appliances safely.",
          "modelAnswer": "Plug them into separate wall sockets (or use only one high-power appliance on the lead at a time).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "mains-hazards.p-earth-no-current",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When does the earth wire carry a current?",
      "options": [
        {
          "text": "Only when the appliance is switched off",
          "feedback": "Only in a fault."
        },
        {
          "text": "Only when there is a fault, such as the live wire touching a metal case",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All the time",
          "feedback": "Normally it carries no current."
        },
        {
          "text": "Whenever the neutral wire is broken",
          "feedback": "It's for faults connecting live to the case."
        }
      ]
    },
    {
      "id": "mains-hazards.p-both-dangers",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A cable's insulation melts because it was carrying too much current. Which two hazards are linked here?",
      "options": [
        {
          "text": "Low voltage and low current",
          "feedback": "The current was too high."
        },
        {
          "text": "Damp conditions and overloading",
          "feedback": "Not directly here."
        },
        {
          "text": "Neutral switching and earthing",
          "feedback": "These are different issues."
        },
        {
          "text": "Overheating cables and damaged insulation",
          "correct": true,
          "feedback": "Yes. One leads to the other."
        }
      ]
    },
    {
      "id": "mains-hazards.p-live-shock",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can touching the live wire give a shock even when the appliance is switched off at a switch in the neutral wire?",
      "options": [
        {
          "text": "The neutral wire is at high p.d.",
          "feedback": "The live wire is."
        },
        {
          "text": "It can't: the switch protects you",
          "feedback": "The switch must be in the live wire to protect you."
        },
        {
          "text": "Switches store charge",
          "feedback": "It's because live is still connected."
        },
        {
          "text": "The live wire is still at a high p.d. relative to earth, so current can flow through the body to earth",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "mains-hazards.p-def-overload",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by overloading a socket.",
      "modelAnswer": "Plugging in so many appliances that the total current exceeds what the socket and cable can safely carry.",
      "form": "definition"
    },
    {
      "id": "mains-hazards.p-short-neutral-0",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why touching the neutral wire is normally much less dangerous than touching the live wire.",
      "modelAnswer": "The neutral wire is at about 0 V (earth potential), so little or no current flows through the body.\nThe live wire is at a high p.d., so a large current could flow through the body to earth.",
      "form": "short"
    },
    {
      "id": "mains-hazards.p-desc-plug-hazards",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student finds a cable with split insulation, plugged into an adapter with four appliances, beside a sink. Describe three hazards in this situation.",
      "modelAnswer": "Damaged insulation exposes live wires: risk of electric shock or fire.\nOverloading the adapter with four appliances draws a large current, so the cables could overheat: fire.\nDamp conditions near the sink: water conducts, increasing the risk of shock.",
      "form": "descriptive"
    },
    {
      "id": "mains-hazards.p-st-wiring",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "An electrician checks the lighting circuit in an old house.",
      "parts": [
        {
          "kind": "written",
          "id": "mains-hazards.p-st-wiring-1",
          "question": "The light switches are found in the neutral wires. Explain why this must be changed.",
          "modelAnswer": "With the switch in the neutral wire, the lamp holder is still connected to the live wire when switched off.\nSomeone changing a bulb could get an electric shock.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "mains-hazards.p-st-wiring-2",
          "question": "Some cables are thin and warm. Explain the hazard.",
          "modelAnswer": "Too much current for the thin cable makes it overheat.\nThe insulation could melt, causing a short circuit or fire.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "mains-hazards.p-st-wiring-3",
          "question": "Which protective device can be reset after it switches the circuit off?",
          "options": [
            {
              "text": "A fuse",
              "feedback": "A fuse melts and must be replaced."
            },
            {
              "text": "A trip switch (circuit breaker)",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A neutral wire",
              "feedback": "It doesn't switch anything."
            },
            {
              "text": "An earth wire",
              "feedback": "It doesn't switch anything."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
