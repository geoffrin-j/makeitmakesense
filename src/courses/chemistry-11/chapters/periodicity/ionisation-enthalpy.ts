import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ionisationEnthalpy: Topic = {
  id: "ionisation-enthalpy",
  title: "Ionisation enthalpy",
  summary: "How hard is it to pull an electron off an atom? It rises across a period, with two famous dips.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Sodium gives up its outer electron so easily it reacts with water. Neon, right before it, almost never loses one.",
      ],
      question: {
        kind: "mcq",
        id: "ionisation-enthalpy.na-ne",
        question: "Which needs more energy to remove an electron?",
        options: [
          { text: "Neon", correct: true, feedback: "Yes. 2081 kJ mol⁻¹ for neon versus only 496 for sodium." },
          { text: "Sodium", feedback: "Sodium's lone 3s electron is far out and well shielded: only 496 kJ mol⁻¹. Neon needs 2081." },
          { text: "About the same", feedback: "They differ by a factor of four." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ionisation enthalpy",
      statement:
        "The first ionisation enthalpy is the energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state. It is always positive. The second ionisation enthalpy (removing an electron from $\\ce{X+}$) is always higher than the first.",
      formula: "\\ce{X(g) -> X+(g) + e-}",
    },
    {
      type: "chat",
      messages: [
        "Outer electrons don't feel the full nuclear charge: inner electrons **shield** (screen) them. What they feel is the **effective nuclear charge**.",
        "**Across a period**, the nuclear charge rises but shielding barely changes, so electrons are held more tightly: ionisation enthalpy **increases**.",
        "**Down a group**, the outer electron is farther away and better shielded: ionisation enthalpy **decreases**.",
      ],
    },
    {
      type: "visual",
      visual: "trends-ie",
      caption: "Look at Period 2: the trend rises, but boron and oxygen (in red) dip below the element before them.",
    },
    {
      type: "trap",
      messages: ["Boron (Z = 5) has more protons than beryllium (Z = 4), yet its ionisation enthalpy is lower: 801 vs 899 kJ mol⁻¹."],
      question: {
        kind: "mcq",
        id: "ionisation-enthalpy.be-b",
        question: "Why?",
        options: [
          {
            text: "Boron loses a 2p electron, which is more shielded than beryllium's 2s electron",
            correct: true,
            feedback: "Yes. A 2s electron penetrates closer to the nucleus than a 2p electron, so it's held more tightly.",
          },
          { text: "Boron's atom is larger than beryllium's", feedback: "Boron is actually smaller. The difference is the type of orbital the electron leaves." },
          { text: "Beryllium has more electrons", feedback: "Beryllium has fewer. It's about s versus p electrons." },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "Second dip: nitrogen (1402) is higher than oxygen (1314). Nitrogen is $2p^3$ (three unpaired electrons); oxygen is $2p^4$, with one 2p orbital holding a pair.",
      ],
      question: {
        kind: "mcq",
        id: "ionisation-enthalpy.n-o",
        question: "Why is oxygen's electron easier to remove?",
        options: [
          {
            text: "The removed electron is paired, and repulsion between the two electrons in that orbital makes it easier to remove",
            correct: true,
            feedback: "Yes. Nitrogen's half-filled $2p^3$ has no such repulsion, so it holds its electrons more firmly.",
          },
          { text: "Oxygen has a smaller nuclear charge", feedback: "Oxygen has the larger nuclear charge (8 vs 7). The difference is pairing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Successive ionisation enthalpies reveal the group. Magnesium: 1st 738, 2nd 1451, 3rd 7733 kJ mol⁻¹.",
        "The first two rise steadily, then there's a huge jump: the third electron must come out of the inner, complete n = 2 shell. Two easy electrons, so magnesium is in group 2.",
      ],
    },
    {
      type: "worked",
      problem: "Sodium's first ionisation enthalpy is 496 kJ mol⁻¹. Find (a) the energy needed to ionise all the atoms in 2.3 g of sodium vapour and (b) the energy needed per atom. (Na = 23 g mol⁻¹)",
      steps: [
        "(a) Moles of Na = 2.3 ÷ 23 = 0.10 mol.",
        "Energy = 0.10 mol × 496 kJ mol⁻¹ = 49.6 kJ.",
        "(b) Per atom: 496 × 10³ J mol⁻¹ ÷ 6.022 × 10²³ mol⁻¹ = 8.24 × 10⁻¹⁹ J.",
      ],
      answer: "(a) 49.6 kJ; (b) 8.24 × 10⁻¹⁹ J per atom.",
    },
    {
      type: "explain-it",
      id: "ionisation-enthalpy.explain-group",
      prompt: "Explain why ionisation enthalpy decreases down a group.",
      modelAnswer:
        "Going down a group, a new shell is added each time, so the outermost electron is farther from the nucleus. The inner electrons also shield it more. Although the nuclear charge increases, the extra distance and shielding outweigh it, so the outer electron is held less tightly and less energy is needed to remove it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ionisation-enthalpy.exam-second",
          question: "Why is the second ionisation enthalpy of an element higher than the first?",
          modelAnswer: "The second electron is removed from a positive ion, which attracts its remaining electrons more strongly than a neutral atom does.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ionisation-enthalpy.exam-ar-no",
          question:
            "**Assertion (A):** The first ionisation enthalpy of nitrogen is higher than that of oxygen.\n**Reason (R):** In oxygen, the electron removed is from a doubly occupied 2p orbital, where electron–electron repulsion makes removal easier.",
          options: ar(0, [
            "Correct. Pairing in oxygen's 2p explains the dip.",
            "R is the explanation of A.",
            "R is true: oxygen is 2p⁴, with one paired orbital.",
            "A is true: 1402 vs 1314 kJ mol⁻¹.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ionisation-enthalpy.exam-be-b",
          question: "The first ionisation enthalpy of Be is higher than that of B, although B has a greater nuclear charge. Explain.",
          modelAnswer:
            "In Be (2s²), the electron removed is a 2s electron; in B (2s² 2p¹), it is a 2p electron. A 2s electron penetrates closer to the nucleus than a 2p electron, so the 2p electron of boron is more shielded by the inner electrons and is easier to remove. So ΔᵢH(B) < ΔᵢH(Be).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ionisation-enthalpy.exam-highest",
          question: "Which has the highest first ionisation enthalpy: Li, Be, B or C?",
          options: [
            { text: "C", correct: true, feedback: "Yes. C 1086 > Be 899 > B 801 > Li 520 kJ mol⁻¹." },
            { text: "Be", feedback: "Be beats B (the dip), but carbon is higher still." },
            { text: "B", feedback: "Boron is a dip in the trend. Carbon is highest here." },
            { text: "Li", feedback: "Lithium is the lowest, with its lone 2s electron." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "First ionisation enthalpy",
          meaning: "Energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state.",
        },
        { term: "Shielding (screening)", meaning: "Reduction of the nuclear attraction felt by outer electrons, caused by inner electrons." },
        { term: "Effective nuclear charge", meaning: "The net positive charge actually experienced by a valence electron." },
      ],
      formulas: [
        { tex: "\\ce{X(g) -> X+(g) + e-};\\ \\Delta_i H > 0", note: "Always endothermic. $\\Delta_i H_2 > \\Delta_i H_1$.", units: "kJ mol⁻¹, always positive" },
      ],
      points: [
        "Increases across a period; decreases down a group.",
        "Maxima at noble gases; minima at alkali metals.",
        "Dips: Be > B (2s vs 2p electron), N > O (half-filled 2p³ vs paired 2p⁴). Same in period 3: Mg > Al, P > S.",
        "Period 2 (kJ mol⁻¹): Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081.",
        "Low ionisation enthalpy → metallic, reducing; high → non-metallic.",
      ],
      mistakes: [
        "Don't forget the B < Be and O < N exceptions.",
        "Don't say second IE can be lower than the first.",
      ],
      examTips: [
        "Be/B and N/O exceptions are asked almost every year. Name the orbitals involved.",
        "Use 'effective nuclear charge' and 'shielding' in trend explanations.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ionisation-enthalpy.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define first ionisation enthalpy and give its unit. Why is the second ionisation enthalpy always higher than the first?",
      "modelAnswer": "First ionisation enthalpy is the energy needed to remove the most loosely held electron from an isolated gaseous atom in its ground state; it is measured in kJ mol⁻¹.\nThe second electron must be removed from a positive ion, which holds its electrons more strongly, so more energy is needed."
    },
    {
      "id": "ionisation-enthalpy.p-factors",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define ionisation enthalpy. (b) State four factors that affect it. (c) How does it vary across a period and down a group? (d) Explain why Be has a higher first ionisation enthalpy than B.",
      "modelAnswer": "(a) Ionisation enthalpy is the energy needed to remove the outermost electron from an isolated gaseous atom in its ground state.\n(b) It increases with nuclear charge and decreases with atomic size; more shielding by inner electrons lowers it, and stable half-filled or filled subshells raise it.\n(c) It generally increases across a period, because nuclear charge rises and size falls.\nIt decreases down a group, because the atoms get larger and the outer electron is better shielded.\n(d) In boron the electron removed is a 2p electron, which is shielded by the 2s electrons and less penetrating, so it is easier to remove than beryllium's 2s electron."
    },
    {
      "id": "ionisation-enthalpy.p-highest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which of these has the highest first ionisation enthalpy?",
      "options": [
        {
          "text": "Li",
          "feedback": "Lowest of these."
        },
        {
          "text": "C",
          "correct": true,
          "feedback": "1086 kJ mol⁻¹: furthest right."
        },
        {
          "text": "B",
          "feedback": "801 kJ mol⁻¹: a dip after Be."
        },
        {
          "text": "Be",
          "feedback": "899 kJ mol⁻¹, less than C."
        }
      ]
    },
    {
      "id": "ionisation-enthalpy.p-ar-be-b",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The first ionisation enthalpy of Be is higher than that of B.\n**Reason (R):** In B, the electron removed is a 2p electron, which is shielded by the 2s electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ionisation-enthalpy.p-successive",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "An element has successive ionisation enthalpies of 738, 1451 and 7733 kJ mol⁻¹. To which group does it belong? Explain.",
      "modelAnswer": "The third ionisation enthalpy is far larger than the second, so the third electron must come from a filled inner shell.\nSo the element has two valence electrons and belongs to group 2 (like magnesium)."
    },
    {
      "id": "ionisation-enthalpy.p-case-ie-graph",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The graph shows the first ionisation enthalpies of the Period 2 elements.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ionisation-enthalpy.p-case-ie-graph-1",
          "question": "The element with the highest first ionisation enthalpy is",
          "options": [
            {
              "text": "Ne",
              "correct": true,
              "feedback": "A full shell holds its electrons very tightly."
            },
            {
              "text": "N",
              "feedback": "N is lower than F and Ne."
            },
            {
              "text": "F",
              "feedback": "Ne is higher."
            },
            {
              "text": "Li",
              "feedback": "Li is the lowest."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionisation-enthalpy.p-case-ie-graph-2",
          "question": "The overall trend across the period is",
          "options": [
            {
              "text": "a steady rise with no dips",
              "feedback": "There are dips at B and O."
            },
            {
              "text": "an increase, because nuclear charge rises",
              "correct": true,
              "feedback": "Electrons are held more tightly."
            },
            {
              "text": "a decrease",
              "feedback": "It rises across the period."
            },
            {
              "text": "no change",
              "feedback": "It rises."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionisation-enthalpy.p-case-ie-graph-3",
          "question": "The dip at B occurs because",
          "options": [
            {
              "text": "B is larger than Be",
              "feedback": "B is smaller; it's about the 2p electron."
            },
            {
              "text": "its outer electron is a 2p electron, shielded by 2s",
              "correct": true,
              "feedback": "Easier to remove than Be's 2s electron."
            },
            {
              "text": "B has a full subshell",
              "feedback": "Be has the full 2s subshell."
            },
            {
              "text": "B is a metal",
              "feedback": "It's a metalloid; the reason is the 2p electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionisation-enthalpy.p-case-ie-graph-4",
          "question": "The dip at O occurs because",
          "options": [
            {
              "text": "O is larger than N",
              "feedback": "O is smaller."
            },
            {
              "text": "one 2p orbital holds a pair, and the paired electrons repel",
              "correct": true,
              "feedback": "Removing one gives the stable half-filled 2p³."
            },
            {
              "text": "O has fewer protons than N",
              "feedback": "It has more."
            },
            {
              "text": "O has a half-filled 2p subshell",
              "feedback": "That's N."
            }
          ]
        }
      ],
      "figure": {
        "alt": "First ionisation enthalpy (kJ/mol) of the Period 2 elements against atomic number: Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081. The general rise has dips at B and at O.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "Z",
              "max": 10.6,
              "ticks": [
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "min": 2.5
            },
            "y": {
              "label": "IE (kJ/mol)",
              "max": 2300,
              "ticks": [
                500,
                1000,
                1500,
                2000
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    3,
                    520
                  ],
                  [
                    4,
                    899
                  ],
                  [
                    5,
                    801
                  ],
                  [
                    6,
                    1086
                  ],
                  [
                    7,
                    1402
                  ],
                  [
                    8,
                    1314
                  ],
                  [
                    9,
                    1681
                  ],
                  [
                    10,
                    2081
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  3,
                  520
                ],
                "text": "Li",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  4,
                  899
                ],
                "text": "Be",
                "dot": true,
                "anchor": "middle"
              },
              {
                "at": [
                  5,
                  801
                ],
                "text": "B",
                "dot": true,
                "anchor": "middle"
              },
              {
                "at": [
                  7,
                  1402
                ],
                "text": "N",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  8,
                  1314
                ],
                "text": "O",
                "dot": true,
                "anchor": "middle"
              },
              {
                "at": [
                  10,
                  2081
                ],
                "text": "Ne",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ionisation-enthalpy.p-ie2-largest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these elements has the highest second ionisation enthalpy?",
      "options": [
        {
          "text": "Al",
          "feedback": "Its second electron comes from 3s, not the core."
        },
        {
          "text": "Na",
          "correct": true,
          "feedback": "The second electron comes from the stable neon core."
        },
        {
          "text": "Si",
          "feedback": "Its second electron is a valence electron."
        },
        {
          "text": "Mg",
          "feedback": "Mg's second electron is still a 3s valence electron."
        }
      ]
    },
    {
      "id": "ionisation-enthalpy.p-ar-n-o",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The first ionisation enthalpy of oxygen is lower than that of nitrogen.\n**Reason (R):** An oxygen atom is smaller than a nitrogen atom.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but a smaller size would raise the value; the real reason is the paired 2p electrons in O."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ionisation-enthalpy.p-na-mg-al",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The first ionisation enthalpies of Na, Mg and Al are 496, 738 and 577 kJ mol⁻¹. Explain why Mg has a higher value than both Na and Al.",
      "modelAnswer": "Magnesium has a higher nuclear charge than sodium and the same 3s shell, so its 3s electron is held more tightly than sodium's.\nAluminium's outermost electron is a 3p electron, which is higher in energy and shielded by the filled 3s subshell.\nSo it is easier to remove aluminium's 3p electron than magnesium's paired 3s electron, and magnesium's value is the highest of the three."
    },
    {
      "id": "ionisation-enthalpy.p-successive-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "The successive ionisation enthalpies of an element are 578, 1817, 2745 and 11 577 kJ mol⁻¹. (a) Why does each value exceed the one before? (b) Where is the big jump, and what does it tell you? (c) Identify the group and suggest the element. (d) Write the formulas of its chloride and oxide.",
      "modelAnswer": "(a) Each electron is removed from an ion that is more positive than before, so the remaining electrons are held more strongly and more energy is needed.\n(b) The big jump comes between the third and fourth values (2745 to 11 577).\nThis shows that the fourth electron comes from a filled inner shell, so the element has three valence electrons.\n(c) It belongs to group 13; with these values it is aluminium.\n(d) It forms $\\ce{Al^3+}$ ions, so its chloride is $\\ce{AlCl3}$ and its oxide is $\\ce{Al2O3}$."
    },
  ],
  // practice-bank:end
};
