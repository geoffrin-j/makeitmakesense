import type { Topic } from "../../schema";
import { ar } from "../shared";

export const coordinationTerms: Topic = {
  id: "coordination-terms",
  title: "Coordination entity, number, sphere and polyhedron",
  summary: "Square brackets mark the part that holds together. Learn to read everything a formula like K₄[Fe(CN)₆] tells you.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Look at $\\ce{K4[Fe(CN)6]}$. The square brackets aren't decoration."],
      question: {
        kind: "mcq",
        id: "coordination-terms.brackets",
        question: "What do the square brackets enclose?",
        options: [
          {
            text: "The metal and the ligands bonded directly to it, which stay together as one unit",
            correct: true,
            feedback: "Yes. That's the coordination sphere, $\\ce{[Fe(CN)6]^4-}$. The K⁺ ions outside are counter ions.",
          },
          { text: "The ions that separate in water", feedback: "It's the opposite: the bracketed unit stays together; the K⁺ outside separate." },
          { text: "Just the metal's oxidation state", feedback: "The brackets enclose the whole complex: metal plus ligands." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **coordination entity** is a central metal atom or ion bonded to a fixed number of ions or molecules: $\\ce{[CoCl3(NH3)3]}$, $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CN)6]^4-}$. It can be neutral, positive or negative.",
        "The **central atom/ion** is the one the ligands surround: Ni²⁺ in $\\ce{[NiCl2(H2O)4]}$, Co³⁺ in $\\ce{[CoCl(NH3)5]^2+}$. It accepts electron pairs, so it acts as a **Lewis acid**.",
      ],
    },
    {
      type: "name-it",
      term: "Coordination number, sphere and polyhedron",
      statement:
        "**Coordination number (CN):** the number of ligand donor atoms bonded directly to the metal (σ bonds only; π bonds aren't counted). **Coordination sphere:** the central atom and its ligands, in square brackets; the ionisable groups outside are **counter ions**. **Coordination polyhedron:** the spatial arrangement of the donor atoms round the metal; most often octahedral, square planar or tetrahedral.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "coordination-terms.cn",
        question: "What is the coordination number of Pt in $\\ce{[PtCl6]^2-}$ and of Ni in $\\ce{[Ni(NH3)4]^2+}$?",
        options: [
          { text: "6 and 4", correct: true, feedback: "Yes: six Cl⁻ and four NH₃, all unidentate." },
          { text: "4 and 2", feedback: "Those are oxidation states (+4, +2). Count the donor atoms instead." },
          { text: "2 and 2", feedback: "Count the ligand donor atoms bonded to the metal: 6 and 4." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Oxidation number of the central atom",
      statement:
        "The charge the central atom would carry if all the ligands were removed along with the electron pairs they share with it. It's written as a Roman numeral: Cu in $\\ce{[Cu(CN)4]^3-}$ is Cu(I).",
    },
    {
      type: "trap",
      messages: ["$\\ce{[Ni(CO)4]}$ is a well-known, stable complex of nickel."],
      question: {
        kind: "mcq",
        id: "coordination-terms.ni-zero",
        question: "What is the oxidation number of nickel in it?",
        options: [
          { text: "0", correct: true, feedback: "Yes. CO is a neutral ligand and the complex is neutral, so Ni is 0. Metals can form complexes in the zero oxidation state." },
          { text: "+2, as usual for nickel", feedback: "Ni is often +2, but here: x + 4(0) = 0, so x = 0." },
          { text: "+4, one for each CO", feedback: "CO carries no charge. The sum must equal the complex's charge, 0." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One more pair of terms. **Homoleptic** complexes have only one kind of donor group, like $\\ce{[Co(NH3)6]^3+}$. **Heteroleptic** complexes have more than one kind, like $\\ce{[Co(NH3)4Cl2]^+}$.",
      ],
    },
    {
      type: "worked",
      problem: "Find the oxidation number of the metal in (a) $\\ce{K3[Fe(CN)6]}$, (b) $\\ce{[Cu(NH3)4]SO4}$, (c) $\\ce{[PtCl2(en)2]^2+}$.",
      steps: [
        "(a) Three K⁺ make the complex $\\ce{[Fe(CN)6]^3-}$. x + 6(−1) = −3, so x = **+3**.",
        "(b) Sulfate is 2−, so the complex is $\\ce{[Cu(NH3)4]^2+}$. NH₃ is neutral: x = **+2**.",
        "(c) en is neutral, Cl⁻ is −1: x + 2(−1) + 0 = +2, so x = **+4**.",
      ],
      answer: "(a) Fe(III); (b) Cu(II); (c) Pt(IV).",
    },
    {
      type: "explain-it",
      id: "coordination-terms.explain-sphere",
      prompt: "In K₄[Fe(CN)₆], identify the coordination sphere, the counter ions, the central ion, the ligands and the coordination number.",
      modelAnswer:
        "The coordination sphere is [Fe(CN)₆]⁴⁻, the part in square brackets. The counter ions are the four K⁺ ions outside it. The central ion is Fe²⁺ (iron in the +2 oxidation state). The ligands are six CN⁻ ions, each unidentate, so the coordination number is 6.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "coordination-terms.exam-homo",
          question: "Distinguish between homoleptic and heteroleptic complexes with one example each.",
          modelAnswer: "Homoleptic: only one kind of donor group, e.g. [Co(NH₃)₆]³⁺. Heteroleptic: more than one kind, e.g. [Co(NH₃)₄Cl₂]⁺.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "coordination-terms.exam-ar-pi",
          question:
            "**Assertion (A):** The coordination number of a metal depends only on the number of σ bonds formed by the ligands.\n**Reason (R):** π bonds between ligand and metal are not counted in the coordination number.",
          options: ar(1, [
            "Both are true, but R restates part of A rather than explaining why: it's how the term is defined.",
            "Correct. Both statements are true; R simply restates the definition in A instead of explaining it.",
            "R is true.",
            "A is true by definition.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "coordination-terms.exam-ox",
          question: "Give the oxidation number and coordination number of the metal in (a) $\\ce{[Co(C2O4)3]^3-}$ and (b) $\\ce{[Cu(CN)4]^3-}$.",
          modelAnswer: "(a) x + 3(−2) = −3, so Co is +3; three didentate oxalates give CN 6.\n(b) x + 4(−1) = −3, so Cu is +1; four CN⁻ give CN 4.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "coordination-terms.exam-lewis",
          question: "In forming a coordination entity, the central metal ion acts as a:",
          options: [
            { text: "Lewis acid", correct: true, feedback: "Yes: it accepts electron pairs from the ligands." },
            { text: "Lewis base", feedback: "Ligands donate electron pairs (Lewis bases); the metal accepts them." },
            { text: "Brønsted acid", feedback: "No proton is transferred. It accepts electron pairs: a Lewis acid." },
            { text: "reducing agent", feedback: "Forming the complex doesn't need electron transfer; the metal accepts lone pairs." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Coordination entity", meaning: "A central metal atom or ion bonded to a fixed number of ions or molecules, e.g. [Co(NH₃)₆]³⁺, [Ni(CO)₄]." },
        { term: "Coordination number", meaning: "The number of ligand donor atoms bonded directly to the central atom (σ bonds only)." },
        { term: "Coordination sphere", meaning: "The central atom/ion with its ligands, enclosed in square brackets; groups outside are counter ions." },
        { term: "Coordination polyhedron", meaning: "The spatial arrangement of the ligand donor atoms round the central atom: octahedral, square planar, tetrahedral…" },
        { term: "Oxidation number of the central atom", meaning: "The charge it would carry if all ligands were removed with the electron pairs they share with it." },
        { term: "Homoleptic / heteroleptic", meaning: "Only one kind of donor group / more than one kind." },
      ],
      points: [
        "Central metal ion = Lewis acid; ligands = Lewis bases.",
        "Find the oxidation number: complex charge = metal + sum of ligand charges.",
        "Neutral ligands: H₂O, NH₃, CO, en. Anionic: Cl⁻, CN⁻, OH⁻, C₂O₄²⁻ (−2), EDTA⁴⁻ (−4).",
      ],
      mistakes: ["Don't mix up oxidation number and coordination number.", "Don't forget the counter ions when finding the complex's charge."],
      examTips: ["Show the equation x + (ligand charges) = complex charge."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "coordination-terms.p-cn-six",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The coordination number of cobalt in $\\ce{[Co(NH3)6]^3+}$ is",
      "options": [
        {
          "text": "4",
          "feedback": "Count the NH₃ molecules: six."
        },
        {
          "text": "9",
          "feedback": "Don't add the charge to the number of ligands."
        },
        {
          "text": "3",
          "feedback": "That's cobalt's oxidation state."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "Six unidentate NH₃ ligands."
        }
      ]
    },
    {
      "id": "coordination-terms.p-cn-sphere",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define coordination number and coordination sphere, with an example.",
      "modelAnswer": "Coordination number is the number of ligand donor atoms bonded directly to the central metal atom or ion; it is 6 for Fe in [Fe(CN)₆]⁴⁻.\nThe coordination sphere is the central atom with its ligands, enclosed in square brackets: [Fe(CN)₆]⁴⁻ in K₄[Fe(CN)₆], with K⁺ as counter ions."
    },
    {
      "id": "coordination-terms.p-ox-fe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The oxidation number of iron in $\\ce{K3[Fe(C2O4)3]}$ is",
      "options": [
        {
          "text": "+2",
          "feedback": "Oxalate is 2−: x − 6 = −3 gives +3."
        },
        {
          "text": "+3",
          "correct": true,
          "feedback": "x + 3(−2) = −3."
        },
        {
          "text": "−3",
          "feedback": "That's the charge on the complex ion."
        },
        {
          "text": "+6",
          "feedback": "The three K⁺ make the complex −3."
        }
      ]
    },
    {
      "id": "coordination-terms.p-ar-cn-en",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The coordination number of cobalt in $\\ce{[Co(en)3]^3+}$ is 3.\n**Reason (R):** Ethane-1,2-diamine is a didentate ligand.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: three didentate ligands give CN 6."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false; R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (CN = 6), but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "coordination-terms.p-full-terms",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Define, with an example each: (a) coordination entity, (b) central atom/ion, (c) ligand, (d) coordination number, (e) coordination polyhedron.",
      "modelAnswer": "(a) A coordination entity is a central metal atom or ion bonded to a fixed number of ions or molecules, e.g. [Co(NH₃)₆]³⁺.\n(b) The central atom/ion is the one to which the ligands are bound in a definite arrangement, e.g. Ni²⁺ in [NiCl₂(H₂O)₄].\n(c) A ligand is an ion or molecule bound to the central atom through a donor atom's lone pair, e.g. Cl⁻, H₂O, NH₃.\n(d) The coordination number is the number of ligand donor atoms bonded directly to the metal, e.g. 6 in [Fe(C₂O₄)₃]³⁻.\n(e) The coordination polyhedron is the spatial arrangement of the donor atoms round the metal, e.g. octahedral in [Co(NH₃)₆]³⁺."
    },
    {
      "id": "coordination-terms.p-co-en-ox",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the oxidation number and coordination number of cobalt in $\\ce{[Co(en)2(C2O4)]^+}$.",
      "modelAnswer": "Oxidation number: x + 2(0) + (−2) = +1, so x = +3.\nCoordination number: two didentate en (4 donor atoms) plus one didentate oxalate (2) gives 6."
    },
  ],
  // practice-bank:end
};
