import type { Topic } from "../../schema";
import { ar } from "../shared";

export const isotopes: Topic = {
  id: "isotopes",
  title: "Atomic number, isotopes and isobars",
  summary: "Carbon-12 and carbon-14 are both carbon, but one of them lets archaeologists date ancient bones.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: [
        "Archaeologists date old bones and wood using carbon-14. Ordinary carbon is carbon-12. Both are carbon: same chemistry, same place in the periodic table.",
      ],
      question: {
        kind: "mcq",
        id: "isotopes.c14",
        question: "What's different between a carbon-12 and a carbon-14 atom?",
        options: [
          { text: "The number of neutrons", correct: true, feedback: "Yes. Both have 6 protons; C-12 has 6 neutrons and C-14 has 8." },
          { text: "The number of protons", feedback: "Changing the protons changes the element. Both have 6 protons." },
          { text: "The number of electrons", feedback: "Neutral C-12 and C-14 both have 6 electrons." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Atomic number and mass number",
      statement:
        "**Atomic number** $Z$ = number of protons in the nucleus (= number of electrons in a neutral atom). **Mass number** $A$ = protons + neutrons (the nucleons). Number of neutrons = $A - Z$. An atom is written $^A_Z\\text{X}$, e.g. $^{35}_{17}\\text{Cl}$.",
    },
    {
      type: "worked",
      problem: "An atom has 26 protons and 30 neutrons. (a) Write its symbol. (b) How many electrons does its 3+ ion have?",
      steps: [
        "Atomic number $Z$ = protons = 26, which is iron (Fe).",
        "Mass number $A$ = protons + neutrons = 26 + 30 = 56. Symbol: $^{56}_{26}\\text{Fe}$.",
        "A neutral atom has 26 electrons. A 3+ charge means 3 electrons have been lost: 26 − 3 = 23.",
      ],
      answer: "(a) $^{56}_{26}\\text{Fe}$; (b) $\\ce{Fe^3+}$ has 23 electrons (26 protons, 30 neutrons unchanged).",
    },
    {
      type: "chat",
      messages: [
        "**Isotopes:** atoms of the same element (same $Z$) with different mass numbers. Hydrogen has protium (¹H), deuterium (²H, D) and tritium (³H, T).",
        "Isotopes have the same number of electrons, so their chemical properties are the same.",
        "**Isobars:** atoms of different elements with the same mass number, e.g. $^{14}_{6}\\text{C}$ and $^{14}_{7}\\text{N}$.",
      ],
    },
    {
      type: "predict",
      messages: ["Take the chloride ion, $^{35}_{17}\\text{Cl}^-$."],
      question: {
        kind: "mcq",
        id: "isotopes.chloride",
        question: "How many protons, neutrons and electrons does it have?",
        options: [
          { text: "17 p, 18 n, 18 e", correct: true, feedback: "Yes. n = 35 − 17 = 18; one extra electron for the − charge." },
          { text: "17 p, 18 n, 17 e", feedback: "The minus sign means one extra electron: 18." },
          { text: "17 p, 35 n, 18 e", feedback: "35 is the mass number (protons + neutrons). Neutrons = 35 − 17." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$^{14}_{6}\\text{C}$ and $^{14}_{7}\\text{N}$."],
      question: {
        kind: "mcq",
        id: "isotopes.isobars",
        question: "These two atoms are:",
        options: [
          { text: "Isotopes", feedback: "Isotopes are the same element. These are different elements (Z = 6 and 7)." },
          { text: "Isobars", correct: true, feedback: "Yes. Same mass number (14), different atomic numbers." },
          { text: "Isoelectronic", feedback: "They have 6 and 7 electrons: not the same number." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One more family worth knowing: **isoelectronic species** have the same number of electrons. $\\ce{O^2-}$, $\\ce{F-}$, Ne, $\\ce{Na+}$ and $\\ce{Mg^2+}$ all have 10.",
        "To check, start from the atomic number and adjust for the charge: add electrons for a negative charge, subtract for a positive one.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "isotopes.isoelectronic",
        question: "Which of these is **not** isoelectronic with neon (10 electrons)?",
        options: [
          { text: "$\\ce{K+}$", correct: true, feedback: "Right. Potassium has 19 electrons, so $\\ce{K+}$ has 18, like argon, not neon." },
          { text: "$\\ce{Na+}$", feedback: "Sodium has 11 electrons; losing one leaves 10, the same as neon." },
          { text: "$\\ce{O^2-}$", feedback: "Oxygen has 8 electrons; gaining two gives 10, the same as neon." },
          { text: "$\\ce{Al^3+}$", feedback: "Aluminium has 13 electrons; losing three leaves 10, the same as neon." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "isotopes.explain-chemistry",
      prompt: "Why do isotopes of an element have the same chemical properties but different physical properties like mass?",
      modelAnswer:
        "Chemical properties depend on the number of electrons, which is set by the number of protons. Isotopes have the same number of protons and electrons, so they react in the same way. They differ only in the number of neutrons, which changes the mass of the nucleus and so affects mass-dependent physical properties.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "isotopes.exam-isobars",
          question: "Define isobars and give one example.",
          modelAnswer: "Atoms of different elements with the same mass number but different atomic numbers, e.g. ¹⁴C and ¹⁴N.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "isotopes.exam-ar-chemistry",
          question:
            "**Assertion (A):** Isotopes of an element have the same chemical properties.\n**Reason (R):** Isotopes have the same number of electrons and the same electronic configuration.",
          options: ar(0, [
            "Correct. Chemistry is decided by electrons.",
            "R is the reason for A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "isotopes.exam-symbols",
          question: "Write the complete symbol of the atom with (a) Z = 6, A = 14 and (b) Z = 26, A = 56. Find the neutrons in each.",
          modelAnswer: "(a) $^{14}_{6}\\text{C}$, 8 neutrons. (b) $^{56}_{26}\\text{Fe}$, 30 neutrons.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "isotopes.exam-ion",
          question: "An ion has 16 protons, 16 neutrons and 18 electrons. Its symbol is:",
          options: [
            { text: "$^{32}_{16}\\text{S}^{2-}$", correct: true, feedback: "Yes. Z = 16 (sulphur), A = 32, two extra electrons." },
            { text: "$^{32}_{16}\\text{S}^{2+}$", feedback: "18 electrons with 16 protons means a negative charge." },
            { text: "$^{34}_{18}\\text{Ar}$", feedback: "The element is set by the protons (16), not the electrons." },
            { text: "$^{16}_{16}\\text{S}^{2-}$", feedback: "Mass number = protons + neutrons = 32." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Atomic number (Z)", meaning: "Number of protons in the nucleus (= electrons in a neutral atom)." },
        { term: "Mass number (A)", meaning: "Number of protons + neutrons (nucleons) in the nucleus." },
        { term: "Isotopes", meaning: "Atoms with the same atomic number but different mass numbers." },
        { term: "Isobars", meaning: "Atoms of different elements with the same mass number." },
      ],
      formulas: [
        { tex: "\\text{neutrons} = A - Z", note: "Notation: $^A_Z\\text{X}$." },
      ],
      points: [
        "Hydrogen isotopes: protium ¹H (0 n), deuterium ²H (1 n), tritium ³H (2 n).",
        "Carbon: ¹²C (6 n), ¹³C (7 n), ¹⁴C (8 n).",
        "Isotopes: same chemical properties (same electrons).",
        "Ions: electrons = Z − charge (e.g. Cl⁻: 17 + 1 = 18).",
      ],
      mistakes: [
        "Don't change the proton number for ions.",
        "Don't confuse isotopes (same Z) with isobars (same A).",
      ],
      examTips: [
        "Superscript (left) = mass number; subscript (left) = atomic number.",
        "For ions, adjust only the electron count, never the protons.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "isotopes.p-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Isotopes of an element have",
      "options": [
        {
          "text": "the same mass number but different atomic numbers",
          "feedback": "Those are isobars."
        },
        {
          "text": "the same number of neutrons",
          "feedback": "Those are isotones."
        },
        {
          "text": "the same atomic number but different mass numbers",
          "correct": true,
          "feedback": "Different numbers of neutrons."
        },
        {
          "text": "different numbers of protons",
          "feedback": "Then they'd be different elements."
        }
      ]
    },
    {
      "id": "isotopes.p-ar-physical",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Isotopes of an element have slightly different physical properties, such as density.\n**Reason (R):** Isotopes have different numbers of neutrons, and so different masses.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "isotopes.p-isobars",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define isobars and isotones, with one example of each.",
      "modelAnswer": "Isobars are atoms of different elements with the same mass number but different atomic numbers, for example argon-40 and calcium-40.\nIsotones are atoms with the same number of neutrons but different atomic numbers, for example carbon-13 and nitrogen-14 (7 neutrons each)."
    },
  ],
  // practice-bank:end
};
