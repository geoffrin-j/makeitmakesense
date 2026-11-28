import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dBlockConfiguration: Topic = {
  id: "d-block-configuration",
  title: "Position and electronic configuration of the d-block",
  summary: "Iron, copper, chromium, gold: the metals of everyday life sit in the middle of the periodic table, filling their d orbitals one electron at a time.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Zinc sits in the d-block, between copper and gallium. But chemists say zinc is not a transition element."],
      question: {
        kind: "mcq",
        id: "d-block-configuration.zinc",
        question: "Why not?",
        options: [
          {
            text: "Its d orbitals are completely full, both in the atom and in its common ion Zn²⁺",
            correct: true,
            feedback: "Yes. A transition element must have an incompletely filled d subshell in the atom or in a common oxidation state.",
          },
          { text: "It isn't a metal", feedback: "Zinc is a metal. The issue is its full 3d¹⁰ subshell." },
          { text: "It has no d electrons", feedback: "It has ten 3d electrons: a full set." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **d-block** is groups 3–12, in the middle of the periodic table. Here the **d orbitals of the penultimate (n − 1) shell** fill up, after the s orbital of the outer shell.",
        "There are four rows: the **3d series** (Sc to Zn), **4d** (Y to Cd), **5d** (La, then Hf to Hg) and **6d** (Ac, then Rf to Cn).",
        "The general configuration is $(n-1)d^{1-10}\\,ns^{1-2}$. The 4s orbital fills before 3d because it is slightly lower in energy at that point.",
      ],
    },
    {
      type: "name-it",
      term: "Transition element",
      statement:
        "**Transition elements** are elements that have an **incompletely filled d subshell** in their ground state or in any of their common oxidation states. Zn, Cd and Hg (configuration $(n-1)d^{10}ns^2$) have full d subshells in the atom and in their common ions, so they are not regarded as transition elements, though they are studied with them.",
    },
    {
      type: "predict",
      messages: ["Expected: Cr = [Ar] 3d⁴ 4s² and Cu = [Ar] 3d⁹ 4s²."],
      question: {
        kind: "mcq",
        id: "d-block-configuration.cr-cu",
        question: "What are their actual configurations?",
        options: [
          { text: "Cr [Ar] 3d⁵ 4s¹; Cu [Ar] 3d¹⁰ 4s¹", correct: true, feedback: "Yes. Half-filled (d⁵) and fully filled (d¹⁰) subshells are extra stable, and 3d and 4s are very close in energy." },
          { text: "Cr [Ar] 3d⁴ 4s²; Cu [Ar] 3d⁹ 4s²", feedback: "These are the expected ones. One 4s electron moves to 3d to give a stable d⁵ or d¹⁰." },
          { text: "Cr [Ar] 3d⁶; Cu [Ar] 3d¹¹", feedback: "A d subshell holds at most 10 electrons, and 4s keeps one electron." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Scandium (3d¹ 4s²) is a transition element: its atom has an incomplete 3d subshell, even though its only common ion, Sc³⁺, is 3d⁰.",
        "Copper's atom is 3d¹⁰ 4s¹, a full d subshell. But its common ion **Cu²⁺ is 3d⁹**, incomplete, so copper is a transition element. Likewise silver (Ag²⁺, 4d⁹) and gold (Au³⁺, 5d⁸).",
        "When transition metals form ions, they lose **4s electrons first**: Fe ([Ar] 3d⁶ 4s²) → Fe²⁺ [Ar] 3d⁶ → Fe³⁺ [Ar] 3d⁵.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes Fe²⁺ as [Ar] 3d⁴ 4s²."],
      question: {
        kind: "mcq",
        id: "d-block-configuration.ion",
        question: "What's the mistake?",
        options: [
          { text: "The 4s electrons are lost first: Fe²⁺ is [Ar] 3d⁶", correct: true, feedback: "Yes. Once 3d is occupied, 4s is the outer, higher-energy orbital, so it empties first." },
          { text: "Nothing: 3d electrons are lost first", feedback: "4s electrons are removed before 3d." },
          { text: "Fe²⁺ should be [Ar] 3d⁸", feedback: "Iron has 8 electrons beyond argon; Fe²⁺ has 6." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the configurations of (a) Mn (Z = 25), (b) Mn²⁺, (c) Cu⁺ (Cu: Z = 29), and say which have an incomplete d subshell.",
      steps: [
        "(a) Mn: [Ar] 3d⁵ 4s². The 3d is half-filled (incomplete).",
        "(b) Mn²⁺: remove both 4s electrons: [Ar] 3d⁵. Incomplete.",
        "(c) Cu⁺: Cu is [Ar] 3d¹⁰ 4s¹; remove the 4s electron: [Ar] 3d¹⁰. Complete.",
      ],
      answer: "Mn and Mn²⁺ are 3d⁵ (incomplete); Cu⁺ is 3d¹⁰ (complete), which is why Cu⁺ compounds are colourless.",
    },
    {
      type: "explain-it",
      id: "d-block-configuration.explain",
      prompt: "Define transition elements. Explain why Zn, Cd and Hg are not regarded as transition elements, while copper is.",
      modelAnswer:
        "Transition elements are elements that have an incompletely filled d subshell in their ground state or in any of their common oxidation states. Zn, Cd and Hg have the configuration (n−1)d¹⁰ns²; their d subshells are completely filled in the atoms and also in their common M²⁺ ions, so they are not regarded as transition elements. Copper has a completely filled 3d subshell in its atom (3d¹⁰ 4s¹), but its common ion Cu²⁺ has the configuration 3d⁹, an incompletely filled d subshell, so copper is a transition element.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "d-block-configuration.exam-sc",
          question: "On what basis is scandium (Z = 21) a transition element?",
          modelAnswer: "Its atom has an incompletely filled 3d subshell: [Ar] 3d¹ 4s².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "d-block-configuration.exam-ar-cr",
          question:
            "**Assertion (A):** The electronic configuration of chromium is [Ar] 3d⁵ 4s¹.\n**Reason (R):** A half-filled d subshell has extra stability.",
          options: ar(0, [
            "Correct. One 4s electron moves to give the stable d⁵.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "d-block-configuration.exam-ions",
          question: "Write the electronic configurations of Cr³⁺ and Cu²⁺ (Cr: Z = 24, Cu: Z = 29).",
          modelAnswer: "Cr³⁺: [Ar] 3d³ (from [Ar] 3d⁵ 4s¹, losing the 4s electron and two 3d electrons).\nCu²⁺: [Ar] 3d⁹ (from [Ar] 3d¹⁰ 4s¹).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "d-block-configuration.exam-series",
          question: "The 4d series of transition elements runs from",
          options: [
            { text: "Y to Cd", correct: true, feedback: "Yes. Period 5, groups 3–12." },
            { text: "Sc to Zn", feedback: "That's the 3d series." },
            { text: "La to Hg", feedback: "That's the 5d series (with La)." },
            { text: "Ce to Lu", feedback: "That's the 4f series (lanthanoids)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Transition element", meaning: "An element with an incompletely filled d subshell in its ground state or in any of its common oxidation states." }],
      formulas: [{ tex: "(n-1)d^{1-10}\\,ns^{1-2}", note: "General configuration (Pd: 4d¹⁰ 5s⁰)." }],
      points: [
        "Four series: 3d (Sc–Zn), 4d (Y–Cd), 5d (La, Hf–Hg), 6d (Ac, Rf–Cn).",
        "Exceptions: Cr [Ar] 3d⁵ 4s¹; Cu [Ar] 3d¹⁰ 4s¹ (stable d⁵ and d¹⁰).",
        "Ions lose ns electrons before (n−1)d: Fe²⁺ [Ar] 3d⁶, Fe³⁺ [Ar] 3d⁵.",
        "Zn, Cd, Hg: d¹⁰ in atom and ion, not transition elements. Cu (Cu²⁺ d⁹), Ag, Au are.",
      ],
      mistakes: ["Remove 4s electrons before 3d when forming ions.", "Don't call Zn a transition element."],
      examTips: ["Justify 'transition element' by quoting the configuration of the atom or a common ion."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "d-block-configuration.p-cu-config",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The ground-state electronic configuration of copper (Z = 29) is",
      "options": [
        {
          "text": "[Ar] 3d⁸ 4s³",
          "feedback": "An s orbital holds at most two electrons."
        },
        {
          "text": "[Ar] 3d¹⁰ 4s²",
          "feedback": "That's zinc."
        },
        {
          "text": "[Ar] 3d⁹ 4s²",
          "feedback": "That's the expected one; one 4s electron moves to 3d."
        },
        {
          "text": "[Ar] 3d¹⁰ 4s¹",
          "correct": true,
          "feedback": "A full 3d subshell is extra stable."
        }
      ]
    },
    {
      "id": "d-block-configuration.p-why-cu",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Copper has a completely filled 3d subshell in its ground state. Why is it still regarded as a transition element?",
      "modelAnswer": "A transition element has an incompletely filled d subshell in its ground state or in any of its common oxidation states.\nCopper's common ion Cu²⁺ has the configuration 3d⁹, an incomplete d subshell, so copper is a transition element."
    },
    {
      "id": "d-block-configuration.p-case-config",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student lists configurations: Sc [Ar] 3d¹ 4s², Cr [Ar] 3d⁵ 4s¹, Fe [Ar] 3d⁶ 4s², Cu [Ar] 3d¹⁰ 4s¹, Zn [Ar] 3d¹⁰ 4s².",
      "parts": [
        {
          "kind": "mcq",
          "id": "d-block-configuration.p-case-config-1",
          "question": "Which is NOT regarded as a transition element?",
          "options": [
            {
              "text": "Cu",
              "feedback": "Cu²⁺ is 3d⁹."
            },
            {
              "text": "Cr",
              "feedback": "Its 3d is incomplete."
            },
            {
              "text": "Sc",
              "feedback": "Its atom has an incomplete 3d."
            },
            {
              "text": "Zn",
              "correct": true,
              "feedback": "d¹⁰ in the atom and in Zn²⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "d-block-configuration.p-case-config-2",
          "question": "Fe³⁺ has the configuration",
          "options": [
            {
              "text": "[Ar] 3d⁴ 4s¹",
              "feedback": "Both 4s electrons go before any 3d."
            },
            {
              "text": "[Ar] 3d³ 4s²",
              "feedback": "4s electrons are lost first."
            },
            {
              "text": "[Ar] 3d⁶",
              "feedback": "That's Fe²⁺."
            },
            {
              "text": "[Ar] 3d⁵",
              "correct": true,
              "feedback": "Lose 4s² and one 3d electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "d-block-configuration.p-case-config-3",
          "question": "Chromium's configuration is unusual because",
          "options": [
            {
              "text": "chromium has too many electrons",
              "feedback": "It's about stability of d⁵."
            },
            {
              "text": "a half-filled 3d⁵ subshell is extra stable",
              "correct": true,
              "feedback": "One 4s electron moves to 3d."
            },
            {
              "text": "4s is higher than 4p",
              "feedback": "That's not the reason."
            },
            {
              "text": "chromium is radioactive",
              "feedback": "It isn't."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "d-block-configuration.p-case-config-4",
          "question": "The general outer configuration of the d-block is",
          "options": [
            {
              "text": "ns² np¹⁻⁶",
              "feedback": "That's the p-block."
            },
            {
              "text": "(n−1)d¹⁻¹⁰ ns¹⁻²",
              "correct": true,
              "feedback": "Inner d and outer s."
            },
            {
              "text": "nd¹⁻¹⁰ ns²",
              "feedback": "The d subshell is in the penultimate shell."
            },
            {
              "text": "(n−2)f¹⁻¹⁴ ns²",
              "feedback": "That's roughly the f-block."
            }
          ]
        }
      ]
    },
    {
      "id": "d-block-configuration.p-general",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give five general characteristics of transition elements, with a reason or example for each.",
      "modelAnswer": "They are typical metals, hard with high melting and boiling points, because (n−1)d electrons take part in metallic bonding.\nThey show variable oxidation states, because their (n−1)d and ns electrons are close in energy (Mn shows +2 to +7).\nMany of their ions are coloured, because of d–d transitions in partly filled d subshells (Cu²⁺ is blue).\nMany of their compounds are paramagnetic, because of unpaired d electrons (Mn²⁺, 5.92 BM).\nThey form complexes and act as catalysts, because their ions are small, highly charged and have vacant d orbitals (Fe in the Haber process)."
    },
    {
      "id": "d-block-configuration.p-silver",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Silver has the configuration [Kr] 4d¹⁰ 5s¹. Why is it regarded as a transition element?",
      "modelAnswer": "Silver can form Ag²⁺, with the configuration [Kr] 4d⁹, which has an incompletely filled d subshell.\nSince it has an incomplete d subshell in one of its oxidation states, it is a transition element."
    },
  ],
  // practice-bank:end
};
