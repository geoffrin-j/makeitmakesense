import type { Topic } from "../../schema";
import { ar } from "../shared";

export const modernPeriodicLaw: Topic = {
  id: "modern-periodic-law",
  title: "Modern periodic law and the long form",
  summary: "One discovery fixed Mendeleev's awkward exceptions overnight: order by atomic number, not weight.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Tellurium is heavier than iodine, but has to go first so iodine can sit with the halogens. Mendeleev had to explain this away.",
        "Tellurium's atomic number is 52; iodine's is 53.",
      ],
      question: {
        kind: "mcq",
        id: "modern-periodic-law.te-i",
        question: "What happens if you order elements by atomic number instead?",
        options: [
          {
            text: "Tellurium comes first naturally, and the exception disappears",
            correct: true,
            feedback: "Yes. Ordered by atomic number, there's nothing to explain away.",
          },
          { text: "Iodine comes first", feedback: "52 comes before 53, so tellurium comes first." },
          { text: "Nothing changes", feedback: "It does change things: the anomaly vanishes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In 1913, Henry Moseley studied X-rays given off by elements. The square root of the X-ray frequency rose in a straight line with **atomic number**, not atomic weight.",
        "Atomic number is the number of protons, and equals the number of electrons in a neutral atom. So it's more fundamental than weight.",
      ],
    },
    {
      type: "name-it",
      term: "Modern periodic law",
      statement:
        "The physical and chemical properties of the elements are periodic functions of their atomic numbers.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "modern-periodic-law.ar-k",
        question: "Argon (atomic weight 39.9, Z = 18) is heavier than potassium (39.1, Z = 19). Under the modern law, which comes first?",
        options: [
          { text: "Argon, because its atomic number is lower", correct: true, feedback: "Yes. Order by atomic number: Ar (18) then K (19). Argon joins the noble gases and potassium the alkali metals, exactly where their properties belong." },
          { text: "Potassium, because it is lighter", feedback: "That's the old weight-based order, and it would put the reactive metal potassium among the noble gases. Atomic number puts Ar (18) first." },
          { text: "Either order works", feedback: "Only one order puts each element with its family: Ar (Z = 18) with the noble gases, K (Z = 19) with the alkali metals." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **long form** of the periodic table has 7 horizontal rows, called **periods**, and 18 vertical columns, called **groups** (numbered 1 to 18, IUPAC).",
        "The period number equals the principal quantum number $n$ of the outermost shell. Elements in a group have the same outer electron configuration, which is why they behave alike.",
      ],
    },
    {
      type: "predict",
      messages: ["Period 2 fills the n = 2 shell: its 2s and 2p orbitals."],
      question: {
        kind: "mcq",
        id: "modern-periodic-law.period2",
        question: "How many elements does period 2 hold?",
        options: [
          { text: "8", correct: true, feedback: "Yes. 2s + 2p = 4 orbitals, holding 8 electrons: Li to Ne." },
          { text: "2", feedback: "That's period 1, with just the 1s orbital." },
          { text: "18", feedback: "The n = 2 shell has no d orbitals. 4 orbitals give 8 elements." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Period 3 also has 8 elements. But period 4 has 18."],
      question: {
        kind: "mcq",
        id: "modern-periodic-law.period4",
        question: "Why does period 4 hold 18 elements?",
        options: [
          {
            text: "3d orbitals fill during period 4, between 4s and 4p",
            correct: true,
            feedback: "Yes. 4s + 3d + 4p = 1 + 5 + 3 = 9 orbitals, so 18 elements.",
          },
          { text: "The n = 4 shell's 4d and 4f orbitals fill", feedback: "4d fills in period 5, and 4f in period 6. In period 4, it's the 3d orbitals." },
          { text: "The n = 3 shell fills in period 3 with 18 elements", feedback: "3d is higher in energy than 4s, so it fills **after** 4s, in period 4." },
        ],
      },
      after: ["Period lengths: 2, 8, 8, 18, 18, 32, 32. Period 6 adds the 4f orbitals: 6s + 4f + 5d + 6p = 16 orbitals = 32 elements."],
    },
    {
      type: "worked",
      problem: "Use the order of filling orbitals to show why period 6 contains 32 elements.",
      steps: [
        "Period 6 begins when electrons start entering the $n$ = 6 shell (at caesium) and ends when 6p is full (at radon).",
        "In between, the orbitals filled, in order, are 6s, 4f, 5d and 6p.",
        "Number of orbitals: 6s 1, 4f 7, 5d 5, 6p 3, giving 16 orbitals in total.",
        "Each orbital holds 2 electrons, so 16 × 2 = 32 electrons are added, one per element.",
      ],
      answer: "Period 6 has 32 elements because it fills 16 orbitals (6s, 4f, 5d, 6p). Period lengths 2, 8, 8, 18, 18, 32, 32 all come from this.",
    },
    {
      type: "explain-it",
      id: "modern-periodic-law.explain-groups",
      prompt: "Why do elements in the same group have similar chemical properties?",
      modelAnswer:
        "Elements in the same group have the same outer (valence) shell electron configuration, for example ns¹ for group 1. Chemical properties depend mainly on valence electrons, so elements in a group react in similar ways and form similar compounds.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "modern-periodic-law.exam-law",
          question: "State the modern periodic law.",
          modelAnswer: "The physical and chemical properties of the elements are periodic functions of their atomic numbers.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "modern-periodic-law.exam-ar-groups",
          question:
            "**Assertion (A):** Elements in the same group show similar chemical properties.\n**Reason (R):** Elements in the same group have the same outer electronic configuration.",
          options: ar(0, [
            "Correct. Same valence configuration, similar chemistry.",
            "R is the reason for A.",
            "R is true: e.g. all group 1 elements are ns¹.",
            "A is true: e.g. all alkali metals react with water to give hydroxides.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "modern-periodic-law.exam-sixth",
          question: "Justify, using the orbitals filled, that the sixth period contains 32 elements.",
          modelAnswer:
            "In period 6 (n = 6), the orbitals filled are 6s, 4f, 5d and 6p: 1 + 7 + 5 + 3 = 16 orbitals. Each holds 2 electrons, so 32 elements.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "modern-periodic-law.exam-117",
          question: "Element 117 lies in:",
          options: [
            { text: "Period 7, group 17", correct: true, feedback: "Yes. Its configuration ends 7s² 7p⁵, like the halogens." },
            { text: "Period 7, group 7", feedback: "Count from group 13 for the p-block: 7p⁵ is the fifth p element, group 17." },
            { text: "Period 6, group 17", feedback: "Period 6 ends at element 86 (Rn). 117 is in period 7." },
            { text: "Period 8, group 1", feedback: "Period 7 runs to 118, so 117 is still in period 7." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Modern periodic law", meaning: "The physical and chemical properties of the elements are periodic functions of their atomic numbers." },
        { term: "Period", meaning: "A horizontal row; period number = principal quantum number of the outermost shell." },
        { term: "Group", meaning: "A vertical column (1–18); elements in a group have similar outer electron configurations." },
      ],
      points: [
        "Moseley (1913): √(X-ray frequency) ∝ atomic number.",
        "7 periods, 18 groups (IUPAC numbering).",
        "Period lengths: 2, 8, 8, 18, 18, 32, 32.",
        "Period 4: 4s, 3d, 4p (18). Period 6: 6s, 4f, 5d, 6p (32).",
        "Lanthanoids and actinoids are placed in two rows at the bottom.",
      ],
      mistakes: [
        "Don't put the lanthanoids and actinoids in separate periods; they belong to periods 6 and 7.",
      ],
      examTips: [
        "Number of elements in a period = 2 × number of orbitals being filled.",
        "Use atomic number, not atomic weight, in any modern-table answer.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "modern-periodic-law.p-basis",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "According to the modern periodic law, the properties of elements are a periodic function of their",
      "options": [
        {
          "text": "atomic masses",
          "feedback": "That was Mendeleev's law."
        },
        {
          "text": "numbers of neutrons",
          "feedback": "Isotopes differ in neutrons but are the same element."
        },
        {
          "text": "densities",
          "feedback": "Density isn't the basis."
        },
        {
          "text": "atomic numbers",
          "correct": true,
          "feedback": "Moseley showed atomic number is the basis."
        }
      ]
    },
    {
      "id": "modern-periodic-law.p-case-layout",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The long form of the periodic table has 7 horizontal rows (periods) and 18 vertical columns (groups). The number of elements in a period equals the number of electrons that can fill the orbitals of that period.",
      "parts": [
        {
          "kind": "mcq",
          "id": "modern-periodic-law.p-case-layout-1",
          "question": "The number of elements in Period 3 is",
          "options": [
            {
              "text": "2",
              "feedback": "That's Period 1."
            },
            {
              "text": "8",
              "correct": true,
              "feedback": "3s and 3p: 2 + 6."
            },
            {
              "text": "18",
              "feedback": "That's Period 4."
            },
            {
              "text": "32",
              "feedback": "That's Period 6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "modern-periodic-law.p-case-layout-2",
          "question": "The number of elements in Period 4 is",
          "options": [
            {
              "text": "32",
              "feedback": "That's Period 6."
            },
            {
              "text": "8",
              "feedback": "Period 4 includes the 3d series."
            },
            {
              "text": "10",
              "feedback": "Add the 4s and 4p too."
            },
            {
              "text": "18",
              "correct": true,
              "feedback": "4s, 3d, 4p: 2 + 10 + 6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "modern-periodic-law.p-case-layout-3",
          "question": "Period 6 has 32 elements because it includes",
          "options": [
            {
              "text": "the 5f subshell",
              "feedback": "That's Period 7."
            },
            {
              "text": "the 4f subshell (lanthanoids)",
              "correct": true,
              "feedback": "6s, 4f, 5d, 6p: 2 + 14 + 10 + 6."
            },
            {
              "text": "the 3d subshell",
              "feedback": "That's in Period 4."
            },
            {
              "text": "only s and p subshells",
              "feedback": "That gives 8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "modern-periodic-law.p-case-layout-4",
          "question": "Elements in the same group have the same",
          "options": [
            {
              "text": "atomic mass",
              "feedback": "Masses differ."
            },
            {
              "text": "atomic radius",
              "feedback": "Radius grows down a group."
            },
            {
              "text": "number of shells",
              "feedback": "That's the same period."
            },
            {
              "text": "number of valence electrons",
              "correct": true,
              "feedback": "Hence similar chemistry."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
