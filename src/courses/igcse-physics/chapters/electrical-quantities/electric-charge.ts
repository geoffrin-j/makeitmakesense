import type { Topic } from "../../schema";

export const electricCharge: Topic = {
  id: "electric-charge",
  title: "Electric charge",
  summary: "Rub a balloon on your hair and it sticks to the wall. Positive and negative charge, charging by friction, conductors and insulators, and (Extended) electric fields.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["You rub a balloon on your hair. Your hair stands up towards the balloon, and the balloon sticks to the wall."],
      question: {
        kind: "mcq",
        id: "electric-charge.balloon",
        question: "What did rubbing do?",
        options: [
          { text: "It moved electrons from your hair to the balloon, charging both", correct: true, feedback: "Yes. The balloon gains electrons (negative); your hair loses them (positive)." },
          { text: "It made new charge on the balloon", feedback: "Charge isn't created; electrons are moved." },
          { text: "It moved positive charges onto the balloon", feedback: "Only electrons (negative) move when solids are rubbed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "There are two kinds of charge: **positive** and **negative**. **Like charges repel** (+ and +, − and −); **unlike charges attract** (+ and −).",
        "Atoms contain positive protons in the nucleus and negative **electrons** around it. Normally the charges balance. When two insulating solids are **rubbed together (friction)**, **only electrons move** from one to the other. The one that gains electrons becomes negatively charged; the one that loses them becomes equally positively charged.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Experiments to show charging and to detect charge:** rub a plastic rod with a dry cloth, then hold it near small pieces of paper: they jump up to it. Hang a charged rod from a thread and bring another charged rod near: the same materials repel, different ones may attract. A **gold-leaf electroscope** detects charge: touch its cap with a charged rod and the leaf rises, because the leaf and the stem gain the same charge and repel.",
      ],
    },
    {
      type: "trap",
      messages: ["A polythene rod rubbed with a cloth becomes negatively charged. A student says: \"the cloth gave the rod some negative charge, and the rod gave the cloth some positive charge\"."],
      question: {
        kind: "mcq",
        id: "electric-charge.only-electrons",
        question: "What should they say?",
        options: [
          { text: "Only electrons moved, from the cloth to the rod; the cloth is left positive because it lost electrons", correct: true, feedback: "Yes. Positive charges don't move in charging by friction." },
          { text: "Protons moved from the rod to the cloth", feedback: "Protons stay in the nuclei." },
          { text: "Both kinds of charge were created by the rubbing", feedback: "Charge is transferred, not created." },
          { text: "Nothing moved: rubbing heats the rod", feedback: "Electrons were transferred." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Conductors** let charge flow through them; **insulators** don't. Simple electron model: in metals (conductors), some electrons are **free** to move between the atoms. In insulators, all the electrons are held tightly by their atoms, so charge can't flow.",
        "Conductors: metals (copper, aluminium, steel), graphite. Insulators: plastic, rubber, glass, dry wood.",
        "**Experiment to tell them apart:** connect a cell, a lamp (or ammeter) and two crocodile clips in series. Clip each material between the crocodile clips. If the lamp lights (or there's a reading), it's a conductor.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** charge is measured in coulombs (C). A charged object has an electric field around it.",
      term: "Electric field",
      statement: "Extended: a region in which an electric charge experiences a force. The direction of the field at a point is the direction of the force on a positive charge at that point.",
    },
    {
      type: "visual",
      visual: "electric-fields",
      caption: "Extended: the field patterns you need to know.",
    },
    {
      type: "explain-it",
      id: "electric-charge.teach",
      prompt: "Teach it: explain, using electrons, why rubbing a plastic comb with a dry cloth leaves the comb negative and the cloth positive, and why the comb then picks up bits of paper.",
      modelAnswer:
        "When the comb is rubbed, friction transfers electrons from the cloth to the comb. The comb now has extra electrons, so it is negatively charged; the cloth has lost the same number of electrons, so it is equally positively charged. Only electrons move; the positive charges stay in the atoms. The charged comb attracts the small pieces of paper.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "electric-charge.exam-repel",
          question: "Two negatively charged balloons hang near each other. What happens?",
          options: [
            { text: "They repel", correct: true, feedback: "Yes. Like charges repel." },
            { text: "They attract", feedback: "Unlike charges attract; these are alike." },
            { text: "Nothing", feedback: "Charged objects exert forces on each other." },
            { text: "They lose their charge at once", feedback: "They repel." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "electric-charge.exam-conductor",
          question: "Use the idea of electrons to explain why copper is a conductor and plastic is an insulator. [2]",
          modelAnswer: "Copper (a metal) has free electrons that can move through it, carrying charge.\nIn plastic the electrons are held tightly by their atoms, so they can't move and no charge flows.",
        },
        {
          format: "structured",
          kind: "written",
          id: "electric-charge.exam-field",
          question: "**Extended:** describe the electric field between two oppositely charged parallel plates. [2]",
          modelAnswer: "The field lines are straight, parallel and equally spaced (a uniform field).\nThey point from the positive plate to the negative plate.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conductor", meaning: "A material that allows charge to flow (has free electrons)." },
        { term: "Insulator", meaning: "A material that doesn't allow charge to flow (electrons held tightly)." },
        { term: "Electric field", meaning: "Extended: a region in which an electric charge experiences a force." },
      ],
      points: [
        "Like charges repel; unlike charges attract.",
        "Charging by friction: only electrons (negative) are transferred.",
        "Detect charge: attracts small paper pieces; gold-leaf electroscope.",
        "Extended: charge is measured in coulombs (C). Field direction = force on a positive charge.",
        "Extended: point charge and sphere: radial lines (out from +, into −). Parallel plates: uniform, + to −.",
      ],
      mistakes: ["Never say positive charges moved when rubbing solids.", "Lines point away from + and towards −."],
      examTips: ["\"Gains electrons\" → negative; \"loses electrons\" → positive."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-charge.p-two-kinds",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many kinds of electric charge are there?",
      "options": [
        {
          "text": "Two: positive and negative",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "One",
          "feedback": "There are positive and negative charges."
        },
        {
          "text": "Three: positive, negative and neutral",
          "feedback": "Neutral means no overall charge."
        },
        {
          "text": "Four",
          "feedback": "Two kinds."
        }
      ]
    },
    {
      "id": "electric-charge.p-like-repel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two positively charged balloons are hung close together. What happens?",
      "options": [
        {
          "text": "They repel",
          "correct": true,
          "feedback": "Yes. Like charges repel."
        },
        {
          "text": "They attract",
          "feedback": "Unlike charges attract."
        },
        {
          "text": "They become negative",
          "feedback": "Their charge doesn't change."
        },
        {
          "text": "Nothing",
          "feedback": "Charged objects exert forces."
        }
      ]
    },
    {
      "id": "electric-charge.p-friction-moves",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When a rod is charged by rubbing, which particles move?",
      "options": [
        {
          "text": "Neutrons",
          "feedback": "Neutrons have no charge."
        },
        {
          "text": "Whole atoms",
          "feedback": "Only electrons are transferred."
        },
        {
          "text": "Electrons",
          "correct": true,
          "feedback": "Yes. Only negative charge moves."
        },
        {
          "text": "Protons",
          "feedback": "Protons stay in the nuclei."
        }
      ]
    },
    {
      "id": "electric-charge.p-conductor",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is a good electrical conductor?",
      "options": [
        {
          "text": "Dry wood",
          "feedback": "Dry wood is an insulator."
        },
        {
          "text": "Rubber",
          "feedback": "Rubber is an insulator."
        },
        {
          "text": "Glass",
          "feedback": "Glass is an insulator."
        },
        {
          "text": "Copper",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electric-charge.p-insulator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is an electrical insulator?",
      "options": [
        {
          "text": "Aluminium",
          "feedback": "A metal conductor."
        },
        {
          "text": "Graphite",
          "feedback": "Graphite conducts."
        },
        {
          "text": "Plastic",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Steel",
          "feedback": "A metal conductor."
        }
      ]
    },
    {
      "id": "electric-charge.p-def-conductor",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by an electrical conductor.",
      "modelAnswer": "A material that allows electric charge (current) to flow through it.",
      "form": "definition"
    },
    {
      "id": "electric-charge.p-short-charges",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the rule for the forces between electric charges.",
      "modelAnswer": "Like charges repel.\nUnlike charges attract.",
      "form": "short"
    },
    {
      "id": "electric-charge.p-desc-rubbing",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a polythene rod becomes negatively charged when rubbed with a cloth.",
      "modelAnswer": "Rubbing (friction) transfers electrons.\nElectrons move from the cloth to the rod.\nThe rod has extra electrons, so it is negative (the cloth is left positive).",
      "form": "descriptive"
    },
    {
      "id": "electric-charge.p-desc-test",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe an experiment to find out whether a material is a conductor or an insulator.",
      "modelAnswer": "Connect a cell, a lamp (or ammeter) and two crocodile clips in series.\nClip the material between the two crocodile clips.\nIf the lamp lights (or the ammeter reads), the material is a conductor; if not, an insulator.",
      "form": "descriptive"
    },
    {
      "id": "electric-charge.p-x-dry",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do charging experiments work better on a dry day?",
      "options": [
        {
          "text": "Water makes rods heavier",
          "feedback": "Mass isn't the issue."
        },
        {
          "text": "Damp air lets the charge leak away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Charges are destroyed by water",
          "feedback": "Charge leaks away through damp air."
        },
        {
          "text": "Rubbing is easier when dry",
          "feedback": "Damp air conducts the charge away."
        }
      ],
      "form": "practical"
    },
    {
      "id": "electric-charge.p-d-rods",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows two charged rods hanging near each other. What happens?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "Charged rods exert forces."
        },
        {
          "text": "They swap charges",
          "feedback": "They attract."
        },
        {
          "text": "They attract",
          "correct": true,
          "feedback": "Yes. Unlike charges attract."
        },
        {
          "text": "They repel",
          "feedback": "Like charges repel; these are unlike."
        }
      ],
      "figure": {
        "alt": "Two charged rods hang near each other on threads. Rod A is polythene rubbed with a cloth (negative); rod B is perspex rubbed with a cloth (positive).",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 100,
            "items": [
              {
                "line": [
                  60,
                  0,
                  60,
                  30
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    20,
                    30
                  ],
                  [
                    100,
                    30
                  ],
                  [
                    100,
                    40
                  ],
                  [
                    20,
                    40
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "A  − − −",
                "at": [
                  60,
                  60
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  180,
                  0,
                  180,
                  30
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    140,
                    30
                  ],
                  [
                    220,
                    30
                  ],
                  [
                    220,
                    40
                  ],
                  [
                    140,
                    40
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "B  + + +",
                "at": [
                  180,
                  60
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "electric-charge.p-st-balloon",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A balloon is rubbed on a wool jumper and becomes negatively charged.",
      "parts": [
        {
          "kind": "written",
          "id": "electric-charge.p-st-balloon-1",
          "question": "State which particles move, and in which direction.",
          "modelAnswer": "Electrons.\nFrom the jumper to the balloon.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "electric-charge.p-st-balloon-2",
          "question": "State the charge left on the jumper.",
          "modelAnswer": "Positive.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-st-balloon-3",
          "question": "The balloon is brought near a second negatively charged balloon. What happens?",
          "options": [
            {
              "text": "They attract",
              "feedback": "Like charges repel."
            },
            {
              "text": "They lose their charge",
              "feedback": "They repel."
            },
            {
              "text": "They repel",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Nothing",
              "feedback": "They repel."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "electric-charge.p-lose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A perspex rod becomes positively charged when rubbed with a cloth. What happened?",
      "options": [
        {
          "text": "Protons moved from the cloth to the rod",
          "feedback": "Protons don't move."
        },
        {
          "text": "Positive charge was created",
          "feedback": "Charge is transferred, not created."
        },
        {
          "text": "Electrons moved from the rod to the cloth",
          "correct": true,
          "feedback": "Yes. The rod lost electrons."
        },
        {
          "text": "Electrons moved from the cloth to the rod",
          "feedback": "Then the rod would be negative."
        }
      ]
    },
    {
      "id": "electric-charge.p-electron-model",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do metals conduct electricity while plastics don't?",
      "options": [
        {
          "text": "Metals are heavier",
          "feedback": "It's about free electrons."
        },
        {
          "text": "Metals have more protons",
          "feedback": "It's about free electrons."
        },
        {
          "text": "Plastics have no electrons",
          "feedback": "They have electrons, but they're bound."
        },
        {
          "text": "Metals have free electrons that can move; in plastics the electrons are held tightly",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electric-charge.p-coulomb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in which unit is electric charge measured?",
      "options": [
        {
          "text": "Ampere (A)",
          "feedback": "That's current."
        },
        {
          "text": "Joule (J)",
          "feedback": "That's energy."
        },
        {
          "text": "Volt (V)",
          "feedback": "That's p.d."
        },
        {
          "text": "Coulomb (C)",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-field-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is an electric field?",
      "options": [
        {
          "text": "A region where current flows",
          "feedback": "That's a circuit."
        },
        {
          "text": "A region in which an electric charge experiences a force",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The charge on an object",
          "feedback": "It's the region round the charge."
        },
        {
          "text": "A region where a magnet feels a force",
          "feedback": "That's a magnetic field."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-field-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the direction of an electric field at a point is the direction of the force on…",
      "options": [
        {
          "text": "a N pole",
          "feedback": "That's a magnetic field."
        },
        {
          "text": "a negative charge",
          "feedback": "It's defined with a positive charge."
        },
        {
          "text": "an electron",
          "feedback": "Electrons are pushed the opposite way."
        },
        {
          "text": "a positive charge",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-def-insulator",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Use the electron model to state what makes a material an insulator.",
      "modelAnswer": "Its electrons are held tightly by their atoms (no free electrons), so charge can't flow.",
      "form": "definition"
    },
    {
      "id": "electric-charge.p-short-only-electrons",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why only negative charges are transferred when solids are charged by friction.",
      "modelAnswer": "The negative charges are electrons, which are on the outside of atoms and can be removed.\nThe positive charges (protons) are held in the nucleus and can't move.",
      "form": "short"
    },
    {
      "id": "electric-charge.p-desc-electroscope",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a gold-leaf electroscope detects whether a rod is charged.",
      "modelAnswer": "Touch the cap of the electroscope with the rod.\nIf the rod is charged, some charge spreads to the stem and the gold leaf.\nThe leaf and stem have the same charge, so they repel and the leaf rises.",
      "form": "descriptive"
    },
    {
      "id": "electric-charge.p-desc-field-patterns",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the electric field pattern around (a) a positive point charge and (b) a negative point charge.",
      "modelAnswer": "(a) Straight field lines spreading out radially from the charge.\nWith arrows pointing away from the charge.\n(b) Radial lines with arrows pointing in towards the charge.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "electric-charge.p-st-conductors",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student tests materials by placing each one between two crocodile clips in a circuit with a cell and a lamp.",
      "parts": [
        {
          "kind": "written",
          "id": "electric-charge.p-st-conductors-1",
          "question": "State what the student sees if the material is a conductor.",
          "modelAnswer": "The lamp lights.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electric-charge.p-st-conductors-2",
          "question": "Use the idea of electrons to explain why copper conducts but rubber doesn't.",
          "modelAnswer": "Copper has free electrons that can move through it.\nIn rubber the electrons are held tightly in the atoms, so they can't move.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-st-conductors-3",
          "question": "Which material would make the lamp light?",
          "options": [
            {
              "text": "Graphite (pencil lead)",
              "correct": true,
              "feedback": "Yes. Graphite conducts."
            },
            {
              "text": "Glass",
              "feedback": "An insulator."
            },
            {
              "text": "Plastic",
              "feedback": "An insulator."
            },
            {
              "text": "Rubber",
              "feedback": "An insulator."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "electric-charge.p-neutral-attract",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A negatively charged rod attracts small uncharged pieces of paper. Why?",
      "options": [
        {
          "text": "Paper is magnetic",
          "feedback": "This is electrostatics."
        },
        {
          "text": "The paper is positively charged",
          "feedback": "It's uncharged overall."
        },
        {
          "text": "The rod repels electrons in the paper slightly, leaving the near side positive, which is attracted",
          "correct": true,
          "feedback": "Yes. Induced charge separation."
        },
        {
          "text": "The rod gives protons to the paper",
          "feedback": "Protons don't move."
        }
      ]
    },
    {
      "id": "electric-charge.p-earthing",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A charged metal sphere on an insulating stand is touched by a person standing on the ground. What happens?",
      "options": [
        {
          "text": "The sphere loses its charge, because charge flows through the person to earth",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The sphere keeps its charge",
          "feedback": "Metal conducts the charge away through the person."
        },
        {
          "text": "The person becomes positively charged permanently",
          "feedback": "Charge flows to earth."
        },
        {
          "text": "The charge doubles",
          "feedback": "It discharges."
        }
      ]
    },
    {
      "id": "electric-charge.p-sphere-field",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** how are the field lines arranged around a charged conducting sphere?",
      "options": [
        {
          "text": "Parallel, like between plates",
          "feedback": "That's between parallel plates."
        },
        {
          "text": "Radially, as if from a point charge at its centre, at 90° to the surface",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In circles round the sphere",
          "feedback": "Electric field lines are radial."
        },
        {
          "text": "Only inside the sphere",
          "feedback": "The field is outside it."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-plates-field",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a positive charge is placed between two parallel plates, + at the top and − at the bottom. Which way is the force on it?",
      "options": [
        {
          "text": "Downwards, towards the negative plate",
          "correct": true,
          "feedback": "Yes. Along the field, + to −."
        },
        {
          "text": "No force",
          "feedback": "There's a uniform field between the plates."
        },
        {
          "text": "Sideways",
          "feedback": "The field is vertical."
        },
        {
          "text": "Upwards",
          "feedback": "It's repelled by the + plate."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-electron-plates",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an electron is placed between the same plates (+ at the top). Which way is the force on it?",
      "options": [
        {
          "text": "Upwards, towards the positive plate",
          "correct": true,
          "feedback": "Yes. Opposite to the field, because it is negative."
        },
        {
          "text": "Sideways",
          "feedback": "The field is vertical."
        },
        {
          "text": "Downwards",
          "feedback": "That's for a positive charge."
        },
        {
          "text": "No force",
          "feedback": "Charges feel a force in a field."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-charge.p-refuel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An aircraft is connected to the ground by a conducting cable while it is refuelled. Why?",
      "options": [
        {
          "text": "To keep the aircraft still",
          "feedback": "It's for electrical safety."
        },
        {
          "text": "To stop the fuel flowing too fast",
          "feedback": "It's about charge, not flow rate."
        },
        {
          "text": "Friction can charge the aircraft or fuel; the cable lets the charge flow safely to earth, so no spark ignites the fuel",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To give the aircraft extra charge",
          "feedback": "It removes charge."
        }
      ]
    },
    {
      "id": "electric-charge.p-def-field",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** define an electric field.",
      "modelAnswer": "A region in which an electric charge experiences a force.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "electric-charge.p-short-paper",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a charged comb can pick up small pieces of uncharged paper.",
      "modelAnswer": "The charged comb attracts or repels the electrons in the paper, so the near side of the paper gains the opposite charge.\nOpposite charges attract (and the near side is closer), so the paper is pulled to the comb.",
      "form": "short"
    },
    {
      "id": "electric-charge.p-desc-plates",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe the electric field between two oppositely charged parallel plates, and the force on an electron placed between them.",
      "modelAnswer": "The field lines are straight, parallel and evenly spaced (a uniform field).\nThey point from the positive plate to the negative plate.\nAn electron feels a force towards the positive plate (opposite to the field), the same size everywhere between the plates.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "electric-charge.p-st-fields",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a small positive charge is placed at different points near charged objects.",
      "parts": [
        {
          "kind": "written",
          "id": "electric-charge.p-st-fields-1",
          "question": "State the direction of the force on it near an isolated negative point charge.",
          "modelAnswer": "Towards the negative charge.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electric-charge.p-st-fields-2",
          "question": "Describe the field between two oppositely charged parallel plates.",
          "modelAnswer": "Uniform: straight, parallel, equally spaced lines.\nPointing from the positive plate to the negative plate.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "electric-charge.p-st-fields-3",
          "question": "State how the force on the charge changes as it moves between the plates (away from the edges).",
          "modelAnswer": "It stays the same (uniform field).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-st-fields-4",
          "question": "In which unit is charge measured?",
          "options": [
            {
              "text": "Newton",
              "feedback": "That's force."
            },
            {
              "text": "Ampere",
              "feedback": "That's current."
            },
            {
              "text": "Volt",
              "feedback": "That's p.d."
            },
            {
              "text": "Coulomb",
              "correct": true,
              "feedback": "Yes."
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
