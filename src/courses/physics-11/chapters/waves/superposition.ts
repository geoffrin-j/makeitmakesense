import type { Topic } from "../../schema";
import { ar } from "../shared";

export const superposition: Topic = {
  id: "superposition",
  title: "The principle of superposition",
  summary: "Two ripples cross on a pond and pass right through each other, unchanged. Where they overlap, they simply add.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two pulses travel towards each other along a rope: one upward bump from the left, one equal downward dip from the right."],
      question: {
        kind: "mcq",
        id: "superposition.pulses",
        question: "At the instant they exactly overlap, what does the rope look like there?",
        options: [
          {
            text: "Momentarily flat",
            correct: true,
            feedback: "Yes. The displacements add: $+y$ and $-y$ give zero. A moment later the pulses carry on, unchanged.",
          },
          { text: "A bump twice as high", feedback: "That's for two upward bumps. Up plus down cancels." },
          { text: "The pulses bounce off each other", feedback: "Waves pass through each other. While overlapping, they just add." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Waves don't bounce off each other like balls. Where they overlap, the medium simply makes both movements at once, and each wave carries on afterwards as if nothing had happened.",
      ],
    },
    {
      type: "name-it",
      term: "Principle of superposition",
      statement:
        "When two or more waves overlap, the resultant displacement at any point is the algebraic sum of the displacements each wave would cause on its own. After passing, each wave continues unchanged.",
      formula: "y = y_1 + y_2 + \\cdots",
    },
    {
      type: "chat",
      messages: [
        "Now two harmonic waves of the same amplitude $a$ and frequency, travelling the same way, but with a phase difference $\\phi$.",
        "Adding $a\\sin(kx - \\omega t) + a\\sin(kx - \\omega t + \\phi)$ gives a wave of the same frequency with amplitude $2a\\cos(\\phi/2)$.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "superposition.interference",
        question: "What is the resultant amplitude when $\\phi = 0$, and when $\\phi = \\pi$?",
        options: [
          { text: "$2a$ and 0", correct: true, feedback: "Yes. In phase: constructive interference. Exactly out of phase: destructive, total cancellation." },
          { text: "$a$ and $a$", feedback: "In phase, crests add to crests: $2a$. Out of phase, crests meet troughs: 0." },
          { text: "$2a$ and $2a$", feedback: "With $\\phi = \\pi$, $\\cos(\\pi/2) = 0$, so they cancel." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two waves of amplitude $a$ overlap with phase difference $2\\pi/3$."],
      question: {
        kind: "mcq",
        id: "superposition.120",
        question: "What is the resultant amplitude?",
        options: [
          { text: "$a$", correct: true, feedback: "Yes. $2a\\cos(\\pi/3) = 2a \\times \\frac{1}{2} = a$." },
          { text: "$\\frac{2}{3}a$", feedback: "Amplitude isn't linear in $\\phi$. Use $2a\\cos(\\phi/2)$." },
          { text: "$\\sqrt 3\\,a$", feedback: "That's for $\\phi = \\pi/3$. Here $\\phi/2 = \\pi/3$, and $\\cos(\\pi/3) = \\frac{1}{2}$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two waves, each of amplitude 3.0 mm, travel the same way along a string with a phase difference of $\\pi/2$. Find the amplitude of the resultant wave.",
      steps: [
        "Resultant amplitude $= 2a\\cos(\\phi/2)$.",
        "$= 2 \\times 3.0 \\times \\cos(\\pi/4)$ $= 6.0 \\times 0.707$.",
      ],
      answer: "About 4.2 mm: between 0 (opposite phase) and 6.0 mm (in phase).",
    },
    {
      type: "explain-it",
      id: "superposition.explain-energy",
      prompt: "In destructive interference, two waves cancel to zero displacement. Has their energy been destroyed? Explain.",
      modelAnswer:
        "No. Superposition adds displacements, not energies. Where two waves cancel, the energy is redistributed: at other points or other times they add constructively, giving more than the sum of their separate intensities there. On average energy is conserved. For pulses passing through each other, the moment of flatness still has energy in the moving string (its velocity isn't zero), and the pulses reappear afterwards.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "superposition.exam-state",
          question: "State the principle of superposition of waves.",
          modelAnswer: "When waves overlap, the resultant displacement at any point is the algebraic sum of the displacements due to each wave.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "superposition.exam-ar-cancel",
          question:
            "**Assertion (A):** Two identical waves travelling in the same direction with a phase difference of $\\pi$ cancel completely.\n**Reason (R):** The resultant amplitude is $2a\\cos(\\phi/2)$.",
          options: ar(0, [
            "Correct. $\\cos(\\pi/2) = 0$.",
            "R gives the zero directly, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "superposition.exam-derive",
          question: "Show that two waves $a\\sin(kx - \\omega t)$ and $a\\sin(kx - \\omega t + \\phi)$ add to give amplitude $2a\\cos(\\phi/2)$.",
          modelAnswer:
            "Use $\\sin A + \\sin B = 2\\sin\\frac{A + B}{2}\\cos\\frac{A - B}{2}$.\n$y = 2a\\cos(\\phi/2)\\sin(kx - \\omega t + \\phi/2)$: a wave of the same $k$ and $\\omega$ with amplitude $2a\\cos(\\phi/2)$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "superposition.exam-half",
          question: "Two identical waves give a resultant amplitude equal to the amplitude of each. The phase difference is:",
          options: [
            { text: "$2\\pi/3$", correct: true, feedback: "Yes. $2a\\cos(\\phi/2) = a$ gives $\\cos(\\phi/2) = \\frac{1}{2}$, so $\\phi/2 = \\pi/3$." },
            { text: "$\\pi/3$", feedback: "That gives $\\sqrt 3\\,a$." },
            { text: "$\\pi/2$", feedback: "That gives $\\sqrt 2\\,a$." },
            { text: "$\\pi$", feedback: "That gives zero." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principle of superposition", meaning: "The resultant displacement is the algebraic sum of the individual displacements." },
      ],
      formulas: [
        { tex: "A_R = 2a\\cos\\frac{\\phi}{2}", note: "Two equal waves with phase difference $\\phi$.", units: "m" },
      ],
      points: [
        "Constructive ($\\phi = 0$): $2a$. Destructive ($\\phi = \\pi$): 0.",
        "Waves pass through each other unchanged.",
        "$\\phi = 2\\pi/3$ gives amplitude $a$.",
      ],
      mistakes: [
        "Don't add amplitudes when the phase difference isn't zero.",
        "Don't say energy is destroyed in destructive interference.",
      ],
      examTips: [
        "Use $\\sin A + \\sin B = 2\\sin\\frac{A + B}{2}\\cos\\frac{A - B}{2}$.",
        "Energy is redistributed, not destroyed.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "superposition.p-principle",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the principle of superposition of waves. Explain constructive and destructive interference.",
      "modelAnswer": "When two or more waves overlap, the resultant displacement at any point is the algebraic sum of the displacements due to each wave.\nIn constructive interference, the waves meet in phase (crest on crest) and the resultant amplitude is the sum of the amplitudes.\nIn destructive interference, they meet out of phase (crest on trough) and the resultant amplitude is the difference, which is zero if the amplitudes are equal."
    },
    {
      "id": "superposition.p-interference-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the principle of superposition. (b) Two waves of the same frequency and amplitudes $a_1$ and $a_2$ meet with a phase difference $\\phi$. Write the resultant amplitude. (c) Give the conditions for constructive and destructive interference. (d) Give one everyday example of interference.",
      "modelAnswer": "(a) When waves overlap, the resultant displacement at any point is the algebraic sum of the individual displacements.\n(b) The resultant amplitude is $A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\phi}$.\n(c) Interference is constructive when $\\phi = 0, 2\\pi, 4\\pi, \\ldots$, giving the largest amplitude $a_1 + a_2$.\nIt is destructive when $\\phi = \\pi, 3\\pi, \\ldots$, giving the smallest amplitude $|a_1 - a_2|$.\n(d) Noise-cancelling headphones produce sound out of phase with the outside noise, so the two cancel by destructive interference."
    },
    {
      "id": "superposition.p-case-interference",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Two waves of the same frequency, with amplitudes 3 mm and 4 mm, meet at a point. The resultant amplitude is $A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\phi}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "superposition.p-case-interference-1",
          "question": "If they meet in phase, the resultant amplitude is",
          "options": [
            {
              "text": "12 mm",
              "feedback": "Add, don't multiply."
            },
            {
              "text": "5 mm",
              "feedback": "That's at 90°."
            },
            {
              "text": "1 mm",
              "feedback": "That's out of phase."
            },
            {
              "text": "7 mm",
              "correct": true,
              "feedback": "3 + 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "superposition.p-case-interference-2",
          "question": "If they meet exactly out of phase, it is",
          "options": [
            {
              "text": "7 mm",
              "feedback": "That's in phase."
            },
            {
              "text": "5 mm",
              "feedback": "That's at 90°."
            },
            {
              "text": "1 mm",
              "correct": true,
              "feedback": "4 − 3."
            },
            {
              "text": "0",
              "feedback": "The amplitudes are unequal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "superposition.p-case-interference-3",
          "question": "With a phase difference of 90°, it is",
          "options": [
            {
              "text": "3.5 mm",
              "feedback": "√25 = 5."
            },
            {
              "text": "5 mm",
              "correct": true,
              "feedback": "$\\sqrt{9 + 16}$."
            },
            {
              "text": "1 mm",
              "feedback": "That's 180°."
            },
            {
              "text": "7 mm",
              "feedback": "cos 90° = 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "superposition.p-case-interference-4",
          "question": "Intensity goes as amplitude squared. The ratio of greatest to least intensity is",
          "options": [
            {
              "text": "16 : 9",
              "feedback": "Use the resultant amplitudes."
            },
            {
              "text": "49 : 1",
              "correct": true,
              "feedback": "7² : 1²."
            },
            {
              "text": "25 : 1",
              "feedback": "Use 7 and 1."
            },
            {
              "text": "7 : 1",
              "feedback": "Square the amplitudes."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
