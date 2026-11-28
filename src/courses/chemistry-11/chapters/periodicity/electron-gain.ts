import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electronGain: Topic = {
  id: "electron-gain",
  title: "Electron gain enthalpy",
  summary: "Fluorine is the most electronegative element, yet chlorine releases more energy grabbing an electron.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Halogens grab electrons eagerly. Fluorine is the most reactive halogen."],
      question: {
        kind: "mcq",
        id: "electron-gain.f-cl",
        question: "Which releases more energy when a gaseous atom gains one electron: F or Cl?",
        options: [
          { text: "Fluorine", feedback: "Most people expect this. But chlorine releases more: −349 vs −328 kJ mol⁻¹." },
          { text: "Chlorine", correct: true, feedback: "Yes. A surprising exception. Let's see why." },
          { text: "Exactly the same", feedback: "They differ: Cl −349, F −328 kJ mol⁻¹." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electron gain enthalpy",
      statement:
        "The enthalpy change when an electron is added to a neutral, isolated gaseous atom to form a negative ion. It can be negative (energy released) or positive (energy needed). It becomes generally more negative across a period and less negative down a group.",
      formula: "\\ce{X(g) + e- -> X-(g)}",
    },
    {
      type: "visual",
      visual: "trends-eg",
      caption: "Group 17 is the most negative of all, and chlorine beats fluorine. Group 18 is positive. Compare groups 16 and 1 too.",
    },
    {
      type: "chat",
      messages: [
        "Why chlorine beats fluorine: fluorine's added electron goes into the small, already crowded n = 2 shell. Strong repulsion from the electrons already there cancels part of the attraction.",
        "Chlorine's n = 3 shell is larger, with more room, so the electron is added with less repulsion. The same happens with oxygen and sulphur.",
      ],
    },
    {
      type: "predict",
      messages: ["Noble gases have full shells. An extra electron would have to start a whole new, higher shell."],
      question: {
        kind: "mcq",
        id: "electron-gain.noble",
        question: "What sign is their electron gain enthalpy?",
        options: [
          { text: "Positive", correct: true, feedback: "Yes. Energy must be supplied: Ne +116, Ar +96 kJ mol⁻¹." },
          { text: "Very negative", feedback: "A full shell has no room; the electron would enter a new, far shell. That costs energy." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Oxygen gains one electron: −141 kJ mol⁻¹. Now add a second electron: $\\ce{O-(g) + e- -> O^2-(g)}$."],
      question: {
        kind: "mcq",
        id: "electron-gain.second",
        question: "What sign does the second electron gain enthalpy have?",
        options: [
          { text: "More negative, because O²⁻ has a noble gas configuration", feedback: "The final configuration is stable, but you're forcing an electron onto an ion that's already negative." },
          { text: "Positive", correct: true, feedback: "Yes. The negative $\\ce{O-}$ ion repels the incoming electron, so energy must be supplied." },
          { text: "Zero", feedback: "Adding an electron to a negative ion costs energy, so it's positive." },
        ],
      },
      after: ["$\\ce{O^2-}$ still exists in solids like MgO, because the lattice enthalpy released pays for it."],
    },
    {
      type: "chat",
      messages: [
        "Older books use **electron affinity**: the energy *released* when an atom gains an electron. It's the same quantity with the opposite sign, so a large positive electron affinity means a large negative electron gain enthalpy.",
      ],
    },
    {
      type: "worked",
      problem: "Arrange O, S, F and Cl in order of increasingly negative electron gain enthalpy, and explain the two surprises.",
      steps: [
        "Values (kJ mol⁻¹): O −141, S −200, F −328, Cl −349.",
        "Halogens are more negative than group 16: they need just one electron to complete their shell.",
        "Surprise 1: Cl is more negative than F. Surprise 2: S is more negative than O. In both, the second-period atom is so small that the new electron is repelled strongly by the electrons already crowded into n = 2.",
      ],
      answer: "O < S < F < Cl (least to most negative). The third-period element beats the second-period one in both groups.",
    },
    {
      type: "explain-it",
      id: "electron-gain.explain-cl",
      prompt: "Explain why chlorine has a more negative electron gain enthalpy than fluorine.",
      modelAnswer:
        "When an electron is added to fluorine, it enters the small 2p subshell, which already holds many electrons close together. The strong electron–electron repulsion reduces the energy released. In chlorine the electron enters the larger 3p subshell, where repulsion is much less. So more energy is released for chlorine (−349 kJ mol⁻¹) than fluorine (−328 kJ mol⁻¹).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electron-gain.exam-noble",
          question: "Why do noble gases have large positive electron gain enthalpies?",
          modelAnswer: "Their valence shells are complete, so an added electron must enter the next higher shell, giving a very unstable configuration. Energy must be supplied.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electron-gain.exam-ar-cl-f",
          question:
            "**Assertion (A):** Chlorine has a more negative electron gain enthalpy than fluorine.\n**Reason (R):** In fluorine, the added electron enters the small 2p subshell and experiences strong electron–electron repulsion.",
          options: ar(0, [
            "Correct. The crowded 2p subshell of F explains it.",
            "R is the explanation of A.",
            "R is true.",
            "A is true: −349 vs −328 kJ mol⁻¹.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electron-gain.exam-pairs",
          question: "Which has the more negative electron gain enthalpy in each pair: (a) O or F, (b) F or Cl? Give reasons.",
          modelAnswer:
            "(a) F: across a period nuclear charge increases and F gains a stable noble-gas configuration by adding one electron.\n(b) Cl: the added electron enters the larger 3p subshell, with less repulsion than in fluorine's small 2p subshell.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electron-gain.exam-order",
          question: "The correct order of electron gain enthalpy (most negative first) is:",
          options: [
            { text: "Cl > F > Br > I", correct: true, feedback: "Yes. −349, −328, −325, −295 kJ mol⁻¹." },
            { text: "F > Cl > Br > I", feedback: "This follows the 'general' trend, but chlorine is more negative than fluorine." },
            { text: "I > Br > Cl > F", feedback: "Reversed. Electron gain enthalpy becomes less negative down the group (after Cl)." },
            { text: "Cl > Br > F > I", feedback: "F (−328) is slightly more negative than Br (−325)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Electron gain enthalpy",
          meaning: "Enthalpy change when an electron is added to a neutral isolated gaseous atom to form a negative ion.",
        },
        {
          term: "Electron affinity",
          meaning: "Older term: the negative of the electron gain enthalpy (positive when energy is released).",
        },
      ],
      formulas: [
        { tex: "\\ce{X(g) + e- -> X-(g)}", note: "Can be exothermic (negative) or endothermic (positive).", units: "kJ mol⁻¹; negative when energy is released" },
      ],
      points: [
        "Generally more negative across a period; less negative down a group.",
        "Halogens: most negative. Cl −349 > F −328 > Br −325 > I −295 kJ mol⁻¹.",
        "Group 16: S −200 > O −141 (same reason).",
        "Noble gases: positive (He +48, Ne +116).",
        "Second electron gain enthalpy is always positive (adding e⁻ to an anion).",
      ],
      mistakes: [
        "Don't say F has the most negative $\\Delta_{eg}H$; it's Cl.",
      ],
      examTips: [
        "Explain the F/Cl and O/S anomalies with 'small size, electron–electron repulsion in the compact 2p subshell'.",
        "Don't confuse electron gain enthalpy (energy, measurable) with electronegativity (a tendency in compounds).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electron-gain.p-o-vs-s",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which has the more negative electron gain enthalpy?",
      "options": [
        {
          "text": "Neither gains electrons",
          "feedback": "Both have negative values."
        },
        {
          "text": "Both are equal",
          "feedback": "S is more negative."
        },
        {
          "text": "O",
          "feedback": "O is smaller, but electron repulsion makes its value less negative than S."
        },
        {
          "text": "S",
          "correct": true,
          "feedback": "Oxygen's small, crowded 2p shell repels the incoming electron."
        }
      ]
    },
    {
      "id": "electron-gain.p-ar-noble",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Noble gases have large positive electron gain enthalpies.\n**Reason (R):** An added electron would have to enter a new, higher shell.",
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
      "id": "electron-gain.p-trend",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Define electron gain enthalpy. Why does it become more negative across a period? Why do noble gases have positive values?",
      "modelAnswer": "Electron gain enthalpy is the enthalpy change when an electron is added to an isolated gaseous atom to form a negative ion.\nAcross a period, nuclear charge increases and atoms get smaller, so an added electron is attracted more strongly and more energy is released.\nNoble gases have full valence shells, so an added electron must enter a new shell far from the nucleus; energy has to be supplied, making the value positive."
    },
    {
      "id": "electron-gain.p-ege-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define electron gain enthalpy. (b) Describe its trend across a period and down a group. (c) Why is the electron gain enthalpy of oxygen less negative than that of sulphur? (d) Why do group 2 elements and nitrogen have values that are positive or close to zero?",
      "modelAnswer": "(a) Electron gain enthalpy is the enthalpy change when an isolated gaseous atom accepts an electron to form a gaseous anion.\n(b) It generally becomes more negative across a period, as nuclear charge increases and size decreases.\nDown a group it generally becomes less negative, because the added electron goes further from the nucleus.\n(c) Oxygen is very small, so an extra electron entering its crowded 2p subshell suffers strong repulsion from the electrons already there; sulphur's larger 3p subshell has room, so it releases more energy.\n(d) Group 2 elements have a filled $ns^2$ subshell and nitrogen a stable half-filled $2p^3$, so an added electron must enter a higher-energy orbital or break a stable arrangement."
    },
    {
      "id": "electron-gain.p-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these has a positive electron gain enthalpy?",
      "options": [
        {
          "text": "Cl",
          "feedback": "Strongly negative."
        },
        {
          "text": "S",
          "feedback": "Negative."
        },
        {
          "text": "Ne",
          "correct": true,
          "feedback": "An added electron must enter the 3s shell."
        },
        {
          "text": "O",
          "feedback": "Negative (first electron gain)."
        }
      ]
    },
    {
      "id": "electron-gain.p-o-s-explain",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is the electron gain enthalpy of oxygen less negative than that of sulphur, even though oxygen is above sulphur in the group?",
      "modelAnswer": "Oxygen is very small, so its 2p subshell is compact and the added electron is strongly repelled by the electrons already there.\nIn sulphur the 3p subshell is larger, repulsion is less, so more energy is released when sulphur gains an electron."
    },
    {
      "id": "electron-gain.p-case-data",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Four elements A, B, C and D have these first ionisation enthalpies and electron gain enthalpies (kJ mol⁻¹): A: 2081, +48; B: 520, −60; C: 1681, −328; D: 738, +40.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electron-gain.p-case-data-1",
          "question": "Which element is a noble gas?",
          "options": [
            {
              "text": "D",
              "feedback": "D's IE is too low for a noble gas."
            },
            {
              "text": "B",
              "feedback": "B loses electrons easily."
            },
            {
              "text": "A",
              "correct": true,
              "feedback": "Very high IE and positive electron gain enthalpy."
            },
            {
              "text": "C",
              "feedback": "C readily gains an electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-gain.p-case-data-2",
          "question": "Which is the most reactive metal?",
          "options": [
            {
              "text": "C",
              "feedback": "C is a non-metal."
            },
            {
              "text": "B",
              "correct": true,
              "feedback": "Lowest IE: an alkali metal."
            },
            {
              "text": "A",
              "feedback": "A is a noble gas."
            },
            {
              "text": "D",
              "feedback": "D's IE is higher than B's."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-gain.p-case-data-3",
          "question": "Which is the most reactive non-metal?",
          "options": [
            {
              "text": "D",
              "feedback": "D has a positive value."
            },
            {
              "text": "A",
              "feedback": "A doesn't gain electrons."
            },
            {
              "text": "C",
              "correct": true,
              "feedback": "Most negative electron gain enthalpy: a halogen."
            },
            {
              "text": "B",
              "feedback": "B is a metal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electron-gain.p-case-data-4",
          "question": "Element D most likely forms ions of charge",
          "options": [
            {
              "text": "+1",
              "feedback": "Its pattern fits group 2."
            },
            {
              "text": "+2",
              "correct": true,
              "feedback": "An alkaline earth metal (738 is Mg-like)."
            },
            {
              "text": "−1",
              "feedback": "Positive electron gain enthalpy: it doesn't gain electrons."
            },
            {
              "text": "−2",
              "feedback": "It's a metal."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
