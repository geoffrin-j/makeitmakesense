import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkeneStructure: Topic = {
  id: "alkene-structure",
  title: "Alkenes: structure and isomerism",
  summary: "A double bond can't rotate. That locks groups in place and creates cis and trans isomers.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Ethane's carbons spin freely around their single bond. Ethene, $\\ce{CH2=CH2}$, has a double bond: one σ and one π.",
      ],
      question: {
        kind: "mcq",
        id: "alkene-structure.rotation",
        question: "Can the two CH₂ groups rotate freely?",
        options: [
          {
            text: "No: rotating would break the π bond's sideways overlap",
            correct: true,
            feedback: "Yes. The π bond holds the p orbitals parallel; twisting would destroy it.",
          },
          { text: "Yes, like ethane", feedback: "The π bond needs parallel p orbitals, so rotation is restricted." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alkenes have the general formula $\\ce{C_nH_{2n}}$. They're also called **olefins** ('oil-forming'), because ethene forms an oily liquid with chlorine.",
        "Each double-bonded carbon is sp² hybridised (planar, 120°). The C=C bond is 134 pm long (shorter than C–C at 154 pm) with bond enthalpy 681 kJ mol⁻¹. The π electrons are exposed, which makes alkenes far more reactive than alkanes.",
      ],
    },
    {
      type: "name-it",
      term: "Geometrical (cis–trans) isomerism",
      statement:
        "Because rotation about C=C is restricted, an alkene with **two different groups on each double-bonded carbon** can exist as two isomers: **cis** (similar groups on the same side) and **trans** (on opposite sides). They have the same structure but different spatial arrangement, and differ in melting point, boiling point, dipole moment and solubility.",
    },
    {
      type: "predict",
      messages: ["cis-But-2-ene has both $\\ce{CH3}$ groups on the same side; trans-but-2-ene has them on opposite sides."],
      question: {
        kind: "mcq",
        id: "alkene-structure.polar",
        question: "Which isomer is polar?",
        options: [
          { text: "cis-But-2-ene", correct: true, feedback: "Yes. Its dipole moment is 0.33 D. In the trans form, the two C–CH₃ dipoles point in opposite directions and cancel." },
          { text: "trans-But-2-ene", feedback: "In the trans form the dipoles cancel, giving almost zero dipole moment." },
          { text: "Both equally", feedback: "Geometry decides: the dipoles add in cis and cancel in trans." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Consider $\\ce{CH2=CBr2}$."],
      question: {
        kind: "mcq",
        id: "alkene-structure.ch2cbr2",
        question: "Does it show cis–trans isomerism?",
        options: [
          { text: "Yes, it has a C=C bond", feedback: "A double bond alone isn't enough. Each carbon needs two different groups." },
          { text: "No: each carbon has two identical groups", correct: true, feedback: "Yes. One carbon has two H, the other two Br, so swapping sides gives the same molecule." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alkenes also show structural isomerism. $\\ce{C4H8}$ has three structural alkenes: but-1-ene, but-2-ene (position isomers) and 2-methylpropene (a chain isomer).",
        "Add cis and trans but-2-ene, and that's four different alkenes from one formula.",
      ],
    },
    {
      type: "worked",
      problem: "Which of these show cis–trans isomerism? (a) but-1-ene, $\\ce{CH2=CHCH2CH3}$, (b) pent-2-ene, $\\ce{CH3CH=CHCH2CH3}$, (c) 2-methylpropene, $\\ce{(CH3)2C=CH2}$, (d) 1,2-dichloroethene, $\\ce{ClCH=CHCl}$.",
      steps: [
        "Test: each double-bonded carbon must carry two **different** groups.",
        "(a) C1 has H and H: identical → **no**.",
        "(b) C2 has H and $\\ce{CH3}$; C3 has H and $\\ce{C2H5}$ → **yes**.",
        "(c) C2 has $\\ce{CH3}$ and $\\ce{CH3}$; C1 has H and H → **no**.",
        "(d) Each carbon has H and Cl → **yes** (cis and trans 1,2-dichloroethene).",
      ],
      answer: "Only (b) and (d) show cis–trans isomerism.",
    },
    {
      type: "explain-it",
      id: "alkene-structure.explain-condition",
      prompt: "What conditions must an alkene meet to show geometrical isomerism?",
      modelAnswer:
        "Rotation about the C=C double bond must be restricted (always true for a double bond), and each of the two double-bonded carbons must carry two different atoms or groups. If either carbon has two identical groups (like CH₂= or =CBr₂), cis and trans forms would be identical.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkene-structure.exam-isomers",
          question: "Write the structural isomers of $\\ce{C4H8}$ that are alkenes.",
          modelAnswer: "But-1-ene (CH₂=CHCH₂CH₃), but-2-ene (CH₃CH=CHCH₃, which has cis and trans forms), 2-methylpropene ((CH₃)₂C=CH₂).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkene-structure.exam-ar-cis",
          question:
            "**Assertion (A):** cis-But-2-ene is more polar than trans-but-2-ene.\n**Reason (R):** In the trans form, the two C–CH₃ bond dipoles cancel each other.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkene-structure.exam-bond",
          question: "Compare the C=C bond with the C–C bond in terms of length, strength and composition.",
          modelAnswer:
            "C=C: 134 pm, 681 kJ mol⁻¹, one σ + one π bond. C–C: 154 pm, weaker (single σ bond). The double bond is shorter and stronger overall, but its π part is weaker and more reactive.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkene-structure.exam-geo",
          question: "Which compound shows geometrical isomerism?",
          options: [
            { text: "$\\ce{C6H5CH=CHCH3}$", correct: true, feedback: "Yes. Each double-bonded carbon has two different groups (H and C₆H₅; H and CH₃)." },
            { text: "$\\ce{CH2=CBr2}$", feedback: "Both carbons have identical pairs of groups." },
            { text: "$\\ce{CH2=CHCH3}$", feedback: "The CH₂= carbon has two identical H atoms." },
            { text: "$\\ce{(CH3)2C=CH2}$", feedback: "Both carbons carry identical pairs." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Alkenes (olefins)", meaning: "Unsaturated hydrocarbons with at least one C=C double bond; CₙH₂ₙ." },
        { term: "Geometrical isomerism", meaning: "Isomerism due to restricted rotation about a double bond, giving cis and trans forms." },
      ],
      points: [
        "C=C: σ + π; 134 pm; 681 kJ mol⁻¹; sp² carbons, planar, 120°.",
        "Condition for cis–trans: two different groups on each double-bonded carbon.",
        "cis-But-2-ene: dipole moment 0.33 D (polar); trans: ~0 (non-polar).",
        "cis isomers usually have higher b.p. (polarity); trans higher m.p. (better packing).",
        "C₄H₈ alkenes: but-1-ene, cis/trans-but-2-ene, 2-methylpropene.",
      ],
      mistakes: [
        "Don't assign geometrical isomerism when one carbon has two identical groups.",
        "Don't say the C=C bond rotates freely.",
      ],
      examTips: [
        "Draw both forms with the groups clearly on the same/opposite sides of the C=C.",
        "Check each carbon separately for two different groups.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkene-structure.p-planar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The ethene molecule is",
      "options": [
        {
          "text": "pyramidal",
          "feedback": "It's flat."
        },
        {
          "text": "tetrahedral",
          "feedback": "That's ethane's carbons."
        },
        {
          "text": "linear",
          "feedback": "That's ethyne."
        },
        {
          "text": "planar, with bond angles of about 120°",
          "correct": true,
          "feedback": "Both carbons are sp²."
        }
      ]
    },
    {
      "id": "alkene-structure.p-geometric",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which alkene shows geometrical (cis–trans) isomerism?",
      "options": [
        {
          "text": "But-1-ene",
          "feedback": "C1 has two H atoms."
        },
        {
          "text": "2-Methylpropene",
          "feedback": "One carbon has two methyls."
        },
        {
          "text": "Pent-2-ene",
          "correct": true,
          "feedback": "Each C=C carbon has two different groups."
        },
        {
          "text": "Propene",
          "feedback": "One carbon has two H atoms."
        }
      ]
    },
    {
      "id": "alkene-structure.p-dipole",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "cis-1,2-Dichloroethene has a dipole moment but trans-1,2-dichloroethene does not. Explain.",
      "modelAnswer": "In the cis isomer, both C–Cl bond dipoles point to the same side of the double bond, so they add up to give a net dipole moment.\nIn the trans isomer, the two C–Cl dipoles point in opposite directions and cancel exactly, so the net dipole moment is zero."
    },
    {
      "id": "alkene-structure.p-ar-but1ene",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** But-1-ene shows geometrical isomerism.\n**Reason (R):** Geometrical isomerism needs two different groups on each carbon of the double bond.",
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
          "feedback": "A is false: C1 of but-1-ene carries two hydrogens."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "alkene-structure.p-dichloro-dipole",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Which has the higher boiling point, cis- or trans-1,2-dichloroethene? Which has the higher melting point? Explain.",
      "modelAnswer": "The cis isomer is polar, so its stronger dipole–dipole forces give it the higher boiling point (about 333 K against 321 K).\nThe trans isomer is more symmetrical and packs better in the crystal, so it has the higher melting point."
    },
  ],
  // practice-bank:end
};
