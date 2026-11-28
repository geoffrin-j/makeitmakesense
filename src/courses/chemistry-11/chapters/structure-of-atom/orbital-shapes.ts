import type { Topic } from "../../schema";
import { ar } from "../shared";

export const orbitalShapes: Topic = {
  id: "orbital-shapes",
  title: "Shapes and energies of orbitals",
  summary: "Spheres, dumbbells and four-leaf clovers: the shapes of orbitals, and why 4s fills before 3d.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Picture an electron in hydrogen's 1s orbital."],
      question: {
        kind: "mcq",
        id: "orbital-shapes.1s",
        question: "What is it doing?",
        options: [
          { text: "Circling the nucleus on a fixed path", feedback: "That's Bohr's orbit, which the uncertainty principle rules out." },
          {
            text: "It could be found anywhere in a spherical cloud, most likely near the nucleus",
            correct: true,
            feedback: "Yes. An orbital is a probability cloud; for 1s it's a sphere.",
          },
          { text: "Sitting still at one point", feedback: "Its position can't be pinned down. We can only say where it's likely to be." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Shapes of orbitals",
      statement:
        "**s orbitals** are spherical. **p orbitals** are dumbbell-shaped, with three orientations ($p_x$, $p_y$, $p_z$) at right angles. **d orbitals** have five orientations: $d_{xy}$, $d_{yz}$, $d_{zx}$, $d_{x^2-y^2}$ (four lobes each) and $d_{z^2}$ (two lobes and a ring). Nodes, where the probability is zero: **radial** = $n - l - 1$, **angular** = $l$, total = $n - 1$.",
    },
    {
      type: "visual",
      visual: "orbital-shapes",
      caption: "Pick an orbital. The + and − signs show the phase of the wave function, not electric charge. Dashed lines and rings are nodes.",
    },
    {
      type: "chat",
      messages: [
        "In a **hydrogen** atom, an orbital's energy depends only on $n$: 2s and 2p have the same energy (they're **degenerate**).",
        "In **multi-electron** atoms, energy depends on both $n$ and $l$. Inner electrons **shield** outer ones, and s electrons **penetrate** closer to the nucleus than p, which penetrate more than d. So 2s < 2p and 3s < 3p < 3d.",
      ],
    },
    {
      type: "predict",
      messages: ["The **(n + l) rule**: lower $n + l$ means lower energy. If equal, lower $n$ is lower in energy."],
      question: {
        kind: "mcq",
        id: "orbital-shapes.4s-3d",
        question: "Which has lower energy: 4s or 3d?",
        options: [
          { text: "4s", correct: true, feedback: "Yes. 4s: 4 + 0 = 4; 3d: 3 + 2 = 5. So 4s fills first." },
          { text: "3d", feedback: "Compare n + l: 4s gives 4, 3d gives 5. Lower wins: 4s." },
          { text: "They're equal", feedback: "n + l differs: 4 versus 5." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Now a hydrogen atom, with just one electron."],
      question: {
        kind: "mcq",
        id: "orbital-shapes.hydrogen",
        question: "In hydrogen, how do the energies of 3s, 3p and 3d compare?",
        options: [
          { text: "3s < 3p < 3d", feedback: "That's for multi-electron atoms, where shielding matters. Hydrogen has no other electrons to shield." },
          { text: "All equal", correct: true, feedback: "Yes. With one electron, energy depends only on n." },
          { text: "3d < 3p < 3s", feedback: "Not in any atom. In hydrogen they're equal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How many radial nodes, angular nodes and total nodes do (a) a 2s, (b) a 3p and (c) a 4d orbital have?",
      steps: [
        "Radial nodes = $n - l - 1$; angular nodes = $l$; total = $n - 1$.",
        "(a) 2s: $n$ = 2, $l$ = 0 → radial 1, angular 0, total 1.",
        "(b) 3p: $n$ = 3, $l$ = 1 → radial 1, angular 1, total 2.",
        "(c) 4d: $n$ = 4, $l$ = 2 → radial 1, angular 2, total 3.",
      ],
      answer: "2s: 1 radial; 3p: 1 radial + 1 angular; 4d: 1 radial + 2 angular. The total is always $n - 1$.",
    },
    {
      type: "explain-it",
      id: "orbital-shapes.explain-2s-2p",
      prompt: "Why is a 2s orbital lower in energy than a 2p orbital in a multi-electron atom, but equal in hydrogen?",
      modelAnswer:
        "In a multi-electron atom, the inner 1s electrons shield outer electrons from the nucleus. A 2s electron penetrates closer to the nucleus than a 2p electron, so it is less shielded, feels a higher effective nuclear charge and is held more tightly: lower energy. Hydrogen has only one electron, so there's no shielding, and the energy depends only on n; 2s and 2p are equal.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "orbital-shapes.exam-nodes",
          question: "How many radial and angular nodes does a 3p orbital have?",
          modelAnswer: "Radial = n − l − 1 = 3 − 1 − 1 = 1. Angular = l = 1.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "orbital-shapes.exam-ar-h",
          question:
            "**Assertion (A):** In the hydrogen atom, 3s, 3p and 3d orbitals have the same energy.\n**Reason (R):** In hydrogen, the energy of an orbital depends only on the principal quantum number.",
          options: ar(0, [
            "Correct.",
            "R is the reason for A.",
            "R is true for hydrogen (one electron).",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "orbital-shapes.exam-order",
          question: "Arrange 4s, 3d, 4p and 5s in increasing order of energy using the (n + l) rule.",
          modelAnswer:
            "n + l: 4s = 4, 3d = 5, 4p = 5, 5s = 5. 4s is lowest; among 3d, 4p, 5s (all 5), lower n first.\nOrder: 4s < 3d < 4p < 5s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "orbital-shapes.exam-4d",
          question: "How many nodes in total does a 4d orbital have?",
          options: [
            { text: "3 (1 radial, 2 angular)", correct: true, feedback: "Yes. Total = n − 1 = 3." },
            { text: "4", feedback: "Total nodes = n − 1 = 3." },
            { text: "2 (all angular)", feedback: "There's also n − l − 1 = 1 radial node." },
            { text: "1", feedback: "d orbitals already have 2 angular nodes; plus 1 radial." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Node", meaning: "A region where the probability of finding the electron is zero." },
        { term: "Degenerate orbitals", meaning: "Orbitals with the same energy (e.g. the three 2p orbitals)." },
        { term: "Shielding (screening)", meaning: "Reduction of the nuclear attraction on an outer electron by inner electrons." },
      ],
      formulas: [
        { tex: "\\text{radial nodes} = n - l - 1", note: "Spherical nodes." },
        { tex: "\\text{angular nodes} = l,\\quad \\text{total} = n - 1", note: "Planar or conical nodes." },
      ],
      points: [
        "s: spherical; p: dumbbell (px, py, pz); d: four-lobed, except dz² (two lobes + ring).",
        "H atom: energy depends on n only.",
        "Multi-electron atoms: energy depends on n and l; s < p < d < f in a shell.",
        "(n + l) rule; tie → lower n first.",
        "Filling order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s.",
      ],
      mistakes: [
        "Don't read lobe signs as charges.",
        "Don't forget the 2s orbital has one radial node.",
      ],
      examTips: [
        "The +/− signs on lobes are phases of ψ, not charges.",
        "dxy, dyz, dzx lobes lie between the axes; dx²−y² lobes lie along the axes.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "orbital-shapes.p-nodes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How many radial, angular and total nodes does an orbital with quantum numbers $n$ and $l$ have? Find them for a 2p and a 3s orbital.",
      "modelAnswer": "An orbital has $n - l - 1$ radial nodes and $l$ angular nodes, so $n - 1$ nodes in total.\nA 2p orbital ($n = 2$, $l = 1$) has no radial node and one angular node (a nodal plane).\nA 3s orbital ($n = 3$, $l = 0$) has two radial nodes and no angular node."
    },
    {
      "id": "orbital-shapes.p-ar-nodal-plane",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A 2p orbital has one nodal plane.\n**Reason (R):** p orbitals are dumbbell-shaped.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the nodal plane comes from l = 1 angular node."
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
      "id": "orbital-shapes.p-case-shapes",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Orbitals have characteristic shapes: s orbitals are spherical, p orbitals are dumbbell-shaped and most d orbitals are cloverleaf-shaped. An orbital has $n - l - 1$ radial nodes and $l$ angular nodes.",
      "parts": [
        {
          "kind": "mcq",
          "id": "orbital-shapes.p-case-shapes-1",
          "question": "The shape of an s orbital is",
          "options": [
            {
              "text": "dumbbell",
              "feedback": "That's p."
            },
            {
              "text": "linear",
              "feedback": "It's a sphere."
            },
            {
              "text": "spherical",
              "correct": true,
              "feedback": "Same in all directions."
            },
            {
              "text": "cloverleaf",
              "feedback": "That's d."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "orbital-shapes.p-case-shapes-2",
          "question": "The number of radial nodes in a 4s orbital is",
          "options": [
            {
              "text": "1",
              "feedback": "4 − 0 − 1 = 3."
            },
            {
              "text": "0",
              "feedback": "s orbitals have radial nodes when n > 1."
            },
            {
              "text": "4",
              "feedback": "Use n − l − 1."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "4 − 0 − 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "orbital-shapes.p-case-shapes-3",
          "question": "The number of angular nodes in a d orbital is",
          "options": [
            {
              "text": "3",
              "feedback": "That's f."
            },
            {
              "text": "1",
              "feedback": "That's p."
            },
            {
              "text": "0",
              "feedback": "That's s."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Equal to l."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "orbital-shapes.p-case-shapes-4",
          "question": "How many p orbitals are there in a given shell ($n \\ge 2$)?",
          "options": [
            {
              "text": "2",
              "feedback": "Three."
            },
            {
              "text": "5",
              "feedback": "That's d."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "$p_x$, $p_y$, $p_z$."
            },
            {
              "text": "1",
              "feedback": "There are three orientations."
            }
          ]
        }
      ]
    },
    {
      "id": "orbital-shapes.p-nodes-4f-5d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the numbers of radial and angular nodes in a 4f and a 5d orbital.",
      "modelAnswer": "For 4f ($n = 4$, $l = 3$), there are $4 - 3 - 1 = 0$ radial nodes and 3 angular nodes.\nFor 5d ($n = 5$, $l = 2$), there are $5 - 2 - 1 = 2$ radial nodes and 2 angular nodes."
    },
  ],
  // practice-bank:end
};
