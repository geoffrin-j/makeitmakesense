import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ohStructures: Topic = {
  id: "oh-structures",
  title: "Structures of the functional groups",
  summary: "The oxygen in alcohols, phenols and ethers is sp³ with two lone pairs, so the molecules are bent. But the C–O bond in phenol is shorter, and the angle in ethers is wider.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["The C–O bond is 142 pm in methanol but only 136 pm in phenol."],
      question: {
        kind: "mcq",
        id: "oh-structures.shorter",
        question: "Why is it shorter in phenol?",
        options: [
          {
            text: "The oxygen lone pair is partly delocalised into the ring, giving the C–O bond some double-bond character; and the carbon is sp²",
            correct: true,
            feedback: "Yes. Both effects shorten the bond.",
          },
          { text: "Phenol is a smaller molecule", feedback: "It's larger; the bond itself is shorter." },
          { text: "Phenol's oxygen has no lone pairs", feedback: "It has two; one is partly delocalised." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In alcohols, the oxygen is **sp³** hybridised, with two bonds and two lone pairs, so the molecule is bent. In methanol, the C–O–H bond angle is **108.9°**, slightly less than the tetrahedral 109.5°, because the two lone pairs repel the bonding pairs more strongly.",
        "In phenols, the –OH is attached to an **sp²** carbon of the ring. Partial delocalisation of an oxygen lone pair into the ring (resonance) gives the C–O bond partial double-bond character.",
      ],
    },
    {
      type: "name-it",
      term: "Bond angles and lengths",
      statement:
        "**Methanol**: C–O–H angle 108.9°, C–O 142 pm. **Phenol**: C–O 136 pm (sp² carbon and partial double-bond character from resonance). **Methoxymethane**: C–O–C angle **111.7°**, larger than tetrahedral, because of repulsion between the two bulky methyl groups; the C–O bond length (141 pm) is similar to that in alcohols.",
    },
    {
      type: "predict",
      messages: ["In dimethyl ether the oxygen is still sp³ with two lone pairs, which normally squeeze the angle below 109.5°."],
      question: {
        kind: "mcq",
        id: "oh-structures.ether-angle",
        question: "Why is the C–O–C angle 111.7° instead?",
        options: [
          { text: "The two bulky methyl groups repel each other, opening the angle", correct: true, feedback: "Yes. Steric repulsion outweighs the lone-pair squeeze." },
          { text: "Oxygen becomes sp² in ethers", feedback: "It stays sp³." },
          { text: "Ethers have no lone pairs", feedback: "Oxygen keeps two lone pairs." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Since all three have sp³ oxygen, alcohols, phenols and ethers must have identical C–O bonds.\""],
      question: {
        kind: "mcq",
        id: "oh-structures.same",
        question: "Which part is wrong?",
        options: [
          {
            text: "In phenol the carbon is sp² and resonance shortens C–O (136 pm against 142 pm)",
            correct: true,
            feedback: "Yes. The carbon end of the bond matters too.",
          },
          { text: "Ethers have sp² oxygen", feedback: "Ether oxygen is sp³." },
          { text: "Alcohols have no C–O bond", feedback: "They do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in order of increasing C–O–X bond angle: methanol (C–O–H), water (H–O–H, 104.5°), methoxymethane (C–O–C). Explain.",
      steps: [
        "Water: 104.5°: two lone pairs push the small H atoms together.",
        "Methanol: 108.9°: one methyl group is bulkier than H, so the angle opens a little.",
        "Methoxymethane: 111.7°: two bulky methyl groups repel each other strongly.",
      ],
      answer: "Water (104.5°) < methanol (108.9°) < methoxymethane (111.7°).",
    },
    {
      type: "explain-it",
      id: "oh-structures.explain",
      prompt: "Compare the structures of methanol, phenol and methoxymethane with respect to bond angle and C–O bond length.",
      modelAnswer:
        "In all three the oxygen is sp³-hybridised with two lone pairs, so the molecules are bent. In methanol the C–O–H angle is 108.9°, a little less than tetrahedral because the lone pairs repel the bonding pairs, and the C–O bond is 142 pm. In phenol the C–O bond is shorter, 136 pm, because the carbon is sp² hybridised and a lone pair on oxygen is partly delocalised into the ring, giving the bond partial double-bond character. In methoxymethane the C–O–C angle is larger than tetrahedral, 111.7°, because of repulsion between the two bulky methyl groups, while the C–O bond length (141 pm) is about the same as in alcohols.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "oh-structures.exam-angle",
          question: "What is the C–O–C bond angle in methoxymethane?",
          modelAnswer: "111.7°.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "oh-structures.exam-ar",
          question:
            "**Assertion (A):** The C–O bond in phenol is shorter than in methanol.\n**Reason (R):** In phenol, the oxygen lone pair is partly delocalised into the benzene ring.",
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
          id: "oh-structures.exam-methanol",
          question: "Why is the C–O–H bond angle in methanol (108.9°) slightly less than the tetrahedral angle?",
          modelAnswer: "The oxygen is sp³ hybridised with two lone pairs.\nLone pair–bond pair repulsion is greater than bond pair–bond pair repulsion, so the C–O–H angle is squeezed slightly below 109.5°.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "oh-structures.exam-hyb",
          question: "The hybridisation of oxygen in methoxymethane is",
          options: [
            { text: "sp³", correct: true, feedback: "Two bonds and two lone pairs." },
            { text: "sp²", feedback: "It has four electron domains." },
            { text: "sp", feedback: "No." },
            { text: "dsp²", feedback: "Oxygen uses no d orbitals." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Oxygen is sp³ with two lone pairs in alcohols, phenols and ethers.",
        "Methanol: C–O–H 108.9°, C–O 142 pm.",
        "Phenol: C–O 136 pm (sp² carbon + resonance).",
        "Methoxymethane: C–O–C 111.7° (bulky groups repel); C–O 141 pm.",
      ],
      mistakes: ["Ether angle is greater, not smaller, than tetrahedral."],
      examTips: ["Explain angles with lone-pair repulsion and steric repulsion."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "oh-structures.p-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The C–O–C bond angle in methoxymethane is",
      "options": [
        {
          "text": "120°",
          "feedback": "Oxygen is sp³."
        },
        {
          "text": "108.9°",
          "feedback": "That's methanol's C–O–H."
        },
        {
          "text": "104.5°",
          "feedback": "That's water's H–O–H."
        },
        {
          "text": "111.7°",
          "correct": true,
          "feedback": "Bulky methyl groups repel."
        }
      ]
    },
    {
      "id": "oh-structures.p-phenol-co",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the C–O bond length in phenol (136 pm) shorter than in methanol (142 pm)?",
      "modelAnswer": "In phenol the carbon bonded to oxygen is sp² hybridised, which holds the bonding electrons more closely.\nAlso, a lone pair on oxygen is partly delocalised into the ring, giving the C–O bond partial double-bond character."
    },
    {
      "id": "oh-structures.p-ar-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The C–O–C bond angle in ethers is larger than the tetrahedral angle.\n**Reason (R):** The oxygen in ethers is sp² hybridised.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: oxygen is sp³; the angle opens because of bulky groups."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (111.7°); R is false."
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
