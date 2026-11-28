import type { Topic } from "../../schema";
import { ar } from "../shared";

export const wernerTheory: Topic = {
  id: "werner-theory",
  title: "Werner's theory",
  summary: "Four cobalt–ammonia compounds, one formula pattern, but silver nitrate pulls out 3, 2 or 1 chloride. Werner worked out why.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Mohr's salt, $\\ce{FeSO4.(NH4)2SO4.6H2O}$, and potassium ferrocyanide, $\\ce{K4[Fe(CN)6]}$, are both made by combining simple salts. Both contain iron.",
        "Dissolve each in water and test for $\\ce{Fe^2+}$ ions.",
      ],
      question: {
        kind: "mcq",
        id: "werner-theory.fe-test",
        question: "Which solution gives the test for free Fe²⁺ ions?",
        options: [
          {
            text: "Only Mohr's salt",
            correct: true,
            feedback: "Yes. Mohr's salt is a double salt: in water it falls apart completely into simple ions. In $\\ce{K4[Fe(CN)6]}$ the unit $\\ce{[Fe(CN)6]^4-}$ stays together, so there are no free Fe²⁺ ions.",
          },
          { text: "Both: each contains iron(II)", feedback: "Both contain iron(II), but in potassium ferrocyanide it is locked inside the $\\ce{[Fe(CN)6]^4-}$ unit, which doesn't break up." },
          { text: "Only potassium ferrocyanide", feedback: "It's the other way round: Mohr's salt releases Fe²⁺; the ferrocyanide unit stays whole." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "That's the difference between a **double salt** and a **complex**. Both form from stable compounds in fixed ratios, but a double salt (carnallite, Mohr's salt, potash alum) dissociates completely in water, while a complex ion like $\\ce{[Fe(CN)6]^4-}$ does not.",
        "Alfred Werner studied a family of cobalt(III) chloride–ammonia compounds. Adding excess silver nitrate in the cold precipitates only the chloride ions that are free in solution, as AgCl.",
      ],
    },
    {
      type: "predict",
      messages: [
        "Per mole: $\\ce{CoCl3.6NH3}$ gave 3 mol AgCl, $\\ce{CoCl3.5NH3}$ gave 2 mol, and $\\ce{CoCl3.4NH3}$ gave 1 mol.",
      ],
      question: {
        kind: "mcq",
        id: "werner-theory.missing-cl",
        question: "In $\\ce{CoCl3.5NH3}$, where is the chloride that silver nitrate couldn't precipitate?",
        options: [
          {
            text: "Bonded directly to cobalt, along with the five NH₃",
            correct: true,
            feedback: "Yes. Cobalt holds six groups in all: five NH₃ and one Cl⁻. That Cl⁻ is part of the complex ion $\\ce{[CoCl(NH3)5]^2+}$ and doesn't ionise.",
          },
          { text: "It escaped as chlorine gas", feedback: "Nothing escapes: the formula still contains three chlorines. One is held too tightly to be precipitated." },
          { text: "It's bonded to an ammonia molecule", feedback: "Ammonia doesn't hold chloride. The chloride is bonded to the cobalt itself." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In every compound of the series, cobalt holds **six** groups directly: $\\ce{[Co(NH3)6]^3+}$, $\\ce{[CoCl(NH3)5]^2+}$, $\\ce{[CoCl2(NH3)4]^+}$. The rest of the chloride sits outside as free ions.",
        "Conductivity agrees: the three compounds behave as 1:3, 1:2 and 1:1 electrolytes. And $\\ce{CoCl3.4NH3}$ exists in two forms, green and violet, with the same formula: isomers.",
      ],
    },
    {
      type: "name-it",
      term: "Werner's theory (1898)",
      statement:
        "1. In coordination compounds, metals show two kinds of valence: **primary** and **secondary**. 2. Primary valences are normally **ionisable** and are satisfied by negative ions. 3. Secondary valences are **non-ionisable**, are satisfied by neutral molecules or negative ions, equal the **coordination number**, and are fixed for a metal. 4. Groups held by secondary valences have a characteristic arrangement in space: a **coordination polyhedron**.",
    },
    {
      type: "chat",
      messages: [
        "In modern terms, the part in square brackets is the **coordination entity** (complex), and the ions outside are **counter ions**. Werner found octahedral, tetrahedral and square planar shapes most common: $\\ce{[Co(NH3)6]^3+}$ is octahedral, $\\ce{[Ni(CO)4]}$ tetrahedral and $\\ce{[PtCl4]^2-}$ square planar.",
      ],
    },
    {
      type: "trap",
      messages: ["Werner's 'primary valence' of cobalt in $\\ce{[Co(NH3)6]Cl3}$ is 3, and its secondary valence is 6."],
      question: {
        kind: "mcq",
        id: "werner-theory.valences",
        question: "Which one matches the modern idea of coordination number?",
        options: [
          { text: "The secondary valence, 6", correct: true, feedback: "Yes. Secondary valence = number of groups bonded directly to the metal = coordination number. The primary valence corresponds to the oxidation state, +3." },
          { text: "The primary valence, 3", feedback: "Primary valence matches the oxidation state (+3). The number of directly bonded groups is the secondary valence." },
          { text: "Their sum, 9", feedback: "They describe different things: 3 is the oxidation state, 6 the groups bonded directly." },
        ],
      },
    },
    {
      type: "worked",
      problem: "One mole of $\\ce{CrCl3.5NH3}$ gives 2 mol of AgCl with excess silver nitrate. Write its formula, give the secondary valence of chromium, and say how many ions one formula unit gives in water.",
      steps: [
        "2 Cl⁻ are free (precipitated), so 1 Cl⁻ is bonded to Cr, along with the 5 NH₃.",
        "Formula: $\\ce{[CrCl(NH3)5]Cl2}$. Groups bonded directly to Cr: 5 + 1 = 6, so the secondary valence is 6.",
        "In water: $\\ce{[CrCl(NH3)5]^2+}$ + 2 Cl⁻, which is 3 ions (a 1:2 electrolyte).",
      ],
      answer: "$\\ce{[CrCl(NH3)5]Cl2}$; secondary valence 6; 3 ions per formula unit.",
    },
    {
      type: "explain-it",
      id: "werner-theory.explain-double",
      prompt: "How does a complex such as K₄[Fe(CN)₆] differ from a double salt such as Mohr's salt?",
      modelAnswer:
        "Both are formed by combining two or more stable compounds in a fixed ratio. A double salt such as Mohr's salt dissociates completely into simple ions in water, so it gives the tests for all its ions, including Fe²⁺. In K₄[Fe(CN)₆] the complex ion [Fe(CN)₆]⁴⁻ does not dissociate into Fe²⁺ and CN⁻, so the solution does not give the tests for free Fe²⁺ or CN⁻ ions.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "werner-theory.exam-secondary",
          question: "What is the secondary valence of cobalt in $\\ce{[Co(NH3)5Cl]Cl2}$?",
          modelAnswer: "6 (five NH₃ and one Cl⁻ bonded directly to cobalt).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "werner-theory.exam-ar-agcl",
          question:
            "**Assertion (A):** An aqueous solution of $\\ce{[Co(NH3)6]Cl3}$ gives 3 mol of AgCl per mole with excess silver nitrate.\n**Reason (R):** All three chloride ions are outside the coordination sphere and are ionisable.",
          options: ar(0, [
            "Correct. The six NH₃ fill cobalt's coordination sphere, so all three Cl⁻ are free counter ions.",
            "R is exactly why 3 mol of AgCl form.",
            "R is true: the chlorides are counter ions.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "werner-theory.exam-postulates",
          question: "State any three postulates of Werner's theory of coordination compounds.",
          modelAnswer:
            "Metals in coordination compounds show two types of valence: primary and secondary.\nPrimary valences are ionisable and are satisfied by negative ions.\nSecondary valences are non-ionisable, are satisfied by neutral molecules or negative ions, equal the coordination number and are fixed for a metal; the groups they hold have a definite arrangement in space (coordination polyhedron).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "werner-theory.exam-conductivity",
          question: "Which of these, at equal concentration, has the highest molar conductivity in water?",
          options: [
            { text: "$\\ce{[Co(NH3)6]Cl3}$", correct: true, feedback: "Yes. It gives 4 ions (1:3 electrolyte), the most of these." },
            { text: "$\\ce{[CoCl(NH3)5]Cl2}$", feedback: "That gives 3 ions (1:2)." },
            { text: "$\\ce{[CoCl2(NH3)4]Cl}$", feedback: "That gives only 2 ions (1:1)." },
            { text: "$\\ce{[CoCl3(NH3)3]}$", feedback: "That is neutral and gives no ions at all." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Primary valence", meaning: "The ionisable valence of the metal, satisfied by negative ions; it corresponds to the oxidation state." },
        { term: "Secondary valence", meaning: "The non-ionisable valence, satisfied by neutral molecules or negative ions bonded directly to the metal; equal to the coordination number and fixed for a metal." },
        { term: "Double salt", meaning: "A compound of two salts in a fixed ratio that dissociates completely into simple ions in water, e.g. Mohr's salt, potash alum, carnallite." },
        { term: "Counter ions", meaning: "The ionisable ions outside the square brackets of a coordination compound." },
      ],
      points: [
        "$\\ce{CoCl3.6NH3}$, $\\ce{CoCl3.5NH3}$, $\\ce{CoCl3.4NH3}$ give 3, 2, 1 mol AgCl: $\\ce{[Co(NH3)6]Cl3}$, $\\ce{[CoCl(NH3)5]Cl2}$, $\\ce{[CoCl2(NH3)4]Cl}$.",
        "Conductivity: 1:3, 1:2, 1:1 electrolytes; $\\ce{CoCl3.4NH3}$ has green and violet isomers.",
        "Common shapes: octahedral $\\ce{[Co(NH3)6]^3+}$, tetrahedral $\\ce{[Ni(CO)4]}$, square planar $\\ce{[PtCl4]^2-}$.",
      ],
      mistakes: [
        "Don't count ligand chlorides as free: only counter-ion Cl⁻ precipitates as AgCl.",
        "Don't confuse the primary valence (oxidation state) with the coordination number.",
      ],
      examTips: [
        "From moles of AgCl: free Cl⁻ = mol AgCl; the rest of the Cl is in the coordination sphere.",
        "Number of ions in solution decides conductivity.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "werner-theory.p-ar-mohr",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** An aqueous solution of Mohr's salt gives the test for Fe²⁺ ions.\n**Reason (R):** Double salts dissociate completely into simple ions in water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Mohr's salt is a double salt, so it releases free Fe²⁺."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why Fe²⁺ is present."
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
      "id": "werner-theory.p-double-vs-complex",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How does a double salt differ from a complex? Give one example of each.",
      "modelAnswer": "A double salt, such as Mohr's salt FeSO₄·(NH₄)₂SO₄·6H₂O, dissociates completely into simple ions when dissolved in water.\nA complex, such as K₄[Fe(CN)₆], contains a complex ion ([Fe(CN)₆]⁴⁻) that does not dissociate into its simple ions in water."
    },
    {
      "id": "werner-theory.p-case-pt",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Werner also studied platinum(IV) chloride–ammonia compounds. With excess silver nitrate, one mole of PtCl₄·6NH₃ gave 4 mol of AgCl, PtCl₄·5NH₃ gave 3 mol, PtCl₄·4NH₃ gave 2 mol, and PtCl₄·2NH₃ gave none. Platinum holds six groups in each.",
      "parts": [
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-pt-1",
          "question": "The formula of PtCl₄·5NH₃ is",
          "options": [
            {
              "text": "$\\ce{[Pt(NH3)5]Cl4}$",
              "feedback": "That would give 4 mol AgCl and only 5 groups on Pt."
            },
            {
              "text": "$\\ce{[PtCl2(NH3)4]Cl2}$",
              "feedback": "That's PtCl₄·4NH₃."
            },
            {
              "text": "$\\ce{[PtCl(NH3)5]Cl3}$",
              "correct": true,
              "feedback": "Three Cl⁻ are free; one Cl⁻ and five NH₃ are on Pt."
            },
            {
              "text": "$\\ce{[PtCl3(NH3)5]Cl}$",
              "feedback": "That puts 8 groups on Pt and gives 1 mol AgCl."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-pt-2",
          "question": "The secondary valence of platinum in these compounds is",
          "options": [
            {
              "text": "2",
              "feedback": "Count the groups bonded to Pt: six."
            },
            {
              "text": "10",
              "feedback": "Primary and secondary valences aren't added."
            },
            {
              "text": "6",
              "correct": true,
              "feedback": "Six groups bonded directly to Pt."
            },
            {
              "text": "4",
              "feedback": "That's the primary valence (oxidation state +4)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-pt-3",
          "question": "How many ions does one formula unit of PtCl₄·4NH₃ give in water?",
          "options": [
            {
              "text": "5",
              "feedback": "Only the two free Cl⁻ separate from the complex ion."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "[PtCl₂(NH₃)₄]²⁺ and 2 Cl⁻."
            },
            {
              "text": "2",
              "feedback": "The complex ion plus two Cl⁻ makes three."
            },
            {
              "text": "1",
              "feedback": "Two Cl⁻ are free, so it is an electrolyte."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-pt-4",
          "question": "PtCl₄·2NH₃ gives no AgCl. It is",
          "options": [
            {
              "text": "insoluble in water",
              "feedback": "It's not about solubility: no chloride ions are free."
            },
            {
              "text": "$\\ce{[Pt(NH3)2]Cl4}$",
              "feedback": "That would give 4 mol AgCl."
            },
            {
              "text": "a double salt",
              "feedback": "A double salt would release free Cl⁻."
            },
            {
              "text": "a neutral complex, $\\ce{[PtCl4(NH3)2]}$, a non-electrolyte",
              "correct": true,
              "feedback": "All four Cl are bonded to Pt."
            }
          ]
        }
      ]
    },
    {
      "id": "werner-theory.p-full-werner",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State the main postulates of Werner's theory. Use them to explain why one mole each of CoCl₃·6NH₃, CoCl₃·5NH₃ and CoCl₃·4NH₃ gives 3, 2 and 1 mol of AgCl with excess silver nitrate.",
      "modelAnswer": "In coordination compounds metals show two types of valence: primary and secondary.\nPrimary valences are ionisable and are satisfied by negative ions; secondary valences are non-ionisable, are satisfied by neutral molecules or negative ions, and equal the coordination number.\nThe groups held by secondary valences have a characteristic arrangement in space (coordination polyhedron).\nCobalt has a secondary valence of 6, so the compounds are [Co(NH₃)₆]Cl₃, [CoCl(NH₃)₅]Cl₂ and [CoCl₂(NH₃)₄]Cl.\nOnly the chloride outside the brackets is ionisable, so they give 3, 2 and 1 mol of AgCl."
    },
    {
      "id": "werner-theory.p-cr-4nh3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "One mole of CrCl₃·4NH₃ gives one mole of AgCl with excess silver nitrate. Write its formula, state its coordination number and the type of electrolyte, and name the kind of isomerism it can show.",
      "modelAnswer": "Only one Cl⁻ is free, so the formula is [CrCl₂(NH₃)₄]Cl.\nChromium holds four NH₃ and two Cl⁻, so its coordination number is 6, and the compound is a 1:1 electrolyte.\nAs an octahedral [MX₂L₄] complex, it shows geometrical (cis and trans) isomerism."
    },
    {
      "id": "werner-theory.p-lowest-cond",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which has the lowest molar conductivity in aqueous solution?",
      "options": [
        {
          "text": "$\\ce{[Co(NH3)4Cl2]Cl}$",
          "feedback": "1:1 electrolyte: two ions."
        },
        {
          "text": "$\\ce{[Co(NH3)6]Cl3}$",
          "feedback": "1:3 electrolyte: four ions, the highest."
        },
        {
          "text": "$\\ce{[Co(NH3)5Cl]Cl2}$",
          "feedback": "1:2 electrolyte: three ions."
        },
        {
          "text": "$\\ce{[Co(NH3)3Cl3]}$",
          "correct": true,
          "feedback": "A neutral complex: no ions in solution."
        }
      ]
    },
    {
      "id": "werner-theory.p-case-conductivity",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Molar conductivities of four cobalt(III) complexes, all CoCl₃·xNH₃ (x = 3 to 6), were measured at the same concentration. The values, roughly in the ratio 0 : 1 : 2 : 3 of their free ions beyond the complex ion, were used with silver nitrate tests to decide their formulas.",
      "parts": [
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-conductivity-1",
          "question": "The complex with the highest conductivity is",
          "options": [
            {
              "text": "$\\ce{[CoCl2(NH3)4]Cl}$",
              "feedback": "Only 2 ions."
            },
            {
              "text": "$\\ce{[CoCl(NH3)5]Cl2}$",
              "feedback": "3 ions, fewer than 4."
            },
            {
              "text": "$\\ce{[CoCl3(NH3)3]}$",
              "feedback": "Neutral: lowest conductivity."
            },
            {
              "text": "$\\ce{[Co(NH3)6]Cl3}$",
              "correct": true,
              "feedback": "It gives the most ions (4)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-conductivity-2",
          "question": "CoCl₃·3NH₃ gives no AgCl. Its formula is",
          "options": [
            {
              "text": "$\\ce{[CoCl3(NH3)3]}$",
              "correct": true,
              "feedback": "All three Cl are ligands."
            },
            {
              "text": "$\\ce{[Co(NH3)3]Cl3}$",
              "feedback": "That would give 3 mol AgCl and CN 3."
            },
            {
              "text": "$\\ce{Co(NH3)3Cl3}$ as a double salt",
              "feedback": "A double salt would release Cl⁻."
            },
            {
              "text": "$\\ce{[CoCl2(NH3)3]Cl}$",
              "feedback": "That would give 1 mol AgCl and CN 5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-conductivity-3",
          "question": "$\\ce{[CoCl3(NH3)3]}$ can exist as",
          "options": [
            {
              "text": "cis and trans isomers only",
              "feedback": "With three of each ligand, the isomers are fac and mer."
            },
            {
              "text": "optical isomers",
              "feedback": "Neither fac nor mer is chiral."
            },
            {
              "text": "no isomers",
              "feedback": "It has fac and mer forms."
            },
            {
              "text": "fac and mer isomers",
              "correct": true,
              "feedback": "Octahedral [Ma₃b₃]."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "werner-theory.p-case-conductivity-4",
          "question": "$\\ce{[CoCl2(NH3)4]Cl}$ is described as a",
          "options": [
            {
              "text": "1:3 electrolyte",
              "feedback": "That's [Co(NH₃)₆]Cl₃."
            },
            {
              "text": "non-electrolyte",
              "feedback": "It gives two ions."
            },
            {
              "text": "1:1 electrolyte",
              "correct": true,
              "feedback": "One complex cation and one Cl⁻."
            },
            {
              "text": "1:2 electrolyte",
              "feedback": "Only one Cl⁻ is free."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
