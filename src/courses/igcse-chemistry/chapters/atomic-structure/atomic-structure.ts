import type { Topic } from "../../schema";

export const atomicStructure: Topic = {
  id: "atomic-structure",
  title: "Inside the atom",
  summary: "An atom is mostly empty space with a tiny, heavy nucleus. Protons, neutrons and electrons, their charges and masses, and proton and mass numbers.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["If an atom were the size of a football stadium, its nucleus would be about the size of a pea on the centre spot, yet it would hold almost all the atom's mass."],
      question: {
        kind: "mcq",
        id: "atomic-structure.stadium",
        question: "So where is most of an atom's mass?",
        options: [
          { text: "In the tiny nucleus at the centre", correct: true, feedback: "Yes. Protons and neutrons are in the nucleus; electrons have almost no mass." },
          { text: "Spread evenly through the atom", feedback: "Almost all the mass is concentrated in the nucleus." },
          { text: "In the electrons", feedback: "Electrons are about 1/1840 the mass of a proton." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An atom has a central **nucleus** containing **protons** and **neutrons**, surrounded by **electrons** in **shells** (energy levels).",
        "Relative charges: proton +1, neutron 0, electron −1. Relative masses: proton 1, neutron 1, electron 1/1840 (almost nothing).",
        "An atom has equal numbers of protons and electrons, so it has no overall charge.",
      ],
    },
    {
      type: "visual",
      visual: "atom-builder",
      caption: "Add or remove protons, neutrons and electrons. Watch the element, the mass number and the charge change.",
    },
    {
      type: "name-it",
      term: "Proton number and mass number",
      statement: "The proton number (atomic number) is the number of protons in the nucleus of an atom. The mass number (nucleon number) is the total number of protons and neutrons in the nucleus.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "atomic-structure.neutrons",
        question: "An atom of sodium has proton number 11 and mass number 23. How many neutrons does it have?",
        options: [
          { text: "12", correct: true, feedback: "Yes. Neutrons = mass number − proton number = 23 − 11." },
          { text: "23", feedback: "That's protons + neutrons." },
          { text: "34", feedback: "Subtract, don't add." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Chemists write atoms like this: ²³₁₁Na. The top number is the **mass number**, the bottom is the **proton number**. Protons = 11, electrons = 11 (for a neutral atom), neutrons = 23 − 11 = 12.",
        "The proton number defines the element: every atom with 11 protons is sodium. The Periodic Table is arranged in order of proton number.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says an atom of chlorine, ³⁵₁₇Cl, has 35 electrons."],
      question: {
        kind: "mcq",
        id: "atomic-structure.electrons",
        question: "How many electrons does it actually have?",
        options: [
          { text: "17", correct: true, feedback: "Yes. A neutral atom has as many electrons as protons: 17." },
          { text: "35", feedback: "35 is the mass number (protons + neutrons)." },
          { text: "18", feedback: "18 is the number of neutrons." },
          { text: "52", feedback: "Electrons = protons = 17." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the numbers of protons, neutrons and electrons in an atom of ²⁷₁₃Al.",
      steps: [
        "Protons = proton number = 13.",
        "Electrons = protons (neutral atom) = 13.",
        "Neutrons = mass number − proton number = 27 − 13 = 14.",
      ],
      answer: "13 protons, 14 neutrons, 13 electrons.",
    },
    {
      type: "explain-it",
      id: "atomic-structure.teach",
      prompt: "Teach it: describe the structure of an atom, and give the relative charge and relative mass of each particle.",
      modelAnswer:
        "An atom has a small central nucleus containing protons and neutrons, surrounded by electrons in shells. A proton has a relative charge of +1 and a relative mass of 1. A neutron has no charge and a relative mass of 1. An electron has a relative charge of −1 and a very small relative mass, about 1/1840. Atoms have equal numbers of protons and electrons, so they are neutral.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "atomic-structure.exam-charge",
          question: "Which particle has a relative charge of −1?",
          options: [
            { text: "Electron", correct: true, feedback: "Yes." },
            { text: "Proton", feedback: "Protons are +1." },
            { text: "Neutron", feedback: "Neutrons have no charge." },
            { text: "Nucleus", feedback: "The nucleus is positive." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "atomic-structure.exam-define",
          question: "Define proton number and mass number. [2]",
          modelAnswer: "Proton number is the number of protons in the nucleus of an atom.\nMass number is the total number of protons and neutrons in the nucleus of an atom.",
        },
        {
          format: "structured",
          kind: "written",
          id: "atomic-structure.exam-count",
          question: "An atom of potassium is ³⁹₁₉K. State the numbers of protons, neutrons and electrons in this atom. [3]",
          modelAnswer: "Protons: 19.\nNeutrons: 39 − 19 = 20.\nElectrons: 19.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Proton number (atomic number)", meaning: "The number of protons in the nucleus of an atom." },
        { term: "Mass number (nucleon number)", meaning: "The total number of protons and neutrons in the nucleus of an atom." },
      ],
      points: [
        "Nucleus: protons and neutrons. Electrons in shells around it.",
        "Proton: charge +1, mass 1. Neutron: charge 0, mass 1. Electron: charge −1, mass 1/1840.",
        "Neutral atom: protons = electrons. Neutrons = mass number − proton number.",
        "Symbol: mass number on top, proton number below (e.g. ²³₁₁Na).",
      ],
      mistakes: [
        "Don't give the mass number as the number of electrons.",
        "Don't say electrons have no mass: their mass is very small (1/1840).",
      ],
      examTips: [
        "Learn the table of relative charges and masses exactly.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-structure.p-charge-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the relative charge of a proton?",
      "options": [
        {
          "text": "−1",
          "feedback": "That's an electron."
        },
        {
          "text": "+1",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "0",
          "feedback": "That's a neutron."
        },
        {
          "text": "+2",
          "feedback": "It's +1."
        }
      ]
    },
    {
      "id": "atomic-structure.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where are the protons and neutrons in an atom?",
      "options": [
        {
          "text": "In shells around the nucleus",
          "feedback": "That's where electrons are."
        },
        {
          "text": "Spread evenly through the atom",
          "feedback": "They are in the tiny nucleus."
        },
        {
          "text": "Outside the atom",
          "feedback": "They're in the nucleus."
        },
        {
          "text": "In the nucleus",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "atomic-structure.p-mass-e",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the relative mass of an electron?",
      "options": [
        {
          "text": "About 1/1840",
          "correct": true,
          "feedback": "Yes. Almost nothing."
        },
        {
          "text": "1",
          "feedback": "That's a proton or neutron."
        },
        {
          "text": "2",
          "feedback": "It's about 1/1840."
        },
        {
          "text": "0, exactly",
          "feedback": "It has a tiny mass."
        }
      ]
    },
    {
      "id": "atomic-structure.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does an atom have no overall charge?",
      "options": [
        {
          "text": "It has equal numbers of protons and electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its neutrons cancel the protons",
          "feedback": "Electrons cancel the protons."
        },
        {
          "text": "Its electrons have no charge",
          "feedback": "Electrons are −1."
        },
        {
          "text": "It has equal numbers of protons and neutrons",
          "feedback": "Neutrons have no charge."
        }
      ]
    },
    {
      "id": "atomic-structure.p-def-proton-number",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define proton number (atomic number).",
      "modelAnswer": "The number of protons in the nucleus of an atom.",
      "form": "definition"
    },
    {
      "id": "atomic-structure.p-def-mass-number",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define mass number (nucleon number).",
      "modelAnswer": "The total number of protons and neutrons in the nucleus of an atom.",
      "form": "definition"
    },
    {
      "id": "atomic-structure.p-short-structure",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the structure of an atom.",
      "modelAnswer": "A central nucleus containing protons and neutrons.\nElectrons in shells around the nucleus.",
      "form": "short"
    },
    {
      "id": "atomic-structure.p-c-count-f",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "An atom of fluorine is ¹⁹₉F. Give the numbers of protons, neutrons and electrons.",
      "fields": [
        {
          "answers": [
            "9"
          ],
          "format": "denary",
          "label": "Protons"
        },
        {
          "answers": [
            "10"
          ],
          "format": "denary",
          "label": "Neutrons"
        },
        {
          "answers": [
            "9"
          ],
          "format": "denary",
          "label": "Electrons"
        }
      ],
      "explanation": "Protons = 9; neutrons = 19 − 9 = 10; electrons = 9 (neutral atom).",
      "form": "calculation"
    },
    {
      "id": "atomic-structure.p-desc-particles",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give the relative charge and relative mass of a proton, a neutron and an electron.",
      "modelAnswer": "Proton: charge +1, mass 1.\nNeutron: charge 0, mass 1.\nElectron: charge −1, mass 1/1840 (negligible).",
      "form": "descriptive"
    },
    {
      "id": "atomic-structure.p-st-sodium",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A sodium atom is ²³₁₁Na.",
      "parts": [
        {
          "kind": "typed",
          "id": "atomic-structure.p-st-sodium-1",
          "question": "Give the number of protons, neutrons and electrons.",
          "fields": [
            {
              "answers": [
                "11"
              ],
              "format": "denary",
              "label": "Protons"
            },
            {
              "answers": [
                "12"
              ],
              "format": "denary",
              "label": "Neutrons"
            },
            {
              "answers": [
                "11"
              ],
              "format": "denary",
              "label": "Electrons"
            }
          ],
          "explanation": "11 protons, 23 − 11 = 12 neutrons, 11 electrons.",
          "marks": 3
        },
        {
          "kind": "typed",
          "id": "atomic-structure.p-st-sodium-2",
          "question": "Write its electronic configuration.",
          "fields": [
            {
              "answers": [
                "2,8,1"
              ],
              "format": "config",
              "label": "Configuration"
            }
          ],
          "explanation": "2,8,1.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atomic-structure.p-st-sodium-3",
          "question": "State the group and period of sodium.",
          "modelAnswer": "Group I (one outer electron).\nPeriod 3 (three occupied shells).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "atomic-structure.p-protons-define",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What identifies an element?",
      "options": [
        {
          "text": "Its mass number",
          "feedback": "Isotopes have different mass numbers."
        },
        {
          "text": "Its number of neutrons",
          "feedback": "That varies between isotopes."
        },
        {
          "text": "Its number of protons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its number of shells",
          "feedback": "Several elements share a period."
        }
      ]
    },
    {
      "id": "atomic-structure.p-neutrons-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An atom has mass number 40 and proton number 20. How many neutrons does it have?",
      "options": [
        {
          "text": "60",
          "feedback": "Subtract."
        },
        {
          "text": "40",
          "feedback": "That's the mass number."
        },
        {
          "text": "2",
          "feedback": "40 − 20 = 20."
        },
        {
          "text": "20",
          "correct": true,
          "feedback": "Yes. 40 − 20."
        }
      ]
    },
    {
      "id": "atomic-structure.p-nucleus-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is almost all of an atom's mass in its nucleus?",
      "options": [
        {
          "text": "Electrons have negative mass",
          "feedback": "They have a tiny positive mass."
        },
        {
          "text": "Protons and neutrons are much heavier than electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Electrons are in the nucleus",
          "feedback": "They're outside it."
        },
        {
          "text": "The nucleus is very large",
          "feedback": "It's tiny."
        }
      ]
    },
    {
      "id": "atomic-structure.p-def-nucleus",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is found in the nucleus of an atom.",
      "modelAnswer": "Protons and neutrons.",
      "form": "definition"
    },
    {
      "id": "atomic-structure.p-short-mass",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the mass number of an atom does not include its electrons.",
      "modelAnswer": "Electrons have a very small mass (1/1840 of a proton).\nAlmost all the mass is in the protons and neutrons, which the mass number counts.",
      "form": "short"
    },
    {
      "id": "atomic-structure.p-c-ion-count",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "Give the numbers of protons, neutrons and electrons in the ion ²⁷₁₃Al³⁺.",
      "fields": [
        {
          "answers": [
            "13"
          ],
          "format": "denary",
          "label": "Protons"
        },
        {
          "answers": [
            "14"
          ],
          "format": "denary",
          "label": "Neutrons"
        },
        {
          "answers": [
            "10"
          ],
          "format": "denary",
          "label": "Electrons"
        }
      ],
      "explanation": "13 protons; 27 − 13 = 14 neutrons; 13 − 3 = 10 electrons (it has lost 3).",
      "form": "calculation"
    },
    {
      "id": "atomic-structure.p-desc-isotope-count",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how to find the numbers of protons, neutrons and electrons in an atom from its symbol, using ³⁹₁₉K as an example.",
      "modelAnswer": "The bottom number is the proton number: 19 protons.\nA neutral atom has the same number of electrons as protons: 19 electrons.\nNeutrons = mass number − proton number = 39 − 19 = 20.",
      "form": "descriptive"
    },
    {
      "id": "atomic-structure.p-st-particles",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The table shows some particles.\n\n| particle | protons | neutrons | electrons |\n|---|---|---|---|\n| A | 8 | 8 | 8 |\n| B | 8 | 8 | 10 |\n| C | 11 | 12 | 10 |\n| D | 6 | 8 | 6 |",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-structure.p-st-particles-1",
          "question": "Which particle is a negative ion?",
          "options": [
            {
              "text": "A",
              "feedback": "A is a neutral atom."
            },
            {
              "text": "B",
              "correct": true,
              "feedback": "Yes. More electrons than protons."
            },
            {
              "text": "D",
              "feedback": "D is a neutral atom."
            },
            {
              "text": "C",
              "feedback": "C has fewer electrons: a positive ion."
            }
          ]
        },
        {
          "kind": "typed",
          "id": "atomic-structure.p-st-particles-2",
          "question": "Give the mass number of particle C.",
          "fields": [
            {
              "answers": [
                "23"
              ],
              "format": "denary",
              "label": "Mass number"
            }
          ],
          "explanation": "11 + 12 = 23.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atomic-structure.p-st-particles-3",
          "question": "Identify particle C, including its charge.",
          "modelAnswer": "A sodium ion, Na⁺ (11 protons, 10 electrons).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atomic-structure.p-st-particles-4",
          "question": "Particle D has 6 protons. Name the element.",
          "modelAnswer": "Carbon.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "atomic-structure.p-same-number",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which two particles have the same number of electrons? (Na: 11, Ne: 10, O: 8, Mg: 12)",
      "options": [
        {
          "text": "O and Ne",
          "feedback": "O has 8."
        },
        {
          "text": "Mg²⁺ and Na",
          "feedback": "Mg²⁺ has 10, Na 11."
        },
        {
          "text": "Na⁺ and O²⁻",
          "correct": true,
          "feedback": "Yes. Both have 10."
        },
        {
          "text": "Na and Ne",
          "feedback": "Na has 11, Ne 10."
        }
      ]
    },
    {
      "id": "atomic-structure.p-isoelectronic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A particle has 16 protons, 16 neutrons and 18 electrons. What is it?",
      "options": [
        {
          "text": "A sulfide ion, S²⁻",
          "correct": true,
          "feedback": "Yes. Sulfur has 16 protons; 2 extra electrons."
        },
        {
          "text": "An argon atom",
          "feedback": "Argon has 18 protons."
        },
        {
          "text": "A chloride ion",
          "feedback": "Chlorine has 17 protons."
        },
        {
          "text": "A sulfur atom",
          "feedback": "An atom would have 16 electrons."
        }
      ]
    },
    {
      "id": "atomic-structure.p-mass-1840",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many times heavier is a proton than an electron, roughly?",
      "options": [
        {
          "text": "About 1840 times",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The same",
          "feedback": "A proton is much heavier."
        },
        {
          "text": "About 18 times",
          "feedback": "Much more."
        },
        {
          "text": "About 2 times",
          "feedback": "Much more."
        }
      ]
    },
    {
      "id": "atomic-structure.p-symbol-read",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In ⁴⁰₂₀Ca²⁺, which number gives the number of neutrons when you subtract the proton number?",
      "options": [
        {
          "text": "20, the proton number",
          "feedback": "That's protons."
        },
        {
          "text": "None of them",
          "feedback": "Mass number − proton number = neutrons."
        },
        {
          "text": "2, the charge",
          "feedback": "The charge shows electrons lost."
        },
        {
          "text": "40, the mass number",
          "correct": true,
          "feedback": "Yes. 40 − 20 = 20 neutrons."
        }
      ]
    },
    {
      "id": "atomic-structure.p-def-relative-mass",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the relative mass and relative charge of a neutron.",
      "modelAnswer": "Relative mass 1, relative charge 0.",
      "form": "definition"
    },
    {
      "id": "atomic-structure.p-short-element",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why ³⁵₁₇Cl and ³⁷₁₇Cl are atoms of the same element but ⁴⁰₁₈Ar is not.",
      "modelAnswer": "Both chlorine atoms have 17 protons, and the number of protons decides the element.\nArgon has 18 protons, so it is a different element (even though its mass number is close).",
      "form": "short"
    },
    {
      "id": "atomic-structure.p-c-ion-o",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Give the numbers of protons, neutrons and electrons in ¹⁸₈O²⁻.",
      "fields": [
        {
          "answers": [
            "8"
          ],
          "format": "denary",
          "label": "Protons"
        },
        {
          "answers": [
            "10"
          ],
          "format": "denary",
          "label": "Neutrons"
        },
        {
          "answers": [
            "10"
          ],
          "format": "denary",
          "label": "Electrons"
        }
      ],
      "explanation": "8 protons; 18 − 8 = 10 neutrons; 8 + 2 = 10 electrons.",
      "form": "calculation"
    },
    {
      "id": "atomic-structure.p-desc-history",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why an atom is described as having a tiny, dense nucleus surrounded by mostly empty space.",
      "modelAnswer": "Almost all the mass (protons and neutrons) is in the nucleus.\nThe nucleus is extremely small compared with the whole atom.\nThe electrons, which have almost no mass, occupy shells far from the nucleus, so most of the atom is empty space.",
      "form": "descriptive"
    },
    {
      "id": "atomic-structure.p-st-unknown",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Element X has 3 occupied shells and 6 electrons in its outer shell.",
      "parts": [
        {
          "kind": "typed",
          "id": "atomic-structure.p-st-unknown-1",
          "question": "Give the electronic configuration and proton number of X.",
          "fields": [
            {
              "answers": [
                "2,8,6"
              ],
              "format": "config",
              "label": "Configuration"
            },
            {
              "answers": [
                "16"
              ],
              "format": "denary",
              "label": "Proton number"
            }
          ],
          "explanation": "2,8,6, so 16 electrons and 16 protons (sulfur).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "atomic-structure.p-st-unknown-2",
          "question": "State the group and period of X.",
          "modelAnswer": "X is in Group VI, because it has 6 outer electrons.\nX is in Period 3, because it has 3 occupied shells.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "atomic-structure.p-st-unknown-3",
          "question": "X forms an ion X²⁻. How many electrons does the ion have?",
          "fields": [
            {
              "answers": [
                "18"
              ],
              "format": "denary",
              "label": "Electrons"
            }
          ],
          "explanation": "16 + 2 = 18.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atomic-structure.p-st-unknown-4",
          "question": "Explain why X forms an ion with a 2− charge.",
          "modelAnswer": "It gains two electrons to fill its outer shell (2,8,8), like the noble gas argon.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
