import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electronicConfiguration: Topic = {
  id: "electronic-configuration",
  title: "Filling orbitals: electronic configuration",
  summary: "Three rules decide where every electron goes, and chromium and copper break the pattern for a good reason.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Oxygen has four electrons to place in its three 2p orbitals.",
        "Think of passengers boarding an empty bus with double seats: most people take an empty double seat before sitting next to a stranger.",
      ],
      question: {
        kind: "mcq",
        id: "electronic-configuration.oxygen",
        question: "How do oxygen's four 2p electrons arrange themselves?",
        options: [
          {
            text: "One in each orbital first, then the fourth pairs up",
            correct: true,
            feedback: "Yes. ↑↓ ↑ ↑: two unpaired electrons. That's Hund's rule.",
          },
          { text: "Two pairs, leaving one orbital empty", feedback: "Electrons repel; they occupy empty equal-energy orbitals before pairing." },
          { text: "All four in one orbital", feedback: "An orbital can hold at most two electrons (Pauli exclusion principle)." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Rules for filling orbitals",
      statement:
        "**Aufbau principle:** orbitals are filled in order of increasing energy. **Pauli exclusion principle:** no two electrons in an atom can have the same set of four quantum numbers, so an orbital holds at most two electrons, with opposite spins. **Hund's rule of maximum multiplicity:** in orbitals of equal energy, electrons pair up only after each orbital has one electron (with parallel spins).",
    },
    {
      type: "visual",
      visual: "orbital-filling",
      caption: "Slide through Z = 1 to 36 and watch each rule in action. Stop at 24 (Cr) and 29 (Cu) for the two exceptions.",
    },
    {
      type: "predict",
      messages: ["Nitrogen: $1s^2\\,2s^2\\,2p^3$."],
      question: {
        kind: "mcq",
        id: "electronic-configuration.nitrogen",
        question: "How many unpaired electrons?",
        options: [
          { text: "3", correct: true, feedback: "Yes. One in each 2p orbital, all with parallel spins." },
          { text: "1", feedback: "Hund's rule spreads the three 2p electrons over all three orbitals." },
          { text: "0", feedback: "The 2p electrons don't pair until each orbital has one." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Chromium (Z = 24). The aufbau order predicts $[\\ce{Ar}]\\,3d^4\\,4s^2$."],
      question: {
        kind: "mcq",
        id: "electronic-configuration.cr",
        question: "What is chromium's actual configuration?",
        options: [
          { text: "$[\\ce{Ar}]\\,3d^4\\,4s^2$", feedback: "That's the prediction. One electron moves from 4s to 3d to make a half-filled subshell." },
          { text: "$[\\ce{Ar}]\\,3d^5\\,4s^1$", correct: true, feedback: "Yes. A half-filled 3d⁵ subshell is extra stable." },
          { text: "$[\\ce{Ar}]\\,3d^6$", feedback: "Too far: chromium keeps one 4s electron." },
        ],
      },
      after: ["Copper (Z = 29) does the same: $[\\ce{Ar}]\\,3d^{10}\\,4s^1$, not $3d^9\\,4s^2$, for a completely filled d subshell."],
    },
    {
      type: "chat",
      messages: [
        "Why are half-filled and completely filled subshells extra stable? Two reasons.",
        "**Symmetry:** the electron distribution is more symmetrical. **Exchange energy:** electrons with parallel spins in degenerate orbitals can exchange positions, and each exchange releases energy. Half-filled and full subshells have the most possible exchanges.",
      ],
    },
    {
      type: "worked",
      problem: "Write the electronic configurations of (a) K (Z = 19), (b) Fe (Z = 26) and (c) $\\ce{Fe^3+}$.",
      steps: [
        "Order of filling: 1s 2s 2p 3s 3p **4s** 3d. Argon's core, [Ar], covers the first 18 electrons.",
        "(a) K: 19 = 18 + 1, and 4s fills before 3d, so [Ar] 4s¹.",
        "(b) Fe: 26 = 18 + 8. Two go into 4s and six into 3d: [Ar] 3d⁶ 4s².",
        "(c) Ions lose electrons from the **outermost shell first**, and 4s ($n$ = 4) is further out than 3d. So $\\ce{Fe^3+}$ loses both 4s electrons, then one 3d electron: [Ar] 3d⁵.",
      ],
      answer: "(a) [Ar] 4s¹; (b) [Ar] 3d⁶ 4s²; (c) [Ar] 3d⁵, a half-filled 3d subshell, which is why $\\ce{Fe^3+}$ is so stable.",
    },
    {
      type: "explain-it",
      id: "electronic-configuration.explain-cu",
      prompt: "Explain why copper's configuration is [Ar]3d¹⁰4s¹ rather than [Ar]3d⁹4s².",
      modelAnswer:
        "3d and 4s orbitals are very close in energy. Moving one electron from 4s to 3d gives a completely filled 3d¹⁰ subshell. Completely filled (and half-filled) subshells are extra stable because of their symmetrical electron distribution and maximum exchange energy. This extra stability outweighs the small energy cost, so copper is [Ar]3d¹⁰4s¹.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electronic-configuration.exam-pauli",
          question: "State Pauli's exclusion principle.",
          modelAnswer: "No two electrons in an atom can have the same set of all four quantum numbers. (So an orbital holds at most two electrons, with opposite spins.)",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electronic-configuration.exam-ar-cu",
          question:
            "**Assertion (A):** The electronic configuration of copper is $[\\ce{Ar}]\\,3d^{10}\\,4s^1$.\n**Reason (R):** A completely filled d subshell has extra stability due to symmetry and greater exchange energy.",
          options: ar(0, [
            "Correct.",
            "R is the reason for A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electronic-configuration.exam-fe",
          question: "Write the electronic configurations of Fe (Z = 26) and $\\ce{Fe^3+}$. How many unpaired electrons does $\\ce{Fe^3+}$ have?",
          modelAnswer:
            "Fe: $[\\ce{Ar}]\\,3d^6\\,4s^2$.\n$\\ce{Fe^3+}$: remove the two 4s electrons first, then one 3d: $[\\ce{Ar}]\\,3d^5$. Five unpaired electrons.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electronic-configuration.exam-mn",
          question: "How many unpaired electrons does manganese (Z = 25) have?",
          options: [
            { text: "5", correct: true, feedback: "Yes. [Ar] 3d⁵ 4s²: five singly occupied d orbitals." },
            { text: "7", feedback: "The 4s² electrons are paired. Only the 3d⁵ electrons are unpaired." },
            { text: "3", feedback: "Hund's rule puts one electron in each of the five 3d orbitals." },
            { text: "1", feedback: "Five 3d electrons spread over five orbitals: all unpaired." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Aufbau principle", meaning: "In the ground state, orbitals are filled in order of increasing energy." },
        { term: "Pauli exclusion principle", meaning: "No two electrons in an atom can have the same set of four quantum numbers." },
        { term: "Hund's rule", meaning: "Pairing in degenerate orbitals starts only after each has one electron (with parallel spins)." },
        { term: "Exchange energy", meaning: "Stabilising energy released when electrons with parallel spins in degenerate orbitals exchange positions." },
      ],
      points: [
        "Order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s.",
        "Exceptions: Cr [Ar]3d⁵4s¹; Cu [Ar]3d¹⁰4s¹.",
        "Half-filled and completely filled subshells: extra stable (symmetry, exchange energy).",
        "Ions of transition metals lose 4s electrons before 3d (Fe³⁺: [Ar]3d⁵).",
        "Unpaired: N 3, O 2, Cr 6, Mn 5, Fe 4, Cu 1.",
      ],
      mistakes: [
        "Don't fill 3d before 4s.",
        "Don't forget the Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹) exceptions.",
        "Don't pair electrons before each orbital in a subshell has one (Hund's rule).",
      ],
      examTips: [
        "Draw orbital boxes to count unpaired electrons; it avoids mistakes.",
        "Write noble-gas core notation, e.g. [Ne]3s²3p⁴ for S.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electronic-configuration.p-aufbau",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the Aufbau principle and write the order in which orbitals fill up to 3d.",
      "modelAnswer": "Aufbau principle: in the ground state, orbitals are filled in order of increasing energy (the lowest-energy orbital first).\nThe order is 1s, 2s, 2p, 3s, 3p, 4s, 3d, given by the (n + l) rule."
    },
    {
      "id": "electronic-configuration.p-fe",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the electronic configurations of Fe (Z = 26) and $\\ce{Fe^3+}$. How many unpaired electrons does $\\ce{Fe^3+}$ have?",
      "modelAnswer": "Iron's configuration is $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^6\\,4s^2$, or [Ar] $3d^6\\,4s^2$.\nTo form $\\ce{Fe^3+}$, the two 4s electrons are lost first and then one 3d electron, giving [Ar] $3d^5$.\nThe five 3d electrons occupy separate orbitals (Hund's rule), so $\\ce{Fe^3+}$ has five unpaired electrons, a stable half-filled set."
    },
    {
      "id": "electronic-configuration.p-unpaired-n",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The number of unpaired electrons in a nitrogen atom (Z = 7) is",
      "options": [
        {
          "text": "1",
          "feedback": "Hund's rule spreads them out."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "$2p^3$ with one electron in each p orbital (Hund's rule)."
        },
        {
          "text": "0",
          "feedback": "The 2p electrons are unpaired."
        },
        {
          "text": "5",
          "feedback": "Only the three 2p electrons are unpaired."
        }
      ]
    },
    {
      "id": "electronic-configuration.p-ar-4s",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The 4s orbital is filled before the 3d orbitals.\n**Reason (R):** The 4s orbital has a higher energy than the 3d orbitals.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: 4s is lower, because its n + l (4) is less than 3d's (5)."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electronic-configuration.p-case-rules",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Electrons fill orbitals by three rules: the Aufbau principle (lowest energy first), Pauli's exclusion principle (at most two electrons, with opposite spins, per orbital) and Hund's rule (orbitals of the same energy are singly occupied before pairing).",
      "parts": [
        {
          "kind": "mcq",
          "id": "electronic-configuration.p-case-rules-1",
          "question": "The configuration of sulphur (Z = 16) is",
          "options": [
            {
              "text": "$1s^2\\,2s^2\\,2p^6\\,3p^6$",
              "feedback": "3s fills before 3p."
            },
            {
              "text": "$1s^2\\,2s^2\\,2p^6\\,3s^1\\,3p^5$",
              "feedback": "3s fills completely first."
            },
            {
              "text": "$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4$",
              "correct": true,
              "feedback": "16 electrons in order."
            },
            {
              "text": "$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$",
              "feedback": "That's 18 electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronic-configuration.p-case-rules-2",
          "question": "The number of unpaired electrons in an oxygen atom is",
          "options": [
            {
              "text": "1",
              "feedback": "Hund's rule gives two."
            },
            {
              "text": "4",
              "feedback": "One p orbital must hold a pair."
            },
            {
              "text": "0",
              "feedback": "Two remain unpaired."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "$2p^4$: one pair and two singles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronic-configuration.p-case-rules-3",
          "question": "Filling singly before pairing in orbitals of equal energy is",
          "options": [
            {
              "text": "the (n + l) rule",
              "feedback": "That orders subshells."
            },
            {
              "text": "Pauli's principle",
              "feedback": "That's about two electrons per orbital."
            },
            {
              "text": "the Aufbau principle",
              "feedback": "That's about order of energy."
            },
            {
              "text": "Hund's rule",
              "correct": true,
              "feedback": "Maximum multiplicity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electronic-configuration.p-case-rules-4",
          "question": "Two electrons in an atom with all four quantum numbers the same would break",
          "options": [
            {
              "text": "de Broglie's relation",
              "feedback": "It's Pauli's principle."
            },
            {
              "text": "Hund's rule",
              "feedback": "It's Pauli's principle."
            },
            {
              "text": "Pauli's exclusion principle",
              "correct": true,
              "feedback": "No two electrons can share all four."
            },
            {
              "text": "the Aufbau principle",
              "feedback": "It's Pauli's principle."
            }
          ]
        }
      ]
    },
    {
      "id": "electronic-configuration.p-config-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State the Aufbau principle, Pauli's exclusion principle and Hund's rule. (b) Why are half-filled and fully filled subshells extra stable? (c) Write the configurations of Mn (Z = 25) and $\\ce{Zn^2+}$ (Z = 30).",
      "modelAnswer": "(a) Aufbau principle: orbitals are filled in order of increasing energy.\nPauli's exclusion principle: an orbital can hold at most two electrons, and they must have opposite spins; Hund's rule: orbitals of equal energy are singly occupied before any pairing.\n(b) Half-filled and fully filled subshells are symmetrical and have the largest exchange energy, which makes them extra stable.\n(c) Manganese is [Ar] $3d^5\\,4s^2$, with a half-filled 3d subshell.\nZinc loses its two 4s electrons to form $\\ce{Zn^2+}$, which is [Ar] $3d^{10}$, a fully filled 3d subshell with no unpaired electrons."
    },
    {
      "id": "electronic-configuration.p-ions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write the configurations of $\\ce{Mn^2+}$ (Z = 25) and $\\ce{Zn^2+}$ (Z = 30), and give the number of unpaired electrons in each. Why are the 4s electrons lost first?",
      "modelAnswer": "$\\ce{Mn^2+}$ is [Ar] $3d^5$, with five unpaired electrons (one in each 3d orbital).\n$\\ce{Zn^2+}$ is [Ar] $3d^{10}$, with no unpaired electrons.\nOnce the 3d orbitals are occupied, the 4s electrons are the outermost and the highest in energy, so they are removed first when the atom is ionised."
    },
  ],
  // practice-bank:end
};
