import type { Topic } from "../../schema";

export const thermalExpansion: Topic = {
  id: "thermal-expansion",
  title: "Thermal expansion",
  summary: "Bridges have gaps, power cables sag in summer, and a jar lid loosens under hot water. How solids, liquids and gases expand when heated, and why gases expand most.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A metal jar lid is stuck tight. You run hot water over the lid for a minute, and now it twists off easily."],
      question: {
        kind: "mcq",
        id: "thermal-expansion.lid",
        question: "Why?",
        options: [
          { text: "The metal lid expanded more than the glass jar when heated", correct: true, feedback: "Yes. Most materials expand when heated, and metals expand more than glass." },
          { text: "The hot water melted the lid", feedback: "Metal doesn't melt in hot water; it expands slightly." },
          { text: "The jar shrank", feedback: "The jar was barely heated; the lid expanded." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Thermal expansion:** when a solid, liquid or gas is heated (at constant pressure), it expands; when it cools, it contracts. For the same temperature rise, gases expand much more than liquids, and liquids more than solids.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "thermal-expansion.order",
        question: "Equal volumes of air, water and steel are heated by 50 °C. Which expands the most?",
        options: [
          { text: "Air", correct: true, feedback: "Yes. Gases expand far more than liquids, which expand more than solids." },
          { text: "Water", feedback: "Water expands more than steel but much less than air." },
          { text: "Steel", feedback: "Solids expand the least." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Applications and consequences: **gaps** in railway tracks and **expansion joints** in bridges, so they can expand in summer without buckling. Overhead **power cables** are hung slack so they don't snap when they contract in winter. **Liquid-in-glass thermometers** use the expansion of a liquid up a narrow tube. Hot rivets contract as they cool, pulling metal plates tightly together.",
      ],
    },
    {
      type: "name-it",
      term: "Why gases expand most",
      statement: "Extended: in a solid, strong forces hold the particles close together in fixed positions; heating makes them vibrate more, so they move slightly further apart. In a liquid the forces are weaker, so the particles move further apart. In a gas the forces are tiny, so the faster particles spread out much more.",
    },
    {
      type: "trap",
      messages: ["A student says: \"when a metal rod expands, its particles get bigger.\""],
      question: {
        kind: "mcq",
        id: "thermal-expansion.particles",
        question: "What should they say?",
        options: [
          { text: "The particles vibrate more and move slightly further apart; their size doesn't change", correct: true, feedback: "Yes. Expansion is about the spacing between particles." },
          { text: "The particles get bigger", feedback: "That's the trap: particles don't grow." },
          { text: "More particles are made", feedback: "The number of particles stays the same." },
          { text: "The particles stop vibrating", feedback: "They vibrate more, not less." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "thermal-expansion.teach",
      prompt: "Teach it: explain why a railway track has small gaps between its rails, using what happens to the particles of the steel.",
      modelAnswer:
        "On a hot day the steel rails are heated, so their particles vibrate more and move slightly further apart: the rails expand and get longer. Without gaps, the expanding rails would push against each other and could buckle. The gaps give the rails room to expand.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "thermal-expansion.exam-cable",
          question: "Why are overhead power cables hung so that they sag?",
          options: [
            { text: "So they don't snap when they contract in cold weather", correct: true, feedback: "Yes." },
            { text: "So they expand more in summer", feedback: "The slack gives room to contract in winter." },
            { text: "To reduce electrical resistance", feedback: "The sag is about thermal contraction." },
            { text: "So that birds can't land on them", feedback: "It's about contraction in the cold." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-expansion.exam-apps",
          question: "Describe two everyday consequences of thermal expansion. [2]",
          modelAnswer: "Bridges have expansion joints so they can expand on hot days without damage.\nRailway tracks have gaps between rails so they don't buckle when they expand (or power cables sag, liquid-in-glass thermometers).",
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-expansion.exam-order",
          question: "**Extended:** explain why a gas expands much more than a solid for the same rise in temperature. [2]",
          modelAnswer: "In a solid, strong forces hold the particles close together in fixed positions, so they can only move slightly further apart.\nIn a gas the forces between particles are very small, so as they move faster they spread out much more.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Thermal expansion", meaning: "The increase in size of a solid, liquid or gas when it is heated." }],
      points: [
        "For the same temperature rise: gases expand most, then liquids, then solids.",
        "Applications/consequences: gaps in rails, expansion joints in bridges, sagging power cables, liquid-in-glass thermometers, hot rivets.",
        "Extended: weaker forces between particles allow greater expansion.",
      ],
      mistakes: [
        "Don't say the particles expand.",
      ],
      examTips: [
        "Say what happens to the particles: they move (vibrate) more and their separation increases.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thermal-expansion.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For the same rise in temperature, which expands the most?",
      "options": [
        {
          "text": "A solid",
          "feedback": "Solids expand least."
        },
        {
          "text": "They all expand equally",
          "feedback": "Gases expand most."
        },
        {
          "text": "A liquid",
          "feedback": "Liquids expand less than gases."
        },
        {
          "text": "A gas",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-rail-gaps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why are small gaps left between sections of railway track?",
      "options": [
        {
          "text": "To make the train quieter",
          "feedback": "They make it noisier; they're for expansion."
        },
        {
          "text": "So the rails can expand on hot days without buckling",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To let rain drain away",
          "feedback": "The gaps are for expansion."
        },
        {
          "text": "To save steel",
          "feedback": "They allow for expansion."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-contract",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What happens to a metal rod when it is cooled?",
      "options": [
        {
          "text": "It contracts (gets shorter)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It expands",
          "feedback": "Cooling makes it contract."
        },
        {
          "text": "Its mass decreases",
          "feedback": "Its mass stays the same."
        },
        {
          "text": "It melts",
          "feedback": "Cooling doesn't melt it."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-thermometer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A liquid-in-glass thermometer works because…",
      "options": [
        {
          "text": "the liquid's mass increases",
          "feedback": "Its volume increases, not its mass."
        },
        {
          "text": "the glass melts",
          "feedback": "The glass doesn't melt."
        },
        {
          "text": "the liquid expands as it gets hotter and rises up the tube",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the liquid evaporates",
          "feedback": "The liquid expands."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-lid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A stuck metal lid on a glass jar is held under hot water and then opens easily. Why?",
      "options": [
        {
          "text": "The hot water lubricates the lid",
          "feedback": "It's about expansion."
        },
        {
          "text": "The metal lid expands more than the glass",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The jar contracts",
          "feedback": "The jar barely changes."
        },
        {
          "text": "The glass expands more than the lid",
          "feedback": "The metal expands more."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-def-expansion",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by thermal expansion.",
      "modelAnswer": "The increase in the size (volume) of a substance when its temperature increases.",
      "form": "definition"
    },
    {
      "id": "thermal-expansion.p-short-bridge",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why bridges are built with expansion joints.",
      "modelAnswer": "On hot days the bridge expands (gets longer).\nThe joints give it room to expand without damage (buckling or cracking).",
      "form": "short"
    },
    {
      "id": "thermal-expansion.p-desc-apps",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe three everyday applications or consequences of thermal expansion.",
      "modelAnswer": "Gaps are left between railway rails so they don't buckle in summer.\nPower cables are hung loosely so they don't snap when they contract in winter.\nLiquid-in-glass thermometers use the expansion of a liquid up a thin tube.",
      "form": "descriptive"
    },
    {
      "id": "thermal-expansion.p-x-cable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An engineer wants to measure how much a 10 m metal wire expands when heated by 20 °C. The expansion is about 2 mm. Which instrument is most suitable?",
      "options": [
        {
          "text": "A measuring cylinder",
          "feedback": "That measures volume."
        },
        {
          "text": "A thermometer",
          "feedback": "That measures temperature."
        },
        {
          "text": "A metre rule",
          "feedback": "Its 1 mm divisions are too coarse for a 2 mm change."
        },
        {
          "text": "A micrometer or a scale with a fine (0.1 mm) resolution",
          "correct": true,
          "feedback": "Yes. The change is tiny."
        }
      ],
      "form": "practical"
    },
    {
      "id": "thermal-expansion.p-st-power",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Overhead power cables are hung between pylons. In summer the cables sag more than in winter.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-power-1",
          "question": "Explain why the cables sag more in summer.",
          "modelAnswer": "In summer the cables are hotter, so they expand (get longer).\nLonger cables hang lower between the pylons.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-power-2",
          "question": "Explain why the cables must not be put up tight in summer.",
          "modelAnswer": "In winter they would contract (get shorter).\nTight cables could snap (or pull the pylons) when they contract.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-st-power-3",
          "question": "Which expands most for the same temperature rise?",
          "options": [
            {
              "text": "Air",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Copper",
              "feedback": "Solids expand least."
            },
            {
              "text": "Water",
              "feedback": "Liquids expand less than gases."
            },
            {
              "text": "Steel",
              "feedback": "Solids expand least."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "thermal-expansion.p-why-gas",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why does a gas expand more than a solid for the same temperature rise?",
      "options": [
        {
          "text": "Gas particles are bigger",
          "feedback": "Particle size isn't the reason."
        },
        {
          "text": "Solids have no particles",
          "feedback": "Solids are made of particles."
        },
        {
          "text": "The forces between gas particles are much weaker",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Gas particles are heavier",
          "feedback": "Mass isn't the reason."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-expansion.p-rivet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A hot rivet is put through two steel plates and hammered flat. As it cools, it…",
      "options": [
        {
          "text": "contracts and pulls the plates tightly together",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "expands and pushes the plates apart",
          "feedback": "It contracts as it cools."
        },
        {
          "text": "melts",
          "feedback": "It cools down."
        },
        {
          "text": "stays the same size",
          "feedback": "It contracts."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-particles-expand",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When a solid expands on heating, its particles…",
      "options": [
        {
          "text": "increase in number",
          "feedback": "The number doesn't change."
        },
        {
          "text": "get bigger",
          "feedback": "They don't change size."
        },
        {
          "text": "stop vibrating",
          "feedback": "They vibrate more."
        },
        {
          "text": "vibrate more and move slightly further apart",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-density-change",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What happens to the density of a liquid when it is heated and expands?",
      "options": [
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes. Same mass, larger volume."
        },
        {
          "text": "It increases",
          "feedback": "Larger volume means lower density."
        },
        {
          "text": "It stays the same",
          "feedback": "The volume changes."
        },
        {
          "text": "It becomes zero",
          "feedback": "It just decreases."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-def-contraction",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by thermal contraction.",
      "modelAnswer": "The decrease in the size (volume) of a substance when its temperature decreases.",
      "form": "definition"
    },
    {
      "id": "thermal-expansion.p-short-explain",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain, in terms of particles, why a liquid expands more than a solid when heated.",
      "modelAnswer": "In a solid, strong forces hold the particles in fixed positions, so their separation increases only a little.\nIn a liquid the forces are weaker, so as the particles move faster they move further apart.",
      "form": "short",
      "extended": true
    },
    {
      "id": "thermal-expansion.p-desc-thermometer",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a liquid-in-glass thermometer uses thermal expansion to measure temperature.",
      "modelAnswer": "The thermometer has a bulb of liquid connected to a narrow tube.\nWhen the temperature rises, the liquid expands and moves up the tube.\nThe position of the end of the liquid against the scale shows the temperature.",
      "form": "descriptive"
    },
    {
      "id": "thermal-expansion.p-d-strip",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A strip made of brass bonded to steel is heated. Brass expands more than steel. Which way does the strip bend?",
      "options": [
        {
          "text": "It curves with the brass on the inside",
          "feedback": "The longer metal must be on the outside."
        },
        {
          "text": "It curves with the brass on the outside of the curve",
          "correct": true,
          "feedback": "Yes. The brass becomes longer, so it is on the longer (outer) side."
        },
        {
          "text": "It stays straight",
          "feedback": "The metals expand by different amounts."
        },
        {
          "text": "It gets shorter",
          "feedback": "It gets longer and bends."
        }
      ],
      "form": "diagram"
    },
    {
      "id": "thermal-expansion.p-st-bridge",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A steel bridge is 200 m long. On a hot day it is 6 cm longer than on a cold winter night.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-bridge-1",
          "question": "Explain why the bridge is longer on a hot day.",
          "modelAnswer": "The steel's particles vibrate more when hotter.\nThey move slightly further apart, so the bridge expands.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-bridge-2",
          "question": "Describe how engineers allow for this expansion.",
          "modelAnswer": "They build expansion joints (gaps or sliding sections) into the bridge.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-bridge-3",
          "question": "State what could happen if no allowance were made.",
          "modelAnswer": "The bridge could buckle, crack or damage its supports.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "thermal-expansion.p-order-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which list puts the expansion of equal volumes for the same temperature rise in order, largest first?",
      "options": [
        {
          "text": "They all expand equally",
          "feedback": "Gases expand most."
        },
        {
          "text": "Solid, liquid, gas",
          "feedback": "Reversed."
        },
        {
          "text": "Liquid, gas, solid",
          "feedback": "Gases expand most."
        },
        {
          "text": "Gas, liquid, solid",
          "correct": true,
          "feedback": "Yes. Weaker forces between particles allow more expansion."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-expansion.p-ball-ring",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A metal ball just fits through a metal ring at room temperature. The ball is heated. What happens?",
      "options": [
        {
          "text": "It falls through more easily",
          "feedback": "It has expanded."
        },
        {
          "text": "It becomes lighter",
          "feedback": "Its mass doesn't change."
        },
        {
          "text": "The ring expands instead",
          "feedback": "Only the ball was heated."
        },
        {
          "text": "It no longer fits, because it has expanded",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-glass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can a thick glass dish crack if boiling water is poured into it suddenly?",
      "options": [
        {
          "text": "The inside surface expands faster than the outside, causing stress",
          "correct": true,
          "feedback": "Yes. Glass is a poor conductor, so the outside stays cool."
        },
        {
          "text": "The water dissolves the glass",
          "feedback": "It doesn't."
        },
        {
          "text": "Glass contracts when heated",
          "feedback": "It expands."
        },
        {
          "text": "Glass melts at 100 °C",
          "feedback": "Glass melts at far higher temperatures."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-water-expand",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does a liquid-in-glass thermometer use a very thin tube?",
      "options": [
        {
          "text": "To make the liquid expand more",
          "feedback": "The liquid expands the same; a thin tube shows it more."
        },
        {
          "text": "A small expansion of the liquid gives a large movement up the tube",
          "correct": true,
          "feedback": "Yes: it makes the thermometer sensitive."
        },
        {
          "text": "To stop the liquid evaporating",
          "feedback": "It's for sensitivity."
        },
        {
          "text": "To make it stronger",
          "feedback": "It's for sensitivity."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-def-expansion-joint",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the purpose of an expansion joint in a bridge.",
      "modelAnswer": "To leave space for the bridge to expand and contract with temperature without damage.",
      "form": "definition"
    },
    {
      "id": "thermal-expansion.p-short-gas-liquid",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the expansion of a gas is much greater than that of a liquid for the same temperature rise.",
      "modelAnswer": "The particles of a gas are far apart and the forces between them are very small.\nSo as they move faster they spread out much more than liquid particles, which are held close by stronger forces.",
      "form": "short",
      "extended": true
    },
    {
      "id": "thermal-expansion.p-desc-particles",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain, in terms of the motion and arrangement of particles, the relative sizes of the expansion of solids, liquids and gases.",
      "modelAnswer": "In solids, particles are held in fixed positions by strong forces, so heating only makes them vibrate further apart a little: smallest expansion.\nIn liquids, the forces are weaker and particles are not fixed, so they move further apart: more expansion.\nIn gases, particles are far apart with negligible forces, so they spread out freely: by far the largest expansion.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "thermal-expansion.p-x-measure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "To measure the expansion of a 1.000 m metal rod heated by 50 °C (about 0.6 mm), what is the best method?",
      "options": [
        {
          "text": "Measure with a metre rule before and after",
          "feedback": "1 mm divisions can't measure 0.6 mm well."
        },
        {
          "text": "Use a dial gauge or micrometer at the end of the rod",
          "correct": true,
          "feedback": "Yes. It reads to 0.01 mm."
        },
        {
          "text": "Time how long it takes to cool",
          "feedback": "That doesn't measure length."
        },
        {
          "text": "Weigh the rod",
          "feedback": "Mass doesn't change."
        }
      ],
      "form": "practical"
    },
    {
      "id": "thermal-expansion.p-st-strip",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A thermostat uses a bimetallic strip of brass and invar. Brass expands much more than invar when heated.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-strip-1",
          "question": "Explain why the strip bends when it is heated.",
          "modelAnswer": "The brass expands more than the invar, so the brass side becomes longer.\nBecause the metals are joined, the strip curves, with brass on the outside of the curve.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-expansion.p-st-strip-2",
          "question": "The strip opens a switch in a heater circuit when it bends. Explain how this controls the temperature of a room.",
          "modelAnswer": "When the room gets too hot the strip bends and breaks the circuit, switching the heater off.\nWhen the room cools the strip straightens, closes the circuit and the heater switches on again.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-st-strip-3",
          "question": "**Extended:** why do the two metals expand by different amounts?",
          "options": [
            {
              "text": "One has more mass",
              "feedback": "It's the material that matters."
            },
            {
              "text": "One is hotter",
              "feedback": "Both are at the same temperature."
            },
            {
              "text": "They are different materials with different forces between their particles",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "One is a gas",
              "feedback": "Both are solids."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
