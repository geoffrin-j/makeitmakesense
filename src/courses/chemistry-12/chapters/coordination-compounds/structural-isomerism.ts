import type { Topic } from "../../schema";
import { ar } from "../shared";

export const structuralIsomerism: Topic = {
  id: "structural-isomerism",
  title: "Structural isomerism",
  summary: "Swap which atom a ligand bonds through, which metal it sits on, or whether an ion is inside or outside the brackets.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Two salts have the same formula, $\\ce{CoBr(NH3)5SO4}$. A solution of one gives a white precipitate with BaCl₂. The other gives a pale yellow precipitate with AgNO₃ instead.",
      ],
      question: {
        kind: "mcq",
        id: "structural-isomerism.ionisation",
        question: "What's going on?",
        options: [
          {
            text: "In one, sulfate is outside the brackets (a free ion); in the other, bromide is",
            correct: true,
            feedback: "Yes: $\\ce{[CoBr(NH3)5]SO4}$ gives free SO₄²⁻ (BaSO₄ precipitate); $\\ce{[Co(NH3)5(SO4)]Br}$ gives free Br⁻ (AgBr precipitate). These are ionisation isomers.",
          },
          { text: "One of them has decomposed", feedback: "Both are stable compounds. They differ in which ion is the counter ion." },
          { text: "They have different metals", feedback: "Both contain cobalt(III). The ions inside and outside the brackets are swapped." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Structural isomers have **different bonds**, not just a different arrangement in space. There are four kinds to know: linkage, coordination, ionisation and solvate.",
      ],
    },
    {
      type: "name-it",
      term: "Linkage isomerism",
      statement:
        "Arises with an **ambidentate** ligand bonding through different donor atoms. Example (Jørgensen): $\\ce{[Co(NH3)5(NO2)]Cl2}$ exists as a **red** form with nitrite bonded through O ($\\ce{-ONO}$) and a **yellow** form bonded through N ($\\ce{-NO2}$). Thiocyanate can give M–SCN and M–NCS.",
    },
    {
      type: "name-it",
      term: "Coordination isomerism",
      statement:
        "Arises from **interchange of ligands** between the cationic and anionic entities of **different metal ions**. Example: $\\ce{[Co(NH3)6][Cr(CN)6]}$ and $\\ce{[Cr(NH3)6][Co(CN)6]}$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "structural-isomerism.which-type",
        question: "$\\ce{[Cu(NH3)4][PtCl4]}$ and $\\ce{[Pt(NH3)4][CuCl4]}$ are:",
        options: [
          { text: "Coordination isomers", correct: true, feedback: "Yes. NH₃ and Cl⁻ have swapped between the Cu and Pt entities." },
          { text: "Ionisation isomers", feedback: "In ionisation isomers a counter ion swaps with a ligand of the same metal. Here ligands swap between two metals." },
          { text: "Linkage isomers", feedback: "No ambidentate ligand is involved." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ionisation and solvate isomerism",
      statement:
        "**Ionisation isomers:** the counter ion can itself act as a ligand and swap places with a ligand, giving different ions in solution: $\\ce{[Co(NH3)5(SO4)]Br}$ and $\\ce{[Co(NH3)5Br]SO4}$. **Solvate (hydrate) isomers:** they differ in whether solvent (water) molecules are bonded to the metal or just present in the crystal: $\\ce{[Cr(H2O)6]Cl3}$ (violet) and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$ (grey-green).",
    },
    {
      type: "trap",
      messages: ["$\\ce{[Cr(H2O)6]Cl3}$ and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$, each 1 mol, are treated with excess AgNO₃."],
      question: {
        kind: "mcq",
        id: "structural-isomerism.hydrate",
        question: "How many moles of AgCl form from each?",
        options: [
          { text: "3 and 2", correct: true, feedback: "Yes. Only chloride outside the brackets precipitates. The water of crystallisation doesn't change that." },
          { text: "3 and 3: same formula, same chloride", feedback: "In the second, one Cl⁻ is a ligand on chromium and won't precipitate." },
          { text: "2 and 3", feedback: "The hexaaqua complex has all three Cl⁻ outside: 3. The other has two outside." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name the type of isomerism shown by each pair. (a) $\\ce{[Co(NH3)5(ONO)]^2+}$ / $\\ce{[Co(NH3)5(NO2)]^2+}$ (b) $\\ce{[Co(NH3)5Cl]SO4}$ / $\\ce{[Co(NH3)5(SO4)]Cl}$ (c) $\\ce{[Co(NH3)6][Cr(C2O4)3]}$ / $\\ce{[Cr(NH3)6][Co(C2O4)3]}$",
      steps: [
        "(a) Nitrite bonds through O in one and N in the other: **linkage**.",
        "(b) Cl⁻ and SO₄²⁻ swap between ligand and counter-ion positions: **ionisation**.",
        "(c) Ligands swap between the two metals' entities: **coordination**.",
      ],
      answer: "(a) linkage, (b) ionisation, (c) coordination isomerism.",
    },
    {
      type: "explain-it",
      id: "structural-isomerism.explain-evidence",
      prompt: "How would you show experimentally that [Co(NH₃)₅Cl]SO₄ and [Co(NH₃)₅(SO₄)]Cl are ionisation isomers?",
      modelAnswer:
        "Dissolve each in water and test for the free ions. [Co(NH₃)₅Cl]SO₄ gives free sulfate ions, so it gives a white precipitate of BaSO₄ with BaCl₂ solution but no precipitate with AgNO₃. [Co(NH₃)₅(SO₄)]Cl gives free chloride ions, so it gives a white precipitate of AgCl with AgNO₃ but none with BaCl₂. Same formula but different ions in solution shows they are ionisation isomers.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "structural-isomerism.exam-linkage",
          question: "What type of ligand is needed for linkage isomerism?",
          modelAnswer: "An ambidentate ligand, such as NO₂⁻ or SCN⁻.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "structural-isomerism.exam-ar-solvate",
          question:
            "**Assertion (A):** $\\ce{[Cr(H2O)6]Cl3}$ and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$ are ionisation isomers.\n**Reason (R):** Solvate isomers differ in whether water is bonded to the metal or present as free solvent in the crystal.",
          options: ar(3, [
            "A is false: they are solvate (hydrate) isomers.",
            "A is false.",
            "A is false; R is true.",
            "Correct. A is false (they're solvate isomers, a name for exactly what R describes), but R is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "structural-isomerism.exam-types",
          question: "Indicate the type of isomerism shown by (a) $\\ce{[Co(NH3)5(NO2)](NO3)2}$, (b) $\\ce{[Co(NH3)6][Cr(CN)6]}$. Give the isomer in each case.",
          modelAnswer:
            "(a) Linkage isomerism (and ionisation): the nitrite can bond through O, giving [Co(NH₃)₅(ONO)](NO₃)₂.\n(b) Coordination isomerism: [Cr(NH₃)₆][Co(CN)₆].",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "structural-isomerism.exam-which",
          question: "Which pair are NOT structural isomers?",
          options: [
            { text: "cis- and trans-$\\ce{[Pt(NH3)2Cl2]}$", correct: true, feedback: "Right: they have the same bonds and differ only in space: stereoisomers (geometrical)." },
            { text: "$\\ce{[Co(NH3)5Br]SO4}$ and $\\ce{[Co(NH3)5(SO4)]Br}$", feedback: "These are ionisation isomers, a kind of structural isomerism." },
            { text: "$\\ce{[Co(NH3)5(NO2)]^2+}$ and $\\ce{[Co(NH3)5(ONO)]^2+}$", feedback: "These are linkage isomers: structural." },
            { text: "$\\ce{[Cr(H2O)6]Cl3}$ and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$", feedback: "These are solvate isomers: structural." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Structural isomers", meaning: "Isomers with different bonds: linkage, coordination, ionisation and solvate isomers." },
        { term: "Linkage isomerism", meaning: "An ambidentate ligand bonds through different donor atoms, e.g. –NO₂ (yellow) / –ONO (red) in [Co(NH₃)₅(NO₂)]Cl₂." },
        { term: "Coordination isomerism", meaning: "Interchange of ligands between the cationic and anionic entities of different metal ions." },
        { term: "Ionisation isomerism", meaning: "A counter ion that can be a ligand swaps with a ligand, giving different ions in solution." },
        { term: "Solvate (hydrate) isomerism", meaning: "Isomers differing in whether solvent molecules are bonded to the metal or free in the crystal lattice." },
      ],
      points: [
        "$\\ce{[Co(NH3)6][Cr(CN)6]}$ / $\\ce{[Cr(NH3)6][Co(CN)6]}$: coordination.",
        "$\\ce{[Co(NH3)5(SO4)]Br}$ / $\\ce{[Co(NH3)5Br]SO4}$: ionisation (AgNO₃ and BaCl₂ tests tell them apart).",
        "$\\ce{[Cr(H2O)6]Cl3}$ violet / $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$ grey-green: solvate.",
      ],
      mistakes: ["Don't confuse ionisation (ligand ↔ counter ion) with coordination (ligands swap between two metals)."],
      examTips: ["Use precipitation tests as evidence for ionisation and solvate isomers."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "structural-isomerism.p-name-type",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the type of isomerism shown by each pair: (a) $\\ce{[Co(NH3)5(NO2)]^2+}$ and $\\ce{[Co(NH3)5(ONO)]^2+}$, (b) $\\ce{[Co(NH3)6][Cr(CN)6]}$ and $\\ce{[Cr(NH3)6][Co(CN)6]}$, (c) $\\ce{[Cr(H2O)6]Cl3}$ and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$.",
      "modelAnswer": "(a) Linkage isomerism: the nitrite ligand bonds through N in one and through O in the other.\n(b) Coordination isomerism: the ligands are interchanged between the two metal ions.\n(c) Solvate (hydrate) isomerism: water is a ligand in one and water of crystallisation in the other."
    },
    {
      "id": "structural-isomerism.p-link-coord",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give one example each of linkage isomers and coordination isomers.",
      "modelAnswer": "Linkage isomers: [Co(NH₃)₅(NO₂)]Cl₂ (nitrite bonded through N, yellow) and [Co(NH₃)₅(ONO)]Cl₂ (bonded through O, red).\nCoordination isomers: [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]."
    },
    {
      "id": "structural-isomerism.p-case-nitrite",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Jørgensen prepared two forms of $\\ce{[Co(NH3)5(NO2)]Cl2}$: a red one, in which nitrite is bonded to cobalt through oxygen, and a yellow one, bonded through nitrogen. A student also prepares $\\ce{[Co(NH3)5Cl](NO2)Cl}$, with the same composition as each form.",
      "parts": [
        {
          "kind": "mcq",
          "id": "structural-isomerism.p-case-nitrite-1",
          "question": "The red and yellow forms are",
          "options": [
            {
              "text": "optical isomers",
              "feedback": "They aren't mirror images."
            },
            {
              "text": "geometrical isomers",
              "feedback": "Only one nitrite: no cis/trans."
            },
            {
              "text": "coordination isomers",
              "feedback": "There's only one metal."
            },
            {
              "text": "linkage isomers",
              "correct": true,
              "feedback": "Nitrite bonds through O in one, N in the other."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "structural-isomerism.p-case-nitrite-2",
          "question": "Nitrite is able to do this because it is",
          "options": [
            {
              "text": "didentate",
              "feedback": "It binds through only one atom at a time."
            },
            {
              "text": "neutral",
              "feedback": "Nitrite is NO₂⁻."
            },
            {
              "text": "hexadentate",
              "feedback": "Nitrite has two possible donor atoms."
            },
            {
              "text": "ambidentate",
              "correct": true,
              "feedback": "Two possible donor atoms, used one at a time."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "structural-isomerism.p-case-nitrite-3",
          "question": "The student's compound and the yellow form are",
          "options": [
            {
              "text": "linkage isomers",
              "feedback": "Different ions are bonded, not the same ion through a different atom."
            },
            {
              "text": "solvate isomers",
              "feedback": "No solvent is involved."
            },
            {
              "text": "ionisation isomers",
              "correct": true,
              "feedback": "Cl⁻ and NO₂⁻ swap between ligand and counter-ion positions."
            },
            {
              "text": "identical",
              "feedback": "Different ions would be free in solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "structural-isomerism.p-case-nitrite-4",
          "question": "Name of the yellow form:",
          "options": [
            {
              "text": "pentaamminenitrocobaltate(III) chloride",
              "feedback": "The complex is a cation: no -ate."
            },
            {
              "text": "pentaamminenitrito-O-cobalt(III) chloride",
              "feedback": "That's the red form."
            },
            {
              "text": "pentaamminenitrito-N-cobalt(III) chloride",
              "correct": true,
              "feedback": "Bonded through N; Co(III)."
            },
            {
              "text": "pentaamminenitrito-N-cobalt(II) chloride",
              "feedback": "x − 1 = +2 gives Co(III)."
            }
          ]
        }
      ]
    },
    {
      "id": "structural-isomerism.p-full-structural",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the four types of structural isomerism in coordination compounds, with an example of each. How would you tell ionisation isomers apart?",
      "modelAnswer": "Linkage isomerism: an ambidentate ligand bonds through different atoms, e.g. [Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂.\nCoordination isomerism: ligands interchange between two metal ions, e.g. [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆].\nIonisation isomerism: a counter ion swaps with a ligand, e.g. [Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄.\nSolvate isomerism: water is bonded or free, e.g. [Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green).\nIonisation isomers give different ions in solution: [Co(NH₃)₅Br]SO₄ gives BaSO₄ with BaCl₂, while [Co(NH₃)₅(SO₄)]Br gives AgBr with AgNO₃."
    },
    {
      "id": "structural-isomerism.p-ar-ionisation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A solution of $\\ce{[Co(NH3)5(SO4)]Br}$ gives a pale yellow precipitate with silver nitrate.\n**Reason (R):** $\\ce{[Co(NH3)5(SO4)]Br}$ and $\\ce{[Co(NH3)5Br]SO4}$ are ionisation isomers.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the precipitate is explained by Br⁻ being a free counter ion, not by the existence of the isomer."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R does not explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true: free Br⁻ gives AgBr."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
