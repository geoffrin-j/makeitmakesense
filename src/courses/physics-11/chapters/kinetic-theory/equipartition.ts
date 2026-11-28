import type { Topic } from "../../schema";
import { ar } from "../shared";

export const equipartition: Topic = {
  id: "equipartition",
  title: "Degrees of freedom and equipartition of energy",
  summary: "An oxygen molecule can move, and it can also tumble. Every way it can hold energy gets an equal share.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A helium atom is a tiny ball. An oxygen molecule is two atoms joined, like a dumbbell."],
      question: {
        kind: "mcq",
        id: "equipartition.dumbbell",
        question: "At the same temperature, which has more energy on average?",
        options: [
          {
            text: "The oxygen molecule: it can also rotate",
            correct: true,
            feedback: "Yes. Both have the same translational KE, $\\frac{3}{2}k_BT$, but the dumbbell also stores energy in rotation.",
          },
          { text: "The helium atom: it moves faster", feedback: "Its translational KE is the same as oxygen's. Oxygen has extra ways to hold energy." },
          { text: "They're equal: same temperature", feedback: "Translational energy is equal, but oxygen also rotates." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **degree of freedom** is an independent way of moving: each needs one coordinate to describe it. A molecule free in space has 3 translational ones.",
        "A dumbbell can also rotate about two axes perpendicular to its length (rotation about its own axis hardly counts). And if its bond can stretch, it vibrates too.",
      ],
    },
    {
      type: "name-it",
      term: "Law of equipartition of energy",
      statement:
        "In thermal equilibrium, every energy term that is a square (like $\\frac{1}{2}mv_x^2$ or $\\frac{1}{2}I\\omega^2$) has an average energy of $\\frac{1}{2}k_BT$. Each translational and rotational degree of freedom therefore gets $\\frac{1}{2}k_BT$; each vibrational mode gets $k_BT$, because it has both kinetic and potential energy terms.",
      formula: "\\text{each quadratic term} \\to \\tfrac{1}{2}k_BT",
    },
    {
      type: "predict",
      messages: ["Treat N₂ as a rigid dumbbell (no vibration)."],
      question: {
        kind: "mcq",
        id: "equipartition.n2",
        question: "What is the average energy of one N₂ molecule at temperature $T$?",
        options: [
          { text: "$\\frac{5}{2}k_BT$", correct: true, feedback: "Yes. 3 translational + 2 rotational degrees of freedom, each $\\frac{1}{2}k_BT$." },
          { text: "$\\frac{3}{2}k_BT$", feedback: "That's translation only. Add the two rotations." },
          { text: "$3k_BT$", feedback: "A dumbbell has 2 rotational degrees of freedom, not 3: rotation about its own axis doesn't count." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["At higher temperatures, a CO molecule also vibrates along its bond."],
      question: {
        kind: "mcq",
        id: "equipartition.vibration",
        question: "How much extra average energy does that one vibrational mode add?",
        options: [
          { text: "$k_BT$", correct: true, feedback: "Yes. A vibration has kinetic energy and spring potential energy: two squared terms, $2 \\times \\frac{1}{2}k_BT$." },
          { text: "$\\frac{1}{2}k_BT$", feedback: "That's for one squared term. A vibration has two: KE and PE." },
          { text: "Nothing: vibration isn't motion of the molecule", feedback: "It is motion, of the atoms within the molecule, and it stores energy." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the total internal energy of 2.0 mol of oxygen at 300 K, treating each molecule as a rigid dumbbell. ($R = 8.31$ J mol⁻¹ K⁻¹)",
      steps: [
        "Rigid diatomic: 3 translational + 2 rotational degrees of freedom, so $\\frac52 k_BT$ per molecule, or $\\frac52 RT$ per mole.",
        "$U = \\mu \\times \\tfrac52 RT = 2.0 \\times 2.5 \\times 8.31 \\times 300$.",
      ],
      answer: "About $1.25 \\times 10^4$ J.",
    },
    {
      type: "explain-it",
      id: "equipartition.explain-dof",
      prompt: "How many degrees of freedom does a rigid diatomic molecule have, and why isn't rotation about the bond counted?",
      modelAnswer:
        "Five: three translational (moving along x, y and z) and two rotational (about two axes perpendicular to the bond). The moment of inertia about the bond axis itself is extremely small, because the atoms' mass is almost entirely on that axis, so this rotation stores negligible energy (and quantum effects keep it from being excited), so it isn't counted.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "equipartition.exam-state",
          question: "State the law of equipartition of energy.",
          modelAnswer: "In thermal equilibrium at temperature $T$, the total energy is shared equally among all energy modes, with each quadratic term contributing an average of $\\frac{1}{2}k_BT$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "equipartition.exam-ar-vib",
          question:
            "**Assertion (A):** A vibrational mode contributes $k_BT$ to the average energy of a molecule.\n**Reason (R):** A vibrational mode has both kinetic and potential energy terms.",
          options: ar(0, [
            "Correct. Two squared terms, each $\\frac{1}{2}k_BT$.",
            "R is exactly why it's $k_BT$, so it does explain A.",
            "R is true: like a mass on a spring.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "equipartition.exam-mole",
          question: "Find the total internal energy of 1 mol of nitrogen (treated as a rigid diatomic gas) at 300 K.",
          modelAnswer: "$U = \\frac{5}{2}RT$ $= 2.5 \\times 8.31 \\times 300$ $\\approx 6.2 \\times 10^3$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "equipartition.exam-polyatomic",
          question: "A rigid, non-linear polyatomic molecule (like H₂O, ignoring vibration) has how many degrees of freedom?",
          options: [
            { text: "6", correct: true, feedback: "Yes. 3 translational and 3 rotational: it can rotate about all three axes." },
            { text: "5", feedback: "That's a linear molecule. A bent one can rotate about all three axes." },
            { text: "3", feedback: "That's translation only." },
            { text: "9", feedback: "That would count every atom moving independently. Rigid: 3 + 3." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Degrees of freedom", meaning: "Independent ways a molecule can move (store energy)." },
        { term: "Law of equipartition", meaning: "Each quadratic energy term averages $\\frac{1}{2}k_BT$ in equilibrium." },
      ],
      points: [
        "Monatomic: 3 (translation) → $\\frac{3}{2}k_BT$.",
        "Rigid diatomic: 3 + 2 rotational = 5 → $\\frac{5}{2}k_BT$.",
        "Each vibrational mode adds $k_BT$ (KE + PE).",
        "Rigid non-linear polyatomic: 3 + 3 = 6.",
      ],
      mistakes: [
        "Don't give a vibrational mode only $\\frac{1}{2}k_BT$; it's $k_BT$.",
      ],
      examTips: [
        "Rotation about the bond axis of a diatomic isn't counted.",
        "Per mole, multiply by $N_A$: $k_BT \\to RT$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "equipartition.p-mono-dof",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many degrees of freedom does a molecule of a monatomic gas have?",
      "options": [
        {
          "text": "6",
          "feedback": "6 is for a rigid non-linear polyatomic molecule."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "Three translational degrees; a point-like atom has no rotational energy."
        },
        {
          "text": "5",
          "feedback": "5 is for a rigid diatomic molecule (3 translational + 2 rotational)."
        },
        {
          "text": "1",
          "feedback": "It can move along any of three independent directions."
        }
      ]
    },
    {
      "id": "equipartition.p-law",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the law of equipartition of energy.",
      "modelAnswer": "In thermal equilibrium at temperature $T$, the total energy of a molecule is shared equally among all its degrees of freedom.\nEach translational and rotational degree of freedom has average energy $\\tfrac12 k_BT$, and each vibrational mode has $k_BT$."
    },
    {
      "id": "equipartition.p-dof-count",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How many degrees of freedom does each of these have: (a) a monatomic molecule, (b) a rigid diatomic molecule, (c) a rigid non-linear polyatomic molecule? Explain.",
      "modelAnswer": "(a) A monatomic molecule has 3 degrees of freedom, all translational, since a point-like atom has no rotational energy.\n(b) A rigid diatomic molecule has 5: 3 translational and 2 rotational (rotation about its own axis doesn't count).\n(c) A rigid non-linear polyatomic molecule has 6: 3 translational and 3 rotational."
    },
    {
      "id": "equipartition.p-equip-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What are degrees of freedom? (b) State the law of equipartition of energy. (c) Find the average energy per molecule of a monatomic and of a rigid diatomic gas. (d) Find the internal energy of 1 mol of each at temperature $T$.",
      "modelAnswer": "(a) The degrees of freedom of a molecule are the number of independent ways in which it can move and store energy.\n(b) In thermal equilibrium, each translational and rotational degree of freedom has average energy $\\tfrac12 k_BT$, and each vibrational mode has $k_BT$.\n(c) A monatomic molecule has 3 degrees of freedom, so its average energy is $\\tfrac32 k_BT$.\nA rigid diatomic molecule has 5, so its average energy is $\\tfrac52 k_BT$.\n(d) Multiplying by Avogadro's number, 1 mol has internal energy $\\tfrac32 RT$ (monatomic) or $\\tfrac52 RT$ (rigid diatomic)."
    },
    {
      "id": "equipartition.p-ar-diatomic-cv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A rigid diatomic gas has a larger $C_v$ than a monatomic gas.\n**Reason (R):** A rigid diatomic molecule has rotational as well as translational degrees of freedom.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. 5 degrees of freedom against 3."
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "equipartition.p-case-dof",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The law of equipartition says each translational or rotational degree of freedom of a molecule has average energy $\\tfrac12 k_BT$. A monatomic molecule has 3 degrees of freedom and a rigid diatomic molecule has 5.",
      "parts": [
        {
          "kind": "mcq",
          "id": "equipartition.p-case-dof-1",
          "question": "The average energy of a monatomic molecule is",
          "options": [
            {
              "text": "$\\tfrac52 k_BT$",
              "feedback": "That's diatomic."
            },
            {
              "text": "$3k_BT$",
              "feedback": "½ each."
            },
            {
              "text": "$k_BT$",
              "feedback": "Three degrees of freedom."
            },
            {
              "text": "$\\tfrac32 k_BT$",
              "correct": true,
              "feedback": "3 × ½ k_BT."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipartition.p-case-dof-2",
          "question": "The average energy of a rigid diatomic molecule is",
          "options": [
            {
              "text": "$\\tfrac72 k_BT$",
              "feedback": "That includes vibration."
            },
            {
              "text": "$5k_BT$",
              "feedback": "½ each."
            },
            {
              "text": "$\\tfrac52 k_BT$",
              "correct": true,
              "feedback": "5 × ½ k_BT."
            },
            {
              "text": "$\\tfrac32 k_BT$",
              "feedback": "Add rotation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipartition.p-case-dof-3",
          "question": "The internal energy of 1 mol of a monatomic gas is",
          "options": [
            {
              "text": "$3RT$",
              "feedback": "That's a solid."
            },
            {
              "text": "$RT$",
              "feedback": "It's 3/2 RT."
            },
            {
              "text": "$\\tfrac32 RT$",
              "correct": true,
              "feedback": "Multiply by Avogadro's number."
            },
            {
              "text": "$\\tfrac52 RT$",
              "feedback": "That's diatomic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipartition.p-case-dof-4",
          "question": "A rigid diatomic molecule's 2 rotational degrees of freedom are about",
          "options": [
            {
              "text": "the bond axis only",
              "feedback": "That rotation has negligible energy."
            },
            {
              "text": "no axes",
              "feedback": "It can rotate."
            },
            {
              "text": "all three axes",
              "feedback": "Only two count."
            },
            {
              "text": "the two axes perpendicular to the bond",
              "correct": true,
              "feedback": "Rotation about the bond itself doesn't count."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
