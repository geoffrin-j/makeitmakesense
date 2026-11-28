import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbonylPhysical: Topic = {
  id: "carbonyl-physical",
  title: "Physical properties of aldehydes and ketones",
  summary: "Aldehydes and ketones boil higher than hydrocarbons and ethers but lower than alcohols. Their C=O dipoles attract each other, but they can't hydrogen bond among themselves.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Butane (M = 58) boils at 273 K, propanal (M = 58) at 322 K, and propan-1-ol (M = 60) at 370 K."],
      question: {
        kind: "mcq",
        id: "carbonyl-physical.bp",
        question: "Why does propanal sit in the middle?",
        options: [
          {
            text: "Its polar C=O gives dipole–dipole attractions (stronger than in butane) but no hydrogen bonds (unlike propanol)",
            correct: true,
            feedback: "Yes. Dipole–dipole forces are weaker than hydrogen bonds but stronger than van der Waals alone.",
          },
          { text: "Propanal is the heaviest", feedback: "The masses are almost equal." },
          { text: "Propanal hydrogen bonds strongly with itself", feedback: "It has no O–H, so it can't." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Methanal** is a gas at room temperature; **ethanal** is a volatile liquid; other aldehydes and ketones are liquids or solids.",
        "Boiling points are **higher than hydrocarbons and ethers** of similar mass, because of **dipole–dipole interactions** between C=O groups, and **lower than alcohols**, which hydrogen bond with one another.",
        "Lower aldehydes have sharp, pungent smells; as molecules get bigger, the smell becomes milder and more fragrant. Many natural aldehydes and ketones are used in perfumes and flavourings.",
      ],
    },
    {
      type: "name-it",
      term: "Solubility",
      statement:
        "**Methanal, ethanal and propanone mix with water in all proportions**, because they form **hydrogen bonds with water** (water's H to the carbonyl O). Solubility falls rapidly as the alkyl chain grows. All aldehydes and ketones dissolve well in organic solvents such as benzene, ether, methanol and chloroform.",
    },
    {
      type: "predict",
      messages: ["Compare the solubility in water of propanone and hexan-2-one."],
      question: {
        kind: "mcq",
        id: "carbonyl-physical.sol",
        question: "Which is less soluble?",
        options: [
          { text: "Hexan-2-one: its larger hydrocarbon part is hydrophobic", correct: true, feedback: "Yes. One C=O can't hold a long chain in water." },
          { text: "Propanone", feedback: "Propanone mixes with water completely." },
          { text: "Equal", feedback: "Chain length matters." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student argues: \"Propanone mixes with water, so it must hydrogen bond with other propanone molecules too.\""],
      question: {
        kind: "mcq",
        id: "carbonyl-physical.hb",
        question: "What's wrong?",
        options: [
          {
            text: "Propanone has no O–H; it can only accept hydrogen bonds from water, not form them with itself",
            correct: true,
            feedback: "Yes. That's why it boils far lower than propan-2-ol.",
          },
          { text: "Nothing", feedback: "Propanone molecules can't hydrogen bond with each other." },
          { text: "Propanone doesn't mix with water", feedback: "It does, in all proportions." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of boiling point: CH₃CH₂CH₂CHO, CH₃CH₂CH₂CH₂OH, CH₃CH₂OCH₂CH₃, CH₃CH₂CH₂CH₂CH₃ (all M ≈ 72–74).",
      steps: [
        "Pentane: only van der Waals forces: lowest (309 K).",
        "Ethoxyethane: weakly polar: about 308 K, similar to pentane.",
        "Butanal: stronger dipole–dipole (C=O): 348 K.",
        "Butan-1-ol: hydrogen bonding: highest (391 K).",
      ],
      answer: "Ethoxyethane ≈ pentane < butanal < butan-1-ol.",
    },
    {
      type: "explain-it",
      id: "carbonyl-physical.explain",
      prompt: "Explain why aldehydes and ketones have higher boiling points than hydrocarbons and ethers of comparable mass but lower boiling points than alcohols, and why the lower members are soluble in water.",
      modelAnswer:
        "The carbonyl group is polar, so molecules of aldehydes and ketones attract one another by dipole–dipole interactions, which are stronger than the weak van der Waals forces in hydrocarbons and ethers; so their boiling points are higher. However, they have no hydrogen attached to oxygen, so they cannot form hydrogen bonds with one another, and their boiling points are lower than those of alcohols of similar mass, which are hydrogen bonded. The lower members such as methanal, ethanal and propanone are soluble in water because the carbonyl oxygen accepts hydrogen bonds from water molecules; as the alkyl chain grows, solubility falls.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbonyl-physical.exam-gas",
          question: "Which aldehyde is a gas at room temperature?",
          modelAnswer: "Methanal (formaldehyde).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbonyl-physical.exam-ar",
          question:
            "**Assertion (A):** Propanal has a lower boiling point than propan-1-ol.\n**Reason (R):** Propanal molecules cannot form hydrogen bonds with one another.",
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
          id: "carbonyl-physical.exam-sol",
          question: "Why is propanone miscible with water while pentan-3-one is only slightly soluble?",
          modelAnswer: "Propanone's carbonyl oxygen forms hydrogen bonds with water, and its small hydrocarbon part doesn't prevent mixing.\nPentan-3-one has a larger hydrophobic hydrocarbon part, which outweighs the effect of its C=O group.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbonyl-physical.exam-order",
          question: "Which has the highest boiling point?",
          options: [
            { text: "Propan-1-ol", correct: true, feedback: "Hydrogen bonding." },
            { text: "Propanal", feedback: "Dipole–dipole only." },
            { text: "Propanone", feedback: "Dipole–dipole only." },
            { text: "Butane", feedback: "Van der Waals only." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Methanal gas; ethanal volatile liquid; others liquids or solids.",
        "bp: hydrocarbons, ethers < aldehydes, ketones (dipole–dipole) < alcohols (H-bonds).",
        "Methanal, ethanal, propanone miscible with water (H-bonds with water); solubility falls with chain length.",
        "Soluble in organic solvents; lower aldehydes pungent, larger ones fragrant.",
      ],
      mistakes: ["Carbonyl compounds don't H-bond with each other."],
      examTips: ["Compare by naming the strongest intermolecular force present."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbonyl-physical.p-ar-propanone-water",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Propanone is miscible with water.\n**Reason (R):** Propanone is used as a solvent for nail polish.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it mixes with water because its C=O accepts hydrogen bonds from water."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R is a use, not a reason."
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
      "id": "carbonyl-physical.p-bp-order",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Arrange in increasing order of boiling point: propanal, propan-1-ol, butane, methoxyethane. Explain.",
      "modelAnswer": "Butane < methoxyethane < propanal < propan-1-ol.\nButane has only van der Waals forces, the ether is weakly polar, propanal has stronger C=O dipole–dipole forces, and propanol forms hydrogen bonds."
    },
    {
      "id": "carbonyl-physical.p-ar-solubility",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Methanal is highly soluble in water.\n**Reason (R):** Methanal is a gas at room temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: methanal dissolves because it hydrogen bonds with water."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R isn't the reason."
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
  ],
  // practice-bank:end
};
