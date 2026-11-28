import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lewisStructures: Topic = {
  id: "lewis-structures",
  title: "Lewis structures and formal charge",
  summary: "A step-by-step way to draw any molecule, and a quick check for which drawing is best.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Carbonate ions, $\\ce{CO3^2-}$, are in limestone, chalk and the marble of the Taj Mahal.",
        "To draw its Lewis structure, you first need to know how many electrons you're placing.",
      ],
      question: {
        kind: "mcq",
        id: "lewis-structures.count",
        question: "How many valence electrons does $\\ce{CO3^2-}$ have in total?",
        options: [
          { text: "22", feedback: "C has 4 and each O has 6, giving 22. But the ion carries a 2− charge: two extra electrons." },
          { text: "24", correct: true, feedback: "Yes. $4 + 3 \\times 6 = 22$, plus 2 for the 2− charge." },
          { text: "20", feedback: "A negative charge means extra electrons, so add 2, don't subtract." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Here's the recipe. (1) Add up valence electrons: add one per negative charge, subtract one per positive charge.",
        "(2) Put the least electronegative atom in the centre (never H). Join each outer atom with a single bond.",
        "(3) Complete the octets of the outer atoms with lone pairs. (4) If the central atom is still short, turn lone pairs into double or triple bonds.",
      ],
    },
    {
      type: "predict",
      messages: [
        "Carbon monoxide, CO, has $4 + 6 = 10$ valence electrons. A single bond uses 2, and each atom still needs to reach 8.",
      ],
      question: {
        kind: "mcq",
        id: "lewis-structures.co",
        question: "What bond do carbon and oxygen end up sharing?",
        options: [
          { text: "Single", feedback: "With a single bond and 10 electrons, both atoms can't reach 8. Share more pairs." },
          { text: "Double", feedback: "A double bond leaves carbon with only 6. Try one more shared pair." },
          {
            text: "Triple",
            correct: true,
            feedback: "Yes. $\\ce{C#O}$ with one lone pair on each atom: 6 shared + 2 non-bonding = 8 for each.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sometimes you can draw more than one structure. Which is better? A bookkeeping trick helps: give each atom a **formal charge**.",
        "Pretend every bond is split evenly, and count how many electrons each atom \"owns\". Compare with its usual valence electrons.",
      ],
    },
    {
      type: "name-it",
      term: "Formal charge",
      statement:
        "The formal charge on an atom in a Lewis structure is the difference between its valence electrons in the free atom and the electrons assigned to it in the structure (all its non-bonding electrons plus half its bonding electrons).",
      formula: "\\text{F.C.} = V - L - \\tfrac{1}{2}S",
    },
    {
      type: "trap",
      messages: [
        "Ozone, $\\ce{O3}$: the central O has one double bond, one single bond and one lone pair. So $V = 6$, $L = 2$, $S = 6$.",
      ],
      question: {
        kind: "mcq",
        id: "lewis-structures.ozone",
        question: "What is the formal charge on the central oxygen?",
        options: [
          { text: "0", feedback: "Every O in the molecule is neutral overall, but the central one isn't zero. Use $6 - 2 - \\tfrac{1}{2}(6)$." },
          { text: "+1", correct: true, feedback: "Yes. $6 - 2 - 3 = +1$." },
          { text: "−1", feedback: "That's the single-bonded end oxygen: $6 - 6 - 1 = -1$. The central one is +1." },
          { text: "+3", feedback: "Remember to subtract **half** the bonding electrons: $\\tfrac{1}{2} \\times 6 = 3$." },
        ],
      },
      after: [
        "The double-bonded end O is $6 - 4 - 2 = 0$ and the single-bonded end O is $-1$. The charges add up to 0, as they should for a neutral molecule.",
        "Formal charges are bookkeeping, not real charges. The best structure has the smallest formal charges.",
      ],
    },
    {
      type: "worked",
      problem: "Draw the Lewis structure of the nitrite ion, $\\ce{NO2-}$, and find the formal charge on each atom.",
      steps: [
        "Valence electrons: N 5 + 2 × O 6 + 1 (for the negative charge) = 18.",
        "N is less electronegative, so it goes in the centre: O–N–O uses 4 electrons. Complete both oxygens' octets with lone pairs: 12 more, total 16. The last 2 go on N as a lone pair.",
        "N now has only 6 electrons, so turn one O lone pair into a second bond: O=N–O, with one lone pair on N.",
        "Formal charges ($V - L - \\frac{1}{2}S$): N = 5 − 2 − 3 = 0; double-bonded O = 6 − 4 − 2 = 0; single-bonded O = 6 − 6 − 1 = −1.",
      ],
      answer: "O=N–O⁻ with a lone pair on N. Formal charges 0, 0 and −1, adding up to the ion's −1 charge. (The double bond could be on either O: resonance, coming up later.)",
    },
    {
      type: "explain-it",
      id: "lewis-structures.explain-fc",
      prompt: "Why do chemists calculate formal charges if they aren't the real charges on atoms?",
      modelAnswer:
        "Formal charges help choose the best Lewis structure when several can be drawn. The structure with the lowest formal charges on its atoms is generally the lowest-energy, most likely one. They also show which atoms carry the charge in an ion. They are a bookkeeping tool, because they assume electrons in bonds are shared equally.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lewis-structures.exam-formula",
          question: "Write the expression used to calculate formal charge on an atom in a Lewis structure.",
          modelAnswer:
            "Formal charge = (valence electrons in the free atom) − (non-bonding electrons) − ½(bonding electrons).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lewis-structures.exam-ar-fc",
          question:
            "**Assertion (A):** Formal charges do not indicate real charge separation within a molecule.\n**Reason (R):** Formal charges are calculated assuming the bonding electrons are shared equally between the bonded atoms.",
          options: ar(0, [
            "Correct. The equal-sharing assumption is exactly why they're bookkeeping, not real charges.",
            "R explains A: real bonds often share electrons unequally.",
            "R is true: each atom is assigned half the bonding electrons.",
            "A is true. Formal charges are a tool for choosing structures.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "lewis-structures.exam-co3",
          question: "Draw the Lewis structure of $\\ce{CO3^2-}$ (one possible structure) and state the number of lone pairs on the singly bonded oxygen atoms.",
          modelAnswer:
            "Total valence electrons = 4 + 18 + 2 = 24. C in the centre, one C=O double bond and two C–O single bonds. The double-bonded O has 2 lone pairs; each single-bonded O has 3 lone pairs (and a formal charge of −1).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lewis-structures.exam-nh4",
          question: "What is the formal charge on nitrogen in $\\ce{NH4+}$?",
          options: [
            { text: "+1", correct: true, feedback: "Yes. $V = 5$, $L = 0$, $S = 8$: $5 - 0 - 4 = +1$." },
            { text: "0", feedback: "N has 5 valence electrons but owns only 4 in $\\ce{NH4+}$ (half of 8 bonding electrons)." },
            { text: "−1", feedback: "N owns fewer electrons than it started with, so its formal charge is positive." },
            { text: "+4", feedback: "Subtract half the bonding electrons: $\\tfrac{1}{2} \\times 8 = 4$, not 1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Lewis structure", meaning: "A diagram showing all bonded pairs and lone pairs of valence electrons in a molecule or ion." },
        {
          term: "Formal charge",
          meaning: "Valence electrons of the free atom minus the electrons assigned to it in the Lewis structure (non-bonding + half of bonding).",
        },
      ],
      formulas: [
        { tex: "\\text{F.C.} = V - L - \\tfrac{1}{2}S", note: "$V$ valence electrons, $L$ non-bonding (lone pair) electrons, $S$ shared (bonding) electrons.", units: "no unit" },
      ],
      points: [
        "Total electrons: add 1 per negative charge, subtract 1 per positive charge.",
        "Central atom: usually the least electronegative (never H).",
        "Use multiple bonds if the central atom can't otherwise reach 8.",
        "Ozone: central O is +1, end O's are 0 and −1.",
        "The sum of formal charges equals the overall charge on the species.",
        "Best structure: lowest formal charges.",
      ],
      mistakes: [
        "Don't miss lone pairs on terminal atoms.",
        "Don't forget formal charges should sum to the ion's charge.",
      ],
      examTips: [
        "Show lone pairs on every atom in Lewis structures; missing lone pairs lose marks.",
        "Write formal charges next to the atoms, with sign (+1, −1).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lewis-structures.p-n2-hcn",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Draw the Lewis structures of $\\ce{N2}$ and $\\ce{HCN}$.",
      "modelAnswer": "In $\\ce{N2}$ the two nitrogen atoms share three pairs (a triple bond), and each has one lone pair: :N≡N:.\nIn $\\ce{HCN}$, hydrogen shares one pair with carbon and carbon forms a triple bond with nitrogen, which has one lone pair: H–C≡N:."
    },
    {
      "id": "lewis-structures.p-co-formal",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the formula for formal charge and find the formal charges on C and O in carbon monoxide (:C≡O:).",
      "modelAnswer": "Formal charge = valence electrons − non-bonding electrons − ½ (bonding electrons).\nCarbon: 4 − 2 − 3 = −1; oxygen: 6 − 2 − 3 = +1, so CO has −1 on carbon and +1 on oxygen."
    },
    {
      "id": "lewis-structures.p-nh4-bf4",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Draw the Lewis structures of $\\ce{NH4+}$ and $\\ce{BF4-}$ and find the formal charge on the central atom in each.",
      "modelAnswer": "In $\\ce{NH4+}$, nitrogen forms four single bonds to hydrogen and has no lone pair.\nIts formal charge is 5 − 0 − 4 = +1, which is the charge on the ion.\nIn $\\ce{BF4-}$, boron forms four single bonds to fluorine and has no lone pair, so its formal charge is 3 − 0 − 4 = −1, the charge on the ion."
    },
  ],
  // practice-bank:end
};
