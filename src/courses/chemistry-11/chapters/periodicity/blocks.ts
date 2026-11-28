import type { Topic } from "../../schema";
import { ar } from "../shared";

export const blocks: Topic = {
  id: "blocks",
  title: "s, p, d and f blocks",
  summary: "The odd shape of the periodic table isn't design. It's a map of which orbital is filling.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "The periodic table has a strange shape: two tall columns on the left, six on the right, a wide block of ten in the middle, and two long rows parked at the bottom.",
      ],
      question: {
        kind: "mcq",
        id: "blocks.shape",
        question: "What decides that shape?",
        options: [
          { text: "Which type of orbital (s, p, d or f) receives the last electron", correct: true, feedback: "Yes. 2, 6, 10 and 14 columns match the capacities of s, p, d and f subshells." },
          { text: "Whether the element is solid, liquid or gas", feedback: "Physical state doesn't follow the table's shape. The shape follows the orbitals being filled." },
          { text: "The order in which elements were discovered", feedback: "Discovery order is random. The shape comes from electron configurations." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Blocks",
      statement:
        "Elements are divided into four blocks according to the subshell that receives the last electron: **s-block** $ns^{1-2}$ (groups 1, 2), **p-block** $ns^2np^{1-6}$ (groups 13–18), **d-block** $(n-1)d^{1-10}ns^{0-2}$ (groups 3–12) and **f-block** $(n-2)f^{1-14}(n-1)d^{0-1}ns^2$ (lanthanoids and actinoids).",
    },
    {
      type: "visual",
      visual: "periodic-blocks",
      caption: "Tap an element, or use the slider, to see its period, group and block. Highlight one block at a time with the buttons.",
    },
    {
      type: "chat",
      messages: [
        "**s-block:** reactive metals with low ionisation enthalpies, forming +1 or +2 ions. Their compounds (except some of Li and Be) are mainly ionic.",
        "**p-block:** metals, non-metals and metalloids, ending in the very stable noble gases $ns^2np^6$.",
        "**d-block** (transition metals): coloured ions, variable oxidation states, paramagnetism, and they're often catalysts. Zn, Cd and Hg ($(n-1)d^{10}ns^2$) are exceptions without those typical traits.",
      ],
    },
    {
      type: "trap",
      messages: ["Helium is $1s^2$. It sits at the top of group 18, with the noble gases."],
      question: {
        kind: "mcq",
        id: "blocks.helium",
        question: "Which block does helium belong to?",
        options: [
          { text: "p-block, because it's in group 18", feedback: "Its position is group 18, but its last electron enters 1s, so by configuration it's s-block." },
          {
            text: "s-block",
            correct: true,
            feedback: "Yes. It's placed with the noble gases because its shell is complete and it behaves like them.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**f-block:** the lanthanoids (Ce, Z = 58 to Lu, 71) and actinoids (Th, 90 to Lr, 103). Actinoids are radioactive; elements after uranium (92) are **transuranium** elements, made in nuclear reactions.",
        "Across the table: metals (about 78% of elements) on the left, non-metals at the top right, and **metalloids** along the zig-zag between them: Si, Ge, As, Sb, Te.",
      ],
    },
    {
      type: "chat",
      messages: [
        "One trend runs through all the blocks: **metallic character** rises down a group and falls across a period. Group 14 shows it neatly: C (non-metal), Si and Ge (metalloids), Sn and Pb (metals).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "blocks.most-metallic",
        question: "Which of these is the most metallic: Si, P, Sn or S?",
        options: [
          { text: "Sn", correct: true, feedback: "Yes. Tin is furthest down and to the left of these, so it loses electrons most easily." },
          { text: "Si", feedback: "Silicon is a metalloid. Tin, two places below it in group 14, is a true metal." },
          { text: "P", feedback: "Phosphorus is a non-metal, to the right of silicon. Metallic character falls across a period." },
          { text: "S", feedback: "Sulphur is a non-metal, the furthest right of these. Tin is the most metallic." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "blocks.explain-d",
      prompt: "What is meant by the d-block, and why are its elements called transition elements?",
      modelAnswer:
        "The d-block contains elements in which the last electron enters a (n−1)d orbital; they occupy groups 3–12 and have the general configuration (n−1)d¹⁻¹⁰ ns⁰⁻². They're called transition elements because they lie between the highly electropositive s-block metals and the more electronegative p-block elements, forming a bridge (transition) between them.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "blocks.exam-config",
          question: "Write the general outer electronic configuration of d-block elements.",
          modelAnswer: "$(n-1)d^{1-10}\\,ns^{0-2}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "blocks.exam-ar-colour",
          question:
            "**Assertion (A):** Most transition metal ions are coloured.\n**Reason (R):** They have incompletely filled d orbitals.",
          options: ar(0, [
            "Correct. Partly filled d orbitals let them absorb visible light.",
            "R is the explanation of A.",
            "R is true: most have partly filled (n−1)d orbitals.",
            "A is true: e.g. Cu²⁺ is blue, Fe³⁺ yellow-brown.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "blocks.exam-classify",
          question: "Classify into s, p, d or f block: Na, Fe, Cl, Ce, Ba.",
          modelAnswer: "s-block: Na, Ba. p-block: Cl. d-block: Fe. f-block: Ce.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "blocks.exam-hg",
          question: "An element has configuration $[\\ce{Xe}]\\,4f^{14}\\,5d^{10}\\,6s^2$. It is:",
          options: [
            { text: "A d-block element, group 12", correct: true, feedback: "Yes. That's mercury: 10 + 2 = 12, period 6." },
            { text: "An f-block element", feedback: "The 4f is complete and the last electrons went into 5d. It's d-block." },
            { text: "An s-block element, group 2", feedback: "The 6s² looks like group 2, but the 5d¹⁰ makes it d-block: group 12." },
            { text: "A p-block element", feedback: "No 6p electrons yet. It's d-block." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Block", meaning: "A set of elements in which the last electron enters the same type of subshell (s, p, d or f)." },
        { term: "Transition elements", meaning: "d-block elements (groups 3–12)." },
        { term: "Inner transition elements", meaning: "f-block elements: lanthanoids (58–71) and actinoids (90–103)." },
        { term: "Metalloids", meaning: "Elements with properties between metals and non-metals: Si, Ge, As, Sb, Te." },
      ],
      points: [
        "s: ns¹⁻² (groups 1, 2). p: ns²np¹⁻⁶ (13–18).",
        "d: (n−1)d¹⁻¹⁰ ns⁰⁻² (3–12). f: (n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns².",
        "He (1s²) is s-block but placed in group 18.",
        "Transition metals: coloured ions, variable oxidation states, paramagnetism, catalytic activity.",
        "Actinoids are radioactive; elements after U (Z = 92) are transuranium elements.",
        "Metals ~78% of elements; metallic character decreases across, increases down.",
      ],
      mistakes: [
        "Don't call He a p-block element because it's in group 18; it's s-block.",
        "Don't say Zn is a typical transition metal.",
      ],
      examTips: [
        "Zn, Cd, Hg are d-block but show few typical transition properties ((n−1)d¹⁰).",
        "State the block from the subshell of the last electron, not from the group position (He).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "blocks.p-locate-na",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The element with configuration $1s^2\\,2s^2\\,2p^6\\,3s^1$ belongs to",
      "options": [
        {
          "text": "the s-block, group 2, period 3",
          "feedback": "One s electron means group 1."
        },
        {
          "text": "the s-block, group 1, period 2",
          "feedback": "The valence shell is n = 3."
        },
        {
          "text": "the p-block, group 13, period 3",
          "feedback": "The last electron is in an s orbital."
        },
        {
          "text": "the s-block, group 1, period 3",
          "correct": true,
          "feedback": "The last electron enters 3s."
        }
      ]
    },
    {
      "id": "blocks.p-ar-noble",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The noble gases are placed in group 18.\n**Reason (R):** Noble gases are present in air in small amounts.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true but unrelated: their position comes from their full valence shells."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "blocks.p-case-blocks",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Elements are grouped into s-, p-, d- and f-blocks according to the subshell that receives the last electron. s-block metals are very reactive, p-block has metals, non-metals and metalloids, d-block elements are transition metals, and f-block elements are the lanthanoids and actinoids.",
      "parts": [
        {
          "kind": "mcq",
          "id": "blocks.p-case-blocks-1",
          "question": "An element with configuration [Ar] $3d^{10}\\,4s^2$ belongs to the",
          "options": [
            {
              "text": "f-block",
              "feedback": "No f electrons."
            },
            {
              "text": "s-block",
              "feedback": "The last electron added goes into 3d."
            },
            {
              "text": "p-block",
              "feedback": "No p electrons beyond the core."
            },
            {
              "text": "d-block",
              "correct": true,
              "feedback": "The 3d subshell is being filled (zinc)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "blocks.p-case-blocks-2",
          "question": "The general valence configuration of the p-block is",
          "options": [
            {
              "text": "$(n-1)d^{1-10}\\,ns^{1-2}$",
              "feedback": "That's d-block."
            },
            {
              "text": "$ns^2\\,np^{1-6}$",
              "correct": true,
              "feedback": "s filled, p filling."
            },
            {
              "text": "$ns^{1-2}$",
              "feedback": "That's s-block."
            },
            {
              "text": "$(n-2)f^{1-14}$",
              "feedback": "That's f-block."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "blocks.p-case-blocks-3",
          "question": "The lanthanoids and actinoids form the",
          "options": [
            {
              "text": "s-block",
              "feedback": "They fill f orbitals."
            },
            {
              "text": "p-block",
              "feedback": "They fill f orbitals."
            },
            {
              "text": "d-block",
              "feedback": "They fill f orbitals."
            },
            {
              "text": "f-block",
              "correct": true,
              "feedback": "They fill 4f and 5f."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "blocks.p-case-blocks-4",
          "question": "The most reactive metals are found in the",
          "options": [
            {
              "text": "d-block",
              "feedback": "Transition metals are less reactive."
            },
            {
              "text": "s-block",
              "correct": true,
              "feedback": "Alkali and alkaline earth metals."
            },
            {
              "text": "f-block",
              "feedback": "s-block metals are the most reactive."
            },
            {
              "text": "p-block",
              "feedback": "Mostly less reactive metals and non-metals."
            }
          ]
        }
      ]
    },
    {
      "id": "blocks.p-f-block",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why are the lanthanoids and actinoids placed in separate rows at the bottom of the periodic table? Write their general valence configuration.",
      "modelAnswer": "They fill the (n − 2)f subshell and have very similar properties, so placing them in the main table would make it too wide and break the group pattern; they are shown separately (still belonging to periods 6 and 7).\nTheir general configuration is $(n-2)f^{1-14}\\,(n-1)d^{0-1}\\,ns^2$."
    },
  ],
  // practice-bank:end
};
