import type { Topic } from "../../schema";
import { ar } from "../shared";

export const waveEquation: Topic = {
  id: "wave-equation",
  title: "Describing a travelling wave",
  summary: "One equation tells you where every point on a string is at every moment: y = a sin(kx − ωt).",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You flick one end of a long rope up and down steadily, twice a second. A wave runs along it."],
      question: {
        kind: "mcq",
        id: "wave-equation.flick",
        question: "If you flick it faster, four times a second, what happens to the wavelength?",
        options: [
          {
            text: "It halves",
            correct: true,
            feedback: "Yes. The wave's speed is set by the rope (its tension and mass), not by your hand. $v = \\lambda\\nu$, so doubling $\\nu$ halves $\\lambda$.",
          },
          { text: "It doubles", feedback: "Faster flicking packs more waves into the same length, so they get shorter." },
          { text: "It stays the same; the wave just goes faster", feedback: "The speed depends on the rope, not on how fast you flick. So the wavelength changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each flick makes one wave, and every wave travels at the same speed, set by the rope. Flick twice as often and the waves are packed twice as close.",
      ],
    },
    {
      type: "name-it",
      term: "Travelling harmonic wave",
      statement:
        "A sinusoidal wave moving in the $+x$ direction. $a$ is the **amplitude**, $kx - \\omega t + \\phi$ the **phase**, $k = 2\\pi/\\lambda$ the **angular wave number** (rad m⁻¹), $\\omega = 2\\pi/T = 2\\pi\\nu$ the angular frequency. For a wave moving in $-x$, use $kx + \\omega t$.",
      formula: "y(x, t) = a\\sin(kx - \\omega t + \\phi)",
    },
    {
      type: "chat",
      messages: [
        "A crest is a point of fixed phase. If $kx - \\omega t$ stays constant as $t$ grows, then $x$ must grow at $dx/dt = \\omega/k$. That's the wave speed. In one period $T$ the wave moves one wavelength $\\lambda$, so $v = \\lambda/T = \\lambda\\nu$.",
      ],
    },
    {
      type: "name-it",
      term: "Wave speed",
      statement: "The speed of a travelling wave relates its wavelength, frequency, $\\omega$ and $k$.",
      formula: "v = \\frac{\\omega}{k} = \\frac{\\lambda}{T} = \\lambda\\nu",
    },
    {
      type: "derivation",
      title: "Wave speed $v = \\nu\\lambda$",
      steps: [
        "Take the wave $y = a\\sin(kx - \\omega t)$ and follow one point of fixed phase, such as a crest: $kx - \\omega t$ stays constant.",
        "As $t$ grows, $x$ must grow to keep it constant. Differentiate: $k\\frac{dx}{dt} - \\omega = 0$.",
        "So the wave moves at $v = \\frac{dx}{dt} = \\frac{\\omega}{k}$.",
        "With $\\omega = 2\\pi\\nu$ and $k = \\frac{2\\pi}{\\lambda}$: $v = \\nu\\lambda$.",
      ],
      result: "v = \\frac{\\omega}{k} = \\nu\\lambda",
    },
    {
      type: "visual",
      visual: "travelling-wave",
      caption: "Change the frequency. The speed stays the same, so the wavelength shrinks. Watch the marked bit of string: it only moves up and down.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wave-equation.read",
        question: "A wave on a string is $y = 0.03\\sin(10\\pi x - 400\\pi t)$, in SI units. What are its wavelength, frequency and speed?",
        options: [
          { text: "0.20 m, 200 Hz, 40 m/s", correct: true, feedback: "Yes. $\\lambda = 2\\pi/10\\pi = 0.20$ m; $\\nu = 400\\pi/2\\pi = 200$ Hz; $v = \\lambda\\nu = 40$ m/s (also $\\omega/k$)." },
          { text: "10π m, 400π Hz, 40 m/s", feedback: "$10\\pi$ is $k$ and $400\\pi$ is $\\omega$. Convert: $\\lambda = 2\\pi/k$, $\\nu = \\omega/2\\pi$." },
          { text: "0.20 m, 200 Hz, 0.025 m/s", feedback: "Speed is $\\lambda\\nu$, not $\\lambda/\\nu$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["For that same wave, consider a single point on the string."],
      question: {
        kind: "mcq",
        id: "wave-equation.particle",
        question: "What is the greatest speed of that point as it moves up and down?",
        options: [
          { text: "About 38 m/s", correct: true, feedback: "Yes. Each point does SHM with amplitude $a$ and angular frequency $\\omega$: $v_{max} = a\\omega = 0.03 \\times 400\\pi \\approx 38$ m/s. That's not the wave speed." },
          { text: "40 m/s, the wave speed", feedback: "The wave speed is how fast the pattern moves. A point on the string moves up and down at a different speed." },
          { text: "Zero: points on a string don't move", feedback: "They oscillate up and down in SHM." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 512 Hz tuning fork sounds in air (340 m s⁻¹) and then under water (1500 m s⁻¹). Find the wavelength in each.",
      steps: [
        "The source sets the frequency; the medium sets the speed. So $\\nu = 512$ Hz in both.",
        "Air: $\\lambda = \\frac{v}{\\nu} = \\frac{340}{512} \\approx 0.66$ m.",
        "Water: $\\lambda = \\frac{1500}{512} \\approx 2.9$ m.",
      ],
      answer: "About 0.66 m in air and 2.9 m in water: same frequency, longer waves where the speed is higher.",
    },
    {
      type: "explain-it",
      id: "wave-equation.explain-direction",
      prompt: "How can you tell from its equation whether a wave travels in the $+x$ or $-x$ direction?",
      modelAnswer:
        "Follow a point of constant phase, like a crest. For $y = a\\sin(kx - \\omega t)$, keeping $kx - \\omega t$ constant as time increases requires $x$ to increase, so the wave moves in $+x$. For $y = a\\sin(kx + \\omega t)$, keeping $kx + \\omega t$ constant requires $x$ to decrease, so it moves in $-x$. Opposite signs on $kx$ and $\\omega t$ mean $+x$; the same signs mean $-x$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "wave-equation.exam-k",
          question: "Define angular wave number and give its SI unit.",
          modelAnswer: "$k = 2\\pi/\\lambda$; rad m⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "wave-equation.exam-ar-speed",
          question:
            "**Assertion (A):** The speed of a wave on a given string doesn't change when the frequency is increased.\n**Reason (R):** Wave speed depends on the properties of the medium, so a higher frequency gives a shorter wavelength.",
          options: ar(0, [
            "Correct. $v$ is fixed by the string; $\\lambda = v/\\nu$ adjusts.",
            "R explains why the speed stays fixed, so it does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "wave-equation.exam-ncert",
          question: "A wave is $y = 0.005\\sin(80.0x - 3.0t)$ in SI units. Find its amplitude, wavelength, period and frequency.",
          modelAnswer: "$a = 0.005$ m.\n$\\lambda = 2\\pi/80.0$ $\\approx 7.85$ cm.\n$T = 2\\pi/3.0$ $\\approx 2.09$ s; $\\nu = 1/T$ $\\approx 0.48$ Hz.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "wave-equation.exam-phase-diff",
          question: "Two points on a wave of wavelength 0.40 m are 0.10 m apart along the direction of travel. Their phase difference is:",
          options: [
            { text: "$\\pi/2$", correct: true, feedback: "Yes. $\\Delta\\phi = k\\Delta x = (2\\pi/0.40)(0.10) = \\pi/2$." },
            { text: "$\\pi$", feedback: "That would be half a wavelength, 0.20 m apart." },
            { text: "$\\pi/4$", feedback: "$\\Delta\\phi = 2\\pi\\,\\Delta x/\\lambda = 2\\pi/4$." },
            { text: "$2\\pi$", feedback: "That's a whole wavelength apart." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wavelength", meaning: "The distance between two nearest points of a wave that are in the same phase, such as two successive crests." },
        { term: "Angular wave number ($k$)", meaning: "$k = 2\\pi/\\lambda$: the phase change per unit distance. Unit rad m⁻¹." },
        { term: "Frequency", meaning: "The number of oscillations per second of a particle of the medium: $\\nu = 1/T$. Unit Hz." },
      ],
      formulas: [
        { tex: "y = a\\sin(kx - \\omega t + \\phi)", note: "Wave travelling in $+x$ ($kx + \\omega t$ for $-x$).", units: "$a$: m" },
        { tex: "k = \\frac{2\\pi}{\\lambda},\\quad \\omega = 2\\pi\\nu,\\quad v = \\frac{\\omega}{k} = \\lambda\\nu", note: "Wave number, angular frequency, speed.", units: "$k$: rad m⁻¹; $\\omega$: rad s⁻¹; $v$: m s⁻¹" },
      ],
      points: [
        "Wave speed is set by the medium; particle speed (max $a\\omega$) is different.",
        "Phase difference between two points: $\\Delta\\phi = 2\\pi\\Delta x/\\lambda$.",
        "Higher frequency on the same string → shorter wavelength.",
      ],
      mistakes: [
        "Don't take $k$ as the wavelength; $\\lambda = 2\\pi/k$.",
      ],
      examTips: [
        "Read $k$ and $\\omega$ from the equation, then convert.",
        "Don't confuse wave speed with particle velocity.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-equation.p-v-nu-lambda",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the relation between the speed, frequency and wavelength of a wave. Find the wavelength of a 512 Hz sound in air, where its speed is 340 m s⁻¹.",
      "modelAnswer": "In one period the wave moves forward by one wavelength, so its speed is $v = \\nu\\lambda$.\nSo the wavelength is $\\lambda = v/\\nu = 340/512 \\approx 0.66$ m."
    },
    {
      "id": "wave-equation.p-read",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A wave is described by $y = 0.03\\sin(20\\pi t - 2\\pi x)$ in SI units. Find its amplitude, frequency, wavelength and speed.",
      "modelAnswer": "The amplitude is 0.03 m, and from $\\omega = 20\\pi$ rad s⁻¹ the frequency is $\\nu = \\omega/2\\pi = 10$ Hz.\nFrom $k = 2\\pi$ rad m⁻¹ the wavelength is $\\lambda = 2\\pi/k = 1$ m, so the speed is $v = \\nu\\lambda = 10$ m s⁻¹."
    },
    {
      "id": "wave-equation.p-terms",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "For a progressive wave $y = a\\sin(kx - \\omega t)$, define amplitude, wavelength, angular wave number and angular frequency.",
      "modelAnswer": "The amplitude $a$ is the greatest displacement of a particle of the medium from its mean position.\nThe wavelength $\\lambda$ is the distance between two nearest points in the same phase, and the angular wave number is $k = 2\\pi/\\lambda$, in rad m⁻¹.\nThe angular frequency is $\\omega = 2\\pi\\nu = 2\\pi/T$, in rad s⁻¹, and the wave speed is $v = \\omega/k$."
    },
    {
      "id": "wave-equation.p-progressive-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A progressive wave is given by $y = 0.05\\sin(4\\pi x - 400\\pi t)$ in SI units. Find (a) the amplitude, (b) the wavelength, (c) the frequency, (d) the wave speed, (e) the greatest speed of a particle of the medium, and explain why (d) and (e) differ.",
      "modelAnswer": "(a) The amplitude is the coefficient of the sine, 0.05 m.\n(b) The angular wave number is $k = 4\\pi$, so the wavelength is $\\lambda = 2\\pi/k = 0.5$ m.\n(c) The angular frequency is $\\omega = 400\\pi$, so the frequency is $\\nu = \\omega/2\\pi = 200$ Hz.\n(d) The wave speed is $v = \\omega/k = 400\\pi/4\\pi = 100$ m s⁻¹.\n(e) The greatest particle speed is $a\\omega = 0.05 \\times 400\\pi \\approx 62.8$ m s⁻¹; the wave speed is how fast the pattern moves, while the particle speed is how fast each particle vibrates about its place."
    },
    {
      "id": "wave-equation.p-ar-v-nu-lambda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The speed of a wave is $v = \\nu\\lambda$.\n**Reason (R):** In one period, a wave advances by one wavelength.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. $v = \\lambda/T = \\nu\\lambda$."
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
      "id": "wave-equation.p-case-snapshot",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A snapshot of a wave on a string at one instant is shown. The source vibrates at 50 Hz.",
      "parts": [
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-snapshot-1",
          "question": "The amplitude of the wave is",
          "options": [
            {
              "text": "0.8 cm",
              "feedback": "Read the y-axis."
            },
            {
              "text": "2 cm",
              "correct": true,
              "feedback": "Greatest displacement from the rest line."
            },
            {
              "text": "4 cm",
              "feedback": "That's crest to trough."
            },
            {
              "text": "1 cm",
              "feedback": "The crest is at 2 cm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-snapshot-2",
          "question": "Its wavelength is",
          "options": [
            {
              "text": "1.6 m",
              "feedback": "Two wavelengths are shown."
            },
            {
              "text": "0.8 m",
              "correct": true,
              "feedback": "One full cycle along x."
            },
            {
              "text": "0.4 m",
              "feedback": "That's half a wavelength."
            },
            {
              "text": "2 m",
              "feedback": "Read one crest to the next."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-snapshot-3",
          "question": "Its speed is",
          "options": [
            {
              "text": "100 m s⁻¹",
              "feedback": "50 × 0.8 = 40."
            },
            {
              "text": "40 m s⁻¹",
              "correct": true,
              "feedback": "50 × 0.8."
            },
            {
              "text": "0.016 m s⁻¹",
              "feedback": "v = νλ."
            },
            {
              "text": "62.5 m s⁻¹",
              "feedback": "Multiply ν by λ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-snapshot-4",
          "question": "Its period is",
          "options": [
            {
              "text": "0.8 s",
              "feedback": "That's λ in m."
            },
            {
              "text": "0.2 s",
              "feedback": "1/50 = 0.02."
            },
            {
              "text": "50 s",
              "feedback": "T = 1/ν."
            },
            {
              "text": "0.02 s",
              "correct": true,
              "feedback": "1/50."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Snapshot of a wave: displacement y against position x, a sine curve of amplitude 2 cm with wavelength 0.8 m, shown from x = 0 to 1.6 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 1.7,
              "ticks": [
                0.4,
                0.8,
                1.2,
                1.6
              ]
            },
            "y": {
              "label": "y (cm)",
              "max": 2.6,
              "ticks": [
                -2,
                2
              ],
              "min": -2.6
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
                    0.618
                  ],
                  [
                    0.08,
                    1.1756
                  ],
                  [
                    0.12,
                    1.618
                  ],
                  [
                    0.16,
                    1.9021
                  ],
                  [
                    0.2,
                    2.0
                  ],
                  [
                    0.24,
                    1.9021
                  ],
                  [
                    0.28,
                    1.618
                  ],
                  [
                    0.32,
                    1.1756
                  ],
                  [
                    0.36,
                    0.618
                  ],
                  [
                    0.4,
                    0.0
                  ],
                  [
                    0.44,
                    -0.618
                  ],
                  [
                    0.48,
                    -1.1756
                  ],
                  [
                    0.52,
                    -1.618
                  ],
                  [
                    0.56,
                    -1.9021
                  ],
                  [
                    0.6,
                    -2.0
                  ],
                  [
                    0.64,
                    -1.9021
                  ],
                  [
                    0.68,
                    -1.618
                  ],
                  [
                    0.72,
                    -1.1756
                  ],
                  [
                    0.76,
                    -0.618
                  ],
                  [
                    0.8,
                    -0.0
                  ],
                  [
                    0.84,
                    0.618
                  ],
                  [
                    0.88,
                    1.1756
                  ],
                  [
                    0.92,
                    1.618
                  ],
                  [
                    0.96,
                    1.9021
                  ],
                  [
                    1.0,
                    2.0
                  ],
                  [
                    1.04,
                    1.9021
                  ],
                  [
                    1.08,
                    1.618
                  ],
                  [
                    1.12,
                    1.1756
                  ],
                  [
                    1.16,
                    0.618
                  ],
                  [
                    1.2,
                    0.0
                  ],
                  [
                    1.24,
                    -0.618
                  ],
                  [
                    1.28,
                    -1.1756
                  ],
                  [
                    1.32,
                    -1.618
                  ],
                  [
                    1.36,
                    -1.9021
                  ],
                  [
                    1.4,
                    -2.0
                  ],
                  [
                    1.44,
                    -1.9021
                  ],
                  [
                    1.48,
                    -1.618
                  ],
                  [
                    1.52,
                    -1.1756
                  ],
                  [
                    1.56,
                    -0.618
                  ],
                  [
                    1.6,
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
      "id": "wave-equation.p-case-equation",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A wave on a string is described by $y = 0.02\\sin(4\\pi x - 200\\pi t)$, with $x$ and $y$ in metres and $t$ in seconds.",
      "parts": [
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-equation-1",
          "question": "Its wavelength is",
          "options": [
            {
              "text": "0.25 m",
              "feedback": "2π/4π = 0.5."
            },
            {
              "text": "2 m",
              "feedback": "λ = 2π/k."
            },
            {
              "text": "4 m",
              "feedback": "λ = 2π/k = 0.5."
            },
            {
              "text": "0.5 m",
              "correct": true,
              "feedback": "$2\\pi/4\\pi$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-equation-2",
          "question": "Its frequency is",
          "options": [
            {
              "text": "628 Hz",
              "feedback": "Divide ω by 2π."
            },
            {
              "text": "200 Hz",
              "feedback": "ν = ω/2π."
            },
            {
              "text": "50 Hz",
              "feedback": "200π/2π = 100."
            },
            {
              "text": "100 Hz",
              "correct": true,
              "feedback": "$200\\pi/2\\pi$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-equation-3",
          "question": "Its speed and direction are",
          "options": [
            {
              "text": "100 m s⁻¹ in +x",
              "feedback": "v = νλ = 100 × 0.5 = 50."
            },
            {
              "text": "200 m s⁻¹ in +x",
              "feedback": "ω/k = 200π/4π = 50."
            },
            {
              "text": "50 m s⁻¹ in the +x direction",
              "correct": true,
              "feedback": "$\\omega/k$; $kx - \\omega t$ means +x."
            },
            {
              "text": "50 m s⁻¹ in the −x direction",
              "feedback": "The minus sign before ωt means +x."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-equation.p-case-equation-4",
          "question": "The greatest speed of a particle of the string is about",
          "options": [
            {
              "text": "50 m s⁻¹",
              "feedback": "That's the wave speed."
            },
            {
              "text": "12.6 m s⁻¹",
              "correct": true,
              "feedback": "$a\\omega = 0.02 \\times 200\\pi$."
            },
            {
              "text": "4 m s⁻¹",
              "feedback": "0.02 × 628 ≈ 12.6."
            },
            {
              "text": "0.02 m s⁻¹",
              "feedback": "Multiply by ω."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
