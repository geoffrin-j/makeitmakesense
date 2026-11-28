import type { Topic } from "../../schema";

export const isotopes: Topic = {
  id: "isotopes",
  title: "Isotopes",
  summary: "Chlorine's relative atomic mass is 35.5, but no chlorine atom weighs 35.5. Isotopes, atomic and ionic symbols, and (Extended) calculating relative atomic mass.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["The Periodic Table gives chlorine a relative atomic mass of 35.5. But protons and neutrons each have a mass of 1, so an atom can't contain half a neutron."],
      question: {
        kind: "mcq",
        id: "isotopes.half",
        question: "How can the value be 35.5?",
        options: [
          { text: "Chlorine is a mix of atoms with different masses (35 and 37), and 35.5 is their average", correct: true, feedback: "Yes. These different forms of the same element are isotopes." },
          { text: "Chlorine atoms contain half a neutron", feedback: "Neutrons can't be split. It's an average of different atoms." },
          { text: "Electrons add the extra 0.5", feedback: "Electrons have far too little mass for that." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Isotopes",
      statement: "Isotopes are different atoms of the same element that have the same number of protons but different numbers of neutrons.",
    },
    {
      type: "chat",
      messages: [
        "Chlorine-35 (³⁵₁₇Cl) has 17 protons and 18 neutrons. Chlorine-37 (³⁷₁₇Cl) has 17 protons and 20 neutrons. Same element (17 protons), different mass numbers.",
        "Symbols for ions show the charge too: ³⁵₁₇Cl⁻ has 17 protons, 18 neutrons and 18 electrons (one extra electron).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "isotopes.carbon",
        question: "Carbon-12 and carbon-14 are isotopes. How many neutrons does carbon-14 (proton number 6) have?",
        options: [
          { text: "8", correct: true, feedback: "Yes. 14 − 6 = 8. Carbon-12 has 6." },
          { text: "6", feedback: "That's carbon-12's number of neutrons (and the protons)." },
          { text: "14", feedback: "14 is the mass number." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** isotopes of the same element have the **same chemical properties**, because they have the same number of electrons and therefore the same electronic configuration. (Chemical reactions involve electrons, not neutrons.)",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says carbon-14 reacts differently from carbon-12 because it has more neutrons."],
      question: {
        kind: "mcq",
        id: "isotopes.chem",
        question: "What's wrong?",
        options: [
          { text: "Chemical properties depend on electrons; both isotopes have 6 electrons in the same configuration", correct: true, feedback: "Yes. Neutrons change the mass, not the chemistry." },
          { text: "Nothing: more neutrons make an atom more reactive", feedback: "Neutrons don't take part in reactions." },
          { text: "Carbon-14 has more protons", feedback: "Both have 6 protons." },
          { text: "Carbon-14 has more electrons", feedback: "Both have 6 electrons." },
        ],
      },
    },
    {
      type: "worked",
      problem: "**Extended:** chlorine is 75% chlorine-35 and 25% chlorine-37. Calculate its relative atomic mass.",
      steps: [
        "Relative atomic mass = (mass × abundance + mass × abundance) ÷ 100.",
        "= (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100.",
        "= 3550 ÷ 100 = 35.5.",
      ],
      answer: "Aᵣ = 35.5",
    },
    {
      type: "explain-it",
      id: "isotopes.teach",
      prompt: "Teach it: explain what isotopes are, using carbon-12 and carbon-14, and (Extended) why they have the same chemical properties.",
      modelAnswer:
        "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Carbon-12 has 6 protons and 6 neutrons; carbon-14 has 6 protons and 8 neutrons. Both have 6 electrons with the configuration 2,4. Chemical properties depend on the electrons, especially the outer electrons, so isotopes of the same element react in the same way.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "isotopes.exam-same",
          question: "Which is the same for two isotopes of an element?",
          options: [
            { text: "The number of protons", correct: true, feedback: "Yes." },
            { text: "The number of neutrons", feedback: "Isotopes differ in neutrons." },
            { text: "The mass number", feedback: "Mass numbers differ." },
            { text: "The mass of each atom", feedback: "Masses differ." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "isotopes.exam-define",
          question: "Define isotopes. [2]",
          modelAnswer: "Atoms of the same element with the same number of protons\nbut different numbers of neutrons.",
        },
        {
          format: "structured",
          kind: "written",
          id: "isotopes.exam-ar",
          question: "**Extended:** boron is 20% boron-10 and 80% boron-11. Calculate the relative atomic mass of boron. [2]",
          modelAnswer: "Aᵣ = (10 × 20 + 11 × 80) ÷ 100 = (200 + 880) ÷ 100.\nAᵣ = 10.8.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Isotopes", meaning: "Different atoms of the same element with the same number of protons but different numbers of neutrons." },
        { term: "Relative atomic mass (Aᵣ)", meaning: "Extended: the average mass of the atoms of an element, taking account of the abundance of its isotopes." },
      ],
      formulas: [{ tex: "A_r = \\frac{\\sum (\\text{mass} \\times \\text{abundance})}{100}", note: "Extended: abundances as percentages." }],
      points: [
        "Isotopes: same protons and electrons, different neutrons and mass numbers.",
        "Ion symbols show the charge: ³⁵₁₇Cl⁻ has 18 electrons.",
        "Extended: isotopes have the same chemical properties (same electronic configuration).",
      ],
      mistakes: [
        "Don't say isotopes have different numbers of protons.",
        "Don't forget to divide by 100 in Aᵣ calculations.",
      ],
      examTips: [
        "An Aᵣ answer must lie between the isotope masses, closer to the more abundant one.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "isotopes.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What are isotopes?",
      "options": [
        {
          "text": "Atoms with different numbers of protons",
          "feedback": "The number of protons is the same."
        },
        {
          "text": "Atoms of the same element with different numbers of neutrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ions of the same element",
          "feedback": "Isotopes are atoms."
        },
        {
          "text": "Atoms of different elements with the same mass number",
          "feedback": "Isotopes are the same element."
        }
      ]
    },
    {
      "id": "isotopes.p-c14",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Carbon-12 and carbon-14 are isotopes. What is different about them?",
      "options": [
        {
          "text": "The number of electrons",
          "feedback": "Both have 6."
        },
        {
          "text": "The number of neutrons",
          "correct": true,
          "feedback": "Yes. 6 and 8."
        },
        {
          "text": "The element",
          "feedback": "Both are carbon."
        },
        {
          "text": "The number of protons",
          "feedback": "Both have 6."
        }
      ]
    },
    {
      "id": "isotopes.p-mass-num",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the mass number of chlorine-37?",
      "options": [
        {
          "text": "20",
          "feedback": "That's the number of neutrons."
        },
        {
          "text": "35.5",
          "feedback": "That's the relative atomic mass."
        },
        {
          "text": "17",
          "feedback": "That's the proton number."
        },
        {
          "text": "37",
          "correct": true,
          "feedback": "Yes. The number in the name is the mass number."
        }
      ]
    },
    {
      "id": "isotopes.p-same-protons",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Hydrogen has three isotopes: ¹H, ²H and ³H. How many protons does each have?",
      "options": [
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes. All hydrogen atoms have 1 proton."
        },
        {
          "text": "1, 2 and 3",
          "feedback": "Those are the mass numbers."
        },
        {
          "text": "2",
          "feedback": "Hydrogen has 1 proton."
        },
        {
          "text": "0, 1 and 2",
          "feedback": "Those are the neutrons."
        }
      ]
    },
    {
      "id": "isotopes.p-ion-symbol",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many electrons are in the ion ³⁵₁₇Cl⁻?",
      "options": [
        {
          "text": "18",
          "correct": true,
          "feedback": "Yes. 17 + 1."
        },
        {
          "text": "17",
          "feedback": "The ion has gained one."
        },
        {
          "text": "35",
          "feedback": "That's the mass number."
        },
        {
          "text": "16",
          "feedback": "A negative ion gains electrons."
        }
      ]
    },
    {
      "id": "isotopes.p-neutrons-cl",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many neutrons are in ³⁷₁₇Cl?",
      "options": [
        {
          "text": "20",
          "correct": true,
          "feedback": "Yes. 37 − 17."
        },
        {
          "text": "54",
          "feedback": "Subtract."
        },
        {
          "text": "17",
          "feedback": "That's protons."
        },
        {
          "text": "37",
          "feedback": "That's the mass number."
        }
      ]
    },
    {
      "id": "isotopes.p-def-isotopes",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define isotopes.",
      "modelAnswer": "Atoms of the same element with the same number of protons\nbut different numbers of neutrons.",
      "form": "definition"
    },
    {
      "id": "isotopes.p-def-symbol",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "In the symbol ¹²₆C, state what the numbers 12 and 6 represent.",
      "modelAnswer": "12 is the mass number (protons + neutrons) and 6 is the proton number.",
      "form": "definition"
    },
    {
      "id": "isotopes.p-short-c",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why ¹²₆C and ¹³₆C are isotopes.",
      "modelAnswer": "Both have 6 protons, so they are the same element (carbon).\nThey have different numbers of neutrons (6 and 7).",
      "form": "short"
    },
    {
      "id": "isotopes.p-short-ion",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the numbers of protons and electrons in ²⁴₁₂Mg²⁺.",
      "modelAnswer": "The ion has 12 protons (the proton number).\nIt has 10 electrons, because it has lost 2 (12 − 2).",
      "form": "short"
    },
    {
      "id": "isotopes.p-c-h",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Give the number of neutrons in each hydrogen isotope: ¹₁H, ²₁H and ³₁H.",
      "fields": [
        {
          "answers": [
            "0"
          ],
          "format": "denary",
          "label": "¹H"
        },
        {
          "answers": [
            "1"
          ],
          "format": "denary",
          "label": "²H"
        },
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "³H"
        }
      ],
      "explanation": "Neutrons = mass number − 1: 0, 1 and 2.",
      "form": "calculation"
    },
    {
      "id": "isotopes.p-calc-ar-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** an element has two isotopes: mass 6 (50%) and mass 8 (50%). Calculate its relative atomic mass.",
      "modelAnswer": "Aᵣ = (6 × 50 + 8 × 50) ÷ 100.\nAᵣ = 700 ÷ 100 = 7.0.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Relative atomic mass",
            "value": 7.0
          }
        ],
        "method": [
          {
            "text": "Multiplies each mass by its abundance and adds: 6 × 50 + 8 × 50",
            "sub": [
              "6*50",
              "50*6",
              "8*50",
              "50*8"
            ],
            "value": 700.0
          }
        ]
      }
    },
    {
      "id": "isotopes.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Compare the atoms ³⁵₁₇Cl and ³⁷₁₇Cl in terms of protons, neutrons and electrons.",
      "modelAnswer": "Both have 17 protons.\nBoth have 17 electrons.\n³⁵Cl has 18 neutrons and ³⁷Cl has 20 neutrons.",
      "form": "descriptive"
    },
    {
      "id": "isotopes.p-d-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two nuclei are labelled: X has 6 protons and 6 neutrons; Y has 6 protons and 8 neutrons. What are X and Y?",
      "options": [
        {
          "text": "Ions",
          "feedback": "Ions are about electrons."
        },
        {
          "text": "Isotopes of the same element (carbon)",
          "correct": true,
          "feedback": "Yes. Same protons, different neutrons."
        },
        {
          "text": "The same atom",
          "feedback": "They have different numbers of neutrons."
        },
        {
          "text": "Different elements",
          "feedback": "Same number of protons, same element."
        }
      ],
      "form": "diagram"
    },
    {
      "id": "isotopes.p-st-neon",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Neon has isotopes ²⁰₁₀Ne and ²²₁₀Ne.",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-neon-1",
          "question": "Give the number of neutrons in each isotope.",
          "fields": [
            {
              "answers": [
                "10"
              ],
              "format": "denary",
              "label": "²⁰Ne"
            },
            {
              "answers": [
                "12"
              ],
              "format": "denary",
              "label": "²²Ne"
            }
          ],
          "explanation": "20 − 10 = 10 and 22 − 10 = 12.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-neon-2",
          "question": "State one thing that is the same for both isotopes.",
          "modelAnswer": "The number of protons (or electrons, or the electronic configuration 2,8).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "isotopes.p-st-neon-3",
          "question": "What does the number 10 in ²⁰₁₀Ne tell you?",
          "options": [
            {
              "text": "The mass number",
              "feedback": "That's 20."
            },
            {
              "text": "The proton number",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The number of neutrons",
              "feedback": "It happens to be 10 here too, but the bottom number is the proton number."
            },
            {
              "text": "The charge",
              "feedback": "Atoms have no charge."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "isotopes.p-st-magnesium",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Magnesium has three isotopes: ²⁴Mg, ²⁵Mg and ²⁶Mg. Its proton number is 12.",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-magnesium-1",
          "question": "How many neutrons are in ²⁶Mg?",
          "fields": [
            {
              "answers": [
                "14"
              ],
              "format": "denary",
              "label": "Neutrons"
            }
          ],
          "explanation": "26 − 12 = 14.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-magnesium-2",
          "question": "Explain why all three are atoms of magnesium.",
          "modelAnswer": "They all have 12 protons.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-magnesium-3",
          "question": "State the number of electrons in a magnesium atom.",
          "modelAnswer": "12.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "isotopes.p-chem-same",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why do isotopes of an element have the same chemical properties?",
      "options": [
        {
          "text": "They have no electrons",
          "feedback": "They have the same electrons."
        },
        {
          "text": "They have the same electronic configuration",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They have the same mass",
          "feedback": "Their masses differ."
        },
        {
          "text": "They have the same number of neutrons",
          "feedback": "They don't."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-ar-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** chlorine's relative atomic mass is 35.5. What does this tell you?",
      "options": [
        {
          "text": "Every chlorine atom has a mass of 35.5",
          "feedback": "No atom has half a neutron."
        },
        {
          "text": "Chlorine has 18.5 neutrons",
          "feedback": "Each atom has a whole number."
        },
        {
          "text": "Chlorine has 35.5 protons",
          "feedback": "It has 17."
        },
        {
          "text": "It is the average mass of its atoms, taking account of the abundance of each isotope",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-abundant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** copper's Aᵣ is 63.5; its isotopes are ⁶³Cu and ⁶⁵Cu. Which is more abundant?",
      "options": [
        {
          "text": "You can't tell",
          "feedback": "The average is closer to the more common isotope."
        },
        {
          "text": "They are equally abundant",
          "feedback": "Then Aᵣ would be 64."
        },
        {
          "text": "⁶⁵Cu",
          "feedback": "The average is nearer 63."
        },
        {
          "text": "⁶³Cu",
          "correct": true,
          "feedback": "Yes. The average is closer to 63."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-ion-neutrons",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many neutrons are in the ion ³²₁₆S²⁻?",
      "options": [
        {
          "text": "14",
          "feedback": "Neutrons don't change in an ion."
        },
        {
          "text": "32",
          "feedback": "That's the mass number."
        },
        {
          "text": "18",
          "feedback": "That's the electrons."
        },
        {
          "text": "16",
          "correct": true,
          "feedback": "Yes. 32 − 16. The charge doesn't change neutrons."
        }
      ]
    },
    {
      "id": "isotopes.p-uranium",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Uranium-235 and uranium-238 are isotopes. How many more neutrons does U-238 have?",
      "options": [
        {
          "text": "0",
          "feedback": "They differ by 3 neutrons."
        },
        {
          "text": "238",
          "feedback": "That's its mass number."
        },
        {
          "text": "92",
          "feedback": "That's the proton number."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "Yes. 238 − 235."
        }
      ]
    },
    {
      "id": "isotopes.p-same-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "⁴⁰₁₈Ar and ⁴⁰₂₀Ca have the same mass number. Are they isotopes?",
      "options": [
        {
          "text": "No: they have different numbers of protons, so they are different elements",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No: one is an ion",
          "feedback": "Both are atoms."
        },
        {
          "text": "Yes: same mass number",
          "feedback": "Isotopes need the same number of protons."
        },
        {
          "text": "Yes: same neutrons",
          "feedback": "Ar has 22, Ca has 20."
        }
      ]
    },
    {
      "id": "isotopes.p-def-ar",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by the relative atomic mass of an element.",
      "modelAnswer": "The average mass of the atoms of the element, taking into account the masses and abundances of its isotopes.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "isotopes.p-def-ion-symbol",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Explain what the superscript '2−' in ¹⁶₈O²⁻ shows.",
      "modelAnswer": "It shows the particle is an ion that has gained two electrons (a charge of 2−).",
      "form": "definition"
    },
    {
      "id": "isotopes.p-short-chem",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why ³⁵Cl and ³⁷Cl react in the same way.",
      "modelAnswer": "They have the same number of electrons (17) and so the same electronic configuration (2,8,7).\nChemical reactions depend on the electrons, not the neutrons.",
      "form": "short",
      "extended": true
    },
    {
      "id": "isotopes.p-short-heavy",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** ²H (deuterium) forms 'heavy water', D₂O. Suggest how heavy water differs from ordinary water, and how it is similar.",
      "modelAnswer": "It has a greater mass (each molecule is heavier).\nIts chemical properties are the same, because deuterium has the same electronic configuration as ¹H.",
      "form": "short",
      "extended": true
    },
    {
      "id": "isotopes.p-calc-cl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.",
      "modelAnswer": "Aᵣ = (35 × 75 + 37 × 25) ÷ 100.\nAᵣ = 3550 ÷ 100 = 35.5.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Relative atomic mass",
            "value": 35.5
          }
        ],
        "method": [
          {
            "text": "Multiplies each mass by its abundance and adds: 35 × 75 + 37 × 25",
            "sub": [
              "35*75",
              "75*35",
              "37*25",
              "25*37"
            ],
            "value": 3550.0
          }
        ]
      }
    },
    {
      "id": "isotopes.p-calc-b",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** boron is 20% ¹⁰B and 80% ¹¹B. Calculate its relative atomic mass.",
      "modelAnswer": "Aᵣ = (10 × 20 + 11 × 80) ÷ 100.\nAᵣ = 1080 ÷ 100 = 10.8.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Relative atomic mass",
            "value": 10.8
          }
        ],
        "method": [
          {
            "text": "Multiplies each mass by its abundance and adds: 10 × 20 + 11 × 80",
            "sub": [
              "10*20",
              "20*10",
              "11*80",
              "80*11"
            ],
            "value": 1080.0
          }
        ]
      }
    },
    {
      "id": "isotopes.p-desc-isotopes",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain why isotopes of an element have the same chemical properties but different masses.",
      "modelAnswer": "Isotopes have the same number of protons and electrons, so the same electronic configuration.\nChemical properties depend on the electrons, so they react in the same way.\nThey have different numbers of neutrons, so their masses are different.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "isotopes.p-d-table",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "Complete the table for these isotopes of carbon (proton number 6).\n\n| isotope | protons | neutrons | electrons |\n|---|---|---|---|\n| ¹²C | 6 | 6 | 6 |\n| ¹³C | ? | ? | ? |",
      "fields": [
        {
          "answers": [
            "6"
          ],
          "format": "denary",
          "label": "¹³C protons"
        },
        {
          "answers": [
            "7"
          ],
          "format": "denary",
          "label": "¹³C neutrons"
        },
        {
          "answers": [
            "6"
          ],
          "format": "denary",
          "label": "¹³C electrons"
        }
      ],
      "explanation": "Same element, so 6 protons and 6 electrons; 13 − 6 = 7 neutrons.",
      "form": "diagram"
    },
    {
      "id": "isotopes.p-st-copper",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** copper has two isotopes: ⁶³Cu (69%) and ⁶⁵Cu (31%). Its proton number is 29.",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-copper-1",
          "question": "Give the number of neutrons in ⁶⁵Cu.",
          "fields": [
            {
              "answers": [
                "36"
              ],
              "format": "denary",
              "label": "Neutrons"
            }
          ],
          "explanation": "65 − 29 = 36.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-copper-2",
          "question": "Calculate the relative atomic mass of copper, to 1 decimal place.",
          "modelAnswer": "Aᵣ = (63 × 69 + 65 × 31) ÷ 100 = (4347 + 2015) ÷ 100.\nAᵣ = 63.62, which is 63.6.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Relative atomic mass",
                "value": 63.6
              }
            ],
            "method": [
              {
                "text": "Multiplies each mass by its abundance and adds: 63 × 69 + 65 × 31",
                "sub": [
                  "63*69",
                  "69*63",
                  "65*31",
                  "31*65"
                ],
                "value": 6362.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-copper-3",
          "question": "Explain why both isotopes form the same compounds.",
          "modelAnswer": "They have the same number of electrons / the same electronic configuration.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "isotopes.p-st-hydrogen",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Hydrogen has three isotopes: protium (¹H), deuterium (²H) and tritium (³H).",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-hydrogen-1",
          "question": "How many neutrons are in tritium?",
          "fields": [
            {
              "answers": [
                "2"
              ],
              "format": "denary",
              "label": "Neutrons"
            }
          ],
          "explanation": "3 − 1 = 2.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-hydrogen-2",
          "question": "Explain why these are all isotopes of hydrogen.",
          "modelAnswer": "They all have one proton (proton number 1), so they are all hydrogen.\nThey have different numbers of neutrons (0, 1 and 2).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "isotopes.p-st-hydrogen-3",
          "question": "How many electrons does a deuterium atom have?",
          "options": [
            {
              "text": "2",
              "feedback": "Electrons equal protons: 1."
            },
            {
              "text": "0",
              "feedback": "It has one electron."
            },
            {
              "text": "3",
              "feedback": "It has one."
            },
            {
              "text": "1",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "isotopes.p-ar-range",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an element has isotopes of mass 10 and 11. Which could be its relative atomic mass?",
      "options": [
        {
          "text": "10.8",
          "correct": true,
          "feedback": "Yes. It must lie between the isotope masses."
        },
        {
          "text": "12.0",
          "feedback": "It can't be above the heaviest isotope."
        },
        {
          "text": "21.0",
          "feedback": "That adds them; average them."
        },
        {
          "text": "9.5",
          "feedback": "It can't be below the lightest."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-three-iso",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** magnesium is 79% ²⁴Mg, 10% ²⁵Mg and 11% ²⁶Mg. What is its Aᵣ to 1 decimal place?",
      "options": [
        {
          "text": "75.0",
          "feedback": "Divide by 100."
        },
        {
          "text": "24.0",
          "feedback": "The heavier isotopes raise it a little."
        },
        {
          "text": "24.3",
          "correct": true,
          "feedback": "Yes. (24×79 + 25×10 + 26×11) ÷ 100 = 24.32."
        },
        {
          "text": "25.0",
          "feedback": "That's the simple average of 24, 25, 26."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-radio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Carbon-14 is radioactive, but carbon-12 is not. Do they react differently in chemical reactions?",
      "options": [
        {
          "text": "Yes: C-14 has more electrons",
          "feedback": "Both have 6."
        },
        {
          "text": "No: C-14 doesn't react",
          "feedback": "It reacts just like C-12."
        },
        {
          "text": "No: they have the same electronic configuration",
          "correct": true,
          "feedback": "Yes. Radioactivity is about the nucleus, not the electrons."
        },
        {
          "text": "Yes: C-14 is more reactive",
          "feedback": "Chemical properties are the same."
        }
      ]
    },
    {
      "id": "isotopes.p-not-isotope",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which pair are NOT isotopes?",
      "options": [
        {
          "text": "³⁵₁₇Cl and ³⁷₁₇Cl",
          "feedback": "Isotopes."
        },
        {
          "text": "¹H and ²H",
          "feedback": "Isotopes."
        },
        {
          "text": "¹²₆C and ¹⁴₆C",
          "feedback": "Same protons: isotopes."
        },
        {
          "text": "¹⁴₆C and ¹⁴₇N",
          "correct": true,
          "feedback": "Yes. Different numbers of protons."
        }
      ]
    },
    {
      "id": "isotopes.p-ion-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which particle has 10 electrons and 12 neutrons?",
      "options": [
        {
          "text": "²³₁₁Na⁺",
          "correct": true,
          "feedback": "Yes. 11 − 1 = 10 electrons; 23 − 11 = 12 neutrons."
        },
        {
          "text": "²⁰₁₀Ne",
          "feedback": "That has 10 neutrons."
        },
        {
          "text": "²³₁₁Na",
          "feedback": "The atom has 11 electrons."
        },
        {
          "text": "¹⁹₉F⁻",
          "feedback": "That has 10 neutrons."
        }
      ]
    },
    {
      "id": "isotopes.p-find-abundance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an element's isotopes have masses 69 and 71, and its Aᵣ is 69.8. What percentage is the mass-69 isotope?",
      "options": [
        {
          "text": "80%",
          "feedback": "Check: 69×80 + 71×20 = 6940, Aᵣ 69.4."
        },
        {
          "text": "50%",
          "feedback": "Then Aᵣ would be 70."
        },
        {
          "text": "60%",
          "correct": true,
          "feedback": "Yes. 69x + 71(100 − x) = 6980 gives x = 60."
        },
        {
          "text": "40%",
          "feedback": "That's the mass-71 isotope."
        }
      ],
      "extended": true
    },
    {
      "id": "isotopes.p-def-isotope-ext",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state why isotopes of an element have the same chemical properties.",
      "modelAnswer": "They have the same number of electrons and so the same electronic configuration.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "isotopes.p-def-mass-diff",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State one way in which isotopes of the same element differ, other than the number of neutrons.",
      "modelAnswer": "Their mass (mass number) is different.",
      "form": "definition"
    },
    {
      "id": "isotopes.p-short-whole",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why most relative atomic masses are not whole numbers.",
      "modelAnswer": "Most elements have more than one isotope, with different masses.\nThe relative atomic mass is an average weighted by the abundance of each isotope.",
      "form": "short",
      "extended": true
    },
    {
      "id": "isotopes.p-short-symbol",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "An ion has 20 protons, 20 neutrons and 18 electrons. Write its symbol, with mass number, proton number and charge, and name it.",
      "modelAnswer": "The symbol is ⁴⁰₂₀Ca²⁺ (mass number 20 + 20 = 40).\nIt is a calcium ion (20 protons; 2 fewer electrons gives 2+).",
      "form": "short"
    },
    {
      "id": "isotopes.p-calc-mg",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** magnesium is 79% ²⁴Mg, 10% ²⁵Mg and 11% ²⁶Mg. Calculate its relative atomic mass to 1 decimal place.",
      "modelAnswer": "Aᵣ = (24 × 79 + 25 × 10 + 26 × 11) ÷ 100 = (1896 + 250 + 286) ÷ 100.\nAᵣ = 24.32, which is 24.3.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Relative atomic mass",
            "value": 24.3
          }
        ],
        "method": [
          {
            "text": "Multiplies each mass by its abundance and adds: 24 × 79 + 25 × 10 + 26 × 11",
            "sub": [
              "24*79",
              "79*24",
              "26*11",
              "11*26"
            ],
            "value": 2432.0
          }
        ]
      }
    },
    {
      "id": "isotopes.p-calc-abundance",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** gallium has two isotopes, ⁶⁹Ga and ⁷¹Ga, and a relative atomic mass of 69.8. Calculate the percentage abundance of ⁶⁹Ga.",
      "modelAnswer": "Let x% be ⁶⁹Ga: 69x + 71(100 − x) = 6980, so 7100 − 2x = 6980 and 2x = 120.\nx = 60, so ⁶⁹Ga is 60%.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Abundance of gallium-69",
            "value": 60.0,
            "unit": "%"
          }
        ],
        "method": [
          {
            "text": "Sets up 69x + 71(100 − x) = 6980, so 2x = 120",
            "sub": [
              "7100-6980"
            ],
            "value": 120.0
          }
        ]
      }
    },
    {
      "id": "isotopes.p-desc-ar",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain how to calculate the relative atomic mass of an element from its isotopes, and why the answer is closer to the mass of the most abundant isotope.",
      "modelAnswer": "Multiply the mass of each isotope by its percentage abundance.\nAdd these together and divide by 100.\nThe answer is a weighted average, so the most abundant isotope contributes most and pulls the average towards its mass.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "isotopes.p-d-nuclei",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Nucleus P contains 17 protons and 18 neutrons. Nucleus Q contains 17 protons and 20 neutrons. Give the mass numbers of P and Q.",
      "fields": [
        {
          "answers": [
            "35"
          ],
          "format": "denary",
          "label": "P"
        },
        {
          "answers": [
            "37"
          ],
          "format": "denary",
          "label": "Q"
        }
      ],
      "explanation": "P: 17 + 18 = 35; Q: 17 + 20 = 37. Both are chlorine: ³⁵Cl and ³⁷Cl are isotopes.",
      "form": "diagram"
    },
    {
      "id": "isotopes.p-st-silicon",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** silicon has three isotopes.\n\n| isotope | abundance / % |\n|---|---|\n| ²⁸Si | 92 |\n| ²⁹Si | 5 |\n| ³⁰Si | 3 |",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-silicon-1",
          "question": "Silicon's proton number is 14. How many neutrons are in ³⁰Si?",
          "fields": [
            {
              "answers": [
                "16"
              ],
              "format": "denary",
              "label": "Neutrons"
            }
          ],
          "explanation": "30 − 14 = 16.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-silicon-2",
          "question": "Calculate the relative atomic mass of silicon to 1 decimal place.",
          "modelAnswer": "Aᵣ = (28 × 92 + 29 × 5 + 30 × 3) ÷ 100 = (2576 + 145 + 90) ÷ 100.\nAᵣ = 28.11, which is 28.1.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Relative atomic mass",
                "value": 28.1
              }
            ],
            "method": [
              {
                "text": "Multiplies each mass by its abundance and adds: 28 × 92 + 29 × 5 + 30 × 3",
                "sub": [
                  "28*92",
                  "92*28",
                  "30*3",
                  "3*30"
                ],
                "value": 2811.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-silicon-3",
          "question": "Explain why the three isotopes have the same chemical properties.",
          "modelAnswer": "They all have 14 electrons with the configuration 2,8,4.\nChemical reactions involve the electrons, which are the same.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "isotopes.p-st-symbols",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "The symbols of some particles are ²⁷₁₃Al³⁺, ¹⁹₉F⁻ and ⁴⁰₁₈Ar.",
      "parts": [
        {
          "kind": "typed",
          "id": "isotopes.p-st-symbols-1",
          "question": "How many electrons does each particle have? (Al³⁺, F⁻, Ar)",
          "fields": [
            {
              "answers": [
                "10"
              ],
              "format": "denary",
              "label": "Al³⁺"
            },
            {
              "answers": [
                "10"
              ],
              "format": "denary",
              "label": "F⁻"
            },
            {
              "answers": [
                "18"
              ],
              "format": "denary",
              "label": "Ar"
            }
          ],
          "explanation": "Al³⁺: 13 − 3 = 10. F⁻: 9 + 1 = 10. Ar: 18.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "isotopes.p-st-symbols-2",
          "question": "Two of the particles have the same electronic configuration. Identify them and give the configuration.",
          "modelAnswer": "The aluminium ion Al³⁺ and the fluoride ion F⁻ have the same configuration.\nBoth have 10 electrons arranged 2,8.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "isotopes.p-st-symbols-3",
          "question": "Which particle has the most neutrons?",
          "options": [
            {
              "text": "They have the same",
              "feedback": "Ar has 22."
            },
            {
              "text": "⁴⁰₁₈Ar",
              "correct": true,
              "feedback": "Yes. 22 neutrons."
            },
            {
              "text": "²⁷₁₃Al³⁺",
              "feedback": "14 neutrons."
            },
            {
              "text": "¹⁹₉F⁻",
              "feedback": "10 neutrons."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
