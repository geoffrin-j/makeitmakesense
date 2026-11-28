import type { Topic } from "../../schema";
import { ar } from "../shared";

export const resonance: Topic = {
  id: "resonance",
  title: "Resonance",
  summary: "Ozone can be drawn two ways, and neither drawing is right. The real molecule is a blend.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Draw ozone, $\\ce{O3}$, and you get one O–O single bond and one O=O double bond. You could put the double bond on either side.",
        "A normal O–O single bond is 148 pm long. A normal O=O double bond is 121 pm.",
      ],
      question: {
        kind: "mcq",
        id: "resonance.ozone-lengths",
        question: "When chemists measure ozone, what do they find for its two O–O bonds?",
        options: [
          { text: "One is 148 pm, the other 121 pm", feedback: "That's what either drawing predicts. The measurement says otherwise." },
          {
            text: "Both are 128 pm",
            correct: true,
            feedback: "Yes. Both bonds are identical, somewhere between a single and a double bond.",
          },
          { text: "Both are 148 pm", feedback: "They're shorter than single bonds: both are 128 pm." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So neither Lewis structure on its own describes ozone. The real molecule is something in between.",
        "Chemists write all the reasonable structures with a double-headed arrow ↔ between them. Together they describe the molecule.",
      ],
    },
    {
      type: "name-it",
      term: "Resonance",
      statement:
        "When a single Lewis structure cannot describe a molecule accurately, several structures with the same arrangement of atoms (**canonical forms**) are written. The actual molecule is the **resonance hybrid** of these forms, and is more stable than any one of them.",
    },
    {
      type: "trap",
      messages: ["Here's a very common misunderstanding."],
      question: {
        kind: "mcq",
        id: "resonance.flip",
        question: "Does ozone flip rapidly back and forth between its two structures?",
        options: [
          {
            text: "Yes, so on average the bonds look equal",
            feedback:
              "This is the classic mistake. The canonical forms have no real existence; the molecule is always the hybrid. Think of a mule: it's a cross of a horse and a donkey, not something that switches between the two.",
          },
          {
            text: "No, it is the hybrid all the time",
            correct: true,
            feedback: "Yes. The canonical forms are only our way of drawing it.",
          },
        ],
      },
    },
    {
      type: "predict",
      messages: ["The carbonate ion, $\\ce{CO3^2-}$, has one C=O and two C–O⁻ bonds in any single drawing."],
      question: {
        kind: "mcq",
        id: "resonance.carbonate",
        question: "How many equivalent canonical forms can you draw?",
        options: [
          { text: "1", feedback: "The double bond could be to any of the three oxygens." },
          { text: "2", feedback: "There are three oxygens, so the double bond can sit in three places." },
          { text: "3", correct: true, feedback: "Yes. So in the real ion all three C–O bonds are identical." },
        ],
      },
      after: [
        "In $\\ce{CO2}$, too, the C–O bond length (115 pm) is between a normal C=O (121 pm) and C≡O (110 pm), because $\\ce{CO2}$ is a resonance hybrid.",
      ],
    },
    {
      type: "chat",
      messages: [
        "The hybrid is lower in energy than any single canonical form. The difference is called the **resonance energy**: resonance stabilises the molecule.",
      ],
    },
    {
      type: "worked",
      problem: "Find the C–O bond order in the carbonate ion and the C–C bond order in benzene, and explain what they mean for bond lengths.",
      steps: [
        "Carbonate: three canonical forms, each with one C=O and two C–O. Total bonds between C and the O atoms = 2 + 1 + 1 = 4, shared over 3 bonds: 4/3 ≈ 1.33.",
        "Benzene: two Kekulé forms, each C–C alternately single and double. Each bond is single in one form and double in the other: (1 + 2)/2 = 1.5.",
        "A bond order between 1 and 2 means a length between single and double. Benzene's C–C bonds are all 139 pm, between C–C (154 pm) and C=C (134 pm).",
      ],
      answer: "Carbonate C–O ≈ 1.33; benzene C–C = 1.5. All bonds of each type are identical, with in-between lengths.",
    },
    {
      type: "explain-it",
      id: "resonance.explain-carbonate",
      prompt: "Explain why all three C–O bonds in the carbonate ion have the same length.",
      modelAnswer:
        "The carbonate ion can be drawn as three equivalent Lewis structures, with the C=O double bond to a different oxygen each time. None of them alone is correct; the real ion is a resonance hybrid of all three. In the hybrid, the double-bond character is shared equally among the three C–O bonds, so they are identical, with length between that of a C–O single and C=O double bond.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "resonance.exam-hybrid",
          question: "What is meant by a resonance hybrid?",
          modelAnswer:
            "The actual structure of a molecule or ion that is a blend of all its canonical (resonance) forms. It is more stable than any of the canonical forms.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "resonance.exam-ar-ozone",
          question:
            "**Assertion (A):** Both O–O bonds in ozone have the same length.\n**Reason (R):** Ozone is a resonance hybrid of two canonical forms.",
          options: ar(0, [
            "Correct. Resonance makes the two bonds identical.",
            "R explains A directly.",
            "R is true: ozone has two equivalent canonical forms.",
            "A is true: both are 128 pm.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resonance.exam-co2",
          question: "The C–O bond length in $\\ce{CO2}$ is 115 pm. Explain why it lies between the C=O (121 pm) and C≡O (110 pm) bond lengths.",
          modelAnswer:
            "$\\ce{CO2}$ cannot be represented by one Lewis structure; it is a resonance hybrid of three canonical forms (O=C=O, ⁻O–C≡O⁺, ⁺O≡C–O⁻). Each C–O bond has partial triple-bond character, so its length (115 pm) is intermediate between a double and a triple bond.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "resonance.exam-false",
          question: "Which statement about resonance is **false**?",
          options: [
            { text: "Canonical forms have no real existence.", feedback: "True. They're only drawings." },
            {
              text: "The molecule oscillates between its canonical forms.",
              correct: true,
              feedback: "Yes, this is false. The molecule is the hybrid at all times.",
            },
            { text: "Resonance stabilises the molecule.", feedback: "True. The hybrid is lower in energy than any canonical form." },
            { text: "Canonical forms have the same positions of atoms.", feedback: "True. Only the electrons are arranged differently." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Resonance",
          meaning: "When a molecule cannot be represented by one Lewis structure, it is described by several structures with the same skeleton; the actual molecule is their hybrid.",
        },
        { term: "Canonical (resonance) forms", meaning: "The individual Lewis structures that contribute to the hybrid. They have no real existence." },
        { term: "Resonance energy", meaning: "The difference in energy between the most stable canonical form and the actual (hybrid) molecule." },
      ],
      points: [
        "$\\ce{O3}$: both O–O bonds 128 pm (single 148 pm, double 121 pm).",
        "$\\ce{CO3^2-}$: 3 canonical forms; all C–O bonds equal.",
        "$\\ce{CO2}$: C–O 115 pm, between C=O (121) and C≡O (110).",
        "Canonical forms differ only in the positions of electrons, never atoms.",
        "The hybrid is more stable than any canonical form.",
      ],
      mistakes: [
        "Don't use ⇌ between resonance structures; use ↔.",
        "Don't say the molecule flips between structures.",
      ],
      examTips: [
        "Use the double-headed arrow ↔ between canonical forms (not ⇌, which means equilibrium).",
        "Never say the molecule 'switches' between forms.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resonance.p-ar-arrangement",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Resonance structures of a molecule differ in the arrangement of their atoms.\n**Reason (R):** The actual molecule is a hybrid of its resonance structures.",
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
          "feedback": "A is false: only electrons are arranged differently; the atoms stay in place."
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
      "id": "resonance.p-case-nitrate",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The nitrate ion, $\\ce{NO3-}$, can be drawn as three resonance structures, each with one N=O double bond and two N–O single bonds. The real ion is a hybrid of these.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resonance.p-case-nitrate-1",
          "question": "The number of resonance structures for $\\ce{NO3-}$ is",
          "options": [
            {
              "text": "2",
              "feedback": "There are three equivalent oxygens."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "The double bond can be to any of the three oxygens."
            },
            {
              "text": "4",
              "feedback": "Three oxygens, three structures."
            },
            {
              "text": "1",
              "feedback": "It has resonance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-case-nitrate-2",
          "question": "The N–O bond order in the nitrate ion is",
          "options": [
            {
              "text": "1.5",
              "feedback": "That's for two equivalent positions."
            },
            {
              "text": "2",
              "feedback": "The double bond is shared."
            },
            {
              "text": "$1\\tfrac13$",
              "correct": true,
              "feedback": "4 bonds shared over 3 positions."
            },
            {
              "text": "1",
              "feedback": "Resonance gives more than 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-case-nitrate-3",
          "question": "In the nitrate ion, the three N–O bonds are",
          "options": [
            {
              "text": "of single-bond length",
              "feedback": "They're between single and double."
            },
            {
              "text": "one short and two long",
              "feedback": "That's just one structure."
            },
            {
              "text": "all the same length",
              "correct": true,
              "feedback": "Resonance makes them equivalent."
            },
            {
              "text": "all different lengths",
              "feedback": "They're equal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-case-nitrate-4",
          "question": "In each resonance structure, the formal charge on nitrogen is",
          "options": [
            {
              "text": "+2",
              "feedback": "It's +1."
            },
            {
              "text": "−1",
              "feedback": "Check: 5 − 0 − 8/2 = +1."
            },
            {
              "text": "0",
              "feedback": "N has four bonds and no lone pairs."
            },
            {
              "text": "+1",
              "correct": true,
              "feedback": "5 − 0 − 4."
            }
          ]
        }
      ]
    },
    {
      "id": "resonance.p-benzene",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "All six C–C bonds in benzene are 139 pm long, between the C–C single bond (154 pm) and C=C double bond (134 pm). Explain.",
      "modelAnswer": "Benzene can be drawn as two Kekulé structures with alternating single and double bonds; the real molecule is a resonance hybrid of the two.\nThe π electrons are spread evenly over the ring, so every C–C bond has a bond order of 1.5 and an equal length between single and double."
    },
  ],
  // practice-bank:end
};
