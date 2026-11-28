import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shmEquation: Topic = {
  id: "shm-equation",
  title: "Simple harmonic motion: amplitude, phase and ω",
  summary: "One equation describes a mass on a spring, a swinging pendulum and a vibrating guitar string: x = A cos(ωt + φ).",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two identical pendulums swing with the same amplitude and period, but one was released a quarter-period later than the other."],
      question: {
        kind: "mcq",
        id: "shm-equation.out-of-step",
        question: "What differs between their motions?",
        options: [
          { text: "Only their phase", correct: true, feedback: "Yes. Same amplitude, same period; one is simply ahead in its cycle. That offset is the phase difference." },
          { text: "Their periods", feedback: "Identical pendulums have identical periods. They're just out of step." },
          { text: "Their amplitudes", feedback: "Both swing equally far. The difference is when." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Hang a mass on a spring, set it bouncing and plot its position against time. You get a smooth wave, up to $+A$, down through 0 to $-A$ and back: a cosine curve. So the position must be $x = A\\cos(\\text{something})$, where the something grows steadily with time.",
        "In one period the cosine must go through one full cycle, $2\\pi$ radians. So the something increases by $2\\pi$ every $T$ seconds: it's $\\omega t + \\phi$ with $\\omega = 2\\pi/T$.",
      ],
    },
    {
      type: "name-it",
      term: "Simple harmonic motion",
      statement:
        "Displacement varies as a sine or cosine of time. $A$ is the **amplitude** (maximum displacement), $\\omega t + \\phi$ is the **phase**, $\\phi$ is the **phase constant** (the phase at $t = 0$), and $\\omega$ is the **angular frequency** in rad s⁻¹.",
      formula: "x(t) = A\\cos(\\omega t + \\phi), \\qquad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu",
    },
    {
      type: "predict",
      messages: ["A particle moves as $x = 0.10\\cos(4\\pi t)$ m."],
      question: {
        kind: "mcq",
        id: "shm-equation.read",
        question: "What are its amplitude, period and frequency?",
        options: [
          { text: "0.10 m; 0.5 s; 2 Hz", correct: true, feedback: "Yes. $\\omega = 4\\pi$, so $T = 2\\pi/4\\pi = 0.5$ s and $\\nu = 2$ Hz." },
          { text: "0.10 m; 4π s; 0.08 Hz", feedback: "$4\\pi$ is $\\omega$ in rad/s. Period is $2\\pi/\\omega$." },
          { text: "0.20 m; 0.5 s; 2 Hz", feedback: "Amplitude is the maximum displacement from the centre: 0.10 m, not the full swing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The bracket $\\omega t + \\phi$ is the **phase**. It tells you where the particle is in its cycle: phase 0 is at $+A$, $\\pi/2$ is the centre heading towards $-A$, $\\pi$ is at $-A$, and $3\\pi/2$ is the centre heading back.",
        "$\\phi$ is just the phase at $t = 0$. It sets the starting point; it doesn't change how far or how fast the particle swings.",
      ],
    },
    {
      type: "trap",
      messages: ["A particle in SHM starts at its mean position at $t = 0$, moving in the positive direction."],
      question: {
        kind: "mcq",
        id: "shm-equation.start",
        question: "Which equation fits?",
        options: [
          { text: "$x = A\\sin\\omega t$", correct: true, feedback: "Yes. At $t = 0$, $x = 0$, and it increases. That's $A\\cos(\\omega t - \\pi/2)$, so $\\phi = -\\pi/2$." },
          { text: "$x = A\\cos\\omega t$", feedback: "That starts at $x = A$, the extreme, not the mean position." },
          { text: "$x = -A\\sin\\omega t$", feedback: "That starts at 0 but moves in the negative direction." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A particle in SHM has amplitude 4 cm and period 2 s. At $t = 0$ it is at $x = +2$ cm, moving towards the mean position. Write its equation.",
      steps: [
        "$\\omega = 2\\pi/T = \\pi$ rad s⁻¹, so $x = 4\\cos(\\pi t + \\phi)$ cm.",
        "At $t = 0$: $4\\cos\\phi = 2$, so $\\cos\\phi = 1/2$. That gives $\\phi = +\\pi/3$ or $-\\pi/3$.",
        "Moving towards the centre means $x$ is about to decrease. A cosine decreases when its phase is between 0 and $\\pi$, so $\\phi = +\\pi/3$.",
      ],
      answer: "$x = 4\\cos(\\pi t + \\pi/3)$ cm.",
    },
    {
      type: "explain-it",
      id: "shm-equation.explain-phase",
      prompt: "What information does the phase constant $\\phi$ give, and why are amplitude and $\\omega$ not enough to describe an SHM fully?",
      modelAnswer:
        "Amplitude tells how far the particle swings and $\\omega$ how fast it repeats, but neither says where the particle is in its cycle at $t = 0$. The phase constant fixes that starting point: $x(0) = A\\cos\\phi$. Two oscillators with the same $A$ and $\\omega$ but different $\\phi$ are at different positions at any instant, so $\\phi$ is needed to specify the motion completely.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shm-equation.exam-omega",
          question: "How is angular frequency related to period and frequency?",
          modelAnswer: "$\\omega = 2\\pi/T = 2\\pi\\nu$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shm-equation.exam-ar-cos",
          question:
            "**Assertion (A):** $x = A\\sin\\omega t$ and $x = A\\cos\\omega t$ describe SHMs with the same amplitude and period.\n**Reason (R):** They differ only by a phase of $\\pi/2$.",
          options: ar(0, [
            "Correct. $\\sin\\omega t = \\cos(\\omega t - \\pi/2)$: same $A$, same $\\omega$.",
            "R is exactly why they match, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shm-equation.exam-write",
          question: "Write the equation of an SHM with amplitude 5.0 cm and period 0.20 s, if the particle is at $x = +5.0$ cm at $t = 0$.",
          modelAnswer: "$\\omega = 2\\pi/0.20 = 10\\pi$ rad s⁻¹; starting at $+A$ means $\\phi = 0$.\n$x = 0.050\\cos(10\\pi t)$ m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shm-equation.exam-time",
          question: "A particle moves as $x = A\\cos\\omega t$. How long after $t = 0$ does it first reach $x = A/2$?",
          options: [
            { text: "$T/6$", correct: true, feedback: "Yes. $\\cos\\omega t = 1/2$ first at $\\omega t = \\pi/3$, i.e. $t = (\\pi/3)/(2\\pi/T) = T/6$." },
            { text: "$T/4$", feedback: "At $T/4$ it reaches the mean position, $x = 0$." },
            { text: "$T/8$", feedback: "Solve $\\cos\\omega t = 1/2$: $\\omega t = \\pi/3$." },
            { text: "$T/12$", feedback: "That's the time from the mean position to $A/2$. From $x = A$ it's $T/6$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Simple harmonic motion", meaning: "Periodic motion in which the displacement varies sinusoidally with time: $x = A\\cos(\\omega t + \\phi)$." },
        { term: "Amplitude", meaning: "The magnitude of the maximum displacement of the oscillating particle from its mean position." },
        { term: "Phase", meaning: "The quantity $(\\omega t + \\phi)$ that fixes the position and direction of motion of the particle at time $t$; $\\phi$ is the phase constant (phase at $t = 0$)." },
        { term: "Angular frequency", meaning: "$\\omega = 2\\pi/T$: the rate of change of phase. Unit rad s⁻¹." },
      ],
      formulas: [
        { tex: "x = A\\cos(\\omega t + \\phi)", note: "Displacement in SHM.", units: "m" },
        { tex: "\\omega = \\frac{2\\pi}{T} = 2\\pi\\nu", note: "Angular frequency.", units: "rad s⁻¹" },
      ],
      points: [
        "$A$: amplitude; $\\omega t + \\phi$: phase; $\\phi$: phase constant.",
        "Start at $+A$: $\\phi = 0$. Start at 0 moving +: $x = A\\sin\\omega t$.",
        "From $x = A$, time to reach $A/2$ is $T/6$.",
      ],
      mistakes: [
        "Don't take the full swing as the amplitude; it's half of it.",
        "Don't read $\\omega$ as the frequency in Hz; divide by $2\\pi$.",
      ],
      examTips: [
        "Read $\\omega$ from the coefficient of $t$.",
        "Set $t = 0$ to find $\\phi$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shm-equation.p-amplitude",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The amplitude of an oscillation is",
      "options": [
        {
          "text": "the greatest displacement from the mean position",
          "correct": true,
          "feedback": "That's the amplitude."
        },
        {
          "text": "the time for one oscillation",
          "feedback": "That's the period."
        },
        {
          "text": "the distance between the two extremes",
          "feedback": "That's twice the amplitude."
        },
        {
          "text": "the distance covered in one oscillation",
          "feedback": "That's four times the amplitude."
        }
      ]
    },
    {
      "id": "shm-equation.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define simple harmonic motion and write the equation for its displacement.",
      "modelAnswer": "Simple harmonic motion is periodic to-and-fro motion in which the restoring force (or acceleration) is proportional to the displacement from the mean position and directed towards it.\nThe displacement is $x = A\\cos(\\omega t + \\phi)$, where $A$ is the amplitude, $\\omega$ the angular frequency and $\\phi$ the phase constant."
    },
    {
      "id": "shm-equation.p-read",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A particle moves according to $x = 0.06\\sin(4\\pi t + \\pi/6)$, with $x$ in metres and $t$ in seconds. Find its amplitude, frequency, period and initial phase.",
      "modelAnswer": "Comparing with $x = A\\sin(\\omega t + \\phi)$, the amplitude is 0.06 m and the angular frequency is $4\\pi$ rad s⁻¹.\nSo the frequency is $\\omega/2\\pi = 2$ Hz, the period is 0.5 s, and the initial phase is $\\pi/6$ rad (30°)."
    },
    {
      "id": "shm-equation.p-terms",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "For $x = A\\cos(\\omega t + \\phi)$, explain the meaning of amplitude, angular frequency, phase and phase constant.",
      "modelAnswer": "The amplitude $A$ is the greatest displacement from the mean position.\nThe angular frequency $\\omega$ tells how fast the phase changes, with $\\omega = 2\\pi/T = 2\\pi\\nu$, measured in rad s⁻¹.\nThe phase $(\\omega t + \\phi)$ fixes the position and direction of motion at time $t$, and the phase constant $\\phi$ is the phase at $t = 0$, set by where the motion starts."
    },
    {
      "id": "shm-equation.p-write-eq",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A particle performs SHM with amplitude 5 cm and period 2 s. At $t = 0$ it is at the mean position moving in the positive direction. Write its displacement equation, and find its position at $t = 0.5$ s and $t = 1/6$ s.",
      "modelAnswer": "Starting at the mean position and moving in the positive direction, the motion is $x = A\\sin\\omega t$ with $\\omega = 2\\pi/T = \\pi$ rad s⁻¹, so $x = 5\\sin(\\pi t)$ cm.\nAt $t = 0.5$ s, $x = 5\\sin(\\pi/2) = 5$ cm, so the particle is at the positive extreme, momentarily at rest.\nAt $t = 1/6$ s, $x = 5\\sin(\\pi/6) = 2.5$ cm, halfway out to the extreme."
    },
    {
      "id": "shm-equation.p-shm-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define simple harmonic motion. (b) State its main characteristics. (c) Write its displacement equation and sketch the displacement–time graph. (d) Give two examples.",
      "modelAnswer": "(a) SHM is periodic motion in which the acceleration is proportional to the displacement from the mean position and directed towards it: $a = -\\omega^2x$.\n(b) The motion is to and fro about a fixed mean position, between two extremes at $\\pm A$, under a restoring force $F = -kx$.\nThe period does not depend on the amplitude, and the energy of the system stays constant without friction.\n(c) The displacement is $x = A\\cos(\\omega t + \\phi)$, so its graph against time is a cosine (or sine) curve between $+A$ and $-A$, repeating every period $T = 2\\pi/\\omega$.\n(d) Examples are a mass oscillating on a spring and a simple pendulum swinging through a small angle."
    },
    {
      "id": "shm-equation.p-ar-sum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** $x = \\sin\\omega t + \\cos\\omega t$ represents SHM.\n**Reason (R):** It can be written as $\\sqrt2\\sin(\\omega t + \\pi/4)$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. It's SHM with amplitude √2."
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
      "id": "shm-equation.p-case-xt",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The displacement–time graph of a particle in SHM is shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-xt-1",
          "question": "Its amplitude is",
          "options": [
            {
              "text": "10 cm",
              "feedback": "That's peak to trough."
            },
            {
              "text": "2.5 cm",
              "feedback": "The peak is at 5 cm."
            },
            {
              "text": "0.4 cm",
              "feedback": "Read the x-axis carefully."
            },
            {
              "text": "5 cm",
              "correct": true,
              "feedback": "Greatest displacement."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-xt-2",
          "question": "Its period is",
          "options": [
            {
              "text": "0.2 s",
              "feedback": "That's half a cycle."
            },
            {
              "text": "0.1 s",
              "feedback": "Quarter cycle."
            },
            {
              "text": "0.4 s",
              "correct": true,
              "feedback": "One full cycle."
            },
            {
              "text": "0.8 s",
              "feedback": "Two cycles are shown."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-xt-3",
          "question": "Its frequency is",
          "options": [
            {
              "text": "5 Hz",
              "feedback": "1/0.4 = 2.5."
            },
            {
              "text": "25 Hz",
              "feedback": "1/0.4 = 2.5."
            },
            {
              "text": "2.5 Hz",
              "correct": true,
              "feedback": "1/0.4."
            },
            {
              "text": "0.4 Hz",
              "feedback": "Frequency is 1/T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-xt-4",
          "question": "Its angular frequency is about",
          "options": [
            {
              "text": "0.4 rad s⁻¹",
              "feedback": "ω = 2π/T."
            },
            {
              "text": "15.7 rad s⁻¹",
              "correct": true,
              "feedback": "$2\\pi/0.4$."
            },
            {
              "text": "6.28 rad s⁻¹",
              "feedback": "Divide 2π by 0.4."
            },
            {
              "text": "2.5 rad s⁻¹",
              "feedback": "Multiply by 2π."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Displacement–time graph: a sine curve of amplitude 5 cm, starting at zero and completing one cycle every 0.4 s; two cycles are shown up to 0.8 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 0.88,
              "ticks": [
                0.2,
                0.4,
                0.6,
                0.8
              ]
            },
            "y": {
              "label": "x (cm)",
              "max": 6.5,
              "ticks": [
                -5,
                5
              ],
              "min": -6.5
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.04,
                    2.939
                  ],
                  [
                    0.08,
                    4.755
                  ],
                  [
                    0.12,
                    4.755
                  ],
                  [
                    0.16,
                    2.939
                  ],
                  [
                    0.2,
                    0.0
                  ],
                  [
                    0.24,
                    -2.939
                  ],
                  [
                    0.28,
                    -4.755
                  ],
                  [
                    0.32,
                    -4.755
                  ],
                  [
                    0.36,
                    -2.939
                  ],
                  [
                    0.4,
                    -0.0
                  ],
                  [
                    0.44,
                    2.939
                  ],
                  [
                    0.48,
                    4.755
                  ],
                  [
                    0.52,
                    4.755
                  ],
                  [
                    0.56,
                    2.939
                  ],
                  [
                    0.6,
                    0.0
                  ],
                  [
                    0.64,
                    -2.939
                  ],
                  [
                    0.68,
                    -4.755
                  ],
                  [
                    0.72,
                    -4.755
                  ],
                  [
                    0.76,
                    -2.939
                  ],
                  [
                    0.8,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "shm-equation.p-case-phase",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A particle performs SHM according to $x = 4\\sin(\\pi t + \\pi/6)$, with $x$ in cm and $t$ in s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-phase-1",
          "question": "Its amplitude and period are",
          "options": [
            {
              "text": "4 cm and 1 s",
              "feedback": "T = 2π/π = 2 s."
            },
            {
              "text": "4 cm and 2 s",
              "correct": true,
              "feedback": "$\\omega = \\pi$, so T = 2 s."
            },
            {
              "text": "8 cm and 2 s",
              "feedback": "Amplitude is 4 cm."
            },
            {
              "text": "4 cm and π s",
              "feedback": "T = 2π/ω = 2 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-phase-2",
          "question": "Its displacement at $t = 0$ is",
          "options": [
            {
              "text": "2 cm",
              "correct": true,
              "feedback": "$4\\sin(\\pi/6)$."
            },
            {
              "text": "0",
              "feedback": "The phase constant isn't zero."
            },
            {
              "text": "3.5 cm",
              "feedback": "That's 4 cos(π/6)."
            },
            {
              "text": "4 cm",
              "feedback": "sin(π/6) = 0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-phase-3",
          "question": "Its initial phase is",
          "options": [
            {
              "text": "0",
              "feedback": "It's π/6."
            },
            {
              "text": "$\\pi/6$ (30°)",
              "correct": true,
              "feedback": "The phase at t = 0."
            },
            {
              "text": "$\\pi$",
              "feedback": "That's ω."
            },
            {
              "text": "$\\pi/3$",
              "feedback": "Read the constant: π/6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-equation.p-case-phase-4",
          "question": "It first passes through the mean position after $t = 0$ at",
          "options": [
            {
              "text": "t = 0.5 s",
              "feedback": "Solve πt + π/6 = π."
            },
            {
              "text": "t = 1 s",
              "feedback": "Include the initial phase."
            },
            {
              "text": "t = 5/6 s",
              "correct": true,
              "feedback": "$\\pi t + \\pi/6 = \\pi$."
            },
            {
              "text": "t = 1/6 s",
              "feedback": "That would need phase π/3."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
