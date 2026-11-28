import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alcPhenolPhysical: Topic = {
  id: "alc-phenol-physical",
  title: "Physical properties",
  summary: "Ethanol boils at 351 K but propane, of similar mass, boils far below freezing. Hydrogen bonding explains why alcohols boil high and mix with water.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Ethanol (M = 46) boils at 351 K. Methoxymethane (M = 46) boils at 248 K. Propane (M = 44) boils at 231 K."],
      question: {
        kind: "mcq",
        id: "alc-phenol-physical.bp",
        question: "Why does ethanol boil so much higher?",
        options: [
          {
            text: "Ethanol molecules are linked by intermolecular hydrogen bonds through their –OH groups",
            correct: true,
            feedback: "Yes. The ether and alkane have no O–H, so no hydrogen bonds between their molecules.",
          },
          { text: "Ethanol is much heavier", feedback: "All three have almost the same molar mass." },
          { text: "Ethanol is ionic", feedback: "It's covalent; hydrogen bonding is the key." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The –OH group of alcohols and phenols makes **intermolecular hydrogen bonds**, so their boiling points are much higher than those of ethers, hydrocarbons, haloalkanes and haloarenes of similar mass.",
        "Boiling point **rises** with the number of carbon atoms (stronger van der Waals forces) and **falls** with branching (smaller surface area). Butan-1-ol boils higher than 2-methylpropan-2-ol.",
      ],
    },
    {
      type: "name-it",
      term: "Solubility in water",
      statement:
        "Alcohols and phenols **dissolve in water** because they form **hydrogen bonds with water** molecules. Solubility **decreases** as the hydrocarbon part (alkyl or aryl group) gets larger, since this part is hydrophobic: lower alcohols (methanol, ethanol, propanol) mix with water in all proportions; heavier alcohols are much less soluble.",
    },
    {
      type: "predict",
      messages: ["Compare the solubility in water of butan-1-ol and pentan-1-ol."],
      question: {
        kind: "mcq",
        id: "alc-phenol-physical.solubility",
        question: "Which is less soluble?",
        options: [
          { text: "Pentan-1-ol: its larger hydrocarbon part is hydrophobic", correct: true, feedback: "Yes. One –OH can't keep a longer chain in water." },
          { text: "Butan-1-ol", feedback: "The shorter chain is more soluble." },
          { text: "Equal", feedback: "Chain length matters." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Ethers can't form hydrogen bonds at all, so they are insoluble in water.\""],
      question: {
        kind: "mcq",
        id: "alc-phenol-physical.ether",
        question: "What's wrong?",
        options: [
          {
            text: "Ethers can't hydrogen bond with each other, but their oxygen can accept hydrogen bonds from water, so lower ethers dissolve to some extent",
            correct: true,
            feedback: "Yes. Methoxymethane and ethoxyethane dissolve somewhat in water, like alcohols of similar size.",
          },
          { text: "Nothing: ethers are insoluble", feedback: "Lower ethers dissolve partly." },
          { text: "Ethers hydrogen bond with each other strongly", feedback: "They have no O–H, so they can't." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of boiling point, with reasons: ethanol, propane, methoxymethane, propan-1-ol.",
      steps: [
        "Propane (231 K): only weak van der Waals forces.",
        "Methoxymethane (248 K): polar, but no hydrogen bonds between its molecules.",
        "Ethanol (351 K) and propan-1-ol (370 K): hydrogen bonded; propan-1-ol is larger, with stronger van der Waals forces too.",
      ],
      answer: "Propane < methoxymethane < ethanol < propan-1-ol.",
    },
    {
      type: "explain-it",
      id: "alc-phenol-physical.explain",
      prompt: "Explain why alcohols have higher boiling points than ethers and hydrocarbons of comparable molar mass, and why the lower alcohols are soluble in water.",
      modelAnswer:
        "Alcohols contain an –OH group, so their molecules are held together by intermolecular hydrogen bonds as well as van der Waals forces. Extra energy is needed to break these hydrogen bonds, so alcohols boil at much higher temperatures than ethers and hydrocarbons of similar molar mass, which have no O–H groups. The lower alcohols are soluble in water because their –OH group forms hydrogen bonds with water molecules. As the hydrocarbon part becomes larger, it is hydrophobic and outweighs the effect of the –OH group, so the solubility decreases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alc-phenol-physical.exam-branch",
          question: "Which has the higher boiling point: butan-1-ol or 2-methylpropan-2-ol?",
          modelAnswer: "Butan-1-ol: branching reduces surface area and van der Waals forces.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alc-phenol-physical.exam-ar",
          question:
            "**Assertion (A):** Ethanol is miscible with water in all proportions.\n**Reason (R):** Ethanol forms hydrogen bonds with water molecules.",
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
          id: "alc-phenol-physical.exam-trend",
          question: "How does the solubility of alcohols in water change as the size of the alkyl group increases? Explain.",
          modelAnswer: "Solubility decreases as the alkyl group gets larger.\nThe –OH group forms hydrogen bonds with water, but the larger hydrocarbon part is hydrophobic and cannot interact with water.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alc-phenol-physical.exam-highest",
          question: "Which has the highest boiling point?",
          options: [
            { text: "Ethane-1,2-diol", correct: true, feedback: "Two –OH groups: more hydrogen bonds per molecule." },
            { text: "Ethanol", feedback: "One –OH group." },
            { text: "Methoxymethane", feedback: "No hydrogen bonding between molecules." },
            { text: "Ethane", feedback: "Only van der Waals forces." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Alcohols and phenols: intermolecular H-bonds → higher boiling points than ethers, alkanes, haloalkanes of similar mass.",
        "Boiling point rises with chain length, falls with branching.",
        "Soluble in water through H-bonds with water; solubility falls as the alkyl/aryl part grows.",
        "Ethanol 351 K, methoxymethane 248 K, propane 231 K.",
      ],
      mistakes: ["Ethers don't H-bond with each other but can accept H-bonds from water."],
      examTips: ["Name the force: hydrogen bonding, then mention van der Waals and branching."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alc-phenol-physical.p-ar-bp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ethanol has a much higher boiling point than methoxymethane.\n**Reason (R):** Ethanol and methoxymethane have the same molar mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: ethanol boils higher because of hydrogen bonding."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true (both 46 g mol⁻¹), but equal masses can't explain a difference."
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
      "id": "alc-phenol-physical.p-solubility",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Why are lower alcohols soluble in water? How does solubility change with molecular size?",
      "modelAnswer": "The –OH group of an alcohol forms hydrogen bonds with water molecules, so lower alcohols dissolve readily.\nAs the alkyl group gets larger, the hydrophobic hydrocarbon part grows.\nSo solubility in water decreases with increasing molecular size."
    },
    {
      "id": "alc-phenol-physical.p-bp-order",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Arrange in increasing order of boiling point: ethanol, propane, methoxymethane. Explain.",
      "modelAnswer": "Propane < methoxymethane < ethanol.\nPropane has only weak van der Waals forces, methoxymethane adds dipole–dipole attractions, and ethanol forms intermolecular hydrogen bonds."
    },
    {
      "id": "alc-phenol-physical.p-ar-ether-sol",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Ethers are completely insoluble in water.\n**Reason (R):** Ether molecules cannot form hydrogen bonds with each other.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: lower ethers dissolve partly."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (the oxygen accepts H-bonds from water), though R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "alc-phenol-physical.p-isomers",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Butan-1-ol (bp 390 K) and ethoxyethane (bp 308 K) are isomers with similar solubility in water. Explain both the large difference in boiling point and the similar solubility.",
      "modelAnswer": "Butan-1-ol molecules are held together by intermolecular hydrogen bonds, which ethoxyethane molecules cannot form with each other, so butan-1-ol boils much higher.\nIn water, however, both can form hydrogen bonds with water molecules: the alcohol through its –OH and the ether through its oxygen lone pairs.\nSo their solubilities in water are similar, about 7–8 g per 100 g."
    },
  ],
  // practice-bank:end
};
