import type { Topic } from "../../schema";

export const ionicCompounds: Topic = {
  id: "ionic-compounds",
  title: "Properties of ionic compounds",
  summary: "Salt melts at 801 °C and conducts electricity when dissolved but not as a solid. Properties of ionic compounds, and (Extended) the giant ionic lattice that explains them.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Solid salt crystals don't conduct electricity. Dissolve them in water and the solution conducts well."],
      question: {
        kind: "mcq",
        id: "ionic-compounds.dissolve",
        question: "What changes when the salt dissolves?",
        options: [
          { text: "The ions are freed to move, so they can carry charge", correct: true, feedback: "Yes. In the solid the ions are held in fixed positions." },
          { text: "Electrons are released from the water", feedback: "It's the ions of the salt that move and carry charge." },
          { text: "The salt turns into a metal", feedback: "It stays an ionic compound; its ions can now move." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Properties of ionic compounds: **high melting points and boiling points** (sodium chloride melts at 801 °C), and **good electrical conductivity when aqueous (dissolved) or molten, but poor when solid**.",
      ],
    },
    {
      type: "name-it",
      term: "Giant ionic lattice",
      statement: "Extended: an ionic compound has a giant lattice structure: a regular arrangement of alternating positive and negative ions, held together by strong electrostatic attractions in all directions.",
    },
    {
      type: "visual",
      visual: "giant-structures",
      caption: "Look at the sodium chloride lattice: each Na⁺ ion is surrounded by Cl⁻ ions, and each Cl⁻ by Na⁺ ions.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ionic-compounds.mp",
        question: "**Extended:** why does sodium chloride have a high melting point?",
        options: [
          { text: "Lots of energy is needed to overcome the strong electrostatic attractions between the many ions in the lattice", correct: true, feedback: "Yes." },
          { text: "Its molecules are very heavy", feedback: "Sodium chloride has no molecules: it's a giant lattice of ions." },
          { text: "Its covalent bonds are strong", feedback: "The bonding is ionic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: conductivity.** To conduct, there must be charged particles that are free to move. In the solid, the ions are held in fixed positions, so they can't move: no conduction. When molten or dissolved in water, the ions are free to move, so they carry the current.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student writes: \"molten sodium chloride conducts because its electrons are free to move.\""],
      question: {
        kind: "mcq",
        id: "ionic-compounds.electrons",
        question: "Correct it.",
        options: [
          { text: "It conducts because its ions are free to move", correct: true, feedback: "Yes. In ionic compounds it's the ions, not electrons, that carry charge." },
          { text: "It conducts because it is a metal", feedback: "It's an ionic compound, not a metal." },
          { text: "Molten sodium chloride doesn't conduct", feedback: "It does: its ions are free to move." },
          { text: "Its covalent bonds break, releasing electrons", feedback: "There are no covalent bonds; mobile ions carry the charge." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ionic-compounds.teach",
      prompt: "Teach it: explain why magnesium oxide has a very high melting point and why it conducts electricity when molten but not when solid.",
      modelAnswer:
        "Magnesium oxide has a giant ionic lattice: a regular arrangement of alternating Mg²⁺ and O²⁻ ions held together by strong electrostatic attractions in all directions. A lot of energy is needed to overcome these many strong attractions, so its melting point is very high. When solid, the ions are held in fixed positions and can't move, so it doesn't conduct. When molten, the ions are free to move and carry charge, so it conducts.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "ionic-compounds.exam-conduct",
          question: "In which state does potassium chloride conduct electricity?",
          options: [
            { text: "When molten or dissolved in water", correct: true, feedback: "Yes." },
            { text: "Only when solid", feedback: "Solid ionic compounds don't conduct." },
            { text: "Never", feedback: "It conducts when its ions can move." },
            { text: "In all states", feedback: "Not when solid." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "ionic-compounds.exam-properties",
          question: "Describe two properties of ionic compounds. [2]",
          modelAnswer: "They have high melting points and boiling points.\nThey conduct electricity when molten or aqueous, but not when solid.",
        },
        {
          format: "structured",
          kind: "written",
          id: "ionic-compounds.exam-explain",
          question: "**Extended:** explain, in terms of structure and bonding, why solid sodium chloride does not conduct electricity but aqueous sodium chloride does. [2]",
          modelAnswer: "In the solid, the ions are held in fixed positions in the lattice, so they cannot move.\nIn solution, the ions are free to move, so they can carry the charge (current).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Giant ionic lattice", meaning: "Extended: a regular arrangement of alternating positive and negative ions." }],
      points: [
        "Ionic compounds: high melting and boiling points; conduct when molten or aqueous, not when solid.",
        "Extended: high melting points: many strong electrostatic attractions in the lattice need a lot of energy to overcome.",
        "Extended: conduction needs ions free to move (molten or aqueous); in the solid they're fixed.",
      ],
      mistakes: [
        "Don't say electrons carry the current in ionic compounds: ions do.",
        "Don't mention molecules or intermolecular forces for ionic compounds.",
      ],
      examTips: [
        "\"Explain in terms of structure and bonding\": name the structure (giant ionic lattice), the bonding (strong electrostatic attraction), and link to the property.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ionic-compounds.p-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes sodium chloride?",
      "options": [
        {
          "text": "Low melting point; never conducts",
          "feedback": "That's a simple molecular substance."
        },
        {
          "text": "High melting point; conducts when molten",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "High melting point; conducts when solid",
          "feedback": "The ions can't move in the solid."
        },
        {
          "text": "Low melting point; conducts when solid",
          "feedback": "Ionic solids don't conduct."
        }
      ]
    },
    {
      "id": "ionic-compounds.p-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why doesn't solid sodium chloride conduct electricity?",
      "options": [
        {
          "text": "Its ions are held in fixed positions",
          "correct": true,
          "feedback": "Yes. They can't move to carry charge."
        },
        {
          "text": "It has no ions",
          "feedback": "It's made of ions."
        },
        {
          "text": "Its electrons are free",
          "feedback": "Then it would conduct."
        },
        {
          "text": "It is a gas",
          "feedback": "It's a solid."
        }
      ]
    },
    {
      "id": "ionic-compounds.p-short-props",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two physical properties of ionic compounds.",
      "modelAnswer": "High melting points and boiling points.\nThey conduct electricity when molten or in aqueous solution (but not when solid).",
      "form": "short"
    },
    {
      "id": "ionic-compounds.p-desc-props",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the electrical conductivity of sodium chloride when solid, when molten and when dissolved in water.",
      "modelAnswer": "Solid: it does not conduct.\nMolten: it conducts.\nDissolved in water (aqueous): it conducts.",
      "form": "descriptive"
    },
    {
      "id": "ionic-compounds.p-x-test",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student wants to find out whether a white solid is ionic. Which test would help most?",
      "options": [
        {
          "text": "Smell it",
          "feedback": "Not a useful or safe test."
        },
        {
          "text": "Check its colour",
          "feedback": "Colour doesn't show bonding."
        },
        {
          "text": "Test whether the solid conducts",
          "feedback": "Ionic solids don't conduct, nor do many other solids."
        },
        {
          "text": "Melt it and test whether it conducts electricity",
          "correct": true,
          "feedback": "Yes. Molten ionic compounds conduct."
        }
      ],
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-prac-circuit",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how a student could test whether a solution of copper(II) chloride conducts electricity.",
      "modelAnswer": "Put two electrodes into the solution and connect them in a circuit with a power supply and a lamp (or ammeter).\nIf the lamp lights (or the ammeter shows a current), the solution conducts.",
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-st-melt",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The table shows some properties of substance X.\n\n| property | result |\n|---|---|\n| melting point | 801 °C |\n| conducts as a solid | no |\n| conducts when molten | yes |",
      "parts": [
        {
          "kind": "mcq",
          "id": "ionic-compounds.p-st-melt-1",
          "question": "What type of substance is X?",
          "options": [
            {
              "text": "Giant covalent",
              "feedback": "Most don't conduct when molten."
            },
            {
              "text": "Simple molecular",
              "feedback": "Those have low melting points."
            },
            {
              "text": "Ionic",
              "correct": true,
              "feedback": "Yes. High melting point; conducts only when molten."
            },
            {
              "text": "A metal",
              "feedback": "Metals conduct when solid."
            }
          ]
        },
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-melt-2",
          "question": "Explain why X conducts when molten but not when solid.",
          "modelAnswer": "When molten, the ions are free to move and carry charge.\nIn the solid, the ions are held in fixed positions.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-melt-3",
          "question": "State one other way to make X conduct electricity.",
          "modelAnswer": "Dissolve it in water (aqueous solution).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "ionic-compounds.p-aq",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does sodium chloride solution conduct electricity?",
      "options": [
        {
          "text": "Its electrons are free to move",
          "feedback": "In ionic compounds, ions carry the charge."
        },
        {
          "text": "Its molecules are charged",
          "feedback": "It isn't made of molecules."
        },
        {
          "text": "Its ions are free to move",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Water conducts on its own",
          "feedback": "Pure water conducts very poorly."
        }
      ]
    },
    {
      "id": "ionic-compounds.p-lattice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the structure of sodium chloride?",
      "options": [
        {
          "text": "Positive ions in a sea of electrons",
          "feedback": "That's a metal."
        },
        {
          "text": "Separate NaCl molecules",
          "feedback": "Ionic compounds have no molecules."
        },
        {
          "text": "A giant lattice of alternating positive and negative ions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Layers of atoms that slide",
          "feedback": "That's graphite."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-compounds.p-mp-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why does magnesium oxide have a very high melting point?",
      "options": [
        {
          "text": "Its covalent bonds are strong",
          "feedback": "It's ionic."
        },
        {
          "text": "Its electrons are delocalised",
          "feedback": "That's metals."
        },
        {
          "text": "Many strong electrostatic attractions between ions must be overcome",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It has strong intermolecular forces",
          "feedback": "It has no molecules."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-compounds.p-def-lattice",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by a giant ionic lattice.",
      "modelAnswer": "A regular, repeating arrangement of alternating positive and negative ions in three dimensions.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-short-solid",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why solid potassium bromide does not conduct electricity but its aqueous solution does.",
      "modelAnswer": "In the solid, the ions are held in fixed positions in the lattice and can't move.\nIn solution, the ions are free to move and carry charge.",
      "form": "short",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-desc-mp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain, in terms of structure and bonding, why sodium chloride has a high melting point.",
      "modelAnswer": "Sodium chloride has a giant ionic lattice.\nThere are strong electrostatic attractions between the oppositely charged ions throughout the lattice.\nA lot of energy is needed to overcome these many attractions, so its melting point is high.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-prac-molten",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe an experiment to show that lead(II) bromide conducts electricity only when molten. Include one safety precaution.",
      "modelAnswer": "Place solid lead(II) bromide in a crucible with two electrodes connected to a power supply and a lamp; the lamp does not light.\nHeat the crucible until the solid melts; the lamp now lights, showing it conducts.\nWork in a fume cupboard (toxic bromine vapour) and wear eye protection.",
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-x-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student tests three substances. Which result shows a substance is most likely ionic?",
      "options": [
        {
          "text": "Never conducts and melts at 50 °C",
          "feedback": "That's simple molecular."
        },
        {
          "text": "Conducts as a solid and a liquid",
          "feedback": "That's a metal or graphite."
        },
        {
          "text": "Never conducts and melts at 1700 °C",
          "feedback": "That's giant covalent, like SiO₂."
        },
        {
          "text": "Doesn't conduct as a solid, conducts as an aqueous solution",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-st-kbr",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** potassium bromide, KBr, is an ionic compound.",
      "parts": [
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-kbr-1",
          "question": "Describe the structure of solid potassium bromide.",
          "modelAnswer": "It is a giant ionic lattice (a regular 3D arrangement).\nPositive K⁺ ions and negative Br⁻ ions alternate throughout it.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-kbr-2",
          "question": "Explain why potassium bromide has a high melting point.",
          "modelAnswer": "There are strong electrostatic attractions between the oppositely charged ions.\nA lot of energy is needed to overcome these many strong attractions.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "ionic-compounds.p-st-kbr-3",
          "question": "Which particles carry the current in molten potassium bromide?",
          "options": [
            {
              "text": "Protons",
              "feedback": "Protons don't move."
            },
            {
              "text": "KBr molecules",
              "feedback": "There are no molecules."
            },
            {
              "text": "Electrons",
              "feedback": "In ionic compounds, ions move."
            },
            {
              "text": "K⁺ and Br⁻ ions",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-mgo-nacl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** magnesium oxide (Mg²⁺, O²⁻) melts at 2852 °C, sodium chloride (Na⁺, Cl⁻) at 801 °C. Which is the best explanation?",
      "options": [
        {
          "text": "MgO has covalent bonds",
          "feedback": "Both are ionic."
        },
        {
          "text": "The ions in MgO have larger charges, so the attractions between them are stronger",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "NaCl has intermolecular forces",
          "feedback": "Neither has molecules."
        },
        {
          "text": "MgO has more electrons free to move",
          "feedback": "Ionic compounds don't have free electrons."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-compounds.p-brittle",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which particles move to carry the current when sodium chloride solution is electrolysed?",
      "options": [
        {
          "text": "Na⁺ ions only",
          "feedback": "Both ions move."
        },
        {
          "text": "Na⁺ ions and Cl⁻ ions, in opposite directions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Water molecules",
          "feedback": "They're uncharged."
        },
        {
          "text": "Electrons through the solution",
          "feedback": "Ions carry the charge in the solution."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-compounds.p-unknown",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Substance Q melts at 1074 °C and conducts only when molten or dissolved. Substance R melts at 1710 °C and never conducts. Which is right?",
      "options": [
        {
          "text": "Q is simple molecular; R is ionic",
          "feedback": "Q's melting point is far too high."
        },
        {
          "text": "Q is metallic; R is ionic",
          "feedback": "Metals conduct when solid; R never conducts."
        },
        {
          "text": "Both are ionic",
          "feedback": "R doesn't conduct even when molten."
        },
        {
          "text": "Q is ionic; R is giant covalent",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "ionic-compounds.p-def-electrostatic",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what 'electrostatic attraction' means in an ionic lattice.",
      "modelAnswer": "The force of attraction between oppositely charged ions.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-short-water",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a student says 'ionic compounds conduct in water because water conducts'. Explain why this is wrong.",
      "modelAnswer": "Pure water conducts very poorly.\nIonic compounds conduct in solution because their ions are free to move and carry charge.",
      "form": "short",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-desc-states",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain, in terms of structure and bonding, why sodium chloride conducts electricity when molten but not when solid, and why it has a high melting point.",
      "modelAnswer": "Sodium chloride is a giant lattice of Na⁺ and Cl⁻ ions.\nIn the solid the ions are held in fixed positions by strong electrostatic attractions, so they can't move and carry charge.\nWhen molten the ions are free to move, so it conducts.\nA lot of energy is needed to overcome the many strong attractions between ions, so the melting point is high.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ionic-compounds.p-prac-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student has three white solids: sodium chloride, sugar (simple molecular) and silicon(IV) oxide (sand). Describe tests to identify the sodium chloride.",
      "modelAnswer": "Add each solid to water: sand doesn't dissolve; salt and sugar dissolve.\nTest whether each solution conducts using electrodes, a power supply and a lamp.\nOnly the sodium chloride solution conducts, because its ions are free to move.",
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-prac-electrodes",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "When testing molten zinc chloride for conductivity, a student uses graphite rods as electrodes. Suggest two reasons why graphite is suitable.",
      "modelAnswer": "Graphite conducts electricity.\nIt has a very high melting point, so it doesn't melt in the hot molten salt (and it is unreactive).",
      "form": "practical"
    },
    {
      "id": "ionic-compounds.p-d-lattice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows a slice of a giant ionic lattice. Which statement about it is correct?",
      "options": [
        {
          "text": "Each ion is surrounded by ions of opposite charge",
          "correct": true,
          "feedback": "Yes. That is why the attractions are strong in all directions."
        },
        {
          "text": "Electrons move between the ions",
          "feedback": "No free electrons in an ionic lattice."
        },
        {
          "text": "The ions are joined in pairs as molecules",
          "feedback": "There are no separate molecules."
        },
        {
          "text": "Ions of the same charge sit next to each other",
          "feedback": "Opposite charges alternate."
        }
      ],
      "figure": {
        "alt": "A slice of a giant lattice: small circles labelled + and larger circles labelled − alternate in a regular grid, each + surrounded by − and each − by +.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 130,
            "items": [
              {
                "circle": [
                  22,
                  20,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  25
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  50,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  22,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  80,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  85
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  110,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  22,
                  115
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  20,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  56,
                  25
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  50,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  80,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  56,
                  85
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  110,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  115
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  20,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  25
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  50,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  90,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  80,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  85
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  110,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  90,
                  115
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  20,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  124,
                  25
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  50,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  80,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  124,
                  85
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  110,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  115
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  20,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  25
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  50,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  158,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  80,
                  11
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  85
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  110,
                  14
                ]
              },
              {
                "text": "−",
                "at": [
                  158,
                  115
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "ionic-compounds.p-st-compare",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** the table shows data for two ionic compounds.\n\n| compound | ions | melting point / °C |\n|---|---|---|\n| sodium fluoride | Na⁺, F⁻ | 993 |\n| magnesium oxide | Mg²⁺, O²⁻ | 2852 |",
      "parts": [
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-compare-1",
          "question": "Explain why both compounds have high melting points.",
          "modelAnswer": "Both have giant ionic lattices with strong electrostatic attractions between oppositely charged ions.\nA lot of energy is needed to overcome these attractions.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-compounds.p-st-compare-2",
          "question": "Suggest why magnesium oxide has a much higher melting point.",
          "modelAnswer": "Its ions have larger charges (2+ and 2−).\nSo the electrostatic attractions between them are stronger.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "ionic-compounds.p-st-compare-3",
          "question": "Which statement about solid magnesium oxide is correct?",
          "options": [
            {
              "text": "It conducts, because it has free electrons",
              "feedback": "Ionic solids have no free electrons."
            },
            {
              "text": "It conducts, because its ions move",
              "feedback": "In the solid they are fixed."
            },
            {
              "text": "It is made of MgO molecules",
              "feedback": "It's a giant lattice."
            },
            {
              "text": "It does not conduct, because its ions can't move",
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
