import type { Topic } from "../../schema";
import { ar } from "../shared";

export const cxBond: Topic = {
  id: "c-x-bond",
  title: "Nature of the C–X bond",
  summary: "Halogens pull electrons, so carbon in a C–X bond carries a partial positive charge. That makes it a target for electron-rich reagents.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Hydroxide ions react readily with bromoethane, but hardly at all with ethane."],
      question: {
        kind: "mcq",
        id: "c-x-bond.why",
        question: "What makes bromoethane reactive?",
        options: [
          {
            text: "The polar C–Br bond leaves carbon slightly positive, so electron-rich OH⁻ attacks it",
            correct: true,
            feedback: "Yes. Bromine pulls electron density towards itself: Cᵟ⁺–Brᵟ⁻.",
          },
          { text: "Bromoethane is ionic", feedback: "It's covalent, but the bond is polar." },
          { text: "Ethane has no hydrogen atoms", feedback: "Ethane has six. Its C–H bonds are almost non-polar." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Halogens are more electronegative than carbon, so the C–X bond is **polarised**: carbon carries a partial positive charge and halogen a partial negative one.",
        "Going down the group from F to I, the halogen atom gets **bigger**, so the **C–X bond gets longer** and **weaker**: C–F 139 pm, C–Cl 178 pm, C–Br 193 pm, C–I 214 pm. Bond enthalpy falls from C–F to C–I.",
      ],
    },
    {
      type: "name-it",
      term: "Polarity of the C–X bond",
      statement:
        "In a haloalkane the C–X bond is polar ($\\ce{C^{\\delta+}-X^{\\delta-}}$) because the halogen is more electronegative than carbon. The carbon is therefore **electrophilic** and is attacked by **nucleophiles**. Bond length increases and bond enthalpy decreases from C–F to C–I, so C–I bonds break most easily: reactivity of R–X is R–I > R–Br > R–Cl > R–F.",
    },
    {
      type: "predict",
      messages: ["Dipole moments: CH₃F 1.847 D, CH₃Cl 1.860 D, CH₃Br 1.830 D, CH₃I 1.636 D."],
      question: {
        kind: "mcq",
        id: "c-x-bond.dipole",
        question: "Why is CH₃Cl's dipole moment slightly higher than CH₃F's, even though F is more electronegative?",
        options: [
          {
            text: "Dipole moment = charge × distance, and the much longer C–Cl bond outweighs the smaller charge separation",
            correct: true,
            feedback: "Yes. The C–F bond is so short that its dipole ends up a little smaller.",
          },
          { text: "Chlorine is more electronegative than fluorine", feedback: "Fluorine is the most electronegative element." },
          { text: "The dipole moments are measured wrongly", feedback: "They're real; bond length matters." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"The C–F bond is the most polar, so fluoroalkanes are the most reactive towards nucleophiles.\""],
      question: {
        kind: "mcq",
        id: "c-x-bond.reactivity",
        question: "What decides reactivity here?",
        options: [
          {
            text: "Bond strength: the C–F bond is the strongest and hardest to break, so fluoroalkanes are least reactive",
            correct: true,
            feedback: "Yes. Reactivity follows R–I > R–Br > R–Cl > R–F, the order of weakening C–X bonds.",
          },
          { text: "Polarity: fluoroalkanes are most reactive", feedback: "The bond must break; C–F is very strong." },
          { text: "Size of the alkyl group only", feedback: "The halogen matters a lot too." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange CH₃Cl, CH₃I, CH₃Br and CH₃F in order of (a) increasing C–X bond length and (b) increasing reactivity towards a nucleophile, and explain.",
      steps: [
        "(a) Halogen size increases F < Cl < Br < I, so bond length: CH₃F < CH₃Cl < CH₃Br < CH₃I.",
        "(b) Longer bonds are weaker and break more easily.",
        "So reactivity: CH₃F < CH₃Cl < CH₃Br < CH₃I.",
      ],
      answer: "Bond length and reactivity both increase F < Cl < Br < I.",
    },
    {
      type: "explain-it",
      id: "c-x-bond.explain",
      prompt: "Explain why the C–X bond is polar, and how the bond length and bond enthalpy of C–X change from fluorine to iodine.",
      modelAnswer:
        "Halogen atoms are more electronegative than carbon, so the shared electron pair in the C–X bond is pulled towards the halogen. The carbon gets a partial positive charge and the halogen a partial negative charge, making the bond polar and the carbon open to attack by nucleophiles. Down the group from fluorine to iodine the size of the halogen atom increases, so the C–X bond length increases (C–F 139 pm to C–I 214 pm) and the bond enthalpy decreases. As a result the C–I bond is the weakest and alkyl iodides are the most reactive.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "c-x-bond.exam-highest",
          question: "Which has the highest C–X bond enthalpy: CH₃F, CH₃Cl, CH₃Br or CH₃I?",
          modelAnswer: "CH₃F, because the C–F bond is the shortest.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "c-x-bond.exam-ar",
          question:
            "**Assertion (A):** Alkyl iodides are more reactive than alkyl chlorides towards nucleophilic substitution.\n**Reason (R):** The C–I bond is weaker than the C–Cl bond.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "c-x-bond.exam-electrophile",
          question: "Why is the carbon of a C–X bond attacked by nucleophiles?",
          modelAnswer: "The halogen is more electronegative than carbon, so it pulls the bonding electrons and leaves carbon with a partial positive charge.\nThis electron-deficient carbon attracts electron-rich nucleophiles.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "c-x-bond.exam-dipole",
          question: "Which has the highest dipole moment?",
          options: [
            { text: "CH₃Cl", correct: true, feedback: "1.860 D: the balance of charge and bond length peaks here." },
            { text: "CH₃F", feedback: "Slightly lower (1.847 D): the C–F bond is very short." },
            { text: "CH₃I", feedback: "Lowest (1.636 D)." },
            { text: "CCl₄", feedback: "Symmetrical: zero dipole moment." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "C–X is polar: Cᵟ⁺–Xᵟ⁻; carbon is electrophilic, attacked by nucleophiles.",
        "Bond length C–F 139 < C–Cl 178 < C–Br 193 < C–I 214 pm; bond enthalpy decreases F → I.",
        "Reactivity R–I > R–Br > R–Cl > R–F.",
        "Dipole moments: CH₃Cl 1.860 > CH₃F 1.847 > CH₃Br 1.830 > CH₃I 1.636 D.",
      ],
      mistakes: ["Most polar does not mean most reactive: bond strength decides."],
      examTips: ["Explain reactivity order with bond length and bond enthalpy."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "c-x-bond.p-ar-reactivity",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Alkyl iodides are more reactive than alkyl chlorides in nucleophilic substitution.\n**Reason (R):** The C–I bond is stronger than the C–Cl bond.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: C–I is weaker."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because C–I is weaker; R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "c-x-bond.p-polarity",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain the nature of the C–X bond in haloalkanes, and how bond length and bond enthalpy change from C–F to C–I.",
      "modelAnswer": "Halogens are more electronegative than carbon, so the C–X bond is polar, with carbon slightly positive and halogen slightly negative.\nDown the group from F to I, the halogen atom gets larger, so the C–X bond length increases (139 pm to 214 pm).\nAs a result the bond enthalpy decreases from C–F to C–I, and the C–I bond breaks most easily."
    },
    {
      "id": "c-x-bond.p-case-bonds",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Data: C–F 139 pm, C–Cl 178 pm, C–Br 193 pm, C–I 214 pm. Dipole moments: CH₃F 1.847 D, CH₃Cl 1.860 D, CH₃Br 1.830 D, CH₃I 1.636 D.",
      "parts": [
        {
          "kind": "mcq",
          "id": "c-x-bond.p-case-bonds-1",
          "question": "Bond length increases from C–F to C–I because",
          "options": [
            {
              "text": "the size of the halogen atom increases",
              "correct": true,
              "feedback": "Larger atoms, longer bonds."
            },
            {
              "text": "carbon gets bigger",
              "feedback": "Carbon is the same."
            },
            {
              "text": "bonds get stronger",
              "feedback": "They get weaker."
            },
            {
              "text": "electronegativity increases",
              "feedback": "It decreases down the group."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "c-x-bond.p-case-bonds-2",
          "question": "The most reactive towards nucleophiles is",
          "options": [
            {
              "text": "CH₃F",
              "feedback": "Strongest bond, least reactive."
            },
            {
              "text": "CH₃I",
              "correct": true,
              "feedback": "Weakest C–X bond."
            },
            {
              "text": "CH₃Br",
              "feedback": "C–I is weaker still."
            },
            {
              "text": "CH₃Cl",
              "feedback": "Bond stronger than C–I."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "c-x-bond.p-case-bonds-3",
          "question": "CH₃Cl has a larger dipole moment than CH₃F because",
          "options": [
            {
              "text": "CH₃F is non-polar",
              "feedback": "It's polar."
            },
            {
              "text": "its longer bond outweighs its smaller charge separation",
              "correct": true,
              "feedback": "μ = q × d."
            },
            {
              "text": "Cl is more electronegative than F",
              "feedback": "F is more electronegative."
            },
            {
              "text": "Cl has fewer electrons",
              "feedback": "It has more."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "c-x-bond.p-case-bonds-4",
          "question": "In C–X, the carbon atom is",
          "options": [
            {
              "text": "neutral",
              "feedback": "It's δ⁺."
            },
            {
              "text": "nucleophilic",
              "feedback": "It's electron-poor."
            },
            {
              "text": "negatively charged",
              "feedback": "Halogen is partly negative."
            },
            {
              "text": "electrophilic (partly positive)",
              "correct": true,
              "feedback": "Attacked by nucleophiles."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
