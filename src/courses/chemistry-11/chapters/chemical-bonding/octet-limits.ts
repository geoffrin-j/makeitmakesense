import type { Topic } from "../../schema";
import { ar } from "../shared";

export const octetLimits: Topic = {
  id: "octet-limits",
  title: "Limitations of the octet rule",
  summary: "Boron settles for six, sulphur takes twelve, and xenon forms compounds. When the octet rule breaks.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Boron trifluoride, $\\ce{BF3}$: boron has 3 valence electrons and forms three B–F single bonds.",
      ],
      question: {
        kind: "mcq",
        id: "octet-limits.bf3",
        question: "How many electrons surround boron?",
        options: [
          { text: "8", feedback: "Count: three single bonds give 3 × 2 = 6 electrons, and boron has no lone pairs left." },
          { text: "6", correct: true, feedback: "Yes. Boron ends up with only 6, and $\\ce{BF3}$ is still a stable compound." },
          { text: "3", feedback: "Each B–F bond is a shared pair, and both electrons count for boron: 3 × 2 = 6." },
        ],
      },
      after: ["So the octet rule isn't a law. It's a useful pattern with clear exceptions."],
    },
    {
      type: "chat",
      messages: [
        "**Incomplete octet:** atoms with fewer than four valence electrons, like Li, Be, B and Al, often end up with fewer than 8. Examples: $\\ce{LiCl}$, $\\ce{BeH2}$, $\\ce{BCl3}$, $\\ce{AlCl3}$.",
        "**Odd-electron molecules:** $\\ce{NO}$ has 11 valence electrons and $\\ce{NO2}$ has 17. With an odd number, someone can't have 8.",
      ],
    },
    {
      type: "predict",
      messages: ["Now the opposite case: phosphorus pentafluoride, $\\ce{PF5}$, with five P–F bonds."],
      question: {
        kind: "mcq",
        id: "octet-limits.pf5",
        question: "How many electrons are around phosphorus?",
        options: [
          { text: "8", feedback: "Five bonds × 2 electrons each is more than 8." },
          { text: "10", correct: true, feedback: "Yes. Phosphorus has an **expanded octet**." },
          { text: "5", feedback: "Both electrons in each bond count for phosphorus: 5 × 2 = 10." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Three kinds of exception, plus some wider problems.",
      term: "Limits of the octet rule",
      statement:
        "**Incomplete octet** (e.g. $\\ce{BCl3}$), **odd-electron molecules** (e.g. $\\ce{NO}$, $\\ce{NO2}$) and **expanded octet** in elements of period 3 onwards (e.g. $\\ce{PF5}$: 10, $\\ce{SF6}$: 12, $\\ce{H2SO4}$: 12 electrons around S).",
    },
    {
      type: "trap",
      messages: ["Why can phosphorus and sulphur go beyond 8, but nitrogen and oxygen can't?"],
      question: {
        kind: "mcq",
        id: "octet-limits.why-expand",
        question: "What lets period 3 elements expand their octet?",
        options: [
          {
            text: "They have more electrons overall",
            feedback: "Having more electrons in inner shells doesn't help. It's about room in the valence shell.",
          },
          {
            text: "They have 3d orbitals available in their valence shell",
            correct: true,
            feedback: "Yes. From period 3 on, d orbitals in the valence shell can also be used for bonding.",
          },
          {
            text: "They are more electronegative",
            feedback: "Nitrogen and oxygen are more electronegative than P and S, yet can't expand. It's about available orbitals.",
          },
        ],
      },
      after: ["Nitrogen's valence shell (n = 2) has only 2s and 2p orbitals: room for 8 and no more. So $\\ce{NCl5}$ doesn't exist, but $\\ce{PCl5}$ does."],
    },
    {
      type: "chat",
      messages: [
        "The theory has wider gaps too. Noble gases do form some compounds: $\\ce{XeF2}$, $\\ce{KrF2}$, $\\ce{XeOF2}$.",
        "And the octet rule says nothing about a molecule's **shape**, or about **how much energy** a bond has. Later theories in this chapter fill those gaps.",
      ],
    },
    {
      type: "worked",
      problem: "Classify each against the octet rule: $\\ce{NH3}$, $\\ce{BCl3}$, $\\ce{SF6}$, $\\ce{NO2}$.",
      steps: [
        "$\\ce{NH3}$: N has 3 bond pairs + 1 lone pair = 8 electrons. **Obeys** the rule.",
        "$\\ce{BCl3}$: B has 3 bond pairs = 6 electrons. **Incomplete octet**.",
        "$\\ce{SF6}$: S has 6 bond pairs = 12 electrons. **Expanded octet** (S is in period 3).",
        "$\\ce{NO2}$: 5 + 6 + 6 = 17 valence electrons, an odd number. **Odd-electron molecule**: N can't have 8.",
      ],
      answer: "NH₃ obeys; BCl₃ incomplete; SF₆ expanded; NO₂ odd-electron.",
    },
    {
      type: "explain-it",
      id: "octet-limits.explain-sf6",
      prompt: "Explain why SF₆ exists but OF₆ does not.",
      modelAnswer:
        "Sulphur is in period 3, so its valence shell (n = 3) has 3d orbitals available, and it can hold 12 electrons around it in SF₆ (an expanded octet). Oxygen is in period 2; its valence shell has only 2s and 2p orbitals, which can hold a maximum of 8 electrons. So oxygen cannot form six bonds, and OF₆ does not exist.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "octet-limits.exam-examples",
          question: "Give one example each of a molecule with an incomplete octet, an odd number of electrons, and an expanded octet.",
          modelAnswer: "Incomplete octet: $\\ce{BCl3}$ (or $\\ce{BeH2}$, LiCl). Odd-electron: $\\ce{NO}$ (or $\\ce{NO2}$). Expanded octet: $\\ce{PF5}$ (or $\\ce{SF6}$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "octet-limits.exam-ar-pcl5",
          question:
            "**Assertion (A):** $\\ce{PCl5}$ does not obey the octet rule.\n**Reason (R):** There are 10 electrons around phosphorus in $\\ce{PCl5}$.",
          options: ar(0, [
            "Correct. Ten electrons around P is an expanded octet.",
            "R explains A directly: 10 is more than 8.",
            "R is true: five P–Cl bonds give 10 electrons around P.",
            "A is true. $\\ce{PCl5}$ is a standard example of an expanded octet.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "octet-limits.exam-drawbacks",
          question: "State any two drawbacks of the octet theory, other than its exceptions.",
          modelAnswer:
            "(1) It cannot explain why noble gases form compounds such as $\\ce{XeF2}$, $\\ce{KrF2}$ and $\\ce{XeOF2}$.\n(2) It does not explain the shapes of molecules, or the relative stability (energy) of molecules.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "octet-limits.exam-sf6",
          question: "How many electrons surround the sulphur atom in $\\ce{SF6}$?",
          options: [
            { text: "6", feedback: "Six bonds × 2 electrons each." },
            { text: "8", feedback: "Sulphur expands its octet here: six bonds give 12." },
            { text: "12", correct: true, feedback: "Yes. 6 S–F bonds × 2 = 12 electrons." },
            { text: "14", feedback: "Sulphur has no lone pairs left in $\\ce{SF6}$; all 6 valence electrons are in bonds." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Incomplete octet", meaning: "The central atom has fewer than 8 electrons (e.g. Be in $\\ce{BeH2}$, B in $\\ce{BCl3}$)." },
        { term: "Odd-electron molecule", meaning: "A molecule with an odd total of valence electrons, so not every atom can have an octet (e.g. $\\ce{NO}$, $\\ce{NO2}$)." },
        { term: "Expanded octet", meaning: "The central atom has more than 8 electrons, using d orbitals (e.g. $\\ce{PF5}$, $\\ce{SF6}$, $\\ce{H2SO4}$)." },
      ],
      points: [
        "Electrons around the central atom: $\\ce{BeH2}$ 4, $\\ce{BCl3}$ 6, $\\ce{PF5}$ 10, $\\ce{SF6}$ 12, $\\ce{H2SO4}$ 12.",
        "Expanded octets occur only from period 3 onwards (3d orbitals available).",
        "Noble gas compounds exist: $\\ce{XeF2}$, $\\ce{KrF2}$, $\\ce{XeOF2}$.",
        "Octet theory explains neither molecular shape nor bond energy.",
      ],
      mistakes: [
        "Don't expand the octet of second-period elements.",
        "Don't say all stable molecules obey the octet rule (BF₃, PCl₅, NO).",
      ],
      examTips: [
        "'Why does $\\ce{NCl5}$ not exist?' Answer: no d orbitals in nitrogen's valence shell (n = 2).",
        "Name one example for each exception; examiners accept any correct one.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "octet-limits.p-ar-sf6",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In $\\ce{SF6}$, the sulphur atom has 12 electrons around it.\n**Reason (R):** Sulphur is a second-period element.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: S is in period 3, so it can use 3d orbitals."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (an expanded octet), but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "octet-limits.p-ar-no2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** $\\ce{NO2}$ has an odd number of electrons.\n**Reason (R):** Odd-electron molecules obey the octet rule.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: an odd number of electrons can't give every atom an octet."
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
  ],
  // practice-bank:end
};
