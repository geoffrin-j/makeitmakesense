import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionMagnetism: Topic = {
  id: "transition-magnetism",
  title: "Magnetic properties",
  summary: "Most transition metal ions are pulled into a magnetic field. Count the unpaired d electrons and you can predict how strongly.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A sample of MnSO₄ is pulled noticeably into a strong magnet's field. A sample of ZnSO₄ is very weakly pushed out."],
      question: {
        kind: "mcq",
        id: "transition-magnetism.mn-zn",
        question: "What's the difference?",
        options: [
          {
            text: "Mn²⁺ (3d⁵) has five unpaired electrons; Zn²⁺ (3d¹⁰) has none",
            correct: true,
            feedback: "Yes. Unpaired electrons make a substance paramagnetic; all-paired electrons make it diamagnetic.",
          },
          { text: "Zinc is not a metal", feedback: "It is a metal. The difference is unpaired electrons." },
          { text: "MnSO₄ contains iron", feedback: "No iron is needed; Mn²⁺ itself is paramagnetic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every spinning electron behaves like a tiny magnet. Paired electrons cancel each other; **unpaired** electrons don't.",
        "Substances attracted into a magnetic field are **paramagnetic**: they have unpaired electrons. Substances weakly repelled are **diamagnetic**: all electrons paired. Many transition metal ions are paramagnetic because of their partly filled d subshells.",
        "Iron, cobalt and nickel are **ferromagnetic**, an extreme form of paramagnetism in which the moments line up across large regions.",
      ],
    },
    {
      type: "name-it",
      term: "Spin-only magnetic moment",
      statement:
        "For the first transition series, the magnetic moment comes almost entirely from electron spin. The **spin-only formula** is $\\mu = \\sqrt{n(n+2)}$ BM, where $n$ is the number of unpaired electrons and BM is the Bohr magneton. One unpaired electron gives 1.73 BM. The measured moment tells you $n$.",
    },
    {
      type: "visual",
      visual: "ion-magnetism",
      caption: "Pick an ion. See its d electrons, the number unpaired, the spin-only moment and its colour in water.",
    },
    {
      type: "predict",
      messages: ["Fe³⁺ is [Ar] 3d⁵."],
      question: {
        kind: "mcq",
        id: "transition-magnetism.fe3",
        question: "What is its spin-only magnetic moment?",
        options: [
          { text: "5.92 BM", correct: true, feedback: "Yes. n = 5: √(5 × 7) = √35." },
          { text: "4.90 BM", feedback: "That's n = 4 (e.g. Fe²⁺)." },
          { text: "5.00 BM", feedback: "Use √(n(n + 2)), not n." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Calculate the spin-only magnetic moment of a divalent ion of atomic number 26 in aqueous solution.",
      steps: [
        "Z = 26 is iron: [Ar] 3d⁶ 4s². The M²⁺ ion is [Ar] 3d⁶.",
        "Six electrons in five d orbitals: one in each, then one paired. Unpaired electrons n = 4.",
        "$\\mu = \\sqrt{4(4+2)} = \\sqrt{24}$ $= 4.90$ BM.",
      ],
      answer: "4.90 BM.",
    },
    {
      type: "trap",
      messages: ["A student finds μ = 3.87 BM for an ion and concludes it has 3.87 unpaired electrons."],
      question: {
        kind: "mcq",
        id: "transition-magnetism.n",
        question: "How many unpaired electrons does it really have?",
        options: [
          { text: "3", correct: true, feedback: "Yes. √(3 × 5) = √15 = 3.87." },
          { text: "4", feedback: "√24 = 4.90 for four." },
          { text: "2", feedback: "√8 = 2.83 for two." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "transition-magnetism.explain",
      prompt: "Why are many transition metal compounds paramagnetic? Calculate the spin-only magnetic moments of Cr³⁺ and Cu²⁺.",
      modelAnswer:
        "Paramagnetism arises from unpaired electrons, each of which has a magnetic moment due to its spin. Many transition metal ions have partly filled d subshells with unpaired electrons, so their compounds are attracted into a magnetic field. The spin-only magnetic moment is μ = √(n(n + 2)) BM, where n is the number of unpaired electrons. Cr³⁺ is 3d³ with three unpaired electrons, so μ = √15 = 3.87 BM. Cu²⁺ is 3d⁹ with one unpaired electron, so μ = √3 = 1.73 BM.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-magnetism.exam-dia",
          question: "Why is Zn²⁺ diamagnetic?",
          modelAnswer: "Its configuration is 3d¹⁰: all its electrons are paired.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-magnetism.exam-ar",
          question:
            "**Assertion (A):** Mn²⁺ has the highest spin-only magnetic moment among the 3d M²⁺ ions.\n**Reason (R):** Mn²⁺ has five unpaired electrons.",
          options: ar(0, [
            "Correct. d⁵ gives the maximum number of unpaired electrons, 5.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-magnetism.exam-ni",
          question: "Calculate the spin-only magnetic moment of Ni²⁺ (Z for Ni = 28).",
          modelAnswer: "Ni²⁺ is [Ar] 3d⁸, with two unpaired electrons.\nμ = √(2 × 4) = √8 = 2.83 BM.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-magnetism.exam-same",
          question: "Which pair of ions has the same spin-only magnetic moment?",
          options: [
            { text: "Mn²⁺ and Fe³⁺", correct: true, feedback: "Yes. Both are d⁵: 5.92 BM." },
            { text: "Fe²⁺ and Fe³⁺", feedback: "d⁶ (4 unpaired) and d⁵ (5 unpaired)." },
            { text: "Cu²⁺ and Zn²⁺", feedback: "1 and 0 unpaired." },
            { text: "Cr³⁺ and Ni²⁺", feedback: "3 and 2 unpaired." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Paramagnetic", meaning: "Attracted into a magnetic field; has unpaired electrons." },
        { term: "Diamagnetic", meaning: "Weakly repelled by a magnetic field; all electrons paired." },
        { term: "Ferromagnetic", meaning: "Very strongly attracted, with moments aligned in domains (Fe, Co, Ni)." },
      ],
      formulas: [{ tex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}", note: "n = number of unpaired electrons." }],
      points: [
        "n = 1, 2, 3, 4, 5 gives μ = 1.73, 2.83, 3.87, 4.90, 5.92 BM.",
        "d⁰ and d¹⁰ ions (Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺) are diamagnetic.",
        "Fe²⁺ (d⁶) 4.90 BM; Mn²⁺ and Fe³⁺ (d⁵) 5.92 BM; Cu²⁺ (d⁹) 1.73 BM.",
      ],
      mistakes: ["μ is not equal to n.", "Remove 4s electrons before counting d electrons."],
      examTips: ["Write the ion's d configuration, draw five boxes, count unpaired, then use the formula."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-magnetism.p-ti3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The spin-only magnetic moment of Ti³⁺ (3d¹) is",
      "options": [
        {
          "text": "0 BM",
          "feedback": "Ti³⁺ has one unpaired electron."
        },
        {
          "text": "1.00 BM",
          "feedback": "Use √(n(n + 2)), not n."
        },
        {
          "text": "1.73 BM",
          "correct": true,
          "feedback": "√(1 × 3)."
        },
        {
          "text": "2.83 BM",
          "feedback": "That's for two unpaired electrons."
        }
      ]
    },
    {
      "id": "transition-magnetism.p-co2",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Calculate the spin-only magnetic moment of Co²⁺ (Z for Co = 27).",
      "modelAnswer": "Co²⁺ is [Ar] 3d⁷, with three unpaired electrons.\nμ = √(3 × 5) = √15 = 3.87 BM."
    },
    {
      "id": "transition-magnetism.p-case-magnet",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student measures the magnetic moments of some salts: compound P 0 BM, compound Q 1.73 BM, compound R 5.92 BM. The salts contain Zn²⁺, Mn²⁺ and Cu²⁺ (one each).",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-magnet-1",
          "question": "Compound P contains",
          "options": [
            {
              "text": "none of these",
              "feedback": "Zn²⁺ fits 0 BM."
            },
            {
              "text": "Zn²⁺",
              "correct": true,
              "feedback": "3d¹⁰: no unpaired electrons."
            },
            {
              "text": "Mn²⁺",
              "feedback": "Mn²⁺ has five unpaired electrons."
            },
            {
              "text": "Cu²⁺",
              "feedback": "Cu²⁺ has one unpaired electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-magnet-2",
          "question": "Compound R contains",
          "options": [
            {
              "text": "Fe²⁺",
              "feedback": "Not among the salts, and it gives 4.90 BM."
            },
            {
              "text": "Mn²⁺",
              "correct": true,
              "feedback": "3d⁵: √35 = 5.92 BM."
            },
            {
              "text": "Cu²⁺",
              "feedback": "That gives 1.73 BM."
            },
            {
              "text": "Zn²⁺",
              "feedback": "That gives 0 BM."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-magnet-3",
          "question": "Compound Q is",
          "options": [
            {
              "text": "ferromagnetic",
              "feedback": "A single unpaired electron gives ordinary paramagnetism."
            },
            {
              "text": "paramagnetic, with one unpaired electron",
              "correct": true,
              "feedback": "Cu²⁺, 3d⁹."
            },
            {
              "text": "paramagnetic, with two unpaired electrons",
              "feedback": "Two would give 2.83 BM."
            },
            {
              "text": "diamagnetic",
              "feedback": "It has a moment of 1.73 BM."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-magnet-4",
          "question": "Which compound is likely to be white?",
          "options": [
            {
              "text": "All of them",
              "feedback": "Only the d¹⁰ salt is white."
            },
            {
              "text": "Q",
              "feedback": "Cu²⁺ salts are blue."
            },
            {
              "text": "R",
              "feedback": "Mn²⁺ salts are pale pink."
            },
            {
              "text": "P",
              "correct": true,
              "feedback": "Zn²⁺ (d¹⁰) has no d–d transition."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-magnetism.p-mag-colour",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "For the ions Ti³⁺, Mn²⁺, Cu⁺ and Ni²⁺ (Ti 22, Mn 25, Cu 29, Ni 28): write the d configuration, the number of unpaired electrons and the spin-only moment of each, and state which are coloured.",
      "modelAnswer": "Ti³⁺ is 3d¹, with one unpaired electron: μ = 1.73 BM.\nMn²⁺ is 3d⁵, with five unpaired electrons: μ = 5.92 BM.\nCu⁺ is 3d¹⁰, with no unpaired electrons: μ = 0, so it is diamagnetic.\nNi²⁺ is 3d⁸, with two unpaired electrons: μ = 2.83 BM.\nTi³⁺, Mn²⁺ and Ni²⁺ are coloured (partly filled d subshells), while Cu⁺ is colourless."
    },
    {
      "id": "transition-magnetism.p-two-unpaired",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which ion has a spin-only magnetic moment of 2.83 BM?",
      "options": [
        {
          "text": "Zn²⁺",
          "feedback": "None unpaired."
        },
        {
          "text": "Ni²⁺",
          "correct": true,
          "feedback": "3d⁸: two unpaired electrons."
        },
        {
          "text": "Mn²⁺",
          "feedback": "Five unpaired: 5.92 BM."
        },
        {
          "text": "Cu²⁺",
          "feedback": "One unpaired: 1.73 BM."
        }
      ]
    },
    {
      "id": "transition-magnetism.p-find-n",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 3d M²⁺ ion has a spin-only moment of 4.90 BM. How many unpaired electrons does it have, and which ions could it be?",
      "modelAnswer": "√(n(n + 2)) = 4.90 gives n = 4 unpaired electrons.\nA d⁴ or d⁶ ion (high spin) fits: Cr²⁺ (3d⁴) or Fe²⁺ (3d⁶)."
    },
    {
      "id": "transition-magnetism.p-manganate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The spin-only magnetic moment of manganese in K₂MnO₄ is",
      "options": [
        {
          "text": "0 BM",
          "feedback": "That's permanganate (Mn +7, d⁰)."
        },
        {
          "text": "1.73 BM",
          "correct": true,
          "feedback": "Mn(+6) is 3d¹: one unpaired electron."
        },
        {
          "text": "3.87 BM",
          "feedback": "That's d³."
        },
        {
          "text": "5.92 BM",
          "feedback": "That's Mn²⁺ (d⁵)."
        }
      ]
    },
    {
      "id": "transition-magnetism.p-identify",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A divalent ion of the 3d series has a spin-only moment of 5.92 BM. Identify it and write its configuration.",
      "modelAnswer": "√(n(n + 2)) = 5.92 gives n = 5 unpaired electrons, so the ion is d⁵.\nThe 3d M²⁺ ion with five d electrons is Mn²⁺, [Ar] 3d⁵."
    },
    {
      "id": "transition-magnetism.p-m3",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A tripositive ion M³⁺ of the 3d series has a spin-only moment of 3.87 BM and gives a violet solution. Identify the ion, write its configuration and say whether M²⁺ of the same metal would be a reducing or oxidising agent.",
      "modelAnswer": "√(n(n + 2)) = 3.87 gives n = 3, so the ion is 3d³.\nM³⁺ with 3d³ is Cr³⁺ ([Ar] 3d³), which gives violet solutions.\nCr²⁺ (3d⁴) readily loses an electron to form Cr³⁺ with its stable t₂g³ arrangement, so Cr²⁺ is a strong reducing agent."
    },
    {
      "id": "transition-magnetism.p-case-unknown",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Three aqueous 3d ions were tested. X: 5.92 BM, pale pink. Y: 3.87 BM, pink. Z: 2.83 BM, green. Each is a divalent ion.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-unknown-1",
          "question": "X is",
          "options": [
            {
              "text": "Cu²⁺",
              "feedback": "1.73 BM."
            },
            {
              "text": "Fe³⁺",
              "feedback": "Not divalent."
            },
            {
              "text": "Mn²⁺",
              "correct": true,
              "feedback": "d⁵, pale pink."
            },
            {
              "text": "Co²⁺",
              "feedback": "Co²⁺ is d⁷: 3.87 BM."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-unknown-2",
          "question": "Y is",
          "options": [
            {
              "text": "Ni²⁺",
              "feedback": "2.83 BM."
            },
            {
              "text": "Cr²⁺",
              "feedback": "d⁴: 4.90 BM."
            },
            {
              "text": "Co²⁺",
              "correct": true,
              "feedback": "d⁷: three unpaired, pink."
            },
            {
              "text": "V²⁺",
              "feedback": "V²⁺ is d³ (3.87 BM) but violet, not pink."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-unknown-3",
          "question": "Z is",
          "options": [
            {
              "text": "Zn²⁺",
              "feedback": "0 BM, colourless."
            },
            {
              "text": "Fe²⁺",
              "feedback": "4.90 BM."
            },
            {
              "text": "Ni²⁺",
              "correct": true,
              "feedback": "d⁸: two unpaired, green."
            },
            {
              "text": "Cu²⁺",
              "feedback": "1.73 BM, blue."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-magnetism.p-case-unknown-4",
          "question": "A d¹⁰ ion tested the same way would give",
          "options": [
            {
              "text": "5.92 BM",
              "feedback": "That's d⁵."
            },
            {
              "text": "ferromagnetism",
              "feedback": "Isolated ions aren't ferromagnetic."
            },
            {
              "text": "0 BM and a colourless solution",
              "correct": true,
              "feedback": "No unpaired electrons, no d–d transition."
            },
            {
              "text": "1.73 BM and blue",
              "feedback": "That's d⁹."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-magnetism.p-mag-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Distinguish between paramagnetic, diamagnetic and ferromagnetic substances. Write the spin-only formula and calculate the moments of V³⁺, Fe²⁺ and Cu²⁺ (V 23, Fe 26, Cu 29). Why is KMnO₄ diamagnetic but K₂MnO₄ paramagnetic?",
      "modelAnswer": "Paramagnetic substances are attracted into a magnetic field because they have unpaired electrons; diamagnetic substances, with all electrons paired, are weakly repelled; ferromagnetic substances such as Fe, Co and Ni are very strongly attracted because their moments align in domains.\nThe spin-only magnetic moment is μ = √(n(n + 2)) BM, where n is the number of unpaired electrons.\nV³⁺ is 3d², so μ = √8 = 2.83 BM; Fe²⁺ is 3d⁶ (4 unpaired), so μ = √24 = 4.90 BM; Cu²⁺ is 3d⁹, so μ = √3 = 1.73 BM.\nIn KMnO₄, Mn is +7 (3d⁰), with no unpaired electrons, so it is diamagnetic.\nIn K₂MnO₄, Mn is +6 (3d¹), with one unpaired electron, so it is paramagnetic."
    },
  ],
  // practice-bank:end
};
