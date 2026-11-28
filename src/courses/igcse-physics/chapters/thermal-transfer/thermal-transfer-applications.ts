import type { Topic } from "../../schema";

export const thermalTransferApplications: Topic = {
  id: "thermal-transfer-applications",
  title: "Thermal energy transfer in everyday life",
  summary: "Cooking pans, room heaters, a campfire and a car radiator. Applying conduction, convection and radiation, and (Extended) situations where more than one matters.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You sit beside a campfire. Your face, toward the fire, gets hot. A metal skewer in the flames soon burns your hand. Smoke and sparks rise straight up."],
      question: {
        kind: "mcq",
        id: "thermal-transfer-applications.campfire",
        question: "Which methods of thermal energy transfer are involved?",
        options: [
          { text: "All three: radiation to your face, conduction along the skewer, convection carrying hot gases up", correct: true, feedback: "Yes. Real situations often involve more than one method." },
          { text: "Only radiation", feedback: "The skewer conducts, and the rising smoke shows convection." },
          { text: "Only convection", feedback: "Your face is warmed by radiation, and the skewer by conduction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Heating a kitchen pan:** thermal energy is conducted through the metal base from the hob to the food; inside a pan of water or soup, convection currents spread the energy through the liquid. Handles are made of insulators.",
        "**Heating a room by convection:** a heater warms the air around it; the warm air rises, cooler air sinks to replace it, and a convection current circulates around the room.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "thermal-transfer-applications.heater",
        question: "Where should a convector heater be placed to warm a room best?",
        options: [
          { text: "Near the floor", correct: true, feedback: "Yes. Warm air rises from it and the convection current reaches the whole room." },
          { text: "Near the ceiling", feedback: "The warm air would stay at the top; the cold air would stay at the floor." },
          { text: "It doesn't matter", feedback: "Convection works best when the heat source is low down." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Combined transfers",
      statement: "Extended: in many applications more than one method is significant. A fire burning wood or coal heats a room mainly by radiation, while convection carries hot gases up the chimney and draws in fresh air. A car radiator: hot coolant transfers energy by conduction through the metal fins, and air flowing over the fins carries it away by convection (forced by the fan and the car's motion); a little is radiated.",
    },
    {
      type: "chat",
      messages: [
        "Reducing energy transfer: a **vacuum flask** has a vacuum between two glass walls (no conduction or convection across it), silvered surfaces (reducing radiation), and an insulating stopper (reducing convection and evaporation). Houses use loft insulation and cavity-wall foam (trapped air reduces conduction and convection) and double glazing.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a car radiator's fins are thin and close together."],
      question: {
        kind: "mcq",
        id: "thermal-transfer-applications.fins",
        question: "Why?",
        options: [
          { text: "They give a large surface area, so more energy is transferred to the air flowing past", correct: true, feedback: "Yes. More area means faster transfer by convection (and radiation)." },
          { text: "To make the radiator lighter", feedback: "Weight isn't the main reason; surface area is." },
          { text: "To stop air flowing through", feedback: "Air must flow through to carry energy away." },
          { text: "To insulate the engine", feedback: "The radiator's job is to remove energy, not keep it in." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "thermal-transfer-applications.teach",
      prompt: "Teach it: explain how a vacuum flask keeps a hot drink hot, naming the method of energy transfer reduced by each feature.",
      modelAnswer:
        "The vacuum between the double walls has no particles, so it stops thermal energy transfer by conduction and convection across the gap. The inside walls are silvered (shiny), so they are poor emitters and good reflectors of infrared radiation, reducing radiation. The stopper is made of an insulating material and closes the top, reducing conduction through it and stopping convection currents and evaporation from the top.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "thermal-transfer-applications.exam-pan",
          question: "Thermal energy passes through the metal base of a saucepan mainly by…",
          options: [
            { text: "conduction", correct: true, feedback: "Yes." },
            { text: "convection", feedback: "Convection happens in the liquid inside the pan, not in the solid base." },
            { text: "radiation", feedback: "The base is in contact with the hob, and metal conducts." },
            { text: "evaporation", feedback: "Evaporation is a change of state, not how energy crosses the base." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-transfer-applications.exam-room",
          question: "Explain how a heater on the floor heats the air in a room. [3]",
          modelAnswer: "The air near the heater is warmed, expands and becomes less dense.\nThe warm air rises and cooler, denser air sinks to replace it.\nA convection current circulates, carrying thermal energy around the room.",
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-transfer-applications.exam-fire",
          question: "**Extended:** a coal fire heats a room. Explain the roles of radiation and convection. [3]",
          modelAnswer: "The hot coals emit infrared radiation, which travels across the room and is absorbed by people and objects, warming them.\nHot gases from the fire are less dense and rise up the chimney by convection.\nThis draws cooler air from the room into the fire (and some warm air circulates in the room by convection).",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Pans: conduction through the metal base; convection in the liquid; insulating handles.",
        "Room heating: convection currents from a heater placed low down.",
        "Extended: coal/wood fire: radiation into the room, convection up the chimney.",
        "Extended: car radiator: conduction through fins, convection by moving air (large surface area).",
        "Vacuum flask: vacuum (conduction, convection), silvering (radiation), stopper (convection, evaporation).",
        "Insulation traps air, reducing conduction and convection.",
      ],
      mistakes: [
        "Don't say a vacuum stops radiation: radiation crosses a vacuum; silvering reduces it.",
      ],
      examTips: [
        "In combined questions, link each feature to one named method.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thermal-transfer-applications.p-pan-base",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Thermal energy travels through the metal base of a saucepan mainly by…",
      "options": [
        {
          "text": "radiation",
          "feedback": "The base touches the hob."
        },
        {
          "text": "evaporation",
          "feedback": "That's a change of state."
        },
        {
          "text": "convection",
          "feedback": "That's in the liquid inside."
        },
        {
          "text": "conduction",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-soup",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is thermal energy spread through soup heated in a pan?",
      "options": [
        {
          "text": "By convection currents in the soup",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It doesn't spread",
          "feedback": "Convection spreads it."
        },
        {
          "text": "By conduction only",
          "feedback": "Liquids conduct poorly."
        },
        {
          "text": "By radiation only",
          "feedback": "Convection spreads it through liquids."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-flask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The vacuum in a vacuum flask reduces energy transfer by…",
      "options": [
        {
          "text": "radiation only",
          "feedback": "Radiation crosses a vacuum; silvering reduces it."
        },
        {
          "text": "evaporation only",
          "feedback": "The stopper reduces that."
        },
        {
          "text": "conduction and convection",
          "correct": true,
          "feedback": "Yes. Both need particles."
        },
        {
          "text": "none of these",
          "feedback": "It reduces conduction and convection."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-duvet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does a thick duvet keep you warm?",
      "options": [
        {
          "text": "It traps air, a poor conductor, reducing energy transfer",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It reflects all radiation",
          "feedback": "Mainly it traps air."
        },
        {
          "text": "It produces heat",
          "feedback": "It reduces losses."
        },
        {
          "text": "It is a good conductor",
          "feedback": "It's an insulator."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-short-room",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a radiator under a window heats the whole room.",
      "modelAnswer": "Warm air rises from the radiator and cooler air moves in to replace it.\nThis convection current circulates around the room, carrying energy everywhere.",
      "form": "short"
    },
    {
      "id": "thermal-transfer-applications.p-calc-heater",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A heater has a power of 1500 W. Calculate the energy it transfers in 10 minutes.",
      "modelAnswer": "E = Pt = 1500 × 600.\nSo the energy transferred is E = 900 000 J.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Energy",
            "value": 900000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses E = Pt with t = 600 s: 1500 × 600",
            "eq": "power",
            "sub": "1500*600"
          }
        ]
      }
    },
    {
      "id": "thermal-transfer-applications.p-stopper",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a vacuum flask, the stopper mainly reduces energy transfer by…",
      "options": [
        {
          "text": "conduction through the vacuum",
          "feedback": "The vacuum stops that."
        },
        {
          "text": "convection and evaporation from the top",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "radiation from the walls",
          "feedback": "That's the silvering."
        },
        {
          "text": "nothing",
          "feedback": "It reduces convection and evaporation."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-silvered",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a vacuum flask, the silvered walls reduce energy transfer by…",
      "options": [
        {
          "text": "conduction",
          "feedback": "The vacuum stops conduction."
        },
        {
          "text": "radiation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "evaporation",
          "feedback": "The stopper does."
        },
        {
          "text": "convection",
          "feedback": "The vacuum and stopper deal with convection."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-loft",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Loft insulation (fibreglass) reduces energy loss mainly because…",
      "options": [
        {
          "text": "it reflects all radiation",
          "feedback": "Mainly it traps air."
        },
        {
          "text": "it traps air, which is a poor conductor, and stops convection",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it heats the loft",
          "feedback": "It reduces losses."
        },
        {
          "text": "fibreglass is a good conductor",
          "feedback": "It's a poor conductor."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-double",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Double glazing reduces energy loss because…",
      "options": [
        {
          "text": "it lets more radiation in",
          "feedback": "It reduces loss by conduction."
        },
        {
          "text": "glass is a good conductor",
          "feedback": "Glass is a poor conductor; the gap helps more."
        },
        {
          "text": "it is thicker paint",
          "feedback": "It's two panes with a gap."
        },
        {
          "text": "the gap between the panes reduces conduction (and convection if narrow)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-st-flask",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A vacuum flask keeps soup hot for hours.",
      "parts": [
        {
          "kind": "grid",
          "id": "thermal-transfer-applications.p-st-flask-1",
          "question": "Tick (✓) one box in each row to show which method of energy transfer each feature mainly reduces.",
          "columns": [
            "Conduction and convection",
            "Radiation",
            "Convection and evaporation"
          ],
          "rows": [
            {
              "label": "The vacuum between the walls",
              "answer": [
                0
              ]
            },
            {
              "label": "The silvered inner surfaces",
              "answer": [
                1
              ]
            },
            {
              "label": "The stopper",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "The vacuum has no particles, so it stops conduction and convection; silvering reflects and emits little radiation; the stopper stops convection and evaporation at the top.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "thermal-transfer-applications.p-st-flask-2",
          "question": "Explain why the vacuum cannot stop energy transfer by radiation.",
          "modelAnswer": "Radiation does not need a medium, so it can cross a vacuum.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "thermal-transfer-applications.p-st-flask-3",
          "question": "Suggest why the flask also keeps cold drinks cold.",
          "modelAnswer": "The same features reduce energy transfer into the flask from the warmer surroundings.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "thermal-transfer-applications.p-fire",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a coal fire heats people across a room mainly by…",
      "options": [
        {
          "text": "convection into the room",
          "feedback": "Most hot gas goes up the chimney."
        },
        {
          "text": "conduction through the air",
          "feedback": "Air conducts poorly."
        },
        {
          "text": "radiation",
          "correct": true,
          "feedback": "Yes. Convection mostly carries hot gases up the chimney."
        },
        {
          "text": "evaporation",
          "feedback": "That's not it."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-radiator-car",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a car radiator, how is energy transferred from the hot coolant to the air?",
      "options": [
        {
          "text": "Conduction through the metal fins, then convection by the moving air",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Convection through the metal",
          "feedback": "Metal is solid: conduction."
        },
        {
          "text": "Radiation only",
          "feedback": "Conduction and convection matter most."
        },
        {
          "text": "Evaporation of the coolant",
          "feedback": "The coolant stays inside."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-fins",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does a car radiator have many thin fins?",
      "options": [
        {
          "text": "A large surface area increases the rate of energy transfer to the air",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To store more coolant",
          "feedback": "It's for surface area."
        },
        {
          "text": "To stop air flowing",
          "feedback": "Air must flow through."
        },
        {
          "text": "To insulate the engine",
          "feedback": "It removes energy."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-igloo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can an igloo made of snow keep people warm?",
      "options": [
        {
          "text": "Snow is a good conductor",
          "feedback": "It's a poor conductor."
        },
        {
          "text": "Snow traps air and is a poor conductor, reducing energy loss",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Snow reflects all radiation inward",
          "feedback": "Mainly it insulates."
        },
        {
          "text": "Snow produces heat",
          "feedback": "It insulates."
        }
      ]
    },
    {
      "id": "thermal-transfer-applications.p-chimney",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does an open fire draw air into the room from under the doors?",
      "options": [
        {
          "text": "Hot gases rise up the chimney by convection, so air is drawn in to replace them",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Conduction through the door",
          "feedback": "It's convection."
        },
        {
          "text": "The fire pushes air in",
          "feedback": "Rising gases draw air in."
        },
        {
          "text": "Radiation pulls air",
          "feedback": "Radiation doesn't move air."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-def-insulation",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State why materials that trap air are good insulators.",
      "modelAnswer": "Air is a poor conductor, and trapping it stops convection currents forming.",
      "form": "definition"
    },
    {
      "id": "thermal-transfer-applications.p-short-radiator",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain the roles of conduction and convection in cooling a car engine with a radiator.",
      "modelAnswer": "Energy is conducted from the hot coolant through the metal walls and fins of the radiator.\nAir flowing over the fins (pushed by the fan and the car's motion) carries the energy away by convection.",
      "form": "short",
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-calc-insulate",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a house loses thermal energy at a rate of 3.2 kW. Insulation reduces this rate by 40%. Calculate the energy saved in one hour.",
      "modelAnswer": "Reduction in rate = 0.40 × 3200 = 1280 W.\nTime = 1 hour = 3600 s.\nEnergy saved = 1280 × 3600 = 4 608 000 J ≈ 4.6 MJ.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Energy saved",
            "value": 4608000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Reduction in power: 0.40 × 3200 = 1280 W",
            "value": 1280.0
          },
          {
            "text": "Uses E = Pt with t = 3600 s",
            "eq": "power",
            "value": 3600.0
          }
        ]
      }
    },
    {
      "id": "thermal-transfer-applications.p-desc-fire",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain how a wood fire in a fireplace heats a room, and why much of the energy is wasted.",
      "modelAnswer": "The burning wood emits infrared radiation, which travels across the room and is absorbed by people and objects.\nHot gases from the fire are less dense and rise up the chimney by convection.\nThese gases carry a lot of energy out of the room, so it is wasted.\nCold air is drawn into the room to replace them, cooling parts of the room.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "thermal-transfer-applications.p-desc-house",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Describe four ways of reducing energy loss from a house, and name the method of energy transfer each reduces.",
      "modelAnswer": "Loft insulation traps air, reducing conduction and convection through the roof.\nCavity-wall insulation fills the gap with foam, reducing convection (and conduction) in the cavity.\nDouble glazing has a gap between panes, reducing conduction.\nShiny foil behind radiators reflects infrared radiation back into the room (and draught excluders reduce convection).",
      "form": "descriptive"
    },
    {
      "id": "thermal-transfer-applications.p-st-campfire",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** campers sit around a fire and cook sausages on metal skewers.",
      "parts": [
        {
          "kind": "grid",
          "id": "thermal-transfer-applications.p-st-campfire-1",
          "question": "Tick (✓) one box in each row to show the main method of energy transfer.",
          "columns": [
            "Conduction",
            "Convection",
            "Radiation"
          ],
          "rows": [
            {
              "label": "Warming the campers' faces",
              "answer": [
                2
              ]
            },
            {
              "label": "Heating the handle of a metal skewer",
              "answer": [
                0
              ]
            },
            {
              "label": "Carrying sparks and smoke upwards",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Faces are warmed by infrared radiation; metal skewers conduct; hot gases rise by convection.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "thermal-transfer-applications.p-st-campfire-2",
          "question": "Explain why the campers feel cold on their backs.",
          "modelAnswer": "Their backs face away from the fire, so they receive little radiation.\nThey are losing energy to the cold surroundings (by convection and radiation) faster than they gain it.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-transfer-applications.p-st-campfire-3",
          "question": "Explain why a wooden handle on the skewer would help.",
          "modelAnswer": "Wood is a thermal insulator, so it conducts energy to the hand slowly.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
