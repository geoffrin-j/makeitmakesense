import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electronegativity: Topic = {
  id: "electronegativity",
  title: "Electronegativity and metallic character",
  summary: "A tug-of-war over shared electrons, and why it tells you how metallic an element is.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "In H–Cl, hydrogen and chlorine share a pair of electrons. But they don't share it fairly.",
      ],
      question: {
        kind: "mcq",
        id: "electronegativity.hcl",
        question: "Which atom pulls the shared pair closer?",
        options: [
          { text: "Chlorine", correct: true, feedback: "Yes. Chlorine is more electronegative, so it gets a partial negative charge." },
          { text: "Hydrogen", feedback: "Hydrogen has a weak pull. Chlorine, with a high effective nuclear charge, wins." },
          { text: "Neither: sharing is always equal", feedback: "Sharing is equal only between identical atoms, like in $\\ce{Cl2}$." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electronegativity",
      statement:
        "A qualitative measure of the ability of an atom **in a chemical compound** to attract shared electrons to itself. It is not directly measurable. On the **Pauling scale** (1922), fluorine is assigned 4.0, the highest value.",
    },
    {
      type: "visual",
      visual: "trends-en",
      caption: "Electronegativity rises across a period (Li 1.0 → F 4.0) and falls down a group (F 4.0 → At 2.2).",
    },
    {
      type: "chat",
      messages: [
        "The trend follows atomic size. Smaller atoms hold their outer electrons more tightly, so they pull harder on shared electrons too.",
        "Other scales exist too (Mulliken–Jaffe, Allred–Rochow), but Pauling's is the most widely used.",
      ],
    },
    {
      type: "trap",
      messages: ["Electronegativity and electron gain enthalpy both describe attracting electrons."],
      question: {
        kind: "mcq",
        id: "electronegativity.vs-eg",
        question: "Which statement is correct?",
        options: [
          { text: "They are the same thing on different scales", feedback: "They're different: one is about an isolated atom gaining an electron, the other about atoms in a compound sharing them." },
          {
            text: "Electron gain enthalpy is a measurable energy of an isolated atom; electronegativity is a tendency of an atom in a compound",
            correct: true,
            feedback: "Yes. That's why fluorine is most electronegative even though chlorine has the more negative electron gain enthalpy.",
          },
          { text: "Electronegativity is measured in kJ mol⁻¹", feedback: "Electronegativity has no units; it's a relative scale." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Non-metals tend to gain electrons; metals tend to lose them."],
      question: {
        kind: "mcq",
        id: "electronegativity.metallic",
        question: "As electronegativity increases across a period, metallic character:",
        options: [
          { text: "Decreases", correct: true, feedback: "Yes. Electronegativity is directly related to non-metallic character and inversely to metallic character." },
          { text: "Increases", feedback: "High electronegativity means a strong pull on electrons: that's non-metallic behaviour." },
          { text: "Doesn't change", feedback: "Across period 3 we go from metallic Na to non-metallic Cl." },
        ],
      },
      after: ["So metallic character **decreases across** a period and **increases down** a group. Non-metallic character does the opposite."],
    },
    {
      type: "chat",
      messages: [
        "Electronegativity isn't a fixed constant like atomic number. It shifts a little with the atom's oxidation state and what it's bonded to, which is why it's called a qualitative measure.",
        "Its big use is predicting bonds: the larger the difference between two atoms, the more polar (and eventually ionic) the bond. And high electronegativity goes with non-metallic character.",
      ],
    },
    {
      type: "worked",
      problem: "Arrange C, N, O, F and Si in order of increasing electronegativity (Pauling scale), and justify the order.",
      steps: [
        "Across period 2 (C → N → O → F), atoms shrink and the effective nuclear charge rises, so the pull on shared electrons grows: C 2.5, N 3.0, O 3.5, F 4.0.",
        "Si is below C in group 14. It's larger, and its outer electrons are better shielded, so it pulls less: Si 1.8.",
      ],
      answer: "Si (1.8) < C (2.5) < N (3.0) < O (3.5) < F (4.0).",
    },
    {
      type: "explain-it",
      id: "electronegativity.explain-trend",
      prompt: "Explain why electronegativity increases across a period and decreases down a group.",
      modelAnswer:
        "Across a period, the atomic radius decreases and the effective nuclear charge increases, so the nucleus attracts shared (bonding) electrons more strongly: electronegativity increases. Down a group, the atomic radius increases and inner electrons shield the nucleus more, so the attraction for shared electrons weakens: electronegativity decreases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electronegativity.exam-f",
          question: "Name the most electronegative element and give its value on the Pauling scale.",
          modelAnswer: "Fluorine, 4.0.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electronegativity.exam-ar-trend",
          question:
            "**Assertion (A):** Electronegativity increases across a period from left to right.\n**Reason (R):** Atomic radius decreases and effective nuclear charge increases across a period.",
          options: ar(0, [
            "Correct. Smaller atoms with higher effective nuclear charge attract bonding electrons more.",
            "R explains A.",
            "R is true.",
            "A is true: Li 1.0 → F 4.0.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electronegativity.exam-metallic",
          question: "How is electronegativity related to metallic and non-metallic character? Give the trend across a period.",
          modelAnswer:
            "Electronegativity is directly related to non-metallic character and inversely related to metallic character. Across a period electronegativity increases, so non-metallic character increases and metallic character decreases.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electronegativity.exam-n",
          question: "Is the electronegativity of nitrogen 3.0 in all its compounds?",
          options: [
            { text: "Yes, it is a fixed constant for each element", feedback: "Pauling values are averages. The real pull depends on the atom's environment." },
            {
              text: "No, it varies with the atom's hybridisation and oxidation state",
              correct: true,
              feedback: "Yes. For example, an sp-hybridised N attracts electrons more than an sp³ N.",
            },
            { text: "No, it is 4.0 in some compounds", feedback: "It varies a little, but never reaches fluorine's 4.0." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Electronegativity",
          meaning: "A qualitative measure of the ability of an atom in a chemical compound to attract shared electrons to itself. Not measurable; no units.",
        },
      ],
      points: [
        "Pauling scale: F = 4.0 (highest), O 3.5, N 3.0, Cl 3.0, C 2.5, Cs 0.7.",
        "Increases across a period; decreases down a group.",
        "Period 2: Li 1.0, Be 1.5, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0.",
        "Other scales: Mulliken–Jaffe, Allred–Rochow.",
        "Electronegativity ∝ non-metallic character; ∝ 1/metallic character.",
        "Metallic character decreases across a period, increases down a group.",
      ],
      mistakes: [
        "Don't give electronegativity a unit (Pauling scale is unitless).",
        "Don't apply electronegativity to isolated atoms.",
      ],
      examTips: [
        "Electronegativity is for atoms in compounds; electron gain enthalpy is for isolated gaseous atoms.",
        "Electronegativity of an element isn't fixed: it depends on hybridisation and oxidation state.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electronegativity.p-define-en",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define electronegativity. How does it vary across a period and down a group? Which element is the most electronegative?",
      "modelAnswer": "Electronegativity is the tendency of an atom in a molecule to attract the shared pair of electrons towards itself.\nIt increases across a period (larger nuclear charge, smaller atoms) and decreases down a group (larger atoms, more shielding).\nFluorine is the most electronegative element, with a value of 4.0 on the Pauling scale."
    },
    {
      "id": "electronegativity.p-en-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define electronegativity. (b) Name the scale used to measure it. (c) Give its trends in the periodic table. (d) Give two uses of electronegativity values.",
      "modelAnswer": "(a) Electronegativity is the ability of an atom in a chemical compound to attract the shared electrons towards itself.\n(b) The most common is the Pauling scale, on which fluorine has the highest value, 4.0.\n(c) It increases across a period from left to right and decreases down a group.\n(d) The difference in electronegativity tells how polar a bond is, and a large difference suggests an ionic bond.\nElectronegativity also indicates metallic character: metals have low values and non-metals high values."
    },
    {
      "id": "electronegativity.p-metallic",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How does metallic character vary across a period and down a group? Explain.",
      "modelAnswer": "Metallic character decreases across a period, because increasing nuclear charge holds the valence electrons more tightly, so they are lost less easily.\nIt increases down a group, because the atoms get larger and the outer electrons are lost more easily."
    },
    {
      "id": "electronegativity.p-case-pauling",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "On the Pauling scale, some electronegativities are: F 4.0, O 3.5, N 3.0, C 2.5, H 2.1, Si 1.8. The larger the difference between two bonded atoms, the more polar the bond.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electronegativity.p-case-pauling-1",
          "question": "The most polar of these bonds is",
          "options": [
            {
              "text": "C–H",
              "feedback": "Difference 0.4."
            },
            {
              "text": "F–H",
              "correct": true,
              "feedback": "Difference 1.9."
            },
            {
              "text": "N–H",
              "feedback": "Difference 0.9."
            },
            {
              "text": "O–H",
              "feedback": "Difference 1.4, less than F–H."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronegativity.p-case-pauling-2",
          "question": "Electronegativity",
          "options": [
            {
              "text": "is constant in all compounds",
              "feedback": "It varies slightly with the environment."
            },
            {
              "text": "is not measured directly; it is a relative scale",
              "correct": true,
              "feedback": "Pauling built it from bond energies."
            },
            {
              "text": "is the same as electron gain enthalpy",
              "feedback": "EGE is for isolated atoms."
            },
            {
              "text": "is measured in kJ mol⁻¹",
              "feedback": "It has no units."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronegativity.p-case-pauling-3",
          "question": "Carbon is more electronegative than silicon because",
          "options": [
            {
              "text": "carbon is a metal",
              "feedback": "Neither is a metal; it's about size."
            },
            {
              "text": "silicon has no valence electrons",
              "feedback": "Both have four."
            },
            {
              "text": "silicon has fewer protons",
              "feedback": "Si has more protons; size matters more."
            },
            {
              "text": "carbon atoms are smaller",
              "correct": true,
              "feedback": "The shared electrons are closer to the nucleus."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronegativity.p-case-pauling-4",
          "question": "An element with high electronegativity is usually a",
          "options": [
            {
              "text": "metal",
              "feedback": "Metals have low values."
            },
            {
              "text": "noble gas",
              "feedback": "They're usually left out of the scale."
            },
            {
              "text": "non-metal",
              "correct": true,
              "feedback": "Non-metals attract electrons strongly."
            },
            {
              "text": "transition metal",
              "feedback": "Non-metals have high values."
            }
          ]
        }
      ]
    },
    {
      "id": "electronegativity.p-ar-constant",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The electronegativity of an element is the same in all its compounds.\n**Reason (R):** Electronegativity is the tendency of an atom in a compound to attract shared electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: it varies with the atom's environment and oxidation state."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
