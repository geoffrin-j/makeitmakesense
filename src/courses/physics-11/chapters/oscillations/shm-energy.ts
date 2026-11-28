import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shmEnergy: Topic = {
  id: "shm-energy",
  title: "Energy in simple harmonic motion",
  summary: "As a mass bounces, energy sloshes between the spring and the motion. The total never changes.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A mass on a smooth spring passes through its middle position at top speed, then slows to a stop at the end."],
      question: {
        kind: "mcq",
        id: "shm-energy.where",
        question: "Where has its kinetic energy gone at the end?",
        options: [
          { text: "Into the stretched spring, as potential energy", correct: true, feedback: "Yes. It comes back as kinetic energy on the return trip." },
          { text: "Lost as heat", feedback: "On a smooth surface with an ideal spring, nothing is lost; it swings again with the same amplitude." },
          { text: "It's destroyed and recreated each cycle", feedback: "Energy isn't destroyed. It's stored in the spring." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At the centre the spring is at its natural length: no stored energy. All the energy is kinetic, and the mass is at top speed.",
        "As the mass moves out, the spring stretches and slows it down. Kinetic energy turns into elastic potential energy, $\\frac{1}{2}kx^2$.",
        "At the extreme the mass stops: all the energy is potential, $\\frac{1}{2}kA^2$. With no friction, that total never changes.",
      ],
    },
    {
      type: "name-it",
      term: "Energy in SHM",
      statement:
        "Kinetic energy $K = \\frac{1}{2}mv^2 = \\frac{1}{2}k(A^2 - x^2)$; potential energy $U = \\frac{1}{2}kx^2$. Their sum is constant. Both $K$ and $U$ peak twice each period, so they repeat with period $T/2$.",
      formula: "E = K + U = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2A^2",
    },
    {
      type: "derivation",
      title: "Total energy in SHM is constant",
      steps: [
        "Potential energy of the spring: $U = \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2\\cos^2(\\omega t + \\phi)$.",
        "Velocity is $v = -\\omega A\\sin(\\omega t + \\phi)$, so kinetic energy $K = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\omega^2 A^2\\sin^2(\\omega t + \\phi)$.",
        "For a spring $k = m\\omega^2$, so $K = \\frac{1}{2}kA^2\\sin^2(\\omega t + \\phi)$.",
        "Add them: $E = \\frac{1}{2}kA^2\\,[\\sin^2(\\omega t + \\phi) + \\cos^2(\\omega t + \\phi)] = \\frac{1}{2}kA^2$, which doesn't depend on time.",
      ],
      result: "E = K + U = \\tfrac{1}{2}kA^2",
    },
    {
      type: "predict",
      messages: ["A 2.0 kg block on a spring ($k = 200$ N/m) oscillates with amplitude 0.10 m on a smooth floor."],
      question: {
        kind: "mcq",
        id: "shm-energy.total",
        question: "What is its total energy?",
        options: [
          { text: "1.0 J", correct: true, feedback: "Yes. $\\frac{1}{2} \\times 200 \\times 0.10^2$. The mass doesn't enter $\\frac{1}{2}kA^2$." },
          { text: "2.0 J", feedback: "Don't forget the $\\frac{1}{2}$." },
          { text: "10 J", feedback: "Square the amplitude: $0.10^2 = 0.01$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The same block is halfway out, at $x = 0.05$ m."],
      question: {
        kind: "mcq",
        id: "shm-energy.half",
        question: "How is its 1.0 J of energy split?",
        options: [
          { text: "0.25 J potential, 0.75 J kinetic", correct: true, feedback: "Yes. $U = \\frac{1}{2}(200)(0.05)^2 = 0.25$ J. Half the displacement gives only a quarter of the PE, because $U \\propto x^2$." },
          { text: "0.5 J each", feedback: "PE goes as $x^2$: half the amplitude means a quarter of the maximum PE." },
          { text: "0.75 J potential, 0.25 J kinetic", feedback: "That's reversed. At half amplitude it still has most of its energy as KE." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Plot $U$ and $K$ against position: $U$ is a bowl-shaped parabola, $K$ is the same bowl upside down, and their sum is a flat line at $\\frac{1}{2}kA^2$.",
        "Plotted against time, each swings between 0 and $E$ twice per period, because $\\sin^2$ and $\\cos^2$ repeat every half cycle.",
      ],
    },
    {
      type: "worked",
      problem: "A 0.20 kg mass on a spring oscillates on a smooth table with amplitude 0.05 m and period 0.50 s. Find its total energy and maximum speed.",
      steps: [
        "$\\omega = 2\\pi/T = 2\\pi/0.50 = 4\\pi \\approx 12.6$ rad s⁻¹.",
        "$E = \\frac{1}{2}m\\omega^2 A^2$ $= \\frac{1}{2}(0.20)(12.6)^2(0.05)^2$ $= 0.10 \\times 158 \\times 0.0025$.",
        "At the centre all the energy is kinetic, so the speed there is the maximum: $v_{max} = \\omega A = 12.6 \\times 0.05$.",
      ],
      answer: "$E \\approx 0.039$ J; $v_{max} \\approx 0.63$ m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "shm-energy.explain-equal",
      prompt: "At what displacement are the kinetic and potential energies of an SHM equal? Show your working.",
      modelAnswer:
        "Set $K = U$: $\\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kx^2$, so $A^2 = 2x^2$ and $x = \\pm A/\\sqrt 2 \\approx \\pm 0.71A$. Each then holds half the total energy, $\\frac{1}{4}kA^2$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shm-energy.exam-total",
          question: "Write the total energy of a particle of mass $m$ in SHM with amplitude $A$ and angular frequency $\\omega$.",
          modelAnswer: "$E = \\frac{1}{2}m\\omega^2A^2$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shm-energy.exam-ar-period",
          question:
            "**Assertion (A):** The kinetic energy of a particle in SHM varies with period $T/2$.\n**Reason (R):** Kinetic energy depends on $v^2$, which reaches the same maximum twice in each period.",
          options: ar(0, [
            "Correct. Speed peaks at the centre twice per cycle (once each way).",
            "R is the reason, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shm-energy.exam-block",
          question: "A 1.0 kg block on a spring ($k = 50$ N m⁻¹) is pulled 10 cm from equilibrium on a frictionless surface and released. Find its KE, PE and total energy when it is 5 cm from equilibrium.",
          modelAnswer: "Total $E = \\frac{1}{2}(50)(0.10)^2 = 0.25$ J.\nPE at 5 cm $= \\frac{1}{2}(50)(0.05)^2 = 0.0625$ J.\nKE $= 0.25 - 0.0625 \\approx 0.19$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shm-energy.exam-double-a",
          question: "The amplitude of an oscillator is doubled. Its total energy and its maximum speed become:",
          options: [
            { text: "4 times and 2 times", correct: true, feedback: "Yes. $E \\propto A^2$; $v_{max} = \\omega A \\propto A$." },
            { text: "2 times and 2 times", feedback: "Energy goes as $A^2$." },
            { text: "4 times and 4 times", feedback: "Speed $\\omega A$ is linear in $A$." },
            { text: "2 times and $\\sqrt 2$ times", feedback: "Energy $\\propto A^2$, speed $\\propto A$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Total energy in SHM", meaning: "The sum of kinetic and potential energies of the oscillator, $\\tfrac{1}{2}kA^2$; it stays constant when there is no friction." },
      ],
      formulas: [
        { tex: "U = \\tfrac{1}{2}kx^2,\\quad K = \\tfrac{1}{2}k(A^2 - x^2)", note: "Potential and kinetic energy.", units: "J" },
        { tex: "E = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2A^2", note: "Total energy (constant).", units: "J" },
      ],
      points: [
        "All KE at the centre, all PE at the extremes.",
        "$K = U$ at $x = \\pm A/\\sqrt 2$.",
        "$K$ and $U$ oscillate with period $T/2$.",
        "Double amplitude → 4× energy, 2× max speed.",
      ],
      mistakes: [
        "Don't say total energy depends on the mass for a given $k$ and $A$.",
      ],
      examTips: [
        "At half amplitude, PE is a quarter of $E$.",
        "Sketch $K$, $U$ and $E$ against $x$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shm-energy.p-equal-ke-pe",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In SHM of amplitude $A$, the kinetic and potential energies are equal at",
      "options": [
        {
          "text": "$x = 0$",
          "feedback": "There it's all kinetic."
        },
        {
          "text": "$x = \\pm A/2$",
          "feedback": "At A/2 the potential energy is only a quarter."
        },
        {
          "text": "$x = \\pm A$",
          "feedback": "There it's all potential."
        },
        {
          "text": "$x = \\pm A/\\sqrt2$",
          "correct": true,
          "feedback": "$\\tfrac12 kx^2 = \\tfrac12 k(A^2 - x^2)$."
        }
      ]
    },
    {
      "id": "shm-energy.p-energy-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 0.2 kg mass on a spring of constant 200 N m⁻¹ oscillates with amplitude 0.1 m. Find the total energy and the greatest speed.",
      "modelAnswer": "The total energy equals the potential energy at an extreme: $E = \\tfrac12 kA^2 = \\tfrac12 \\times 200 \\times 0.01 = 1$ J.\nAt the mean position it is all kinetic, so $\\tfrac12 \\times 0.2 \\times v_{max}^2 = 1$, which gives $v_{max} = \\sqrt{10} \\approx 3.16$ m s⁻¹."
    },
    {
      "id": "shm-energy.p-graphs",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how the kinetic, potential and total energy of a spring–mass oscillator vary with displacement. Where is each energy greatest?",
      "modelAnswer": "The potential energy $U = \\tfrac12 kx^2$ is a parabola that is zero at the mean position and greatest, $\\tfrac12 kA^2$, at the extremes.\nThe kinetic energy $K = \\tfrac12 k(A^2 - x^2)$ is an upside-down parabola, greatest at the mean position and zero at the extremes.\nThe total energy $K + U = \\tfrac12 kA^2$ is a horizontal line: it stays constant throughout the motion if there is no friction."
    },
    {
      "id": "shm-energy.p-fractions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A particle performs SHM with amplitude 10 cm. (a) What fraction of its total energy is kinetic when it is 5 cm from the mean position? (b) At what displacement is its speed half the maximum?",
      "modelAnswer": "(a) The fraction of the energy that is kinetic is $\\dfrac{K}{E} = \\dfrac{A^2 - x^2}{A^2} = \\dfrac{100 - 25}{100} = \\tfrac34$, so the remaining quarter is potential energy.\n(b) The speed is $\\omega\\sqrt{A^2 - x^2}$, so half the greatest speed needs $\\sqrt{A^2 - x^2} = A/2$.\nSolving this gives a displacement of $x = A\\sqrt 3/2 \\approx 8.7$ cm from the mean position."
    },
    {
      "id": "shm-energy.p-energy-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "For a particle of mass $m$ in SHM with amplitude $A$ and angular frequency $\\omega$, derive expressions for its kinetic and potential energy at displacement $x$. Show that the total energy is constant, and describe the energy graphs.",
      "modelAnswer": "The speed at displacement $x$ is $v = \\omega\\sqrt{A^2 - x^2}$, so the kinetic energy is $K = \\tfrac12 m\\omega^2(A^2 - x^2)$.\nThe restoring force is $-kx$ with $k = m\\omega^2$, so the work needed to displace it by $x$ is the potential energy $U = \\tfrac12 kx^2 = \\tfrac12 m\\omega^2x^2$.\nAdding the two, $E = K + U = \\tfrac12 m\\omega^2A^2$, which does not depend on $x$ or $t$: the total energy is constant.\nOn a graph against $x$, the potential energy is an upright parabola and the kinetic energy an inverted one.\nThe total energy is a horizontal line at $\\tfrac12 m\\omega^2A^2$, and energy changes between kinetic and potential twice in each cycle."
    },
    {
      "id": "shm-energy.p-ar-total",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The total energy of an undamped oscillator stays constant.\n**Reason (R):** Its kinetic energy and potential energy each stay constant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: they keep changing into each other."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. Only their sum is constant."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "shm-energy.p-case-energy-graphs",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The graphs show four ways a quantity might vary with displacement $x$ for a particle in SHM between $-A$ and $+A$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-energy.p-case-energy-graphs-1",
          "question": "Which graph shows the kinetic energy?",
          "options": [
            {
              "text": "(c)",
              "feedback": "That's the total energy."
            },
            {
              "text": "(b)",
              "correct": true,
              "feedback": "Greatest at the centre, zero at the ends."
            },
            {
              "text": "(d)",
              "feedback": "Energy can't be negative."
            },
            {
              "text": "(a)",
              "feedback": "That's potential energy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-energy.p-case-energy-graphs-2",
          "question": "Which graph shows the potential energy?",
          "options": [
            {
              "text": "(a)",
              "correct": true,
              "feedback": "$\\tfrac12 kx^2$: zero at the centre."
            },
            {
              "text": "(b)",
              "feedback": "That's kinetic energy."
            },
            {
              "text": "(c)",
              "feedback": "That's the total."
            },
            {
              "text": "(d)",
              "feedback": "It's a parabola, not a line."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-energy.p-case-energy-graphs-3",
          "question": "Which graph shows the total energy?",
          "options": [
            {
              "text": "(b)",
              "feedback": "That's kinetic energy."
            },
            {
              "text": "(d)",
              "feedback": "Total energy is constant."
            },
            {
              "text": "(a)",
              "feedback": "That's potential energy."
            },
            {
              "text": "(c)",
              "correct": true,
              "feedback": "Constant without friction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-energy.p-case-energy-graphs-4",
          "question": "Graph (d), a straight line through the origin with a negative slope, could show",
          "options": [
            {
              "text": "the speed",
              "feedback": "Speed is never negative."
            },
            {
              "text": "the restoring force",
              "correct": true,
              "feedback": "F = −kx."
            },
            {
              "text": "the total energy",
              "feedback": "That's constant."
            },
            {
              "text": "the kinetic energy",
              "feedback": "That's a parabola."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Four graphs against x from −A to +A: (a) an upward parabola, zero at the centre; (b) a downward parabola, largest at the centre and zero at the ends; (c) a horizontal line; (d) a straight line through the origin sloping down.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x",
              "max": 1.1,
              "min": -1.1
            },
            "y": {
              "label": "",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -1,
                    1
                  ],
                  [
                    -0.5,
                    0.25
                  ],
                  [
                    0,
                    0
                  ],
                  [
                    0.5,
                    0.25
                  ],
                  [
                    1,
                    1
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x",
              "max": 1.1,
              "min": -1.1
            },
            "y": {
              "label": "",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -1,
                    0
                  ],
                  [
                    -0.5,
                    0.75
                  ],
                  [
                    0,
                    1
                  ],
                  [
                    0.5,
                    0.75
                  ],
                  [
                    1,
                    0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x",
              "max": 1.1,
              "min": -1.1
            },
            "y": {
              "label": "",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -1,
                    0.8
                  ],
                  [
                    1,
                    0.8
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x",
              "max": 1.1,
              "min": -1.1
            },
            "y": {
              "label": "",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -1,
                    1
                  ],
                  [
                    1,
                    -1
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
