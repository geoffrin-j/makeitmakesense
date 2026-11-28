import type { Topic } from "../../schema";
import { ar } from "../shared";

export const stringWaveSpeed: Topic = {
  id: "string-wave-speed",
  title: "Speed of a wave on a stretched string",
  summary: "Tighten a guitar peg and the note rises. Tension speeds up the wave on the string.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A thick and a thin string on a guitar are at similar tension."],
      question: {
        kind: "mcq",
        id: "string-wave-speed.thick",
        question: "On which does a wave travel faster?",
        options: [
          {
            text: "The thin string",
            correct: true,
            feedback: "Yes. Less mass per unit length means less inertia, so the same tension accelerates it faster.",
          },
          { text: "The thick string: it's stronger", feedback: "Strength isn't the issue. More mass per metre means more inertia, so waves move more slowly." },
          { text: "Both the same: same tension", feedback: "Tension is only half the story. Mass per unit length matters too." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A wave moves along a string because each bit pulls on the next. A tighter string pulls harder and passes the motion on faster; a heavier string is slower to respond.",
      ],
    },
    {
      type: "name-it",
      term: "Speed of a transverse wave on a string",
      statement:
        "The speed depends on the restoring force (tension $T$) and the inertia (mass per unit length $\\mu$). Dimensional analysis gives the form, and the exact derivation shows the constant is 1. It doesn't depend on the wave's frequency or wavelength.",
      formula: "v = \\sqrt{\\frac{T}{\\mu}}",
    },
    {
      type: "predict",
      messages: ["A 1.0 m wire of mass 4.0 g is stretched with a tension of 100 N."],
      question: {
        kind: "mcq",
        id: "string-wave-speed.wire",
        question: "How fast do transverse waves travel on it?",
        options: [
          { text: "About 160 m/s", correct: true, feedback: "Yes. $\\mu = 4.0 \\times 10^{-3}$ kg m⁻¹; $v = \\sqrt{100/0.004} = \\sqrt{25\\,000} \\approx 158$ m/s." },
          { text: "About 5 m/s", feedback: "Use kg: 4.0 g $= 4.0 \\times 10^{-3}$ kg." },
          { text: "25 000 m/s", feedback: "That's $v^2$. Take the square root." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You want to double the wave speed on a string."],
      question: {
        kind: "mcq",
        id: "string-wave-speed.double",
        question: "By what factor must the tension change?",
        options: [
          { text: "4 times", correct: true, feedback: "Yes. $v \\propto \\sqrt T$." },
          { text: "2 times", feedback: "Doubling $T$ raises $v$ only by $\\sqrt 2$." },
          { text: "Halve it", feedback: "More tension means faster waves." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A string 0.60 m long with a mass of 0.50 g per metre must give a fundamental of 400 Hz. What tension does it need?",
      steps: [
        "Fundamental: $\\nu_1 = \\frac{v}{2L}$, so $v = 2L\\nu_1 = 2 \\times 0.60 \\times 400 = 480$ m s⁻¹.",
        "$v = \\sqrt{T/\\mu}$, so $T = \\mu v^2$.",
        "$T = 0.50 \\times 10^{-3} \\times 480^2$ $\\approx 115$ N.",
      ],
      answer: "About 115 N.",
    },
    {
      type: "explain-it",
      id: "string-wave-speed.explain-dimensions",
      prompt: "Use dimensional analysis to show that the speed of a wave on a string must be of the form $C\\sqrt{T/\\mu}$.",
      modelAnswer:
        "Suppose $v = C\\,T^a\\mu^b$. Tension has dimensions $[MLT^{-2}]$ and $\\mu$ has $[ML^{-1}]$. So $[LT^{-1}] = [M^{a+b}L^{a-b}T^{-2a}]$. Matching powers: $-2a = -1$ gives $a = \\frac{1}{2}$; $a + b = 0$ gives $b = -\\frac{1}{2}$; and $a - b = 1$ checks out. So $v = C\\sqrt{T/\\mu}$; the exact derivation gives $C = 1$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "string-wave-speed.exam-depends",
          question: "On what two properties of a stretched string does the speed of a transverse wave depend?",
          modelAnswer: "Its tension and its mass per unit length: $v = \\sqrt{T/\\mu}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "string-wave-speed.exam-ar-freq",
          question:
            "**Assertion (A):** Waves of all frequencies travel at the same speed on a given stretched string.\n**Reason (R):** The speed $\\sqrt{T/\\mu}$ depends only on the string's tension and mass per unit length.",
          options: ar(0, [
            "Correct. Frequency doesn't appear in $\\sqrt{T/\\mu}$.",
            "R is why the speed is the same, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "string-wave-speed.exam-tension",
          question: "A steel wire 12.0 m long has a mass of 2.10 kg. What tension gives transverse waves a speed of 343 m s⁻¹ (the speed of sound in dry air at 20 °C)?",
          modelAnswer: "$\\mu = 2.10/12.0 = 0.175$ kg m⁻¹.\n$T = \\mu v^2$ $= 0.175 \\times 343^2$ $\\approx 2.06 \\times 10^4$ N.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "string-wave-speed.exam-radius",
          question: "Two wires of the same material and tension have radii in the ratio 1 : 2. The ratio of wave speeds on them is:",
          options: [
            { text: "2 : 1", correct: true, feedback: "Yes. $\\mu \\propto r^2$, so $v \\propto 1/r$: the thinner wire is twice as fast." },
            { text: "1 : 2", feedback: "The thinner wire has less mass per metre, so it's faster." },
            { text: "4 : 1", feedback: "$\\mu \\propto r^2$, and $v \\propto 1/\\sqrt\\mu = 1/r$." },
            { text: "$\\sqrt 2 : 1$", feedback: "$v \\propto 1/r$, so the ratio is 2 : 1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Linear mass density ($\\mu$)", meaning: "The mass per unit length of a string. Unit kg m⁻¹." },
        { term: "Transverse wave", meaning: "A wave in which the particles of the medium oscillate perpendicular to the direction in which the wave travels." },
      ],
      formulas: [
        { tex: "v = \\sqrt{\\frac{T}{\\mu}}", note: "$T$ = tension, $\\mu$ = mass per unit length.", units: "m s⁻¹; $\\mu$ in kg m⁻¹" },
      ],
      points: [
        "Independent of frequency and amplitude.",
        "$v \\propto \\sqrt{T}$; same material, $v \\propto 1/r$.",
      ],
      mistakes: [
        "Don't think a higher frequency travels faster on the same string.",
      ],
      examTips: [
        "$\\mu$ = mass ÷ length, in kg m⁻¹.",
        "Derive the form by dimensional analysis.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "string-wave-speed.p-tension-x4",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If the tension in a stretched string is made four times as large, the wave speed",
      "options": [
        {
          "text": "becomes four times",
          "feedback": "It's the square root of T."
        },
        {
          "text": "doubles",
          "correct": true,
          "feedback": "$v \\propto \\sqrt T$."
        },
        {
          "text": "halves",
          "feedback": "More tension, faster waves."
        },
        {
          "text": "stays the same",
          "feedback": "It depends on tension."
        }
      ]
    },
    {
      "id": "string-wave-speed.p-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A string has a mass per unit length of 0.01 kg m⁻¹ and is stretched with a tension of 100 N. Find the speed of transverse waves on it.",
      "modelAnswer": "The speed of transverse waves on a stretched string is $v = \\sqrt{T/\\mu}$, the square root of tension over mass per unit length.\nSubstituting the values gives $v = \\sqrt{100/0.01} = \\sqrt{10\\,000} = 100$ m s⁻¹."
    },
    {
      "id": "string-wave-speed.p-two-wires",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Wire B is made of the same material as wire A but has twice the diameter and is stretched with twice the tension. Find the ratio of wave speeds on B and A.",
      "modelAnswer": "The mass per unit length is proportional to the cross-sectional area, so doubling the diameter makes $\\mu$ four times larger.\nThe wave speed is $v = \\sqrt{T/\\mu}$, so for wire B it changes by $\\sqrt{2/4}$.\nSo the ratio of wave speeds is $v_B/v_A = 1/\\sqrt 2 \\approx 0.71$."
    },
    {
      "id": "string-wave-speed.p-ar-double-t",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Doubling the tension in a string doubles the speed of waves on it.\n**Reason (R):** The wave speed on a string is proportional to the tension.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: speed rises by √2."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: $v = \\sqrt{T/\\mu}$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "string-wave-speed.p-case-string",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A string 0.5 m long, fixed at both ends, has a mass per unit length of 0.005 kg m⁻¹ and is stretched with a tension of 50 N.",
      "parts": [
        {
          "kind": "mcq",
          "id": "string-wave-speed.p-case-string-1",
          "question": "The speed of waves on it is",
          "options": [
            {
              "text": "10 000 m s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "100 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{50/0.005}$."
            },
            {
              "text": "250 m s⁻¹",
              "feedback": "v = √(T/μ)."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "√10 000 = 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "string-wave-speed.p-case-string-2",
          "question": "Its fundamental frequency is",
          "options": [
            {
              "text": "400 Hz",
              "feedback": "v/2L."
            },
            {
              "text": "50 Hz",
              "feedback": "100 ÷ 1 = 100."
            },
            {
              "text": "100 Hz",
              "correct": true,
              "feedback": "v/2L = 100/1."
            },
            {
              "text": "200 Hz",
              "feedback": "Use 2L = 1 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "string-wave-speed.p-case-string-3",
          "question": "Its second harmonic is",
          "options": [
            {
              "text": "150 Hz",
              "feedback": "Harmonics are whole multiples."
            },
            {
              "text": "200 Hz",
              "correct": true,
              "feedback": "2 × 100."
            },
            {
              "text": "100 Hz",
              "feedback": "That's the fundamental."
            },
            {
              "text": "300 Hz",
              "feedback": "That's the third harmonic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "string-wave-speed.p-case-string-4",
          "question": "If the tension is made four times as large, the fundamental becomes",
          "options": [
            {
              "text": "50 Hz",
              "feedback": "More tension, higher pitch."
            },
            {
              "text": "200 Hz",
              "correct": true,
              "feedback": "$\\nu \\propto \\sqrt T$."
            },
            {
              "text": "400 Hz",
              "feedback": "It's √T."
            },
            {
              "text": "100 Hz",
              "feedback": "It rises."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
