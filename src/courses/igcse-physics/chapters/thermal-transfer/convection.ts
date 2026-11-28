import type { Topic } from "../../schema";

export const convection: Topic = {
  id: "convection",
  title: "Convection",
  summary: "Why a heater warms the whole room, and a freezer compartment sits at the top of an old fridge. Convection currents in liquids and gases, and experiments to show them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A single radiator under a window warms a whole room, including the far corner, even though air is a poor conductor."],
      question: {
        kind: "mcq",
        id: "convection.room",
        question: "How does the energy get across the room?",
        options: [
          { text: "Warm air rises and moves around the room, carrying energy: a convection current", correct: true, feedback: "Yes. The air itself moves, carrying thermal energy with it." },
          { text: "By conduction through the air", feedback: "Air conducts very poorly. The air moves instead." },
          { text: "The walls conduct it", feedback: "The air circulates around the room." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Convection** is an important way thermal energy is transferred in **liquids and gases**. It can't happen in solids, because their particles can't move from place to place.",
      ],
    },
    {
      type: "name-it",
      term: "Convection current",
      statement: "When part of a liquid or gas is heated, it expands, so its density decreases and it rises. Cooler, denser liquid or gas sinks to take its place and is heated in turn. This circulation is a convection current, which carries thermal energy through the fluid.",
    },
    {
      type: "visual",
      visual: "convection-currents",
      caption: "Heat the water from one side. Follow the coloured dye: it rises above the flame, crosses the top, sinks on the far side and returns along the bottom.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "convection.fridge",
        question: "Why is the cooling unit at the top of a fridge?",
        options: [
          { text: "Air cooled at the top becomes denser and sinks, setting up a convection current through the fridge", correct: true, feedback: "Yes. Cooled air sinks, warmer air rises to be cooled." },
          { text: "Cold air rises", feedback: "Cold air is denser, so it sinks." },
          { text: "To keep it away from the food", feedback: "It's placed to set up a convection current." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Experiments:** drop a crystal of potassium manganate(VII) at the bottom of a beaker of water, near one side, and heat gently below it. Purple streams rise above the heat, spread across the top and sink on the other side. For air: a box with two chimneys and a candle under one; smoke from a smouldering straw held over the other chimney is drawn down into the box and out over the candle.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"heat rises.\""],
      question: {
        kind: "mcq",
        id: "convection.heat-rises",
        question: "What is a better, examiner-friendly explanation?",
        options: [
          { text: "Hot air expands, becomes less dense and rises; cooler, denser air sinks to replace it", correct: true, feedback: "Yes. It's the hot fluid that rises, because of its lower density." },
          { text: "Heat particles float upwards", feedback: "There are no heat particles; warm fluid rises because it is less dense." },
          { text: "The particles get lighter when heated", feedback: "Each particle's mass is unchanged; they spread out, so the density falls." },
          { text: "Cold rises and heat sinks", feedback: "It's the other way round." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "convection.teach",
      prompt: "Teach it: explain how a heater near the floor warms all the air in a room by convection.",
      modelAnswer:
        "The air next to the heater is heated. It expands, so its density decreases, and it rises. Cooler, denser air from elsewhere in the room sinks and flows in to take its place, where it is heated and rises in turn. This sets up a convection current that circulates around the room, carrying thermal energy to all of the air.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "convection.exam-where",
          question: "In which can convection NOT take place?",
          options: [
            { text: "A solid", correct: true, feedback: "Yes. Solid particles can't flow from place to place." },
            { text: "Water", feedback: "Convection happens in liquids." },
            { text: "Air", feedback: "Convection happens in gases." },
            { text: "Oil", feedback: "Oil is a liquid, so convection can happen." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "convection.exam-explain",
          question: "Explain, in terms of density, how a convection current is set up in a pan of water heated from below. [3]",
          modelAnswer: "The water at the bottom is heated and expands.\nIts density decreases, so it rises.\nCooler, denser water sinks to replace it and is heated in turn, so a convection current circulates.",
        },
        {
          format: "practical",
          kind: "written",
          id: "convection.exam-expt",
          question: "Describe an experiment to show convection currents in water. [3]",
          modelAnswer: "Place a crystal of potassium manganate(VII) at the bottom of a beaker of cold water, near one side.\nHeat the beaker gently, just below the crystal.\nThe purple colour rises above the heat, moves across the top, then sinks on the other side, showing the convection current.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Convection", meaning: "Transfer of thermal energy in liquids and gases by the movement of the fluid, caused by density changes." }],
      points: [
        "Heated fluid expands → density decreases → rises; cooler, denser fluid sinks → convection current.",
        "No convection in solids.",
        "Experiments: potassium manganate(VII) crystal in water; candle and smoke in a box with two chimneys.",
        "Examples: room heaters, fridge cooling units at the top, sea breezes, hot-water tanks.",
      ],
      mistakes: [
        "Don't write \"heat rises\": the warm fluid rises.",
        "Don't say particles get bigger or lighter.",
      ],
      examTips: [
        "Always use the word density in convection explanations.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "convection.p-fluids",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Convection is an important way of transferring thermal energy in…",
      "options": [
        {
          "text": "liquids and gases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "solids only",
          "feedback": "Solid particles can't flow."
        },
        {
          "text": "a vacuum",
          "feedback": "Convection needs a fluid."
        },
        {
          "text": "metals only",
          "feedback": "Metals conduct."
        }
      ]
    },
    {
      "id": "convection.p-rises",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When air is heated, it rises because it becomes…",
      "options": [
        {
          "text": "heavier",
          "feedback": "It becomes less dense."
        },
        {
          "text": "more dense",
          "feedback": "Warm air is less dense."
        },
        {
          "text": "colder",
          "feedback": "It is warmer."
        },
        {
          "text": "less dense",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "convection.p-heater-low",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the best place for a convector heater in a room?",
      "options": [
        {
          "text": "Anywhere: it makes no difference",
          "feedback": "Low down is best."
        },
        {
          "text": "Near the ceiling",
          "feedback": "Warm air would stay at the top."
        },
        {
          "text": "Near the floor",
          "correct": true,
          "feedback": "Yes. Warm air rises and circulates."
        },
        {
          "text": "Inside a cupboard",
          "feedback": "The air couldn't circulate."
        }
      ]
    },
    {
      "id": "convection.p-def-convection",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Name the method of thermal energy transfer that involves the movement of a liquid or gas.",
      "modelAnswer": "Convection.",
      "form": "definition"
    },
    {
      "id": "convection.p-desc-crystal",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a crystal of potassium manganate(VII) can show convection currents in water.",
      "modelAnswer": "Drop the crystal into a beaker of water near one side at the bottom.\nHeat the beaker gently just below the crystal.\nThe purple colour rises above the heat, spreads across the top and sinks on the other side.",
      "form": "descriptive"
    },
    {
      "id": "convection.p-x-candle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a box with two chimneys and a candle under one, smoke held over the other chimney is drawn down into the box. What does this show?",
      "options": [
        {
          "text": "Radiation from the candle",
          "feedback": "The air moves: convection."
        },
        {
          "text": "Convection: warm air rises above the candle and cooler air is drawn in",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Conduction through the box",
          "feedback": "The smoke moves with the air."
        },
        {
          "text": "Evaporation",
          "feedback": "It shows convection."
        }
      ],
      "form": "practical"
    },
    {
      "id": "convection.p-st-fridge",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a fridge, the cooling unit is near the top.",
      "parts": [
        {
          "kind": "written",
          "id": "convection.p-st-fridge-1",
          "question": "Explain what happens to the air near the cooling unit.",
          "modelAnswer": "It is cooled, becomes denser and sinks.\nWarmer air rises to take its place and is cooled in turn.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "convection.p-st-fridge-2",
          "question": "Name this movement of air.",
          "modelAnswer": "A convection current.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "convection.p-st-fridge-3",
          "question": "Why couldn't convection happen in the solid walls of the fridge?",
          "options": [
            {
              "text": "Solids are good insulators",
              "feedback": "Some are; but they can't flow."
            },
            {
              "text": "The particles in a solid can't flow",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Solids have no particles",
              "feedback": "They do."
            },
            {
              "text": "Solids are too cold",
              "feedback": "It's because they can't flow."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "convection.p-density",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a convection current, why does the heated fluid rise?",
      "options": [
        {
          "text": "It becomes denser",
          "feedback": "It becomes less dense."
        },
        {
          "text": "Heat rises by itself",
          "feedback": "The fluid rises because of lower density."
        },
        {
          "text": "It expands, so its density decreases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its particles become lighter",
          "feedback": "Each particle's mass is unchanged."
        }
      ]
    },
    {
      "id": "convection.p-sea-breeze",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "On a sunny day, the land heats up faster than the sea. Air over the land rises. What happens?",
      "options": [
        {
          "text": "Air flows from the land to the sea at ground level",
          "feedback": "Air moves in from the sea to replace the rising air."
        },
        {
          "text": "The sea boils",
          "feedback": "It doesn't."
        },
        {
          "text": "Cooler air from over the sea moves in: a sea breeze",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing: air doesn't move",
          "feedback": "A convection current forms."
        }
      ]
    },
    {
      "id": "convection.p-no-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can't convection occur in a solid?",
      "options": [
        {
          "text": "The particles can't move from place to place",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Solids have no particles",
          "feedback": "They do."
        },
        {
          "text": "Solids are always cold",
          "feedback": "Temperature isn't the reason."
        },
        {
          "text": "Solids don't expand",
          "feedback": "They do, a little."
        }
      ]
    },
    {
      "id": "convection.p-def-current",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a convection current.",
      "modelAnswer": "The circulating movement of a liquid or gas caused by heating, as warmer, less dense fluid rises and cooler, denser fluid sinks.",
      "form": "definition"
    },
    {
      "id": "convection.p-short-explain",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain, using the idea of density, why hot air rises.",
      "modelAnswer": "When air is heated it expands, so its density decreases.\nThe less dense warm air rises above the denser cooler air.",
      "form": "short"
    },
    {
      "id": "convection.p-desc-room",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how a convection current is set up in a room by a heater.",
      "modelAnswer": "Air next to the heater is warmed, expands and becomes less dense.\nThe warm air rises, and cooler, denser air sinks and moves towards the heater.\nThis cooler air is heated in turn, so a convection current circulates around the room.",
      "form": "descriptive"
    },
    {
      "id": "convection.p-prac-smoke",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe an experiment to show convection currents in air.",
      "modelAnswer": "Use a box with two chimneys and a window, with a lit candle under one chimney.\nHold a smouldering straw (smoke) above the other chimney.\nThe smoke is drawn down into the box and up out of the chimney above the candle, showing the convection current.",
      "form": "practical"
    },
    {
      "id": "convection.p-top-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A tank of water is heated only at the top. What happens?",
      "options": [
        {
          "text": "The water freezes at the bottom",
          "feedback": "It just stays cooler."
        },
        {
          "text": "The top water gets hot but little convection occurs, so the bottom stays cool",
          "correct": true,
          "feedback": "Yes. Hot water is less dense and stays at the top."
        },
        {
          "text": "The bottom heats first",
          "feedback": "Heat is applied at the top."
        },
        {
          "text": "Convection quickly mixes it all",
          "feedback": "Hot, less dense water stays at the top."
        }
      ]
    },
    {
      "id": "convection.p-kettle-element",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is the heating element at the bottom of an electric kettle?",
      "options": [
        {
          "text": "To keep it away from the lid",
          "feedback": "It's for convection."
        },
        {
          "text": "Heated water rises, setting up convection currents through all the water",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because water conducts well downwards",
          "feedback": "Water conducts poorly."
        },
        {
          "text": "Because hot water sinks",
          "feedback": "Hot water rises."
        }
      ]
    },
    {
      "id": "convection.p-glider",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Gliders and birds rise on \\\"thermals\\\". What are thermals?",
      "options": [
        {
          "text": "Wind from the sea",
          "feedback": "They rise from heated ground."
        },
        {
          "text": "Cold air sinking",
          "feedback": "Thermals rise."
        },
        {
          "text": "Radiation from the Sun",
          "feedback": "They are moving air."
        },
        {
          "text": "Rising currents of warm air heated by the ground",
          "correct": true,
          "feedback": "Yes. Convection currents."
        }
      ]
    },
    {
      "id": "convection.p-short-top",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why the freezer compartment of an old fridge is at the top.",
      "modelAnswer": "Air cooled by the freezer becomes denser and sinks, cooling the food below.\nWarmer air rises to be cooled, so a convection current circulates through the fridge.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
