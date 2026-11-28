import type { Topic } from "../../schema";

export const conduction: Topic = {
  id: "conduction",
  title: "Conduction",
  summary: "A metal spoon in hot soup soon burns your fingers; a wooden one doesn't. Good and bad thermal conductors, how to test them, and (Extended) how conduction works.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["On a cold morning, you touch a metal bench and a wooden bench. Both have been outside all night at the same temperature."],
      question: {
        kind: "mcq",
        id: "conduction.bench",
        question: "Why does the metal feel colder?",
        options: [
          { text: "Metal conducts thermal energy away from your hand much faster than wood", correct: true, feedback: "Yes. They're the same temperature; metal is a good thermal conductor." },
          { text: "The metal is at a lower temperature", feedback: "Both have been outside all night, so they're at the same temperature." },
          { text: "Wood produces heat", feedback: "Wood is a poor conductor, so it takes energy from your hand slowly." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Conduction** is the transfer of thermal energy through a material without the material itself moving. **Good thermal conductors** (metals: copper, aluminium, iron) transfer thermal energy quickly. **Bad thermal conductors**, called **thermal insulators** (wood, plastic, glass, air), transfer it slowly.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conduction.pan",
        question: "Why does a saucepan have a metal base and a plastic handle?",
        options: [
          { text: "The metal conducts energy to the food quickly; the plastic insulates your hand", correct: true, feedback: "Yes. Each material is chosen for its conductivity." },
          { text: "Plastic is cheaper than metal", feedback: "It's about conduction: an insulating handle stays cool." },
          { text: "Metal handles would melt", feedback: "Metal handles wouldn't melt, but they'd get too hot to hold." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Experiment:** fix rods of the same size made of different materials (copper, iron, glass, wood) to the side of a tank of hot water, or heat them at one end equally. Stick a small blob of wax (or a pin held by wax) at the far end of each rod. Time how long the wax takes to melt: the best conductor melts its wax first.",
        "To compare fairly: rods of the same length and thickness, the same-sized wax blobs, the same distance from the heat, heated the same amount.",
      ],
    },
    {
      type: "name-it",
      term: "How conduction works",
      statement: "Extended: in all solids, the particles at the hot end vibrate more and pass energy to neighbouring particles through the lattice (lattice vibrations). In metals, free (delocalised) electrons also move through the metal, carrying energy quickly to colder parts, so metals are good conductors.",
    },
    {
      type: "trap",
      messages: ["**Extended:** why are gases (and most liquids) poor thermal conductors?"],
      question: {
        kind: "mcq",
        id: "conduction.gases",
        question: "Choose the best explanation.",
        options: [
          { text: "Their particles are far apart (or less tightly bound), so energy is passed on by collisions only slowly, and there are no free electrons", correct: true, feedback: "Yes. That's why trapped air (in wool, foam, double glazing) is a good insulator." },
          { text: "Their particles don't move", feedback: "Gas particles move fast; they're just far apart, so they rarely pass energy on." },
          { text: "They are cold", feedback: "Temperature isn't the reason; it's the spacing of the particles." },
          { text: "They have more free electrons than metals", feedback: "Gases have no free electrons." },
        ],
      },
      after: ["**Extended:** many solids (such as glass, stone and concrete) conduct better than insulators like foam, but much less well than metals."],
    },
    {
      type: "explain-it",
      id: "conduction.teach",
      prompt: "Teach it: describe an experiment to compare how well copper, steel and glass conduct thermal energy.",
      modelAnswer:
        "Take rods of copper, steel and glass of the same length and thickness. Attach a small blob of wax of the same size at one end of each rod (or a drawing pin held on with wax). Heat the other ends equally, for example by standing them in the same hot water or arranging them around one flame at the same distance. Start a stopwatch and time how long each blob takes to melt or the pin to drop. The rod whose wax melts first is the best conductor: copper, then steel, with glass the poorest.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "conduction.exam-best",
          question: "Which is the best thermal conductor?",
          options: [
            { text: "Copper", correct: true, feedback: "Yes. Metals are good conductors; copper is one of the best." },
            { text: "Wood", feedback: "Wood is an insulator." },
            { text: "Air", feedback: "Air is a very poor conductor." },
            { text: "Plastic", feedback: "Plastic is an insulator." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "conduction.exam-insulator",
          question: "State what is meant by a thermal insulator and give one example. [2]",
          modelAnswer: "A material that is a bad thermal conductor (transfers thermal energy slowly).\nFor example plastic (or wood, wool, air, foam).",
        },
        {
          format: "structured",
          kind: "written",
          id: "conduction.exam-metals",
          question: "**Extended:** explain why metals are good thermal conductors. [2]",
          modelAnswer: "Metals contain free (delocalised) electrons that move through the metal.\nThey carry thermal energy quickly from hotter to colder parts (as well as lattice vibrations passing it on).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conduction", meaning: "Transfer of thermal energy through a material without the material moving." },
        { term: "Thermal insulator", meaning: "A bad thermal conductor." },
      ],
      points: [
        "Good conductors: metals. Bad conductors (insulators): wood, plastic, glass, air, wool.",
        "Wax-on-rods experiment: same size rods and wax, equal heating; first to melt = best conductor.",
        "Extended: lattice vibrations in all solids; free electrons in metals make them good conductors.",
        "Extended: gases and most liquids conduct badly: particles far apart / few collisions, no free electrons.",
      ],
      mistakes: [
        "Don't say insulators \"stop\" thermal energy: they transfer it slowly.",
        "Don't say metal feels cold because it is colder.",
      ],
      examTips: [
        "For an experiment, give: what you measure, how you make it fair, and how you decide the result.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conduction.p-best",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which material is the best thermal conductor?",
      "options": [
        {
          "text": "Plastic",
          "feedback": "Plastic is an insulator."
        },
        {
          "text": "Wood",
          "feedback": "Wood is an insulator."
        },
        {
          "text": "Copper",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Air",
          "feedback": "Air is a very poor conductor."
        }
      ]
    },
    {
      "id": "conduction.p-insulator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a thermal insulator?",
      "options": [
        {
          "text": "Wool",
          "correct": true,
          "feedback": "Yes. It traps air."
        },
        {
          "text": "Aluminium",
          "feedback": "Metals are good conductors."
        },
        {
          "text": "Copper",
          "feedback": "Copper is an excellent conductor."
        },
        {
          "text": "Iron",
          "feedback": "Metals are good conductors."
        }
      ]
    },
    {
      "id": "conduction.p-handle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do saucepan handles often have plastic covers?",
      "options": [
        {
          "text": "Plastic reflects radiation",
          "feedback": "It's about conduction."
        },
        {
          "text": "Plastic is a good conductor",
          "feedback": "It's an insulator."
        },
        {
          "text": "Plastic makes the pan heat faster",
          "feedback": "It keeps the handle cool."
        },
        {
          "text": "Plastic is a poor conductor, so the handle stays cool to touch",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "conduction.p-solids",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which state does conduction happen best?",
      "options": [
        {
          "text": "Liquids",
          "feedback": "Most liquids conduct poorly."
        },
        {
          "text": "Gases",
          "feedback": "Gases conduct poorly."
        },
        {
          "text": "Solids",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A vacuum",
          "feedback": "Conduction needs particles."
        }
      ]
    },
    {
      "id": "conduction.p-def-conduction",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a thermal insulator.",
      "modelAnswer": "A material that is a bad thermal conductor (it transfers thermal energy slowly).",
      "form": "definition"
    },
    {
      "id": "conduction.p-short-pan",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A saucepan has a copper base and a wooden handle. Explain the choice of each material.",
      "modelAnswer": "Copper is a good thermal conductor, so it transfers energy quickly from the hob to the food.\nWood is a thermal insulator, so the handle stays cool enough to hold.",
      "form": "short"
    },
    {
      "id": "conduction.p-desc-expt",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to compare how well different metals conduct thermal energy.",
      "modelAnswer": "Use rods of different metals of the same length and thickness, with the same blob of wax at one end.\nHeat the other ends equally (e.g. in the same hot water).\nTime how long the wax takes to melt on each rod; the first to melt is the best conductor.",
      "form": "descriptive"
    },
    {
      "id": "conduction.p-x-wax",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student times how long the wax on a copper rod takes to melt. The stopwatch shows the reading in the diagram. Record the time in seconds.",
      "answer": 74.2,
      "tolerance": 0.05,
      "explanation": "01:14.20 means 1 minute 14.2 seconds = 74.2 s.",
      "form": "practical",
      "unit": "s",
      "figure": {
        "alt": "A digital stopwatch display reading 01:14.20 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "01:14.20",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "conduction.p-prac-fair",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "In an experiment comparing thermal conductors, state two things that must be kept the same.",
      "modelAnswer": "The length and thickness of the rods.\nThe amount of heating (and the size of the wax blobs).",
      "form": "practical"
    },
    {
      "id": "conduction.p-st-spoons",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A metal spoon and a plastic spoon are left in a cup of hot tea.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conduction.p-st-spoons-1",
          "question": "Which spoon's handle becomes hot first?",
          "options": [
            {
              "text": "Both at the same time",
              "feedback": "Metal conducts faster."
            },
            {
              "text": "The plastic spoon",
              "feedback": "Plastic is an insulator."
            },
            {
              "text": "Neither",
              "feedback": "The metal one does."
            },
            {
              "text": "The metal spoon",
              "correct": true,
              "feedback": "Yes. Metal is a good conductor."
            }
          ]
        },
        {
          "kind": "written",
          "id": "conduction.p-st-spoons-2",
          "question": "Name the method by which thermal energy travels along the spoon.",
          "modelAnswer": "Conduction.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "conduction.p-st-spoons-3",
          "question": "Give one other example of a thermal insulator.",
          "modelAnswer": "Wood (or wool, air, polystyrene).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "conduction.p-lattice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in all solids, thermal energy is conducted by…",
      "options": [
        {
          "text": "vibrations of the particles passed through the lattice",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "free electrons only",
          "feedback": "Only metals have free electrons."
        },
        {
          "text": "convection currents",
          "feedback": "Solids can't flow."
        },
        {
          "text": "radiation only",
          "feedback": "Conduction is through the lattice."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-free-e",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why are metals better thermal conductors than most non-metals?",
      "options": [
        {
          "text": "Metals have free (delocalised) electrons that carry energy quickly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Metals are denser",
          "feedback": "Free electrons are the reason."
        },
        {
          "text": "Metals are always hotter",
          "feedback": "Temperature isn't the reason."
        },
        {
          "text": "Metals have no lattice",
          "feedback": "They have a lattice and free electrons."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-gas-bad",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is a gas a poor thermal conductor?",
      "options": [
        {
          "text": "Its particles don't move",
          "feedback": "They move fast."
        },
        {
          "text": "Its particles are far apart, so energy is passed on by collisions only slowly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too light",
          "feedback": "Spacing is the reason."
        },
        {
          "text": "It has free electrons",
          "feedback": "Gases have none."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-cold-metal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A metal bar and a wooden bar are both at 10 °C. The metal feels colder. Why?",
      "options": [
        {
          "text": "Metal reflects radiation",
          "feedback": "It's conduction."
        },
        {
          "text": "The metal is colder",
          "feedback": "Both are at 10 °C."
        },
        {
          "text": "Wood gives out heat",
          "feedback": "Wood is an insulator."
        },
        {
          "text": "Metal conducts energy away from your hand faster",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "conduction.p-def-lattice",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by free (delocalised) electrons in a metal.",
      "modelAnswer": "Electrons that are not bound to any particular atom and can move freely through the metal.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "conduction.p-short-metals",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why metals are good thermal conductors.",
      "modelAnswer": "Metals contain free (delocalised) electrons that can move through the metal.\nThese electrons carry energy quickly from the hot part to the colder parts.",
      "form": "short",
      "extended": true
    },
    {
      "id": "conduction.p-desc-explain",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe how thermal energy is conducted through a metal rod heated at one end.",
      "modelAnswer": "At the hot end the particles (atoms/ions) vibrate more and pass energy to their neighbours through the lattice.\nFree electrons at the hot end gain kinetic energy and move quickly through the metal.\nThey collide with particles further along, transferring energy to the cold end quickly.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "conduction.p-x-measure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a conduction experiment, why are all the rods the same thickness?",
      "options": [
        {
          "text": "To make them look the same",
          "feedback": "It's for a fair test."
        },
        {
          "text": "So that only the material affects how quickly energy is conducted",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So the wax melts at the same time",
          "feedback": "The aim is to compare the materials."
        },
        {
          "text": "Thickness has no effect",
          "feedback": "It does, so keep it the same."
        }
      ],
      "form": "practical"
    },
    {
      "id": "conduction.p-st-cooking",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** a chef uses copper pans with steel handles.",
      "parts": [
        {
          "kind": "written",
          "id": "conduction.p-st-cooking-1",
          "question": "Explain, in terms of electrons, why copper is chosen for the base.",
          "modelAnswer": "Copper has many free electrons.\nThey carry energy quickly from the hob through the base to the food.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "conduction.p-st-cooking-2",
          "question": "Steel is a poorer conductor than copper. Explain why the steel handle still gets warm slowly.",
          "modelAnswer": "Steel is a metal, so it still conducts (by free electrons and lattice vibrations), just less well.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "conduction.p-st-cooking-3",
          "question": "Why is air trapped in an oven glove a good insulator?",
          "options": [
            {
              "text": "Air can't move in the glove",
              "feedback": "Trapping stops convection, and air conducts poorly."
            },
            {
              "text": "Gas particles are far apart, so they pass energy on slowly",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Air reflects heat",
              "feedback": "It's a poor conductor."
            },
            {
              "text": "Air has free electrons",
              "feedback": "It doesn't."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "conduction.p-intermediate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which statement about glass is correct?",
      "options": [
        {
          "text": "It is as good a conductor as copper",
          "feedback": "Metals conduct far better."
        },
        {
          "text": "It conducts better than foam but much less well than copper",
          "correct": true,
          "feedback": "Yes. Many solids are in between."
        },
        {
          "text": "It conducts better than any metal",
          "feedback": "Metals conduct better."
        },
        {
          "text": "It doesn't conduct at all",
          "feedback": "It conducts a little."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-water-poor",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** water can be boiled at the top of a test tube while ice stays frozen at the bottom. This shows that…",
      "options": [
        {
          "text": "convection carries heat downwards",
          "feedback": "Warm water stays at the top."
        },
        {
          "text": "water is a good conductor",
          "feedback": "The ice would melt."
        },
        {
          "text": "water is a poor conductor",
          "correct": true,
          "feedback": "Yes. And heating at the top stops convection reaching the ice."
        },
        {
          "text": "ice doesn't melt at 0 °C",
          "feedback": "It shows water conducts poorly."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-electrons-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do free electrons transfer energy faster than lattice vibrations alone?",
      "options": [
        {
          "text": "They are heavier than atoms",
          "feedback": "They are much lighter."
        },
        {
          "text": "They don't collide",
          "feedback": "They collide with ions, passing on energy."
        },
        {
          "text": "They move through the metal quickly, carrying energy over long distances",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They only exist in gases",
          "feedback": "They exist in metals."
        }
      ],
      "extended": true
    },
    {
      "id": "conduction.p-def-intermediate",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** explain why most liquids are poor thermal conductors.",
      "modelAnswer": "The particles are not held in a lattice and have no free electrons, so energy is passed on only slowly by collisions.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "conduction.p-desc-gases",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain why metals conduct thermal energy much better than gases.",
      "modelAnswer": "Metals have free electrons that move quickly through the metal, carrying energy.\nMetal ions are close together in a lattice, so vibrations pass energy on quickly.\nIn a gas the particles are far apart and there are no free electrons, so energy is passed on slowly by occasional collisions.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "conduction.p-x-anomalous",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a conduction experiment, the wax on one copper rod takes much longer to melt than on two other copper rods. What should the student do?",
      "options": [
        {
          "text": "Ignore copper",
          "feedback": "Repeat the anomalous one."
        },
        {
          "text": "Include it in the mean",
          "feedback": "An anomalous result should be checked and repeated, not averaged."
        },
        {
          "text": "Conclude copper is a poor conductor",
          "feedback": "The other two show it isn't."
        },
        {
          "text": "Treat it as anomalous, check the set-up and repeat it",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "conduction.p-st-test",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A student compares conduction in rods of copper, aluminium and steel of equal size. Wax blobs are stuck to the ends, and the other ends are put into hot water.",
      "parts": [
        {
          "kind": "written",
          "id": "conduction.p-st-test-1",
          "question": "Predict the order in which the wax blobs melt.",
          "modelAnswer": "Copper first, then aluminium, then steel.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "conduction.p-st-test-2",
          "question": "State two control variables.",
          "modelAnswer": "The length and diameter of the rods.\nThe temperature of the water (and the size of the wax blobs).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "conduction.p-st-test-3",
          "question": "**Extended:** explain why all three metals conduct better than a glass rod.",
          "modelAnswer": "Metals contain free electrons that carry energy quickly through them.\nGlass has no free electrons, so it conducts only by slower lattice vibrations.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
