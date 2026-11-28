import type { Topic } from "../../schema";
import { ar } from "../shared";

export const moDiagrams: Topic = {
  id: "mo-diagrams",
  title: "Bond order and magnetism from MO diagrams",
  summary: "Why He₂ doesn't exist, why O₂ is magnetic, and how to get a bond order by counting electrons.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Helium atoms each have 2 electrons. Put two of them together: 4 electrons go into σ1s and σ*1s.",
      ],
      question: {
        kind: "mcq",
        id: "mo-diagrams.he2",
        question: "Does a stable $\\ce{He2}$ molecule form?",
        options: [
          { text: "Yes, like $\\ce{H2}$", feedback: "In $\\ce{H2}$, both electrons are bonding. In $\\ce{He2}$, two more go into the antibonding orbital." },
          {
            text: "No",
            correct: true,
            feedback: "Yes. Two bonding and two antibonding electrons cancel out: there's no net bond.",
          },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Count bonding ($N_b$) and antibonding ($N_a$) electrons.",
      term: "Bond order",
      statement:
        "Bond order is half the difference between the number of bonding and antibonding electrons. A positive bond order means a stable molecule; zero means it doesn't exist. Higher bond order: stronger, shorter bond. With unpaired electrons the molecule is **paramagnetic**; with all electrons paired, **diamagnetic**.",
      formula: "\\text{B.O.} = \\tfrac{1}{2}\\,(N_b - N_a)",
    },
    {
      type: "visual",
      visual: "mo-diagram",
      caption:
        "Pick a molecule to fill its orbitals. Solid lines are bonding, dashed are antibonding. Notice how O₂ ends with two unpaired electrons.",
    },
    {
      type: "predict",
      messages: [
        "$\\ce{O2}$ has 16 electrons. The last two go into the pair of π* orbitals, which have equal energy.",
      ],
      question: {
        kind: "mcq",
        id: "mo-diagrams.o2",
        question: "By Hund's rule, how do those two electrons sit?",
        options: [
          {
            text: "One in each π* orbital, unpaired",
            correct: true,
            feedback: "Yes. Two unpaired electrons: that's why oxygen is attracted to a magnet. Bond order = ½(10 − 6) = 2.",
          },
          { text: "Paired in one π* orbital", feedback: "Hund's rule: electrons occupy equal-energy orbitals singly before pairing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "$\\ce{H2}$: bond order 1, diamagnetic. $\\ce{Li2}$: bond order 1 (it exists in the vapour). $\\ce{N2}$: bond order 3, diamagnetic.",
        "$\\ce{C2}$: bond order 2, diamagnetic, and unusually its double bond is made of **two π bonds** (its 4 bonding valence electrons are in π orbitals).",
      ],
    },
    {
      type: "trap",
      messages: [
        "Remove an electron from $\\ce{O2}$ to get $\\ce{O2+}$; add one to get $\\ce{O2-}$. Both changes happen in the π* (antibonding) orbitals.",
      ],
      question: {
        kind: "mcq",
        id: "mo-diagrams.o2-ions",
        question: "Which order of bond order is correct?",
        options: [
          {
            text: "$\\ce{O2+} > \\ce{O2} > \\ce{O2-}$",
            correct: true,
            feedback: "Yes. 2.5 > 2 > 1.5. Removing an **antibonding** electron strengthens the bond.",
          },
          {
            text: "$\\ce{O2-} > \\ce{O2} > \\ce{O2+}$",
            feedback: "Adding an electron usually seems to help, but here it goes into an antibonding orbital, weakening the bond.",
          },
          { text: "All equal to 2", feedback: "Changing the number of antibonding electrons changes the bond order by ½ each time." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the bond orders of $\\ce{O2}$, $\\ce{O2+}$, $\\ce{O2-}$ and $\\ce{O2^2-}$, and say which are paramagnetic.",
      steps: [
        "$\\ce{O2}$ (16 e⁻): bonding electrons $N_b$ = 10 (σ1s², σ2s², σ2pz², π2p⁴); antibonding $N_a$ = 6 (σ*1s², σ*2s², π*2p²). B.O. = ½(10 − 6) = 2.",
        "$\\ce{O2+}$ (15 e⁻): one fewer π* electron, $N_a$ = 5. B.O. = ½(10 − 5) = 2.5.",
        "$\\ce{O2-}$ (17 e⁻): $N_a$ = 7, B.O. = 1.5. $\\ce{O2^2-}$ (18 e⁻): $N_a$ = 8, B.O. = 1.",
        "Unpaired electrons in π*: O₂ 2, O₂⁺ 1, O₂⁻ 1, O₂²⁻ 0.",
      ],
      answer: "Bond order O₂⁺ 2.5 > O₂ 2 > O₂⁻ 1.5 > O₂²⁻ 1. All except O₂²⁻ are paramagnetic.",
    },
    {
      type: "explain-it",
      id: "mo-diagrams.explain-o2",
      prompt: "Use molecular orbital theory to explain why O₂ is paramagnetic.",
      modelAnswer:
        "O₂ has 16 electrons. Its configuration is σ1s² σ*1s² σ2s² σ*2s² σ2pz² π2px² π2py² π*2px¹ π*2py¹. By Hund's rule, the last two electrons occupy the two degenerate π* orbitals singly with parallel spins. These two unpaired electrons make O₂ paramagnetic. Its bond order is ½(10 − 6) = 2.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mo-diagrams.exam-he2",
          question: "Why does $\\ce{He2}$ not exist? Use bond order.",
          modelAnswer: "Configuration σ1s² σ*1s²: $N_b = 2$, $N_a = 2$, so bond order = ½(2 − 2) = 0. No net bond forms.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mo-diagrams.exam-ar-o2",
          question:
            "**Assertion (A):** $\\ce{O2}$ is paramagnetic.\n**Reason (R):** $\\ce{O2}$ has two unpaired electrons in its π* antibonding orbitals.",
          options: ar(0, [
            "Correct. Unpaired electrons cause paramagnetism.",
            "R is the explanation of A.",
            "R is true: one electron in each π*2p orbital.",
            "A is true: liquid oxygen is attracted by a magnet.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mo-diagrams.exam-n2",
          question: "Write the molecular orbital configuration of $\\ce{N2}$, calculate its bond order and state its magnetic nature.",
          modelAnswer:
            "$\\ce{N2}$ (14 electrons): σ1s² σ*1s² σ2s² σ*2s² (π2px² = π2py²) σ2pz².\n$N_b = 10$, $N_a = 4$; bond order = ½(10 − 4) = 3. All electrons paired: diamagnetic.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mo-diagrams.exam-peroxide",
          question: "The bond order of the peroxide ion, $\\ce{O2^2-}$, is:",
          options: [
            { text: "1", correct: true, feedback: "Yes. 18 electrons: $N_b = 10$, $N_a = 8$, so ½(10 − 8) = 1." },
            { text: "2", feedback: "That's $\\ce{O2}$. Two extra electrons go into π* orbitals." },
            { text: "1.5", feedback: "That's $\\ce{O2-}$ (superoxide), with one extra electron." },
            { text: "0", feedback: "Only 8 antibonding electrons, not 10: bond order 1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bond order (MOT)", meaning: "Half the difference between the number of electrons in bonding and antibonding molecular orbitals." },
        { term: "Paramagnetic", meaning: "Attracted by a magnetic field; has one or more unpaired electrons." },
        { term: "Diamagnetic", meaning: "Weakly repelled by a magnetic field; all electrons paired." },
      ],
      formulas: [
        { tex: "\\text{B.O.} = \\tfrac{1}{2}\\,(N_b - N_a)", note: "B.O. > 0: molecule exists. B.O. = 0: does not exist.", units: "no unit" },
      ],
      points: [
        "$\\ce{H2}$ 1 (dia), $\\ce{He2}$ 0 (does not exist), $\\ce{Li2}$ 1 (dia), $\\ce{B2}$ 1 (para), $\\ce{C2}$ 2 (dia), $\\ce{N2}$ 3 (dia), $\\ce{O2}$ 2 (para), $\\ce{F2}$ 1 (dia), $\\ce{Ne2}$ 0.",
        "$\\ce{O2+}$ 2.5 > $\\ce{O2}$ 2 > $\\ce{O2-}$ 1.5 > $\\ce{O2^2-}$ 1.",
        "$\\ce{N2+}$ 2.5 (one bonding electron removed).",
        "Higher bond order → higher bond enthalpy, shorter bond length.",
        "$\\ce{C2}$: double bond made of two π bonds.",
      ],
      mistakes: [
        "Don't use the σ2p-first order for N₂ and lighter.",
        "Don't forget O₂ is paramagnetic (two unpaired electrons).",
      ],
      examTips: [
        "Write the full configuration including σ1s and σ*1s before counting $N_b$ and $N_a$.",
        "Use the π-before-σ2p order for molecules up to $\\ce{N2}$ (14 electrons or fewer).",
        "Magnetism: count unpaired electrons in degenerate π or π* orbitals using Hund's rule.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mo-diagrams.p-n2-bo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The bond order of $\\ce{N2}$ is",
      "options": [
        {
          "text": "1",
          "feedback": "That's F₂."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "(10 − 4)/2."
        },
        {
          "text": "2.5",
          "feedback": "That's N₂⁺."
        },
        {
          "text": "2",
          "feedback": "That's O₂."
        }
      ]
    },
    {
      "id": "mo-diagrams.p-ne2-f2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Using molecular orbital theory, find the bond orders of $\\ce{Ne2}$ and $\\ce{F2}$. Which of them exists?",
      "modelAnswer": "$\\ce{Ne2}$ would have 10 bonding and 10 antibonding valence electrons, so its bond order is $\\tfrac12(10 - 10) = 0$, and it does not exist.\n$\\ce{F2}$ has 8 bonding and 6 antibonding valence electrons, so its bond order is 1, and it exists."
    },
    {
      "id": "mo-diagrams.p-case-b2-c2-n2",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For $\\ce{B2}$, $\\ce{C2}$ and $\\ce{N2}$, the MO energy order is σ1s, σ*1s, σ2s, σ*2s, (π2pₓ = π2p_y), σ2p_z, … Bond order = ½(bonding − antibonding electrons).",
      "parts": [
        {
          "kind": "mcq",
          "id": "mo-diagrams.p-case-b2-c2-n2-1",
          "question": "The bond order of $\\ce{B2}$ is",
          "options": [
            {
              "text": "3",
              "feedback": "That's N₂."
            },
            {
              "text": "2",
              "feedback": "That's C₂."
            },
            {
              "text": "1",
              "correct": true,
              "feedback": "(6 − 4)/2 using all 10 electrons."
            },
            {
              "text": "0",
              "feedback": "B₂ exists."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mo-diagrams.p-case-b2-c2-n2-2",
          "question": "$\\ce{B2}$ is",
          "options": [
            {
              "text": "diamagnetic",
              "feedback": "Hund's rule leaves two unpaired electrons."
            },
            {
              "text": "paramagnetic, with two unpaired π electrons",
              "correct": true,
              "feedback": "The two π2p orbitals get one electron each."
            },
            {
              "text": "non-existent",
              "feedback": "Its bond order is 1."
            },
            {
              "text": "ionic",
              "feedback": "It's a covalent molecule."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mo-diagrams.p-case-b2-c2-n2-3",
          "question": "$\\ce{C2}$ has a bond order of 2 and is",
          "options": [
            {
              "text": "triple-bonded",
              "feedback": "Bond order 2."
            },
            {
              "text": "non-existent",
              "feedback": "It has a bond order of 2."
            },
            {
              "text": "diamagnetic",
              "correct": true,
              "feedback": "All its π electrons are paired."
            },
            {
              "text": "paramagnetic",
              "feedback": "The four π electrons pair up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mo-diagrams.p-case-b2-c2-n2-4",
          "question": "Of $\\ce{B2}$, $\\ce{C2}$ and $\\ce{N2}$, the strongest bond is in",
          "options": [
            {
              "text": "$\\ce{B2}$",
              "feedback": "Bond order 1."
            },
            {
              "text": "$\\ce{N2}$",
              "correct": true,
              "feedback": "Bond order 3."
            },
            {
              "text": "all equal",
              "feedback": "Bond orders differ."
            },
            {
              "text": "$\\ce{C2}$",
              "feedback": "Bond order 2."
            }
          ]
        }
      ]
    },
    {
      "id": "mo-diagrams.p-n2-ions",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using molecular orbital theory, compare $\\ce{N2}$, $\\ce{N2+}$ and $\\ce{N2-}$: (a) write the configuration of $\\ce{N2}$, (b) find the three bond orders, (c) state their magnetic behaviour, (d) arrange them in order of stability.",
      "modelAnswer": "(a) $\\ce{N2}$ (14 electrons): σ1s² σ*1s² σ2s² σ*2s² (π2pₓ² = π2p_y²) σ2p_z².\n(b) $\\ce{N2}$ has a bond order of $\\tfrac12(10 - 4) = 3$; removing a bonding electron gives $\\ce{N2+}$ a bond order of 2.5, and adding an antibonding electron gives $\\ce{N2-}$ a bond order of 2.5.\n(c) $\\ce{N2}$ has all electrons paired, so it is diamagnetic.\nBoth $\\ce{N2+}$ and $\\ce{N2-}$ have an unpaired electron, so they are paramagnetic.\n(d) Stability follows bond order: $\\ce{N2}$ > $\\ce{N2+}$ > $\\ce{N2-}$, with $\\ce{N2-}$ slightly less stable because its extra electron is in an antibonding orbital."
    },
    {
      "id": "mo-diagrams.p-paramagnetic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these molecules is paramagnetic?",
      "options": [
        {
          "text": "$\\ce{C2}$",
          "feedback": "All its electrons are paired."
        },
        {
          "text": "$\\ce{B2}$",
          "correct": true,
          "feedback": "Two unpaired electrons in the π2p orbitals."
        },
        {
          "text": "$\\ce{N2}$",
          "feedback": "Diamagnetic."
        },
        {
          "text": "$\\ce{F2}$",
          "feedback": "Diamagnetic."
        }
      ]
    },
  ],
  // practice-bank:end
};
