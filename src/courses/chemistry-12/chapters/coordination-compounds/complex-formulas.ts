import type { Topic } from "../../schema";
import { ar } from "../shared";

export const complexFormulas: Topic = {
  id: "complex-formulas",
  title: "Writing formulas of coordination compounds",
  summary: "Metal first, ligands in alphabetical order, the whole entity in square brackets, then balance the charge.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A cobalt(III) ion holds four ammonia molecules and two chloride ions, and the compound is a chloride salt."],
      question: {
        kind: "mcq",
        id: "complex-formulas.which",
        question: "Which formula is written correctly?",
        options: [
          {
            text: "$\\ce{[CoCl2(NH3)4]Cl}$",
            correct: true,
            feedback: "Yes. Metal first, ligands in alphabetical order (Cl before NH₃), the entity in square brackets, NH₃ in parentheses, and one Cl⁻ outside to balance the +1 charge.",
          },
          { text: "$\\ce{CoCl2(NH3)4Cl}$", feedback: "The coordination entity must be in square brackets, so it's clear which chlorides are ligands." },
          { text: "$\\ce{[Co(NH3)4Cl2]Cl3}$", feedback: "Check the charge: Co³⁺ with two Cl⁻ ligands makes the entity +1, so only one Cl⁻ is needed outside." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Rules for formulas of mononuclear coordination entities",
      statement:
        "(i) The central atom comes first. (ii) Ligands follow in **alphabetical order**, whatever their charge; an abbreviated ligand (en, ox) is placed by the first letter of its abbreviation. (iii) The whole coordination entity, charged or not, goes in **square brackets**; polyatomic ligands and abbreviations go in parentheses. (iv) No spaces inside the brackets. (v) A charged entity written alone shows its charge as a right superscript, number before sign: $\\ce{[Co(CN)6]^3-}$. (vi) The charges of cations and anions balance.",
    },
    {
      type: "chat",
      messages: [
        "To build a formula, work out the entity's charge first: metal's oxidation number plus the ligands' charges.",
        "Co³⁺ + 4 NH₃ (0) + 2 Cl⁻ (−2) gives +1. So one chloride counter ion: $\\ce{[CoCl2(NH3)4]Cl}$.",
      ],
    },
    {
      type: "predict",
      messages: ["Potassium with a complex anion made of Fe²⁺ and six CN⁻."],
      question: {
        kind: "mcq",
        id: "complex-formulas.ferro",
        question: "How many K⁺ ions are needed?",
        options: [
          { text: "4", correct: true, feedback: "Yes. +2 + 6(−1) = −4, so $\\ce{K4[Fe(CN)6]}$." },
          { text: "2", feedback: "That would balance only the iron's charge. The entity's charge is +2 − 6 = −4." },
          { text: "6", feedback: "The six cyanides are partly balanced by Fe²⁺: the entity is −4." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Ammine ligands (NH₃) and an aqua ligand (H₂O) together with chlorides on chromium(III)."],
      question: {
        kind: "mcq",
        id: "complex-formulas.order",
        question: "In the formula, which order of ligands follows the rule?",
        options: [
          { text: "$\\ce{[CrCl(H2O)(NH3)4]^2+}$", correct: true, feedback: "Yes. Alphabetical by the symbol written: Cl, then H₂O (H), then NH₃ (N). Charge is ignored when ordering." },
          { text: "$\\ce{[Cr(NH3)4(H2O)Cl]^2+}$", feedback: "You'll see formulas like this in older books, but the rule is alphabetical: Cl, H₂O, NH₃." },
          { text: "$\\ce{[Cr(H2O)(NH3)4Cl]^2+}$", feedback: "Cl comes before H and N alphabetically." },
        ],
      },
      after: ["Many books, including older exam papers, still write formulas like $\\ce{[Co(NH3)5Cl]Cl2}$. Read both; write by the rule when asked."],
    },
    {
      type: "worked",
      problem: "Write formulas for (a) the complex of Pt²⁺ with two NH₃ and two Cl⁻, (b) a sodium salt of the complex of Co³⁺ with six NO₂⁻ (bonded through N), (c) a sulfate of the complex of Co³⁺ with three en.",
      steps: [
        "(a) +2 + 0 − 2 = 0: neutral. $\\ce{[PtCl2(NH3)2]}$.",
        "(b) +3 − 6 = −3: needs 3 Na⁺. $\\ce{Na3[Co(NO2)6]}$.",
        "(c) en is neutral, so the entity is +3. Sulfate is 2−: two entities (+6) balance three sulfates (−6). $\\ce{[Co(en)3]2(SO4)3}$.",
      ],
      answer: "$\\ce{[PtCl2(NH3)2]}$, $\\ce{Na3[Co(NO2)6]}$, $\\ce{[Co(en)3]2(SO4)3}$.",
    },
    {
      type: "explain-it",
      id: "complex-formulas.explain-brackets",
      prompt: "Why is it important to put the coordination entity in square brackets when writing a formula?",
      modelAnswer:
        "The square brackets show which ligands are bonded directly to the metal (the coordination sphere) and which ions are outside as counter ions. This matters because they behave differently: counter ions ionise in water, while ligands inside the brackets stay attached. For example, [CoCl₂(NH₃)₄]Cl releases only one Cl⁻ in solution, which the formula CoCl₃·4NH₃ alone would not show.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "complex-formulas.exam-charge",
          question: "Find the charge on the complex formed by Ni²⁺ and four CN⁻ ions, and write its formula.",
          modelAnswer: "+2 + 4(−1) = −2, so the formula is [Ni(CN)₄]²⁻.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "complex-formulas.exam-ar-order",
          question:
            "**Assertion (A):** In the formula of a coordination entity, ligands are written in alphabetical order.\n**Reason (R):** Anionic ligands are always written before neutral ligands.",
          options: ar(2, [
            "R is false: order doesn't depend on charge.",
            "R is false.",
            "Correct. A is true; R is false: the placement of a ligand doesn't depend on its charge.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "complex-formulas.exam-write",
          question: "Write the formula of the compound formed by (a) Fe³⁺ with three oxalate ions, as its potassium salt, (b) Cr³⁺ with six water molecules, as its chloride.",
          modelAnswer: "(a) +3 + 3(−2) = −3, so K₃[Fe(C₂O₄)₃].\n(b) +3 with neutral water gives +3, so [Cr(H₂O)₆]Cl₃.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "complex-formulas.exam-two",
          question: "A compound contains $\\ce{[Pt(NH3)4]^2+}$ and $\\ce{[PtCl4]^2-}$. Its formula is:",
          options: [
            { text: "$\\ce{[Pt(NH3)4][PtCl4]}$", correct: true, feedback: "Yes. The +2 cation balances the −2 anion; the cation is written first." },
            { text: "$\\ce{[PtCl4][Pt(NH3)4]}$", feedback: "The cation is written first." },
            { text: "$\\ce{Pt2Cl4(NH3)4}$", feedback: "That hides which ligands belong to which Pt." },
            { text: "$\\ce{[Pt(NH3)4]2[PtCl4]}$", feedback: "+2 and −2 balance one to one." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Central atom first; ligands alphabetical (charge ignored); abbreviations placed by their first letter.",
        "Whole entity in [ ]; polyatomic ligands and abbreviations in ( ); no spaces.",
        "Entity charge = metal oxidation number + ligand charges; written as $\\ce{[Co(CN)6]^3-}$.",
        "Balance charges with counter ions; cation first: $\\ce{K4[Fe(CN)6]}$, $\\ce{[Co(en)3]2(SO4)3}$.",
      ],
      mistakes: [
        "Don't leave out the square brackets.",
        "Don't forget that en and H₂O are neutral when working out charges.",
      ],
      examTips: ["Work out the entity's charge before deciding the number of counter ions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-formulas.p-ar-brackets",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In $\\ce{[Co(NH3)6]Cl3}$, the coordination entity is enclosed in square brackets.\n**Reason (R):** Counter ions are written inside the square brackets.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: counter ions are written outside the brackets."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the Cl⁻ counter ions are outside the brackets."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "complex-formulas.p-write-three",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the formulas of (a) hexaamminechromium(III) chloride, (b) sodium hexanitrito-N-cobaltate(III), (c) diamminesilver(I) chloride.",
      "modelAnswer": "(a) Cr³⁺ with six neutral NH₃ gives a +3 entity, so the formula is [Cr(NH₃)₆]Cl₃.\n(b) Co³⁺ with six NO₂⁻ gives a −3 entity, so the formula is Na₃[Co(NO₂)₆].\n(c) Ag⁺ with two NH₃ gives a +1 entity, so the formula is [Ag(NH₃)₂]Cl."
    },
    {
      "id": "complex-formulas.p-ni-en",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The formula of tris(ethane-1,2-diamine)nickel(II) sulfate is",
      "options": [
        {
          "text": "$\\ce{Ni(en)3SO4}$",
          "feedback": "The coordination entity needs square brackets."
        },
        {
          "text": "$\\ce{[Ni(en)3](SO4)2}$",
          "feedback": "The entity is +2; one SO₄²⁻ balances it."
        },
        {
          "text": "$\\ce{[Ni(en)3]2SO4}$",
          "feedback": "Two +2 entities would need two sulfates."
        },
        {
          "text": "$\\ce{[Ni(en)3]SO4}$",
          "correct": true,
          "feedback": "en is neutral, so the entity is +2, balanced by one sulfate."
        }
      ]
    },
  ],
  // practice-bank:end
};
