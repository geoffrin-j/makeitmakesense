import type { Topic } from "../../schema";

export const energyStores: Topic = {
  id: "energy-stores",
  title: "Energy stores and transfers",
  summary: "Energy is never used up, only moved from one store to another. Follow it from a breakfast to a bike ride to warm air.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A phone battery goes \"flat\" after a day of use."],
      question: {
        kind: "mcq",
        id: "energy-stores.phone",
        question: "Where has its energy gone?",
        options: [
          { text: "Transferred to other stores, mostly heating the phone and its surroundings", correct: true, feedback: "Yes. The energy isn't destroyed. It ends up spread out as internal (thermal) energy, plus a little light and sound." },
          { text: "It has been used up and no longer exists", feedback: "Energy can't be destroyed. It's been transferred to other stores, mainly warming the surroundings." },
          { text: "It's still in the battery but locked", feedback: "The battery's chemical store really has emptied: the energy moved elsewhere." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Think of energy as being held in **stores**. The ones to know: **kinetic** (moving things), **gravitational potential** (raised things), **chemical** (fuels, food, batteries), **elastic (strain)** (stretched or squashed things), **nuclear** (inside atomic nuclei), **electrostatic** (charges) and **internal (thermal)** (the energy of particles in a hot object).",
        "Energy moves between stores in four ways: by **forces** (mechanical work done), by **electrical currents** (electrical work done), by **heating**, and by **waves** (electromagnetic waves like light, sound and others).",
      ],
    },
    {
      type: "name-it",
      term: "Conservation of energy",
      statement:
        "Energy cannot be created or destroyed; it can only be transferred from one store to another. The total amount of energy stays the same.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "energy-stores.drop",
        question: "A ball is dropped from a height and falls towards the floor (ignore air resistance). Which energy transfer happens as it falls?",
        options: [
          { text: "Gravitational potential store → kinetic store, by the force of gravity", correct: true, feedback: "Yes. Gravity does work on the ball, moving energy from its GPE store to its kinetic store." },
          { text: "Kinetic store → gravitational potential store", feedback: "That's for a ball rising. Falling, it loses height and gains speed." },
          { text: "Chemical store → kinetic store", feedback: "Nothing chemical happens to a falling ball." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **flow diagram** shows the chain: for a torch, chemical store (battery) → electrical current → light (wave) and heating → thermal store of the surroundings.",
        "In almost every real process some energy ends up **wasted**, usually heating the surroundings, which spreads it out so it's hard to use again.",
        "**Extended:** a **Sankey diagram** draws each transfer as an arrow whose **width** is proportional to the amount of energy. Useful energy goes straight on; wasted energy bends off. The input width always equals the total output width.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "energy-stores.sankey",
        question: "A Sankey diagram for a kettle: input arrow 2000 J; useful output to the water 1800 J. What must the width of the wasted-energy arrow show?",
        options: [
          { text: "200 J", correct: true, feedback: "Yes. Energy is conserved: 2000 − 1800 = 200 J heats the kettle body and the air." },
          { text: "Nothing: kettles waste no energy", feedback: "Some energy always heats the kettle and its surroundings. The arrows must add up to 2000 J." },
          { text: "3800 J", feedback: "Outputs can't add to more than the input. Subtract: 2000 − 1800." },
        ],
      },
    },
    {
      type: "worked",
      problem:
        "Extended. A car engine takes in 50 kJ from its fuel each second. 15 kJ goes to the car's kinetic store, 30 kJ heats the engine and exhaust, and the rest becomes sound. Describe the transfers and find the sound energy.",
      steps: [
        "Input: chemical store of the fuel → (by heating and forces in the engine) → several outputs.",
        "Conservation of energy: total output = 50 kJ.",
        "Sound = 50 − 15 − 30 = 5 kJ, which also ends up warming the surroundings.",
      ],
      answer: "5 kJ as sound each second. On a Sankey diagram: 50 kJ in, 15 kJ useful straight on, 35 kJ wasted bending off.",
    },
    {
      type: "explain-it",
      id: "energy-stores.teach",
      prompt: "Teach it: describe the energy stores and transfers when a person climbs stairs after eating breakfast, and explain what conservation of energy means here.",
      modelAnswer:
        "Food is a chemical store. When the person climbs, energy is transferred from the chemical store of their body by forces (mechanical work done by their muscles) to the gravitational potential store as they gain height. Some energy is transferred by heating to the internal (thermal) store of their body and the surroundings. Conservation of energy means energy is not created or destroyed: the total energy taken from the chemical store equals the gain in gravitational potential energy plus the energy wasted as heating.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "energy-stores.exam-spring",
          question: "A compressed spring in a toy launches a small ball upwards. Which store is the energy in before launch?",
          options: [
            { text: "Elastic (strain)", correct: true, feedback: "Yes. A squashed spring stores elastic (strain) energy." },
            { text: "Kinetic", feedback: "Nothing is moving yet." },
            { text: "Chemical", feedback: "No chemical change is involved." },
            { text: "Nuclear", feedback: "That's energy inside atomic nuclei." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-stores.exam-four",
          question: "State four ways in which energy can be transferred between stores. [2]",
          modelAnswer: "By forces (mechanical work done) and by electrical currents (electrical work done).\nBy heating, and by waves (electromagnetic, sound and other waves).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-stores.exam-pendulum",
          question:
            "A pendulum swings to and fro, but each swing is a little lower than the last. Explain, using the principle of conservation of energy, what is happening. [3]",
          modelAnswer:
            "Energy is transferred between the gravitational potential store (at the ends of the swing) and the kinetic store (at the bottom).\nAt each swing, work is done against air resistance (and friction at the pivot), transferring some energy to the internal (thermal) store of the air and surroundings.\nEnergy is not destroyed: the total stays the same, but less remains in the pendulum, so each swing is lower.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conservation of energy", meaning: "Energy cannot be created or destroyed; it can only be transferred from one store to another." },
        { term: "Sankey diagram (Extended)", meaning: "An energy transfer diagram in which the width of each arrow is proportional to the amount of energy." },
      ],
      points: [
        "Stores: kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal).",
        "Transfers: by forces (mechanical work), by electrical currents (electrical work), by heating, by waves (EM, sound…).",
        "Wasted energy usually ends up heating the surroundings.",
        "Sankey: input width = sum of output widths.",
      ],
      mistakes: [
        "Don't say energy is \"used up\" or \"lost\": it's transferred, often wasted as heating.",
        "Don't call heat or light a store: they're ways of transferring energy.",
      ],
      examTips: [
        "Name the store before and after, and the way the energy is transferred.",
        "For Sankey questions, check that the outputs add up to the input.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "energy-stores.p-battery",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which energy store is the energy of a fully charged phone battery?",
      "options": [
        {
          "text": "Gravitational potential",
          "feedback": "That depends on height, not on charging."
        },
        {
          "text": "Chemical",
          "correct": true,
          "feedback": "Yes. Chemical reactions in the battery release it as an electric current."
        },
        {
          "text": "Nuclear",
          "feedback": "That's energy inside atomic nuclei."
        },
        {
          "text": "Kinetic",
          "feedback": "Nothing in the battery is moving as a whole."
        }
      ]
    },
    {
      "id": "energy-stores.p-def-conservation",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the principle of conservation of energy.",
      "modelAnswer": "Energy cannot be created or destroyed; it can only be transferred from one store to another.",
      "form": "definition"
    },
    {
      "id": "energy-stores.p-short-torch",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A torch is switched on. Describe the energy transfers from the battery.",
      "modelAnswer": "Energy is transferred from the chemical store of the battery by an electric current to the lamp.\nThe lamp transfers it by light (a wave) and by heating to the surroundings.",
      "form": "short"
    },
    {
      "id": "energy-stores.p-short-kettle",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An electric kettle heats water, but not all the electrical energy goes into the water. State where the wasted energy goes.",
      "modelAnswer": "Some energy heats the kettle itself and the air around it.\nA little is transferred as sound while the water heats.",
      "form": "short"
    },
    {
      "id": "energy-stores.p-desc-bounce",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A ball is dropped, bounces, and rises to a lower height than it started from. Describe the energy stores and transfers during the drop and bounce.",
      "modelAnswer": "As the ball falls, energy is transferred from its gravitational potential store to its kinetic store.\nWhen it hits the ground, energy goes briefly into its elastic store as it squashes, then back to its kinetic store as it bounces up.\nSome energy is transferred by heating and sound at each bounce, so less is left to lift it, and it rises to a lower height.",
      "form": "descriptive"
    },
    {
      "id": "energy-stores.p-st-pendulum",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A child on a swing is pulled back and released. She swings down, through the lowest point, and up the other side.",
      "parts": [
        {
          "kind": "mcq",
          "id": "energy-stores.p-st-pendulum-1",
          "question": "At the highest point of the swing, most of her energy is in which store?",
          "options": [
            {
              "text": "Chemical",
              "feedback": "Her chemical store isn't involved in the swing itself."
            },
            {
              "text": "Kinetic",
              "feedback": "She is momentarily at rest at the top."
            },
            {
              "text": "Elastic",
              "feedback": "Nothing is stretched or squashed."
            },
            {
              "text": "Gravitational potential",
              "correct": true,
              "feedback": "Yes. She is highest and momentarily at rest."
            }
          ]
        },
        {
          "kind": "written",
          "id": "energy-stores.p-st-pendulum-2",
          "question": "Describe the energy transfer as she swings down to the lowest point.",
          "modelAnswer": "Energy is transferred from her gravitational potential store to her kinetic store.\nShe loses height and gains speed, moving fastest at the lowest point.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "energy-stores.p-st-pendulum-3",
          "question": "Without pushes, each swing gets lower. Explain this using conservation of energy.",
          "modelAnswer": "Some energy is transferred to the surroundings by heating, because of air resistance and friction at the pivot.\nThe energy isn't destroyed, but less remains in her kinetic and gravitational potential stores, so she swings lower.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "energy-stores.p-desc-sankey",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "The Sankey diagram shows the energy transfers in an electric motor. Describe what it shows, and explain what the widths of the arrows represent.",
      "modelAnswer": "The input arrow shows 500 J of electrical energy supplied to the motor.\nThe arrow going straight on shows 350 J of useful energy, transferred to the kinetic store of the moving parts.\nThe arrow bending away shows 150 J wasted, mostly heating the surroundings and some sound.\nThe width of each arrow is proportional to the amount of energy, and the outputs add up to the input (conservation of energy).",
      "figure": {
        "alt": "Sankey diagram for an electric motor: an input arrow of 500 J splits into a straight-on useful output arrow of 350 J (kinetic energy) and a downward-bending wasted arrow of 150 J (heating and sound). Arrow widths are proportional to the energy.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 130,
            "items": [
              {
                "poly": [
                  [
                    10,
                    30
                  ],
                  [
                    130,
                    30
                  ],
                  [
                    130,
                    80
                  ],
                  [
                    10,
                    80
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    30
                  ],
                  [
                    215,
                    30
                  ],
                  [
                    230,
                    47
                  ],
                  [
                    215,
                    65
                  ],
                  [
                    130,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    65
                  ],
                  [
                    130,
                    80
                  ],
                  [
                    165,
                    80
                  ],
                  [
                    165,
                    115
                  ],
                  [
                    158,
                    115
                  ],
                  [
                    172,
                    127
                  ],
                  [
                    186,
                    115
                  ],
                  [
                    180,
                    115
                  ],
                  [
                    180,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "500 J in",
                "at": [
                  60,
                  59
                ],
                "anchor": "middle"
              },
              {
                "text": "350 J useful",
                "at": [
                  185,
                  22
                ],
                "anchor": "middle"
              },
              {
                "text": "150 J wasted",
                "at": [
                  200,
                  100
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      },
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "energy-stores.p-prac-bounce-plan",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an investigation into how the height from which a ball is dropped affects the height of its first bounce.",
      "modelAnswer": "The independent variable is the drop height and the dependent variable is the bounce height.\nKeep the same ball and the same floor surface, and release the ball from rest without throwing it.\nUse a vertical metre rule behind the ball and read the top of the bounce at eye level (a video can help).\nRepeat each height three times and average, for at least five drop heights, then plot bounce height against drop height.",
      "form": "practical"
    },
    {
      "id": "energy-stores.p-short-bounce-lower",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A basketball is dropped from 2.0 m and bounces to 1.4 m. Explain, using the principle of conservation of energy, why it does not return to 2.0 m.",
      "modelAnswer": "Energy cannot be created or destroyed, so the total energy stays the same.\nDuring the fall and bounce, some energy is transferred to the surroundings by heating (as the ball squashes) and by sound, and by work done against air resistance.\nLess energy is left in the ball's stores, so it can only regain a smaller gravitational potential energy and rises to 1.4 m.",
      "form": "short"
    },
    {
      "id": "energy-stores.p-prac-bounce-data",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A ball dropped from 1.00 m bounces to 0.80 m, then 0.64 m, then 0.51 m. Use the data to find the percentage of energy kept at each bounce, and comment on the pattern.",
      "modelAnswer": "At the top of each bounce the energy is all gravitational potential, which is proportional to height (ΔEp = mgΔh).\nSo the fraction kept at each bounce is the ratio of heights: 0.80 ÷ 1.00 = 0.80, 0.64 ÷ 0.80 = 0.80, and 0.51 ÷ 0.64 ≈ 0.80.\nAbout 80% of the energy is kept and 20% is wasted (by heating and sound) at every bounce.\nThe pattern is that the same fraction is lost each time, so the heights fall by the same factor each bounce.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "energy-stores.p-m-bow",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An archer pulls back a bowstring. In which store is the energy before release?",
      "options": [
        {
          "text": "Elastic (strain)",
          "correct": true,
          "feedback": "Yes. The bent bow and stretched string store elastic energy."
        },
        {
          "text": "Nuclear",
          "feedback": "That's in atomic nuclei."
        },
        {
          "text": "Kinetic",
          "feedback": "Nothing is moving yet."
        },
        {
          "text": "Chemical",
          "feedback": "That was in the archer's muscles; now it's stored in the bow."
        }
      ]
    },
    {
      "id": "energy-stores.p-m-kettle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the main useful energy transfer in an electric kettle?",
      "options": [
        {
          "text": "From the nuclear store to heating",
          "feedback": "No nuclear change happens in a kettle."
        },
        {
          "text": "From the chemical store to sound",
          "feedback": "Not a kettle's useful transfer."
        },
        {
          "text": "From the kinetic store to light",
          "feedback": "A kettle heats water."
        },
        {
          "text": "By electric current to the internal (thermal) store of the water",
          "correct": true,
          "feedback": "Yes. The water heats up."
        }
      ]
    },
    {
      "id": "energy-stores.p-m-conserve",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which statement is the principle of conservation of energy?",
      "options": [
        {
          "text": "Energy cannot be created or destroyed, only transferred",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Energy always ends up as electricity",
          "feedback": "It usually ends up heating the surroundings."
        },
        {
          "text": "Energy is used up when a machine works",
          "feedback": "It is transferred, not used up."
        },
        {
          "text": "Energy can be created by machines",
          "feedback": "Energy can't be created."
        }
      ]
    },
    {
      "id": "energy-stores.p-m-sankey",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A Sankey diagram shows 100 J into a lamp and 30 J of useful light out. How much energy is wasted?",
      "options": [
        {
          "text": "70 J",
          "correct": true,
          "feedback": "Yes. 100 − 30, mainly heating the surroundings."
        },
        {
          "text": "130 J",
          "feedback": "Outputs can't exceed the input."
        },
        {
          "text": "0 J",
          "feedback": "Some energy is always wasted."
        },
        {
          "text": "30 J",
          "feedback": "That's the useful light."
        }
      ],
      "extended": true
    },
    {
      "id": "energy-stores.p-m-swing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where in its swing does a pendulum have the most kinetic energy?",
      "options": [
        {
          "text": "At the highest point of each swing",
          "feedback": "There it is momentarily at rest."
        },
        {
          "text": "At the lowest point",
          "correct": true,
          "feedback": "Yes. It has lost the most height, so it's moving fastest."
        },
        {
          "text": "It is the same everywhere",
          "feedback": "Energy moves between GPE and KE."
        },
        {
          "text": "Halfway up",
          "feedback": "It's fastest at the bottom."
        }
      ]
    },
    {
      "id": "energy-stores.p-m-bounce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ball dropped from 2.0 m bounces to 1.5 m. What percentage of its energy was wasted in the bounce?",
      "options": [
        {
          "text": "75%",
          "feedback": "That's the share kept."
        },
        {
          "text": "33%",
          "feedback": "Compare with the starting height, 2.0 m."
        },
        {
          "text": "50%",
          "feedback": "It lost 0.5 m out of 2.0 m."
        },
        {
          "text": "25%",
          "correct": true,
          "feedback": "Yes. GPE ∝ height: 0.5 m of 2.0 m is lost."
        }
      ]
    },
    {
      "id": "energy-stores.p-m-car-brake",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car brakes to a stop on a level road. Where does most of its kinetic energy go?",
      "options": [
        {
          "text": "It is destroyed",
          "feedback": "Energy can't be destroyed."
        },
        {
          "text": "To the chemical store of the fuel",
          "feedback": "Braking doesn't make fuel."
        },
        {
          "text": "To the internal (thermal) stores of the brakes and surroundings",
          "correct": true,
          "feedback": "Yes. Friction heats the brakes."
        },
        {
          "text": "To the car's gravitational potential store",
          "feedback": "The road is level."
        }
      ]
    },
    {
      "id": "energy-stores.p-x-joulemeter",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A joulemeter reads 2450 J before a kettle is switched on and 4250 J afterwards. How much energy was supplied?",
      "answer": 1800,
      "tolerance": 0.5,
      "explanation": "Energy supplied = 4250 − 2450 = 1800 J.",
      "form": "practical",
      "unit": "J"
    },
    {
      "id": "energy-stores.p-x-bounce",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student drops a ball from different heights and measures the height of the first bounce. Plot bounce height against drop height, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          15
        ],
        [
          40,
          31
        ],
        [
          60,
          46
        ],
        [
          80,
          62
        ],
        [
          100,
          77
        ]
      ],
      "x": {
        "label": "drop height / cm",
        "max": 100,
        "step": 20
      },
      "y": {
        "label": "bounce height / cm",
        "max": 80,
        "step": 20
      },
      "gradientMeaning": "the fraction of the drop height the ball regains",
      "explanation": "The gradient is about 0.775: the ball regains this fraction of its height, so it keeps about this fraction of its gravitational potential energy each bounce. The rest is transferred by heating and sound.",
      "form": "practical",
      "table": [
        [
          "20",
          "15"
        ],
        [
          "40",
          "31"
        ],
        [
          "60",
          "46"
        ],
        [
          "80",
          "62"
        ],
        [
          "100",
          "77"
        ]
      ]
    },
    {
      "id": "energy-stores.p-x-energy-lost",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A ball's bounce-height-against-drop-height graph has a gradient of 0.77. What percentage of its energy does the ball lose at each bounce?",
      "answer": 23,
      "tolerance": 1,
      "explanation": "Gravitational potential energy is proportional to height, so the ball keeps 77% of its energy at each bounce and loses 100 − 77 = 23%.",
      "form": "practical",
      "unit": "%",
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "energy-stores.p-d-sankey",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "The Sankey diagram shows the energy transfers in a lamp. How much energy is wasted?",
      "answer": 150,
      "tolerance": 0.5,
      "explanation": "Energy is conserved: 200 J − 50 J of light = 150 J wasted, mostly heating the surroundings.",
      "form": "diagram",
      "unit": "J",
      "figure": {
        "alt": "Sankey diagram for a lamp: an input arrow of 200 J splits into a straight-on arrow of 50 J (light) and a downward-bending arrow of 150 J.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 130,
            "items": [
              {
                "poly": [
                  [
                    10,
                    30
                  ],
                  [
                    130,
                    30
                  ],
                  [
                    130,
                    90
                  ],
                  [
                    10,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    30
                  ],
                  [
                    215,
                    30
                  ],
                  [
                    228,
                    37
                  ],
                  [
                    215,
                    45
                  ],
                  [
                    130,
                    45
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    45
                  ],
                  [
                    130,
                    90
                  ],
                  [
                    165,
                    90
                  ],
                  [
                    165,
                    112
                  ],
                  [
                    156,
                    112
                  ],
                  [
                    178,
                    127
                  ],
                  [
                    200,
                    112
                  ],
                  [
                    190,
                    112
                  ],
                  [
                    190,
                    45
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "200 J in",
                "at": [
                  60,
                  64
                ],
                "anchor": "middle"
              },
              {
                "text": "light 50 J",
                "at": [
                  180,
                  22
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "energy-stores.p-d-sketch-pendulum",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "A pendulum is released from one side and swings to the other side in 1.0 s. Ignoring air resistance, sketch its kinetic energy against time for this 1.0 s.",
      "x": {
        "label": "time / s",
        "max": 1,
        "ticks": [
          0,
          0.5,
          1
        ]
      },
      "y": {
        "label": "kinetic energy",
        "max": 10
      },
      "segments": [
        {
          "from": 0,
          "to": 0.5,
          "shape": "rise",
          "label": "Speeds up: KE rises to a maximum at the lowest point"
        },
        {
          "from": 0.5,
          "to": 1,
          "shape": "fall",
          "label": "Slows down: KE falls back to zero"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          0.1,
          0.9
        ],
        [
          0.25,
          5
        ],
        [
          0.4,
          9
        ],
        [
          0.5,
          9.5
        ],
        [
          0.6,
          9
        ],
        [
          0.75,
          5
        ],
        [
          0.9,
          0.9
        ],
        [
          1,
          0
        ]
      ],
      "explanation": "KE is zero at each end (the bob stops), and greatest at the lowest point in the middle of the swing, where GPE is least.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.06,
          "tolY": 1,
          "label": "Zero at the start"
        },
        {
          "x": 1,
          "y": 0,
          "tolX": 0.06,
          "tolY": 1,
          "label": "Zero at the end"
        },
        {
          "x": 0.5,
          "y": 9.5,
          "tolX": 0.12,
          "tolY": 2.5,
          "label": "Maximum in the middle"
        }
      ],
      "modelSmooth": true
    },
  ],
  // practice-bank:end
};
