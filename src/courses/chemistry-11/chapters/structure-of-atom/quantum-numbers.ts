import type { Topic } from "../../schema";
import { ar } from "../shared";

export const quantumNumbers: Topic = {
  id: "quantum-numbers",
  title: "Orbitals and quantum numbers",
  summary: "Every electron in an atom has a four-part address. No two electrons share the same one.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "To post a letter, you need state, city, street and house number. Quantum mechanics gives each electron a similar address.",
      ],
      question: {
        kind: "mcq",
        id: "quantum-numbers.address",
        question: "How many numbers fully describe an electron in an atom?",
        options: [
          { text: "Four", correct: true, feedback: "Yes. Three describe the orbital; the fourth describes the electron's spin." },
          { text: "One: the shell number", feedback: "The shell narrows it down, but many electrons share a shell. More numbers are needed." },
          { text: "Three", feedback: "Three describe the orbital. Each orbital holds two electrons, so a fourth (spin) tells them apart." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Schrödinger's quantum mechanical model treats the electron as a wave described by a wave function, ψ. $|\\psi|^2$ gives the **probability** of finding the electron at a point.",
        "An **orbital** is the region around the nucleus where the probability of finding an electron is high. (An orbit is a fixed path; an orbital is a probability cloud.)",
      ],
    },
    {
      type: "name-it",
      term: "Quantum numbers",
      statement:
        "**Principal** $n$ = 1, 2, 3, … (shell: size and energy). **Azimuthal** $l$ = 0 to $n - 1$ (subshell: shape; $l$ = 0, 1, 2, 3 → s, p, d, f). **Magnetic** $m_l$ = $-l$ to $+l$ (orientation; $2l + 1$ orbitals per subshell). **Spin** $m_s$ = +½ or −½ (the electron's spin).",
    },
    {
      type: "predict",
      messages: ["Take the shell $n = 3$."],
      question: {
        kind: "mcq",
        id: "quantum-numbers.n3",
        question: "What values can $l$ take, and how many orbitals does the shell have?",
        options: [
          { text: "l = 0, 1, 2; 9 orbitals", correct: true, feedback: "Yes. 3s (1) + 3p (3) + 3d (5) = 9 = n²." },
          { text: "l = 1, 2, 3; 9 orbitals", feedback: "l starts at 0 and goes up to n − 1 = 2." },
          { text: "l = 0, 1, 2, 3; 16 orbitals", feedback: "l can't equal n. Its maximum is n − 1." },
        ],
      },
      after: ["In general: shell $n$ has $n^2$ orbitals and holds up to $2n^2$ electrons."],
    },
    {
      type: "trap",
      messages: ["Check each rule: $l \\leq n - 1$ and $-l \\leq m_l \\leq +l$."],
      question: {
        kind: "mcq",
        id: "quantum-numbers.invalid",
        question: "Which set of quantum numbers is NOT allowed?",
        options: [
          { text: "n = 2, l = 1, m_l = 0", feedback: "Allowed: a 2p orbital." },
          { text: "n = 2, l = 2, m_l = 1", correct: true, feedback: "Yes. For n = 2, l can only be 0 or 1. There's no 2d." },
          { text: "n = 3, l = 0, m_l = 0", feedback: "Allowed: the 3s orbital." },
          { text: "n = 3, l = 2, m_l = −2", feedback: "Allowed: one of the five 3d orbitals." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Counting follows straight from the rules. A subshell has $2l + 1$ orbitals: s 1, p 3, d 5, f 7.",
        "A whole shell has $n^2$ orbitals, and since each orbital holds two electrons, a shell holds at most $2n^2$ electrons.",
      ],
    },
    {
      type: "worked",
      problem: "For the shell $n$ = 4, list the subshells, and find the number of orbitals and the maximum number of electrons.",
      steps: [
        "$l$ runs from 0 to $n$ − 1 = 3, so the subshells are 4s ($l$ = 0), 4p (1), 4d (2) and 4f (3).",
        "Orbitals ($2l$ + 1 each): 1 + 3 + 5 + 7 = 16, which matches $n^2$ = 16.",
        "Each orbital holds 2 electrons: 16 × 2 = 32, which matches $2n^2$ = 32.",
      ],
      answer: "4s, 4p, 4d, 4f; 16 orbitals; up to 32 electrons.",
    },
    {
      type: "explain-it",
      id: "quantum-numbers.explain-orbit",
      prompt: "What is the difference between an orbit and an orbital?",
      modelAnswer:
        "An orbit (Bohr) is a definite circular path at a fixed distance from the nucleus, along which an electron moves. An orbital is a three-dimensional region around the nucleus where the probability of finding the electron is high; it comes from the wave function. Orbits contradict the uncertainty principle; orbitals don't. Orbitals have different shapes (s, p, d), and each holds at most two electrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "quantum-numbers.exam-max",
          question: "What is the maximum number of electrons in the shell with n = 3?",
          modelAnswer: "2n² = 18.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "quantum-numbers.exam-ar-p",
          question:
            "**Assertion (A):** A p subshell has three orbitals.\n**Reason (R):** For l = 1, m_l can take the values −1, 0 and +1.",
          options: ar(0, [
            "Correct. Three m_l values, three orbitals.",
            "R explains A.",
            "R is true.",
            "A is true: px, py, pz.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "quantum-numbers.exam-designate",
          question: "Write the subshell notation for: (a) n = 4, l = 2 (b) n = 5, l = 1 (c) n = 3, l = 0.",
          modelAnswer: "(a) 4d (b) 5p (c) 3s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "quantum-numbers.exam-spin",
          question: "How many electrons in an atom can have n = 3 and $m_s = -\\tfrac{1}{2}$?",
          options: [
            { text: "9", correct: true, feedback: "Yes. n = 3 has 9 orbitals, each with one −½ electron." },
            { text: "18", feedback: "18 is the total for n = 3. Only half have spin −½." },
            { text: "3", feedback: "That's just the 3p subshell. Count all 9 orbitals of n = 3." },
            { text: "1", feedback: "Each of the 9 orbitals can hold one −½ electron." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Orbital", meaning: "Region around the nucleus where the probability of finding an electron is maximum." },
        { term: "Principal quantum number (n)", meaning: "Identifies the shell; decides size and (mainly) energy. n = 1, 2, 3, …" },
        { term: "Azimuthal quantum number (l)", meaning: "Identifies the subshell and shape; l = 0 to n − 1 (s, p, d, f)." },
        { term: "Magnetic quantum number (m_l)", meaning: "Orientation of the orbital in space; m_l = −l … +l." },
        { term: "Spin quantum number (m_s)", meaning: "Spin of the electron: +½ or −½." },
      ],
      formulas: [
        { tex: "\\text{orbitals in shell} = n^2,\\quad \\text{electrons} = 2n^2", note: "Per shell." },
        { tex: "\\text{orbitals in subshell} = 2l + 1", note: "s 1, p 3, d 5, f 7." },
      ],
      points: [
        "l = 0 s, 1 p, 2 d, 3 f.",
        "Allowed: l ≤ n − 1; |m_l| ≤ l. So no 1p, 2d, 3f.",
        "|ψ|² = probability density.",
        "Each orbital holds a maximum of 2 electrons, with opposite spins.",
      ],
      mistakes: [
        "Don't allow $l = n$; $l$ runs from 0 to $n - 1$.",
        "Don't forget $m_s$ can only be $+\\frac{1}{2}$ or $-\\frac{1}{2}$.",
      ],
      examTips: [
        "In 'which set is not allowed' questions, check l against n first, then m_l against l.",
        "Write subshells as n + letter (4d, not d4).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "quantum-numbers.p-l-for-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The azimuthal quantum number $l$ for a p orbital is",
      "options": [
        {
          "text": "2",
          "feedback": "That's a d orbital."
        },
        {
          "text": "3",
          "feedback": "That's an f orbital."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "s = 0, p = 1, d = 2, f = 3."
        },
        {
          "text": "0",
          "feedback": "That's an s orbital."
        }
      ]
    },
    {
      "id": "quantum-numbers.p-case-qn",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Each electron in an atom is described by four quantum numbers: principal ($n$), azimuthal ($l = 0$ to $n - 1$), magnetic ($m_l = -l$ to $+l$) and spin ($m_s = \\pm\\tfrac12$).",
      "parts": [
        {
          "kind": "mcq",
          "id": "quantum-numbers.p-case-qn-1",
          "question": "The maximum number of electrons in the shell $n = 3$ is",
          "options": [
            {
              "text": "9",
              "feedback": "That's the number of orbitals."
            },
            {
              "text": "18",
              "correct": true,
              "feedback": "$2n^2$."
            },
            {
              "text": "8",
              "feedback": "That's for n = 2's limit in early ideas; use 2n²."
            },
            {
              "text": "32",
              "feedback": "That's n = 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-numbers.p-case-qn-2",
          "question": "The number of orbitals in a subshell with $l = 2$ is",
          "options": [
            {
              "text": "2",
              "feedback": "Use 2l + 1."
            },
            {
              "text": "5",
              "correct": true,
              "feedback": "$2l + 1$."
            },
            {
              "text": "7",
              "feedback": "That's f (l = 3)."
            },
            {
              "text": "3",
              "feedback": "That's p (l = 1)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-numbers.p-case-qn-3",
          "question": "Which set of quantum numbers is allowed?",
          "options": [
            {
              "text": "$n = 1,\\ l = 0,\\ m_l = 1$",
              "feedback": "m can't exceed l."
            },
            {
              "text": "$n = 2,\\ l = 2,\\ m_l = 0$",
              "feedback": "l must be less than n."
            },
            {
              "text": "$n = 0,\\ l = 0,\\ m_l = 0$",
              "feedback": "n starts at 1."
            },
            {
              "text": "$n = 2,\\ l = 1,\\ m_l = 0$",
              "correct": true,
              "feedback": "l < n and |m| ≤ l."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-numbers.p-case-qn-4",
          "question": "The possible values of $m_s$ are",
          "options": [
            {
              "text": "any value",
              "feedback": "Only ±½."
            },
            {
              "text": "0 and 1",
              "feedback": "Spin quantum number is ±½."
            },
            {
              "text": "+1 and −1",
              "feedback": "It's ±½."
            },
            {
              "text": "$+\\tfrac12$ and $-\\tfrac12$",
              "correct": true,
              "feedback": "Two spin orientations."
            }
          ]
        }
      ]
    },
    {
      "id": "quantum-numbers.p-qn-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Name the four quantum numbers and state what each tells us. State Pauli's exclusion principle and use it to find the maximum number of electrons in a shell.",
      "modelAnswer": "The principal quantum number $n$ gives the shell, and so the size and energy of the orbital.\nThe azimuthal quantum number $l$ (0 to $n - 1$) gives the subshell and the shape of the orbital.\nThe magnetic quantum number $m_l$ ($-l$ to $+l$) gives the orientation of the orbital in space.\nThe spin quantum number $m_s$ ($\\pm\\tfrac12$) gives the direction of the electron's spin.\nPauli's exclusion principle: no two electrons in an atom can have all four quantum numbers the same, so an orbital holds at most two electrons, and a shell with $n^2$ orbitals holds at most $2n^2$ electrons."
    },
    {
      "id": "quantum-numbers.p-invalid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which set of quantum numbers is **not** possible?",
      "options": [
        {
          "text": "$n = 4,\\ l = 3,\\ m_l = 3$",
          "feedback": "Allowed: 4f."
        },
        {
          "text": "$n = 1,\\ l = 0,\\ m_l = 0$",
          "feedback": "That's 1s: allowed."
        },
        {
          "text": "$n = 2,\\ l = 2,\\ m_l = 1$",
          "correct": true,
          "feedback": "l can be at most n − 1 = 1."
        },
        {
          "text": "$n = 3,\\ l = 2,\\ m_l = -2$",
          "feedback": "Allowed: l < n, |m| ≤ l."
        }
      ]
    },
    {
      "id": "quantum-numbers.p-ms-half",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The maximum number of electrons in the shell $n = 3$ that can have $m_s = +\\tfrac12$ is",
      "options": [
        {
          "text": "6",
          "feedback": "n² = 9 orbitals."
        },
        {
          "text": "9",
          "correct": true,
          "feedback": "9 orbitals, one +½ electron each."
        },
        {
          "text": "18",
          "feedback": "Half of them have −½."
        },
        {
          "text": "3",
          "feedback": "There are 9 orbitals in n = 3."
        }
      ]
    },
    {
      "id": "quantum-numbers.p-n4",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For the shell $n = 4$, find (a) the subshells present, (b) the number of orbitals, (c) the maximum number of electrons.",
      "modelAnswer": "(a) For $n = 4$, $l$ can be 0, 1, 2 or 3, so the subshells are 4s, 4p, 4d and 4f.\n(b) These have 1 + 3 + 5 + 7 = 16 orbitals, which is $n^2$.\n(c) Each orbital holds two electrons, so the shell holds at most 32 electrons, which is $2n^2$."
    },
  ],
  // practice-bank:end
};
