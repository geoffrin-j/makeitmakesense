import type { Topic } from "../../schema";
import { ar } from "../shared";

export const configurationPosition: Topic = {
  id: "configuration-position",
  title: "Electron configuration and position",
  summary: "Give me an element's electron configuration, and I'll tell you its period and group.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Sodium is $1s^2\\,2s^2\\,2p^6\\,3s^1$. It sits in period 3, group 1."],
      question: {
        kind: "mcq",
        id: "configuration-position.na",
        question: "Which part of the configuration tells you the period?",
        options: [
          { text: "The highest shell number, n = 3", correct: true, feedback: "Yes. The period equals the principal quantum number of the outermost shell." },
          { text: "The total number of electrons, 11", feedback: "That's the atomic number. The period comes from the outermost shell, n = 3." },
          { text: "The number of p electrons", feedback: "Look at the outermost shell: 3s, so n = 3." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now the group. For the **s-block** (groups 1 and 2), the group number equals the number of $ns$ electrons.",
        "For the **p-block**, group = 10 + (number of $ns$ + $np$ electrons). For the **d-block**, group = number of $(n-1)d$ + $ns$ electrons.",
      ],
    },
    {
      type: "predict",
      messages: ["Chlorine: $[\\ce{Ne}]\\,3s^2\\,3p^5$."],
      question: {
        kind: "mcq",
        id: "configuration-position.cl",
        question: "Which group?",
        options: [
          { text: "Group 7", feedback: "That's the old numbering idea. With groups 1–18, add 10 for the p-block: 10 + 7." },
          { text: "Group 17", correct: true, feedback: "Yes. 10 + (2 + 5) = 17. Period 3, from 3s and 3p." },
          { text: "Group 5", feedback: "Count both the s and p electrons in the outer shell: 2 + 5 = 7, then add 10." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Locating an element",
      statement:
        "**Period** = principal quantum number of the outermost shell. **Group:** s-block = number of $ns$ electrons; p-block = 10 + $ns$ + $np$ electrons; d-block = $(n-1)d$ + $ns$ electrons.",
    },
    {
      type: "trap",
      messages: ["Iron: $[\\ce{Ar}]\\,3d^6\\,4s^2$."],
      question: {
        kind: "mcq",
        id: "configuration-position.fe",
        question: "Which group is iron in?",
        options: [
          { text: "Group 2, from the 4s²", feedback: "That rule is for the s-block. Iron's last electrons go into 3d, so it's d-block: count d and s." },
          { text: "Group 8", correct: true, feedback: "Yes. 6 + 2 = 8. Period 4." },
          { text: "Group 6, from the 3d⁶", feedback: "For the d-block, add the ns electrons too: 6 + 2." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "This is why groups behave alike. Every alkali metal ends $ns^1$; every halogen ends $ns^2np^5$; every noble gas (except He) ends $ns^2np^6$.",
      ],
    },
    {
      type: "chat",
      messages: [
        "The f-block is the one exception to the counting rules. All lanthanoids and actinoids belong to group 3; they're printed in two rows at the bottom only to keep the table a sensible width.",
      ],
    },
    {
      type: "worked",
      problem: "Find the period, block and group of the elements with (a) Z = 34 and (b) Z = 29.",
      steps: [
        "(a) Z = 34: [Ar] 3d¹⁰ 4s² 4p⁴. Outermost shell $n$ = 4 → **period 4**. Last electron in 4p → **p-block**.",
        "Group = 10 + (ns + np electrons) = 10 + (2 + 4) = **16**. It's selenium, below oxygen and sulphur.",
        "(b) Z = 29: [Ar] 3d¹⁰ 4s¹ (copper's exception). Period 4; last electrons in 3d → **d-block**.",
        "Group = (n−1)d + ns electrons = 10 + 1 = **11**.",
      ],
      answer: "(a) Period 4, p-block, group 16 (Se); (b) period 4, d-block, group 11 (Cu).",
    },
    {
      type: "explain-it",
      id: "configuration-position.explain-locate",
      prompt: "Explain how you would find the period and group of an element from its electronic configuration, using phosphorus (Z = 15) as an example.",
      modelAnswer:
        "Phosphorus is 1s² 2s² 2p⁶ 3s² 3p³. The outermost shell is n = 3, so it's in period 3. The last electron enters a p orbital, so it's in the p-block, and its group number is 10 + (2 + 3) = 15.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "configuration-position.exam-ns1",
          question: "Write the general outer electronic configuration of group 1 and group 17 elements.",
          modelAnswer: "Group 1: $ns^1$. Group 17: $ns^2np^5$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "configuration-position.exam-ar-s",
          question:
            "**Assertion (A):** The element with configuration $[\\ce{Ne}]\\,3s^2\\,3p^4$ belongs to group 16.\n**Reason (R):** For p-block elements, group number = 10 + number of $ns$ and $np$ electrons.",
          options: ar(0, [
            "Correct. 10 + (2 + 4) = 16.",
            "R is the rule that gives A.",
            "R is true for the p-block.",
            "A is true: that's sulphur, group 16.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "configuration-position.exam-cu",
          question: "Find the period, group and block of copper (Z = 29), whose configuration is $[\\ce{Ar}]\\,3d^{10}\\,4s^1$.",
          modelAnswer: "Outermost shell n = 4: period 4. Last electron in 3d: d-block. Group = 10 + 1 = 11.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "configuration-position.exam-se",
          question: "An element has configuration $[\\ce{Ar}]\\,3d^{10}\\,4s^2\\,4p^4$. Its position is:",
          options: [
            { text: "Period 4, group 16", correct: true, feedback: "Yes. p-block: 10 + (2 + 4) = 16. That's selenium." },
            { text: "Period 4, group 6", feedback: "Don't stop at the p electrons: add the s electrons and 10." },
            { text: "Period 3, group 16", feedback: "The outermost shell is n = 4." },
            { text: "Period 4, group 26", feedback: "The filled 3d¹⁰ isn't counted for p-block groups. Use 10 + ns + np." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Period", meaning: "A horizontal row of the periodic table; its number equals the principal quantum number (n) of the outermost shell." },
        { term: "Group", meaning: "A vertical column of elements with the same outer electronic configuration, and so similar chemical properties." },
        { term: "Block", meaning: "The set of elements (s, p, d or f) in which the last electron enters the same type of subshell." },
        { term: "Valence electrons", meaning: "The electrons in the outermost shell (and, for d-block elements, the (n − 1)d electrons) that take part in bonding." },
      ],
      points: [
        "Period = principal quantum number (n) of the outermost shell.",
        "s-block: group = number of ns electrons (1 or 2).",
        "p-block: group = 10 + (ns + np electrons).",
        "d-block: group = (n − 1)d + ns electrons.",
        "Group 1: ns¹; group 2: ns²; group 17: ns²np⁵; group 18: ns²np⁶ (He: 1s²).",
        "Same outer configuration → similar properties.",
      ],
      mistakes: [
        "Don't decide the block from the outermost shell; use the subshell of the last electron.",
      ],
      examTips: [
        "Write the configuration first, then state period and group separately with reasons.",
        "For d-block elements, don't forget the ns electrons (Fe: 6 + 2 = group 8).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "configuration-position.p-z17",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the electronic configuration of the element with Z = 17, and give its period, group and block.",
      "modelAnswer": "The configuration is $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5$.\nThe valence shell is n = 3 with 7 electrons in 3s and 3p, so it is in period 3, group 17, p-block (chlorine)."
    },
    {
      "id": "configuration-position.p-four-elements",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain how the period and group of an element are found from its configuration. Find the period, group and block of the elements with Z = 11, 16, 26 and 35.",
      "modelAnswer": "The period is the principal quantum number of the outermost (valence) shell; for s- and p-block elements, the group is the number of valence electrons (plus 10 for the p-block), and for d-block elements it is the number of $(n-1)d$ plus $ns$ electrons.\nZ = 11 is [Ne] $3s^1$: period 3, group 1, s-block (sodium).\nZ = 16 is [Ne] $3s^2\\,3p^4$: period 3, group 16, p-block (sulphur).\nZ = 26 is [Ar] $3d^6\\,4s^2$: period 4, group 8, d-block (iron).\nZ = 35 is [Ar] $3d^{10}\\,4s^2\\,4p^5$: period 4, group 17, p-block (bromine)."
    },
    {
      "id": "configuration-position.p-z31",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The element with atomic number 31 is in",
      "options": [
        {
          "text": "group 1, period 5",
          "feedback": "Z = 37 is in period 5."
        },
        {
          "text": "group 13, period 4",
          "correct": true,
          "feedback": "[Ar] $3d^{10}\\,4s^2\\,4p^1$ (gallium)."
        },
        {
          "text": "group 13, period 3",
          "feedback": "Its valence shell is n = 4."
        },
        {
          "text": "group 3, period 4",
          "feedback": "The 3d is full; the last electron enters 4p."
        }
      ]
    },
    {
      "id": "configuration-position.p-predict-s",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An element X has configuration [Ne] $3s^2\\,3p^4$. Give its period, group and block, say whether it is a metal or non-metal, and write the formulas of its hydride and its two common oxides.",
      "modelAnswer": "X is in period 3, group 16, p-block (it is sulphur).\nWith six valence electrons and a high electronegativity, it is a non-metal that gains two electrons or shares two, showing a valency of 2.\nIts hydride is $\\ce{H2X}$ ($\\ce{H2S}$), and its common oxides are $\\ce{XO2}$ and $\\ce{XO3}$ ($\\ce{SO2}$ and $\\ce{SO3}$)."
    },
    {
      "id": "configuration-position.p-case-z",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The position of an element follows from its configuration: the period is the outermost shell number, and the block is the subshell receiving the last electron.",
      "parts": [
        {
          "kind": "mcq",
          "id": "configuration-position.p-case-z-1",
          "question": "Z = 37 is in",
          "options": [
            {
              "text": "period 4, group 1",
              "feedback": "Its outer shell is n = 5."
            },
            {
              "text": "period 5, group 2",
              "feedback": "Only one 5s electron."
            },
            {
              "text": "period 5, group 1",
              "correct": true,
              "feedback": "[Kr] $5s^1$ (rubidium)."
            },
            {
              "text": "period 5, group 17",
              "feedback": "One valence electron: group 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "configuration-position.p-case-z-2",
          "question": "Z = 52 is in",
          "options": [
            {
              "text": "period 5, group 14",
              "feedback": "Six valence electrons."
            },
            {
              "text": "period 5, group 6",
              "feedback": "The 4d is full; count s and p."
            },
            {
              "text": "period 5, group 16",
              "correct": true,
              "feedback": "[Kr] $4d^{10}\\,5s^2\\,5p^4$ (tellurium)."
            },
            {
              "text": "period 4, group 16",
              "feedback": "Its outer shell is n = 5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "configuration-position.p-case-z-3",
          "question": "An element in period 4 with configuration ending $3d^5\\,4s^2$ is in group",
          "options": [
            {
              "text": "2",
              "feedback": "Count the 3d electrons too."
            },
            {
              "text": "17",
              "feedback": "It's a d-block element."
            },
            {
              "text": "7",
              "correct": true,
              "feedback": "5 + 2 for a d-block element."
            },
            {
              "text": "5",
              "feedback": "Add the 4s electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "configuration-position.p-case-z-4",
          "question": "An element with configuration $ns^2\\,np^6$ is a",
          "options": [
            {
              "text": "transition metal",
              "feedback": "No d electrons."
            },
            {
              "text": "noble gas",
              "correct": true,
              "feedback": "Full valence shell."
            },
            {
              "text": "halogen",
              "feedback": "Halogens are $ns^2np^5$."
            },
            {
              "text": "alkali metal",
              "feedback": "That's $ns^1$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
