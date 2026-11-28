import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kosselLewis: Topic = {
  id: "kossel-lewis",
  title: "Why atoms bond: the octet rule",
  summary: "Neon refuses to react with anything. Sodium can't wait to. The difference is eight electrons.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "The red glow in old shop signs comes from neon. You can heat it, spark it, mix it with almost anything: it won't react.",
        "Sodium, next to it in the periodic table, reacts so violently with water that it's stored under kerosene.",
      ],
      question: {
        kind: "mcq",
        id: "kossel-lewis.neon",
        question: "What makes neon so unreactive?",
        options: [
          {
            text: "Its atoms are too small to react",
            feedback: "Size isn't the reason. Larger noble gases like argon are also very unreactive. It's about electrons.",
          },
          {
            text: "Its outer shell has a complete set of 8 electrons",
            correct: true,
            feedback: "Yes. A full outer shell of 8 is very stable, so neon has no reason to gain, lose or share electrons.",
          },
          { text: "It has no electrons in its outer shell", feedback: "Neon has 8 outer electrons: a full shell, not an empty one." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In 1916, Kössel and Lewis independently had the same idea: atoms bond to get the stable outer shell of the nearest noble gas.",
        "To keep track, Lewis drew each atom's **valence (outer) electrons** as dots around its symbol. These are **Lewis symbols**.",
        "Sodium has 1 dot, chlorine 7, oxygen 6, nitrogen 5, carbon 4. The number of dots usually tells you the atom's valence.",
      ],
    },
    {
      type: "predict",
      messages: ["Sodium has 1 outer electron. Chlorine has 7. How can both reach 8?"],
      question: {
        kind: "mcq",
        id: "kossel-lewis.nacl",
        question: "What happens when they meet?",
        options: [
          {
            text: "Sodium gives its electron to chlorine",
            correct: true,
            feedback: "Yes. $\\ce{Na+}$ is left with neon's configuration and $\\ce{Cl-}$ gets argon's. The opposite charges attract.",
          },
          {
            text: "Chlorine gives 7 electrons to sodium",
            feedback: "Losing 7 electrons would take a huge amount of energy. Gaining one is far easier for chlorine.",
          },
          {
            text: "They share one pair of electrons",
            feedback: "Sharing happens between similar atoms like two chlorines. A metal like sodium simply hands its electron over.",
          },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The rule behind both kinds of bond.",
      term: "Octet rule",
      statement:
        "Atoms combine by transferring valence electrons from one atom to another (gaining or losing) or by sharing valence electrons, so as to have an octet (eight electrons) in their valence shells.",
    },
    {
      type: "worked",
      problem: "Show how magnesium (Z = 12) and oxygen (Z = 8) reach noble-gas configurations when they form magnesium oxide.",
      steps: [
        "Mg is 2, 8, 2. Losing its two outer electrons leaves 2, 8 (like neon): $\\ce{Mg -> Mg^2+ + 2e-}$.",
        "O is 2, 6. Gaining two electrons gives 2, 8 (also like neon): $\\ce{O + 2e- -> O^2-}$.",
        "The two electrons move from Mg to O, and the oppositely charged ions attract: $\\ce{Mg^2+O^2-}$.",
      ],
      answer: "Mg transfers 2 electrons to O; both end with neon's configuration, and the ions form MgO.",
    },
    {
      type: "chat",
      messages: [
        "Transfer gives an **electrovalent (ionic) bond**: the electrostatic attraction between ions, as in NaCl.",
        "Sharing gives a **covalent bond**. Two chlorine atoms each put one electron into a shared pair: $\\ce{Cl-Cl}$. Each chlorine now counts 8.",
        "Share two pairs and you get a double bond ($\\ce{O=O}$); three pairs, a triple bond ($\\ce{N#N}$).",
      ],
    },
    {
      type: "trap",
      messages: ["Count carefully in the oxygen molecule, $\\ce{O=O}$."],
      question: {
        kind: "mcq",
        id: "kossel-lewis.o2-count",
        question: "How many electrons does each oxygen atom count towards its octet?",
        options: [
          {
            text: "6, its own valence electrons",
            feedback: "That's before bonding. In a covalent bond, the shared electrons count for **both** atoms.",
          },
          {
            text: "8: its 4 non-bonding electrons plus the 4 shared ones",
            correct: true,
            feedback: "Yes. Both shared pairs count for each oxygen, so each reaches 8.",
          },
          {
            text: "4, because it shares half of the electrons",
            feedback: "Shared pairs aren't split in half when counting an octet; each atom counts all of them.",
          },
        ],
      },
    },
    {
      type: "explain-it",
      id: "kossel-lewis.explain-two-ways",
      prompt: "Explain the two ways atoms can reach an octet, with one example of each.",
      modelAnswer:
        "Atoms can transfer electrons: a metal atom loses electrons and a non-metal atom gains them, forming ions held by electrostatic attraction (ionic bond), e.g. Na gives one electron to Cl to form Na⁺Cl⁻. Or atoms can share electron pairs, each atom counting the shared electrons towards its octet (covalent bond), e.g. two Cl atoms share one pair in Cl₂.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kossel-lewis.exam-octet",
          question: "State the octet rule.",
          modelAnswer:
            "Atoms combine by transferring or sharing valence electrons so as to have eight electrons (an octet) in their valence shells.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kossel-lewis.exam-ar-noble",
          question:
            "**Assertion (A):** Noble gases are generally unreactive.\n**Reason (R):** Noble gases (except helium) have a stable octet in their valence shell.",
          options: ar(0, [
            "Correct. The stable octet is why they rarely react.",
            "R is the reason for A.",
            "R is true: neon, argon and the rest have 8 valence electrons.",
            "A is true. Noble gases form very few compounds.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kossel-lewis.exam-symbols",
          question: "Write the Lewis symbols for Mg, N and Cl, and the number of valence electrons in each.",
          modelAnswer:
            "Mg: 2 dots (2 valence electrons). N: 5 dots (5 valence electrons). Cl: 7 dots (7 valence electrons).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kossel-lewis.exam-n2",
          question: "How many shared pairs and lone pairs are there in $\\ce{N2}$?",
          options: [
            { text: "3 shared pairs, 2 lone pairs", correct: true, feedback: "Yes. $\\ce{N#N}$, with one lone pair on each nitrogen." },
            { text: "3 shared pairs, 4 lone pairs", feedback: "Each N has 5 valence electrons; 3 go into bonds, leaving one lone pair each." },
            { text: "1 shared pair, 6 lone pairs", feedback: "With one shared pair, each N would have only 6 electrons around it. Nitrogen needs 3 more electrons, so 3 shared pairs." },
            { text: "2 shared pairs, 2 lone pairs", feedback: "With a double bond, each N would have only 7 electrons around it. It needs three shared pairs to reach 8." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Valence electrons", meaning: "Electrons in the outermost shell of an atom; they take part in bonding." },
        { term: "Lewis symbol", meaning: "The element's symbol with its valence electrons shown as dots around it." },
        {
          term: "Octet rule",
          meaning: "Atoms combine by transferring or sharing valence electrons so as to have an octet of electrons in their valence shells.",
        },
        { term: "Electrovalent (ionic) bond", meaning: "The electrostatic attraction between oppositely charged ions formed by electron transfer." },
        { term: "Covalent bond", meaning: "A bond formed by sharing a pair of electrons between two atoms." },
      ],
      points: [
        "Proposed by Kössel and Lewis (1916).",
        "Single bond = 1 shared pair; double = 2; triple = 3.",
        "Shared electrons count towards the octet of **both** atoms.",
        "Lone pairs: valence electron pairs not involved in bonding.",
        "Hydrogen aims for 2 electrons (a duplet, like helium), not 8.",
      ],
      mistakes: [
        "Don't forget to count lone pairs on every atom.",
      ],
      examTips: [
        "In Lewis symbols, show only valence electrons.",
        "For 'how many lone pairs' questions, subtract electrons used in bonds from the valence electrons, then halve.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kossel-lewis.p-octet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "According to the Kossel–Lewis approach, atoms combine in order to",
      "options": [
        {
          "text": "gain protons",
          "feedback": "Protons don't change in chemical reactions."
        },
        {
          "text": "become radioactive",
          "feedback": "Bonding is about stable electron arrangements."
        },
        {
          "text": "attain a stable noble-gas configuration (an octet)",
          "correct": true,
          "feedback": "By losing, gaining or sharing electrons."
        },
        {
          "text": "increase their mass",
          "feedback": "Bonding is about electron arrangement."
        }
      ]
    },
    {
      "id": "kossel-lewis.p-ionic-covalent",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How do ionic and covalent bonds form according to the Kossel–Lewis approach? Give one example of each.",
      "modelAnswer": "An ionic (electrovalent) bond forms when one atom transfers electrons to another, so both reach a noble-gas configuration, and the oppositely charged ions attract.\nFor example, magnesium gives two electrons to oxygen to form $\\ce{Mg^2+}$ and $\\ce{O^2-}$ in MgO.\nA covalent bond forms when two atoms share a pair of electrons, as in $\\ce{Cl2}$, where each chlorine contributes one electron to the shared pair."
    },
  ],
  // practice-bank:end
};
