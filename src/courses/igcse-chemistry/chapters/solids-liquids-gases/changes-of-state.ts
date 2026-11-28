import type { Topic } from "../../schema";

export const changesOfState: Topic = {
  id: "changes-of-state",
  title: "Changes of state: melting, boiling, evaporating",
  summary: "Washing dries on a line at 25 °C, far below water's boiling point. Melting, boiling, evaporating, freezing and condensing, and (Extended) what the particles are doing in each.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Wet clothes hung outside on a warm day are dry by the afternoon. The air is only about 25 °C, and water boils at 100 °C."],
      question: {
        kind: "mcq",
        id: "changes-of-state.washing",
        question: "Where did the water go?",
        options: [
          { text: "It evaporated: it turned into water vapour in the air, without boiling", correct: true, feedback: "Yes. A liquid can turn into a gas below its boiling point. That's evaporation." },
          { text: "It soaked into the clothes", feedback: "The clothes end up dry, so the water has left them. It went into the air as water vapour." },
          { text: "It boiled, because the sun is hot", feedback: "The water never reached 100 °C. It changed into a gas without boiling: that's evaporation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "There are five changes of state to know. Heating: **melting** (solid → liquid), **boiling** and **evaporating** (liquid → gas).",
        "Cooling: **condensing** (gas → liquid) and **freezing** (liquid → solid).",
        "A pure substance melts at its **melting point** and freezes at the same temperature. It boils at its **boiling point**, and its gas condenses at that temperature.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "changes-of-state.ethanol",
        question: "Ethanol melts at −114 °C and boils at 78 °C. What is its state at room temperature, 25 °C?",
        options: [
          { text: "Liquid", correct: true, feedback: "Yes. 25 °C is above its melting point but below its boiling point." },
          { text: "Solid", feedback: "To be solid, it would have to be below −114 °C. 25 °C is far above that." },
          { text: "Gas", feedback: "To be a gas, it would have to be above 78 °C (its boiling point)." },
        ],
      },
      after: ["The rule: below the melting point, solid; between melting and boiling points, liquid; above the boiling point, gas."],
    },
    {
      type: "chat",
      messages: [
        "Boiling and evaporating both turn a liquid into a gas, but they are different.",
        "**Evaporation** happens only at the surface of the liquid, at any temperature below the boiling point, and it is slow. **Boiling** happens throughout the liquid (you see bubbles of gas forming inside it), only at the boiling point, and it is fast.",
      ],
    },
    {
      type: "name-it",
      term: "Changes of state",
      statement: "Melting: solid to liquid. Boiling: liquid to gas, throughout the liquid, at the boiling point. Evaporation: liquid to gas, at the surface, below the boiling point. Condensation: gas to liquid. Freezing: liquid to solid.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "changes-of-state.bubbles",
        question: "A pan of water at 100 °C has large bubbles forming all through it. Is it boiling or evaporating?",
        options: [
          { text: "Boiling: gas is forming throughout the liquid, at the boiling point", correct: true, feedback: "Yes. Bubbles inside the liquid are the sign of boiling." },
          { text: "Evaporating, because water vapour is leaving the surface", feedback: "Some evaporation happens too, but bubbles throughout the liquid at 100 °C mean it is boiling." },
          { text: "Neither: it is condensing", feedback: "Condensing is gas turning to liquid. Here liquid is turning to gas." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** now explain each change with particles. Heating gives the particles more kinetic energy, so they move (or vibrate) faster.",
        "**Melting:** solid particles vibrate more and more until they have enough energy to overcome some of the forces of attraction holding them in fixed positions. They can now move around each other: a liquid.",
        "**Boiling:** the particles gain enough energy to overcome the forces of attraction between them completely. They escape and move far apart: a gas.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a puddle evaporates on a cool day, even though the water is nowhere near 100 °C."],
      question: {
        kind: "mcq",
        id: "changes-of-state.evap-why",
        question: "How can any particles escape from the water below its boiling point?",
        options: [
          { text: "The particles have a range of energies; the most energetic ones at the surface have enough energy to escape", correct: true, feedback: "Yes. Not every particle has the same energy. The fastest ones near the surface break free; that's why evaporation is slow and happens only at the surface." },
          { text: "The sun heats the surface water to 100 °C", feedback: "The puddle doesn't reach 100 °C. Evaporation happens well below the boiling point." },
          { text: "All the particles slowly gain enough energy together", feedback: "Particles have different energies. Only the most energetic ones, at the surface, escape." },
          { text: "The water particles break apart into hydrogen and oxygen", feedback: "Evaporation is a change of state, not a chemical change: the water particles stay as water, now as a gas." },
        ],
      },
      after: [
        "Cooling works the other way. **Condensing:** gas particles lose energy, slow down, and the forces of attraction pull them close together into a liquid. **Freezing:** liquid particles lose energy until the forces hold them in fixed positions in a regular arrangement.",
      ],
    },
    {
      type: "trap",
      messages: ["You take a cold can of drink out of the fridge. Within a minute its outside is covered in tiny drops of water."],
      question: {
        kind: "mcq",
        id: "changes-of-state.can",
        question: "Where does the water come from?",
        options: [
          { text: "Water vapour in the air condenses on the cold surface of the can", correct: true, feedback: "Yes. Air always contains some water vapour. Next to the cold can it cools, and condenses into liquid water." },
          { text: "Drink seeps out through the metal", feedback: "The metal is sealed; the drops are pure water, and they come from the air." },
          { text: "The can is melting", feedback: "Metal melts at hundreds of degrees. The drops are water from the air." },
          { text: "The cold can freezes the air", feedback: "The drops are liquid water. Water vapour from the air condenses on the cold can." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The table gives melting and boiling points. State the physical state of each substance at 25 °C and at 100 °C.\nOxygen: mp −218 °C, bp −183 °C. Sulfur: mp 115 °C, bp 445 °C. Mercury: mp −39 °C, bp 357 °C.",
      steps: [
        "Oxygen: 25 °C and 100 °C are both above its boiling point (−183 °C), so it is a gas at both.",
        "Sulfur: 25 °C and 100 °C are both below its melting point (115 °C), so it is a solid at both.",
        "Mercury: 25 °C and 100 °C are both between −39 °C and 357 °C, so it is a liquid at both.",
      ],
      answer: "Oxygen: gas, gas. Sulfur: solid, solid. Mercury: liquid, liquid.",
    },
    {
      type: "explain-it",
      id: "changes-of-state.teach",
      prompt: "Teach it: explain to a friend the difference between evaporation and boiling. (Extended: use particles to explain why evaporation can happen below the boiling point.)",
      modelAnswer:
        "Both turn a liquid into a gas. Evaporation happens only at the surface of the liquid, at temperatures below the boiling point, and is slow. Boiling happens throughout the liquid, with bubbles forming inside it, and only at the boiling point. Extended: particles in a liquid have a range of energies; at the surface, the most energetic particles have enough energy to overcome the forces of attraction and escape, so evaporation can happen below the boiling point.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "changes-of-state.exam-condense",
          question: "Which change of state is condensation?",
          options: [
            { text: "gas to liquid", correct: true, feedback: "Yes. Condensation: gas → liquid." },
            { text: "liquid to gas", feedback: "That's boiling or evaporation." },
            { text: "liquid to solid", feedback: "That's freezing." },
            { text: "solid to liquid", feedback: "That's melting." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "changes-of-state.exam-differences",
          question: "State two differences between evaporation and boiling. [2]",
          modelAnswer: "Evaporation happens only at the surface of the liquid, but boiling happens throughout the liquid.\nEvaporation happens at temperatures below the boiling point, but boiling happens only at the boiling point.",
        },
        {
          format: "structured",
          kind: "written",
          id: "changes-of-state.exam-melting",
          question: "**Extended:** explain, in terms of particles, what happens when a solid melts. [3]",
          modelAnswer: "The particles gain (kinetic) energy and vibrate faster.\nThey gain enough energy to overcome the forces of attraction holding them in fixed positions.\nThe particles can then move around (slide past) each other, so the substance becomes a liquid.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Melting point", meaning: "The temperature at which a solid turns into a liquid (the same temperature at which the liquid freezes)." },
        { term: "Boiling point", meaning: "The temperature at which a liquid boils, turning into a gas throughout the liquid." },
        { term: "Evaporation", meaning: "A liquid turning into a gas at its surface, at a temperature below its boiling point." },
      ],
      points: [
        "Melting: solid → liquid. Freezing: liquid → solid. Boiling and evaporation: liquid → gas. Condensation: gas → liquid.",
        "State at a temperature: below the melting point solid; between the two points liquid; above the boiling point gas.",
        "Boiling: throughout the liquid, at the boiling point, fast, with bubbles. Evaporation: at the surface, below the boiling point, slow.",
        "Extended: heating gives particles more kinetic energy. Melting: enough energy to overcome the forces holding them in fixed positions. Boiling: enough to overcome the forces of attraction completely, so they move far apart.",
        "Extended: evaporation happens because the most energetic particles at the surface escape. Condensing and freezing: particles lose energy and the forces of attraction pull them together.",
      ],
      mistakes: [
        "Don't say boiling happens at the surface: that's evaporation.",
        "Don't say particles melt or boil: the substance does.",
        "Don't say evaporation needs 100 °C: puddles evaporate on cold days.",
      ],
      examTips: [
        "\"Explain in terms of particles\" answers mention energy, forces of attraction, and the new arrangement or motion.",
        "In a data table, compare the given temperature with both the melting point and the boiling point before stating the state.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "changes-of-state.p-name-melt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the name of the change from a solid to a liquid?",
      "options": [
        {
          "text": "freezing",
          "feedback": "Freezing is the reverse: liquid → solid."
        },
        {
          "text": "evaporating",
          "feedback": "Evaporating is liquid → gas."
        },
        {
          "text": "condensing",
          "feedback": "Condensing is gas → liquid."
        },
        {
          "text": "melting",
          "correct": true,
          "feedback": "Yes. Solid → liquid is melting."
        }
      ]
    },
    {
      "id": "changes-of-state.p-mirror",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "After a hot shower, the bathroom mirror is covered in tiny drops of water. Which change of state has happened?",
      "options": [
        {
          "text": "condensation",
          "correct": true,
          "feedback": "Yes. Water vapour in the air cools on the cold mirror and turns into liquid water."
        },
        {
          "text": "evaporation",
          "feedback": "Evaporation makes water vapour from liquid water; the drops on the mirror are the reverse."
        },
        {
          "text": "freezing",
          "feedback": "The drops are liquid, not ice."
        },
        {
          "text": "melting",
          "feedback": "Nothing solid is involved: water vapour becomes liquid water."
        }
      ]
    },
    {
      "id": "changes-of-state.p-salt-state",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Sodium chloride melts at 801 °C and boils at 1413 °C. What is its state at 25 °C?",
      "options": [
        {
          "text": "gas",
          "feedback": "It would only be a gas above 1413 °C."
        },
        {
          "text": "liquid",
          "feedback": "It would only be liquid between 801 °C and 1413 °C."
        },
        {
          "text": "a mixture of liquid and gas",
          "feedback": "Liquid and gas are only both present at the boiling point, 1413 °C."
        },
        {
          "text": "solid",
          "correct": true,
          "feedback": "Yes. 25 °C is below its melting point."
        }
      ]
    },
    {
      "id": "changes-of-state.p-freeze-water",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "At which temperature does pure water freeze?",
      "options": [
        {
          "text": "4 °C",
          "feedback": "Water is densest at 4 °C, but it freezes at 0 °C."
        },
        {
          "text": "0 °C",
          "correct": true,
          "feedback": "Yes. Pure water freezes at 0 °C, the same temperature at which ice melts."
        },
        {
          "text": "−10 °C",
          "feedback": "Pure water freezes at 0 °C; colder freezers just freeze it faster."
        },
        {
          "text": "100 °C",
          "feedback": "100 °C is the boiling point of pure water."
        }
      ]
    },
    {
      "id": "changes-of-state.p-def-mp",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the melting point of a substance.",
      "modelAnswer": "It is the temperature at which the solid substance turns into a liquid.",
      "form": "definition"
    },
    {
      "id": "changes-of-state.p-def-evap",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by evaporation.",
      "modelAnswer": "Evaporation is a liquid turning into a gas at its surface, at a temperature below its boiling point.",
      "form": "definition"
    },
    {
      "id": "changes-of-state.p-calc-bromine",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Bromine melts at −7 °C and boils at 59 °C. Calculate the range of temperatures over which bromine is a liquid.",
      "modelAnswer": "Range = boiling point − melting point = 59 − (−7).\nSo bromine is a liquid over a range of 66 °C (from −7 °C to 59 °C).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Range of temperatures",
            "value": 66.0,
            "unit": "°C"
          }
        ],
        "method": [
          {
            "text": "Subtracts the melting point from the boiling point: 59 − (−7)",
            "sub": [
              "59-(-7)",
              "59+7"
            ]
          }
        ]
      }
    },
    {
      "id": "changes-of-state.p-desc-boil-evap",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe three differences between evaporation and boiling.",
      "modelAnswer": "Evaporation happens only at the surface of a liquid, but boiling happens throughout the liquid.\nEvaporation happens at temperatures below the boiling point, but boiling happens only at the boiling point.\nEvaporation is slow, but boiling is fast, with bubbles of gas forming inside the liquid.",
      "form": "descriptive"
    },
    {
      "id": "changes-of-state.p-st-puddle",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "After a rain shower, a puddle forms on a path. Two hours later, on a warm day, the puddle has gone. The air temperature was 26 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "changes-of-state.p-st-puddle-1",
          "question": "Name the change of state that made the puddle disappear.",
          "modelAnswer": "Evaporation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "changes-of-state.p-st-puddle-2",
          "question": "State the state of the water after this change.",
          "modelAnswer": "A gas (water vapour).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "changes-of-state.p-st-puddle-3",
          "question": "Describe the separation and motion of the particles in liquid water.",
          "modelAnswer": "The particles are touching (close together).\nThey move around (slide past) each other.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "changes-of-state.p-st-puddle-4",
          "question": "Which change would make the puddle disappear faster?",
          "options": [
            {
              "text": "putting a cover over the puddle",
              "feedback": "A cover traps the vapour, slowing evaporation."
            },
            {
              "text": "a lower air temperature",
              "feedback": "Cooler water evaporates more slowly."
            },
            {
              "text": "a higher air temperature",
              "correct": true,
              "feedback": "Yes. Particles with more energy evaporate faster."
            },
            {
              "text": "a deeper puddle with the same surface area",
              "feedback": "Evaporation happens at the surface, so more depth doesn't help it go faster."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "changes-of-state.p-st-table",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "The table shows the melting points and boiling points of four substances.\n\n| substance | melting point / °C | boiling point / °C |\n|---|---|---|\n| A | −210 | −196 |\n| B | −39 | 357 |\n| C | 44 | 280 |\n| D | 1538 | 2862 |",
      "parts": [
        {
          "kind": "written",
          "id": "changes-of-state.p-st-table-1",
          "question": "State which substance is a gas at 25 °C.",
          "modelAnswer": "Substance A.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "changes-of-state.p-st-table-2",
          "question": "State which substance is a liquid at 25 °C.",
          "modelAnswer": "Substance B.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "changes-of-state.p-st-table-3",
          "question": "State the physical state of substance C at 100 °C. Explain your answer.",
          "modelAnswer": "Substance C is a liquid at 100 °C.\n100 °C is above its melting point (44 °C) but below its boiling point (280 °C).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "changes-of-state.p-st-table-4",
          "question": "Which substance has the strongest forces of attraction between its particles?",
          "options": [
            {
              "text": "D",
              "correct": true,
              "feedback": "Yes. It has by far the highest melting and boiling points, so the most energy is needed to separate its particles."
            },
            {
              "text": "B",
              "feedback": "B's melting and boiling points are much lower than D's."
            },
            {
              "text": "A",
              "feedback": "A has the lowest melting and boiling points: the weakest forces."
            },
            {
              "text": "C",
              "feedback": "C's melting and boiling points are much lower than D's."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "changes-of-state.p-state-at",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Ethanoic acid melts at 17 °C and boils at 118 °C. A bottle of it is stored in a cold laboratory at 10 °C. What state is it in?",
      "options": [
        {
          "text": "gas",
          "feedback": "It is a gas only above 118 °C."
        },
        {
          "text": "liquid",
          "feedback": "It is a liquid only between 17 °C and 118 °C."
        },
        {
          "text": "liquid and gas",
          "feedback": "That only happens at its boiling point."
        },
        {
          "text": "solid",
          "correct": true,
          "feedback": "Yes. 10 °C is below its melting point (17 °C), so it freezes in a cold lab."
        }
      ]
    },
    {
      "id": "changes-of-state.p-frost",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "On a freezing night, water vapour in the air turns into ice crystals on car windscreens. The water vapour first turns into liquid water on the cold glass, then into ice. Which two changes of state happen, in order?",
      "options": [
        {
          "text": "evaporation, then freezing",
          "feedback": "Evaporation is liquid → gas. Here the vapour (gas) becomes liquid: condensation."
        },
        {
          "text": "freezing, then condensation",
          "feedback": "The order is the other way: condensing first, then freezing."
        },
        {
          "text": "melting, then condensation",
          "feedback": "Melting is solid → liquid. Here gas becomes liquid, then solid."
        },
        {
          "text": "condensation, then freezing",
          "correct": true,
          "feedback": "Yes. Gas → liquid (condensing), then liquid → solid (freezing)."
        }
      ]
    },
    {
      "id": "changes-of-state.p-boil-where",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement about boiling is correct?",
      "options": [
        {
          "text": "It happens at any temperature",
          "feedback": "Evaporation happens at any temperature; boiling only at the boiling point."
        },
        {
          "text": "It happens only at the surface of the liquid",
          "feedback": "That describes evaporation."
        },
        {
          "text": "It happens throughout the liquid, at the boiling point",
          "correct": true,
          "feedback": "Yes. Bubbles of gas form all through the liquid."
        },
        {
          "text": "It is a change from gas to liquid",
          "feedback": "That's condensation. Boiling is liquid → gas."
        }
      ]
    },
    {
      "id": "changes-of-state.p-ke-melt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** when a solid melts, what must the particles gain enough energy to do?",
      "options": [
        {
          "text": "break into smaller particles",
          "feedback": "Particles stay the same; melting is a physical change."
        },
        {
          "text": "stop vibrating",
          "feedback": "They move more, not less."
        },
        {
          "text": "overcome the forces of attraction that hold them in fixed positions",
          "correct": true,
          "feedback": "Yes. Then they can move around each other, as in a liquid."
        },
        {
          "text": "escape completely from each other",
          "feedback": "That's boiling. In melting the particles stay touching."
        }
      ],
      "extended": true
    },
    {
      "id": "changes-of-state.p-def-bp",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by the boiling point of a liquid.",
      "modelAnswer": "It is the temperature at which the liquid boils, turning into a gas throughout the liquid.",
      "form": "definition"
    },
    {
      "id": "changes-of-state.p-short-mp-water",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Ice cubes from a freezer at −18 °C are put into a glass of water at room temperature. State and explain what happens to the ice.",
      "modelAnswer": "The ice warms up and melts.\nThe room temperature is above the melting point of ice (0 °C), so the ice turns into liquid water.",
      "form": "short"
    },
    {
      "id": "changes-of-state.p-desc-condense",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe what you would see if a cold glass is held above a pan of boiling water, and name the changes of state involved.",
      "modelAnswer": "Bubbles form throughout the water in the pan as it boils: liquid water turns into water vapour (boiling).\nThe water vapour rises and touches the cold glass.\nDrops of liquid water form on the glass as the water vapour cools and condenses.",
      "form": "descriptive"
    },
    {
      "id": "changes-of-state.p-evap-cool",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** after swimming, you feel cold as water evaporates from your skin. Which statement explains why?",
      "options": [
        {
          "text": "Evaporation only happens at 100 °C",
          "feedback": "Evaporation happens below the boiling point, at the surface."
        },
        {
          "text": "All the water particles slow down together",
          "feedback": "Only the fastest particles escape; that lowers the average."
        },
        {
          "text": "The most energetic water particles escape, so the average energy of those left falls",
          "correct": true,
          "feedback": "Yes. Losing the fastest particles lowers the average kinetic energy, so the remaining water (and your skin) cools."
        },
        {
          "text": "The water particles absorb cold from the air",
          "feedback": "There's no such thing as 'absorbing cold'. The water loses its most energetic particles."
        }
      ],
      "extended": true
    },
    {
      "id": "changes-of-state.p-boil-forces",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** liquid X boils at 35 °C and liquid Y boils at 118 °C. Which statement is correct?",
      "options": [
        {
          "text": "The particles of X are heavier than those of Y",
          "feedback": "A lower boiling point points to weaker forces between particles; you can't tell mass from this alone."
        },
        {
          "text": "X evaporates more slowly than Y at room temperature",
          "feedback": "X, with weaker forces, evaporates faster."
        },
        {
          "text": "Y is a gas at 50 °C",
          "feedback": "50 °C is below Y's boiling point, so Y is liquid."
        },
        {
          "text": "The forces of attraction between particles are stronger in Y than in X",
          "correct": true,
          "feedback": "Yes. More energy (a higher temperature) is needed to separate Y's particles."
        }
      ],
      "extended": true
    },
    {
      "id": "changes-of-state.p-sealed-flask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A little water is left in a sealed flask on a sunny windowsill. In the afternoon the inside of the flask is misty with drops of water; at night more drops appear on the glass. Which describes what happens?",
      "options": [
        {
          "text": "Water boils in the sunshine and the steam freezes on the glass",
          "feedback": "The water never reaches 100 °C, and the drops are liquid, not ice."
        },
        {
          "text": "The glass melts slightly",
          "feedback": "Glass melts at hundreds of degrees; the drops are water."
        },
        {
          "text": "New water is made by the sunlight",
          "feedback": "No new water is made; it just changes state."
        },
        {
          "text": "Water evaporates in the warmth and the vapour condenses on the cooler glass",
          "correct": true,
          "feedback": "Yes. Evaporation then condensation; the total mass in the sealed flask doesn't change."
        }
      ]
    },
    {
      "id": "changes-of-state.p-short-evap-surface",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** water in a wide, shallow dish evaporates faster than the same volume of water in a narrow glass. Explain why.",
      "modelAnswer": "Evaporation happens only at the surface of the liquid.\nThe shallow dish has a larger surface area, so more particles at the surface have enough energy to escape each second.",
      "form": "short",
      "extended": true
    },
    {
      "id": "changes-of-state.p-desc-melt-boil",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain, in terms of particles and energy, what happens as liquid water is heated from 20 °C until it has all boiled away.",
      "modelAnswer": "As the water is heated, the particles gain kinetic energy and move faster, so the temperature rises.\nAt 100 °C (the boiling point) the energy supplied is used to overcome the forces of attraction between the particles, so the temperature stays constant.\nThe particles escape from the liquid and move far apart, quickly and randomly, as a gas (steam).",
      "form": "descriptive",
      "extended": true
    },
  ],
  // practice-bank:end
};
