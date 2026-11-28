import type { Topic } from "../../schema";

export const nucleus: Topic = {
  id: "nucleus",
  title: "The nucleus and isotopes",
  summary: "Carbon-12 and carbon-14 are both carbon, yet one is used to date ancient bones. Protons and neutrons, proton and nucleon numbers, nuclide notation and isotopes.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Archaeologists date ancient wood and bones using carbon-14. Most carbon is carbon-12. Both are carbon and behave the same in chemical reactions."],
      question: {
        kind: "mcq",
        id: "nucleus.carbon",
        question: "What is different about a carbon-14 atom?",
        options: [
          { text: "It has two more neutrons in its nucleus", correct: true, feedback: "Yes. Same protons (so same element), different neutrons: an isotope." },
          { text: "It has two more protons", feedback: "Then it would be a different element." },
          { text: "It has two more electrons", feedback: "That would make an ion, not carbon-14." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The nucleus is made of **protons** and **neutrons** (together called **nucleons**).",
        "Relative charges: **proton +1**, **neutron 0**, **electron −1**. Protons and neutrons have about the same mass; an electron's mass is tiny in comparison.",
      ],
    },
    {
      type: "name-it",
      term: "Proton number and nucleon number",
      statement: "The proton number (atomic number) Z is the number of protons in the nucleus. The nucleon number (mass number) A is the total number of protons and neutrons. So the number of neutrons = A − Z.",
    },
    {
      type: "visual",
      visual: "nuclide-builder",
      caption: "Add protons and neutrons. Watch the element and the nuclide notation change.",
    },
    {
      type: "chat",
      messages: [
        "**Nuclide notation** writes a nucleus as $^{A}_{Z}\\mathrm{X}$: the element's symbol X with the nucleon number A at the top left and the proton number Z at the bottom left. For example $^{14}_{6}\\mathrm{C}$ has 6 protons and 14 − 6 = 8 neutrons.",
        "**Isotopes** are atoms of the same element (same number of protons) with different numbers of neutrons. An element may have more than one isotope: hydrogen has $^{1}_{1}\\mathrm{H}$, $^{2}_{1}\\mathrm{H}$ and $^{3}_{1}\\mathrm{H}$.",
        "**Extended:** the proton number gives the relative **charge** on the nucleus (+Z), and the nucleon number gives its relative **mass** (about A).",
      ],
    },
    {
      type: "worked",
      problem: "Uranium-238 is written $^{238}_{92}\\mathrm{U}$. How many protons, neutrons and electrons are in a neutral atom?",
      steps: ["Protons = Z = 92.", "Neutrons = A − Z = 238 − 92 = 146.", "A neutral atom has as many electrons as protons."],
      answer: "92 protons, 146 neutrons, 92 electrons",
    },
    {
      type: "trap",
      messages: ["A student says $^{40}_{19}\\mathrm{K}$ and $^{40}_{20}\\mathrm{Ca}$ are isotopes because they have the same nucleon number."],
      question: {
        kind: "mcq",
        id: "nucleus.isotope-trap",
        question: "Are they isotopes?",
        options: [
          { text: "No: isotopes have the same proton number; these have 19 and 20 protons, so they're different elements", correct: true, feedback: "Yes." },
          { text: "Yes: same nucleon number means isotopes", feedback: "That's the trap. Isotopes share the proton number." },
          { text: "Yes: both have 40 neutrons", feedback: "They have 21 and 20 neutrons." },
          { text: "No: isotopes must have the same number of neutrons", feedback: "Isotopes differ in neutron number." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "nucleus.teach",
      prompt: "Teach it: explain what the two numbers in $^{37}_{17}\\mathrm{Cl}$ mean, work out its numbers of protons and neutrons, and explain how $^{35}_{17}\\mathrm{Cl}$ is related to it.",
      modelAnswer:
        "The bottom number, 17, is the proton number Z: the number of protons, which makes it chlorine. The top number, 37, is the nucleon number A: protons plus neutrons. So it has 17 protons and 37 − 17 = 20 neutrons. Chlorine-35 also has 17 protons but only 18 neutrons: it is another isotope of chlorine, with the same proton number and a different nucleon number.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "nucleus.exam-neutrons",
          question: "How many neutrons are in a nucleus of $^{27}_{13}\\mathrm{Al}$?",
          options: [
            { text: "14", correct: true, feedback: "Yes. 27 − 13." },
            { text: "13", feedback: "That's the number of protons." },
            { text: "27", feedback: "That's the nucleon number." },
            { text: "40", feedback: "Subtract, don't add." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "nucleus.exam-isotope",
          question: "Explain what is meant by isotopes. [2]",
          modelAnswer: "Atoms of the same element (with the same number of protons / proton number)\nbut with different numbers of neutrons (different nucleon numbers).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Proton number (Z)", meaning: "The number of protons in the nucleus (atomic number)." },
        { term: "Nucleon number (A)", meaning: "The total number of protons and neutrons in the nucleus (mass number)." },
        { term: "Isotopes", meaning: "Atoms of the same element with the same number of protons but different numbers of neutrons." },
      ],
      formulas: [{ tex: "N = A - Z", note: "Number of neutrons." }],
      points: [
        "Relative charges: proton +1, neutron 0, electron −1.",
        "Nuclide notation: A (top) and Z (bottom) to the left of the symbol.",
        "Extended: relative charge on the nucleus = Z; relative mass ≈ A.",
      ],
      mistakes: ["Don't swap Z and A: the larger number is on top.", "Isotopes share Z, not A."],
      examTips: ["Neutrons = top number − bottom number."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nucleus.p-nucleons",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which particles are found in the nucleus?",
      "options": [
        {
          "text": "Only protons",
          "feedback": "Neutrons are there too (except in hydrogen-1)."
        },
        {
          "text": "Protons and electrons",
          "feedback": "Electrons orbit outside."
        },
        {
          "text": "Protons and neutrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Neutrons and electrons",
          "feedback": "Electrons orbit outside."
        }
      ]
    },
    {
      "id": "nucleus.p-neutron-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the relative charge of a neutron?",
      "options": [
        {
          "text": "−1",
          "feedback": "That's an electron."
        },
        {
          "text": "+1",
          "feedback": "That's a proton."
        },
        {
          "text": "+2",
          "feedback": "That's an α-particle."
        },
        {
          "text": "0",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "nucleus.p-z-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the proton number (atomic number) of a nucleus?",
      "options": [
        {
          "text": "The number of neutrons",
          "feedback": "That's A − Z."
        },
        {
          "text": "The number of protons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The number of electrons in an ion",
          "feedback": "It's protons in the nucleus."
        },
        {
          "text": "The number of protons plus neutrons",
          "feedback": "That's the nucleon number."
        }
      ]
    },
    {
      "id": "nucleus.p-neutrons-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A nucleus has a nucleon number of 23 and a proton number of 11. How many neutrons does it have?",
      "options": [
        {
          "text": "11",
          "feedback": "That's the protons."
        },
        {
          "text": "12",
          "correct": true,
          "feedback": "Yes. 23 − 11."
        },
        {
          "text": "23",
          "feedback": "That's the nucleon number."
        },
        {
          "text": "34",
          "feedback": "Subtract, don't add."
        }
      ]
    },
    {
      "id": "nucleus.p-isotope-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Isotopes of an element have…",
      "options": [
        {
          "text": "the same number of neutrons but different numbers of protons",
          "feedback": "That would be different elements."
        },
        {
          "text": "the same number of protons but different numbers of neutrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the same nucleon number",
          "feedback": "They have different nucleon numbers."
        },
        {
          "text": "different numbers of electrons only",
          "feedback": "That's ions."
        }
      ]
    },
    {
      "id": "nucleus.p-notation",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the nuclide notation $^{A}_{Z}\\mathrm{X}$, what does A stand for?",
      "options": [
        {
          "text": "The number of electrons",
          "feedback": "A is protons + neutrons."
        },
        {
          "text": "The nucleon number",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The proton number",
          "feedback": "That's Z."
        },
        {
          "text": "The number of neutrons",
          "feedback": "Neutrons = A − Z."
        }
      ]
    },
    {
      "id": "nucleus.p-def-a",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define the nucleon number of a nucleus.",
      "modelAnswer": "The total number of protons and neutrons in the nucleus.",
      "form": "definition"
    },
    {
      "id": "nucleus.p-def-isotope",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by isotopes.",
      "modelAnswer": "Atoms of the same element (same number of protons) with different numbers of neutrons.",
      "form": "definition"
    },
    {
      "id": "nucleus.p-short-charges",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the relative charges of a proton, a neutron and an electron.",
      "modelAnswer": "Proton +1, neutron 0.\nElectron −1.",
      "form": "short"
    },
    {
      "id": "nucleus.p-calc-neutrons",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Calculate the number of neutrons in a nucleus of $^{56}_{26}\\mathrm{Fe}$.",
      "modelAnswer": "56 − 26 = 30 neutrons.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Neutrons",
            "value": 30.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-calc-electrons",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the number of electrons in a neutral atom of $^{16}_{8}\\mathrm{O}$.",
      "modelAnswer": "8 electrons (equal to the number of protons).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Electrons",
            "value": 8.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-calc-all",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "For a neutral atom of $^{39}_{19}\\mathrm{K}$, calculate the numbers of protons, neutrons and electrons.",
      "modelAnswer": "Protons = 19.\nNeutrons = 39 − 19 = 20.\nElectrons = 19.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Protons",
            "value": 19.0
          },
          {
            "label": "Neutrons",
            "value": 20.0
          },
          {
            "label": "Electrons",
            "value": 19.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-desc-notation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain what the numbers in $^{12}_{6}\\mathrm{C}$ tell you about the nucleus.",
      "modelAnswer": "6 is the proton number: the nucleus has 6 protons (so it is carbon).\n12 is the nucleon number: 12 protons and neutrons in total.\nSo it has 12 − 6 = 6 neutrons.",
      "form": "descriptive"
    },
    {
      "id": "nucleus.p-desc-isotopes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Hydrogen has three isotopes with nucleon numbers 1, 2 and 3. Describe how their nuclei differ and what they have in common.",
      "modelAnswer": "All three nuclei have 1 proton (so they are all hydrogen).\nThey have 0, 1 and 2 neutrons respectively.\nSo they have different nucleon numbers (masses) but the same proton number.",
      "form": "descriptive"
    },
    {
      "id": "nucleus.p-d-atom",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a model of an atom. What are the particles labelled R?",
      "options": [
        {
          "text": "Neutrons",
          "feedback": "Neutrons are in the nucleus."
        },
        {
          "text": "Protons",
          "feedback": "Protons are in the nucleus."
        },
        {
          "text": "Nuclei",
          "feedback": "R orbits the nucleus X."
        },
        {
          "text": "Electrons",
          "correct": true,
          "feedback": "Yes. They orbit the nucleus."
        }
      ],
      "figure": {
        "alt": "A diagram of an atom: a small central nucleus labelled X containing two kinds of particle, P (shaded) and Q (unshaded), and small particles labelled R orbiting far out from it.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 160,
            "items": [
              {
                "circle": [
                  110,
                  80,
                  70
                ]
              },
              {
                "circle": [
                  110,
                  80,
                  45
                ]
              },
              {
                "circle": [
                  106,
                  78,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  116,
                  82,
                  6
                ]
              },
              {
                "circle": [
                  110,
                  88,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  102,
                  87,
                  6
                ]
              },
              {
                "circle": [
                  180,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  65,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  110,
                  10,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "R",
                "at": [
                  190,
                  76
                ]
              },
              {
                "text": "P",
                "at": [
                  92,
                  64
                ]
              },
              {
                "text": "Q",
                "at": [
                  126,
                  72
                ]
              },
              {
                "text": "X",
                "at": [
                  110,
                  112
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "nucleus.p-d-nucleus",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the diagram of the atom, what is X?",
      "options": [
        {
          "text": "Empty space",
          "feedback": "X contains particles."
        },
        {
          "text": "An electron",
          "feedback": "Electrons are R."
        },
        {
          "text": "An ion",
          "feedback": "X is the nucleus."
        },
        {
          "text": "The nucleus",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "A diagram of an atom: a small central nucleus labelled X containing two kinds of particle, P (shaded) and Q (unshaded), and small particles labelled R orbiting far out from it.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 160,
            "items": [
              {
                "circle": [
                  110,
                  80,
                  70
                ]
              },
              {
                "circle": [
                  110,
                  80,
                  45
                ]
              },
              {
                "circle": [
                  106,
                  78,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  116,
                  82,
                  6
                ]
              },
              {
                "circle": [
                  110,
                  88,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  102,
                  87,
                  6
                ]
              },
              {
                "circle": [
                  180,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  65,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  110,
                  10,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "R",
                "at": [
                  190,
                  76
                ]
              },
              {
                "text": "P",
                "at": [
                  92,
                  64
                ]
              },
              {
                "text": "Q",
                "at": [
                  126,
                  72
                ]
              },
              {
                "text": "X",
                "at": [
                  110,
                  112
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "nucleus.p-st-lithium",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A lithium nucleus is written $^{7}_{3}\\mathrm{Li}$.",
      "parts": [
        {
          "kind": "written",
          "id": "nucleus.p-st-lithium-1",
          "question": "State the number of protons in the nucleus.",
          "modelAnswer": "3.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-lithium-2",
          "question": "Calculate the number of neutrons.",
          "modelAnswer": "7 − 3 = 4.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Neutrons",
                "value": 4.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-lithium-3",
          "question": "State the number of electrons in a neutral lithium atom.",
          "modelAnswer": "3.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "nucleus.p-st-lithium-4",
          "question": "Another lithium nucleus has 3 neutrons. What is its nucleon number?",
          "options": [
            {
              "text": "9",
              "feedback": "3 protons + 3 neutrons = 6."
            },
            {
              "text": "7",
              "feedback": "That's the first isotope."
            },
            {
              "text": "6",
              "correct": true,
              "feedback": "Yes. 3 + 3."
            },
            {
              "text": "3",
              "feedback": "That's the protons."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "nucleus.p-st-carbon",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Carbon has two common isotopes: carbon-12 and carbon-14. Carbon has proton number 6.",
      "parts": [
        {
          "kind": "written",
          "id": "nucleus.p-st-carbon-1",
          "question": "State the number of neutrons in each isotope.",
          "modelAnswer": "Carbon-12: 6 neutrons.\nCarbon-14: 8 neutrons.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-carbon-2",
          "question": "Write carbon-14 in nuclide notation.",
          "modelAnswer": "$^{14}_{6}\\\\mathrm{C}$.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "nucleus.p-st-carbon-3",
          "question": "Why are both called carbon?",
          "options": [
            {
              "text": "They both have 6 neutrons",
              "feedback": "They have different neutrons."
            },
            {
              "text": "They both have 6 protons",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "They have the same mass",
              "feedback": "Their masses differ."
            },
            {
              "text": "They are both radioactive",
              "feedback": "Carbon-12 is stable."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "nucleus.p-charge-ext",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the relative charge on a nucleus of $^{27}_{13}\\mathrm{Al}$?",
      "options": [
        {
          "text": "0",
          "feedback": "The nucleus is positive."
        },
        {
          "text": "+13",
          "correct": true,
          "feedback": "Yes. The proton number."
        },
        {
          "text": "+27",
          "feedback": "That's the nucleon number."
        },
        {
          "text": "+14",
          "feedback": "That's the neutrons, which are uncharged."
        }
      ],
      "extended": true
    },
    {
      "id": "nucleus.p-mass-ext",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the approximate relative mass of a nucleus of $^{27}_{13}\\mathrm{Al}$?",
      "options": [
        {
          "text": "13",
          "feedback": "That's the charge."
        },
        {
          "text": "40",
          "feedback": "27."
        },
        {
          "text": "27",
          "correct": true,
          "feedback": "Yes. The nucleon number."
        },
        {
          "text": "14",
          "feedback": "That's the neutrons."
        }
      ],
      "extended": true
    },
    {
      "id": "nucleus.p-same-element",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which pair are isotopes of the same element?",
      "options": [
        {
          "text": "$^{40}_{18}\\mathrm{X}$ and $^{40}_{20}\\mathrm{Y}$",
          "feedback": "Different proton numbers."
        },
        {
          "text": "$^{12}_{6}\\mathrm{X}$ and $^{13}_{7}\\mathrm{Y}$",
          "feedback": "Different proton numbers."
        },
        {
          "text": "$^{14}_{6}\\mathrm{X}$ and $^{14}_{7}\\mathrm{Y}$",
          "feedback": "Different proton numbers."
        },
        {
          "text": "$^{35}_{17}\\mathrm{X}$ and $^{37}_{17}\\mathrm{Y}$",
          "correct": true,
          "feedback": "Yes. Same proton number."
        }
      ]
    },
    {
      "id": "nucleus.p-uranium",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "$^{235}_{92}\\mathrm{U}$ and $^{238}_{92}\\mathrm{U}$ are isotopes. How many more neutrons does uranium-238 have?",
      "options": [
        {
          "text": "3",
          "correct": true,
          "feedback": "Yes. 146 − 143."
        },
        {
          "text": "92",
          "feedback": "That's the protons."
        },
        {
          "text": "0",
          "feedback": "They differ by 3 neutrons."
        },
        {
          "text": "238",
          "feedback": "That's its nucleon number."
        }
      ]
    },
    {
      "id": "nucleus.p-ion-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many electrons does the ion Mg²⁺ have? (Magnesium has proton number 12.)",
      "options": [
        {
          "text": "12",
          "feedback": "That's a neutral atom."
        },
        {
          "text": "10",
          "correct": true,
          "feedback": "Yes. It has lost 2 electrons."
        },
        {
          "text": "14",
          "feedback": "A positive ion has lost electrons."
        },
        {
          "text": "2",
          "feedback": "It has 12 − 2."
        }
      ]
    },
    {
      "id": "nucleus.p-def-z",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Define the proton number of a nucleus.",
      "modelAnswer": "The number of protons in the nucleus.",
      "form": "definition"
    },
    {
      "id": "nucleus.p-short-relation",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** state how the proton number and the nucleon number of a nucleus are related to its relative charge and its relative mass.",
      "modelAnswer": "The proton number gives the relative charge on the nucleus.\nThe nucleon number gives (approximately) the relative mass of the nucleus.",
      "form": "short",
      "extended": true
    },
    {
      "id": "nucleus.p-calc-ion",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "An ion of $^{27}_{13}\\mathrm{Al}$ has a charge of +3. Calculate the number of electrons in the ion and the number of neutrons in its nucleus.",
      "modelAnswer": "Electrons = 13 − 3 = 10.\nNeutrons = 27 − 13 = 14.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Electrons",
            "value": 10.0
          },
          {
            "label": "Neutrons",
            "value": 14.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-calc-isotopes",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Oxygen has isotopes with 8, 9 and 10 neutrons. Its proton number is 8. Calculate the nucleon number of the heaviest and lightest isotopes.",
      "modelAnswer": "Heaviest: 8 + 10 = 18.\nLightest: 8 + 8 = 16.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Nucleon number of the heaviest",
            "value": 18.0
          },
          {
            "label": "Nucleon number of the lightest",
            "value": 16.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-desc-comp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the composition of the nucleus of $^{19}_{9}\\mathrm{F}$, and how a nucleus of $^{18}_{9}\\mathrm{F}$ differs.",
      "modelAnswer": "Fluorine-19 has 9 protons and 10 neutrons.\nFluorine-18 also has 9 protons but only 9 neutrons.\nThey are isotopes: same proton number, different nucleon number.",
      "form": "descriptive"
    },
    {
      "id": "nucleus.p-x-count",
      "kind": "numeric",
      "marks": 1,
      "level": "average",
      "question": "A nucleus has 20 protons and 24 neutrons. What is its nucleon number?",
      "answer": 44,
      "tolerance": 0.1,
      "explanation": "20 + 24 = 44.",
      "form": "practical"
    },
    {
      "id": "nucleus.p-d-pq",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the diagram of the atom, P and Q are the two kinds of particle in the nucleus. If P is the proton, what is Q?",
      "options": [
        {
          "text": "An α-particle",
          "feedback": "Q is a neutron."
        },
        {
          "text": "An electron",
          "feedback": "Electrons are R."
        },
        {
          "text": "A neutron",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A positive ion",
          "feedback": "Q is a neutron."
        }
      ],
      "figure": {
        "alt": "A diagram of an atom: a small central nucleus labelled X containing two kinds of particle, P (shaded) and Q (unshaded), and small particles labelled R orbiting far out from it.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 160,
            "items": [
              {
                "circle": [
                  110,
                  80,
                  70
                ]
              },
              {
                "circle": [
                  110,
                  80,
                  45
                ]
              },
              {
                "circle": [
                  106,
                  78,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  116,
                  82,
                  6
                ]
              },
              {
                "circle": [
                  110,
                  88,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  102,
                  87,
                  6
                ]
              },
              {
                "circle": [
                  180,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  65,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  110,
                  10,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "R",
                "at": [
                  190,
                  76
                ]
              },
              {
                "text": "P",
                "at": [
                  92,
                  64
                ]
              },
              {
                "text": "Q",
                "at": [
                  126,
                  72
                ]
              },
              {
                "text": "X",
                "at": [
                  110,
                  112
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "nucleus.p-st-isotopes",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Chlorine has two isotopes, $^{35}_{17}\\mathrm{Cl}$ and $^{37}_{17}\\mathrm{Cl}$.",
      "parts": [
        {
          "kind": "written",
          "id": "nucleus.p-st-isotopes-1",
          "question": "State one similarity and one difference between the nuclei.",
          "modelAnswer": "Both have 17 protons.\nChlorine-35 has 18 neutrons and chlorine-37 has 20.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-isotopes-2",
          "question": "**Extended:** state the relative charge on each nucleus.",
          "modelAnswer": "+17.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "nucleus.p-st-isotopes-3",
          "question": "How many electrons are in a neutral atom of chlorine-37?",
          "options": [
            {
              "text": "20",
              "feedback": "That's the neutrons."
            },
            {
              "text": "17",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "37",
              "feedback": "That's the nucleon number."
            },
            {
              "text": "18",
              "feedback": "17 electrons."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "nucleus.p-same-a",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "$^{14}_{6}\\mathrm{C}$ and $^{14}_{7}\\mathrm{N}$ have the same nucleon number. Which statement is correct?",
      "options": [
        {
          "text": "They have different numbers of protons, so they are different elements",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are isotopes",
          "feedback": "Isotopes share the proton number."
        },
        {
          "text": "They have the same number of neutrons",
          "feedback": "8 and 7."
        },
        {
          "text": "They are identical nuclei",
          "feedback": "They differ in protons and neutrons."
        }
      ]
    },
    {
      "id": "nucleus.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which nucleus has more neutrons than protons?",
      "options": [
        {
          "text": "$^{1}_{1}\\mathrm{H}$",
          "feedback": "No neutrons."
        },
        {
          "text": "$^{12}_{6}\\mathrm{C}$",
          "feedback": "6 and 6."
        },
        {
          "text": "$^{208}_{82}\\mathrm{Pb}$",
          "correct": true,
          "feedback": "Yes. 126 neutrons, 82 protons."
        },
        {
          "text": "$^{4}_{2}\\mathrm{He}$",
          "feedback": "2 and 2."
        }
      ]
    },
    {
      "id": "nucleus.p-notation-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A nucleus has 26 protons and 30 neutrons. How is it written in nuclide notation (X = iron)?",
      "options": [
        {
          "text": "$^{56}_{26}\\mathrm{X}$",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "$^{56}_{30}\\mathrm{X}$",
          "feedback": "The bottom number is the protons."
        },
        {
          "text": "$^{26}_{56}\\mathrm{X}$",
          "feedback": "The bigger number goes on top."
        },
        {
          "text": "$^{30}_{26}\\mathrm{X}$",
          "feedback": "The top number is protons + neutrons."
        }
      ]
    },
    {
      "id": "nucleus.p-charge-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** nucleus X has relative charge +8 and relative mass 18. Which nucleus is it?",
      "options": [
        {
          "text": "$^{18}_{8}\\mathrm{O}$",
          "correct": true,
          "feedback": "Yes. Z gives the charge; A the mass."
        },
        {
          "text": "$^{26}_{8}\\mathrm{O}$",
          "feedback": "The mass is 18."
        },
        {
          "text": "$^{8}_{18}\\mathrm{O}$",
          "feedback": "A goes on top."
        },
        {
          "text": "$^{18}_{10}\\mathrm{O}$",
          "feedback": "The charge is +8."
        }
      ],
      "extended": true
    },
    {
      "id": "nucleus.p-def-nucleon",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a nucleon.",
      "modelAnswer": "A particle in the nucleus: a proton or a neutron.",
      "form": "definition"
    },
    {
      "id": "nucleus.p-short-ion-iso",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain the difference between an isotope and an ion.",
      "modelAnswer": "Isotopes of an element differ in the number of neutrons in the nucleus.\nAn ion has gained or lost electrons, so it is charged; its nucleus is unchanged.",
      "form": "short"
    },
    {
      "id": "nucleus.p-calc-two-ions",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The ion $^{32}_{16}\\mathrm{S}^{2-}$ is a sulfur ion with a charge of −2. Calculate the number of electrons and the number of neutrons.",
      "modelAnswer": "Electrons = 16 + 2 = 18.\nNeutrons = 32 − 16 = 16.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Electrons",
            "value": 18.0
          },
          {
            "label": "Neutrons",
            "value": 16.0
          }
        ]
      }
    },
    {
      "id": "nucleus.p-desc-protons-neutrons",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how you can tell from nuclide notation whether two nuclei are (a) isotopes of the same element, (b) different elements with the same mass.",
      "modelAnswer": "(a) Isotopes have the same bottom number (proton number) but different top numbers.\n(b) Different elements have different bottom numbers.\nIf they have the same top number (nucleon number), they have about the same mass.",
      "form": "descriptive"
    },
    {
      "id": "nucleus.p-x-neutrons",
      "kind": "numeric",
      "marks": 1,
      "level": "difficult",
      "question": "A sample of an isotope contains nuclei with 82 protons and a nucleon number of 210. Calculate the number of neutrons per nucleus.",
      "answer": 128,
      "tolerance": 0.1,
      "explanation": "210 − 82 = 128 neutrons.",
      "form": "practical"
    },
    {
      "id": "nucleus.p-d-count",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram, the nucleus contains 2 P particles (protons) and 2 Q particles (neutrons). How would it be written in nuclide notation (element X)?",
      "options": [
        {
          "text": "$^{6}_{2}\\mathrm{X}$",
          "feedback": "Count only the nucleons: 4."
        },
        {
          "text": "$^{4}_{2}\\mathrm{X}$",
          "correct": true,
          "feedback": "Yes. Helium-4."
        },
        {
          "text": "$^{2}_{2}\\mathrm{X}$",
          "feedback": "A = 2 + 2 = 4."
        },
        {
          "text": "$^{2}_{4}\\mathrm{X}$",
          "feedback": "The larger number goes on top."
        }
      ],
      "figure": {
        "alt": "A diagram of an atom: a small central nucleus labelled X containing two kinds of particle, P (shaded) and Q (unshaded), and small particles labelled R orbiting far out from it.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 160,
            "items": [
              {
                "circle": [
                  110,
                  80,
                  70
                ]
              },
              {
                "circle": [
                  110,
                  80,
                  45
                ]
              },
              {
                "circle": [
                  106,
                  78,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  116,
                  82,
                  6
                ]
              },
              {
                "circle": [
                  110,
                  88,
                  6
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  102,
                  87,
                  6
                ]
              },
              {
                "circle": [
                  180,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  65,
                  80,
                  4
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  110,
                  10,
                  4
                ],
                "fill": "solid"
              },
              {
                "text": "R",
                "at": [
                  190,
                  76
                ]
              },
              {
                "text": "P",
                "at": [
                  92,
                  64
                ]
              },
              {
                "text": "Q",
                "at": [
                  126,
                  72
                ]
              },
              {
                "text": "X",
                "at": [
                  110,
                  112
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "nucleus.p-d-draw",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Describe how you would draw a labelled diagram of a helium-4 atom using the nuclear model.",
      "modelAnswer": "A small nucleus at the centre containing 2 protons and 2 neutrons.\n2 electrons shown orbiting far out from the nucleus.",
      "form": "diagram"
    },
    {
      "id": "nucleus.p-st-data",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student is given data for three nuclei: X has 6 protons and 6 neutrons; Y has 6 protons and 8 neutrons; Z has 7 protons and 7 neutrons.",
      "parts": [
        {
          "kind": "written",
          "id": "nucleus.p-st-data-1",
          "question": "State which two are isotopes of the same element, and why.",
          "modelAnswer": "X and Y.\nThey have the same number of protons (6) but different numbers of neutrons.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-data-2",
          "question": "Write Y in nuclide notation, using the symbol C.",
          "modelAnswer": "$^{14}_{6}\\\\mathrm{C}$.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "nucleus.p-st-data-3",
          "question": "**Extended:** state which nucleus has the largest relative charge.",
          "modelAnswer": "Z (+7).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
