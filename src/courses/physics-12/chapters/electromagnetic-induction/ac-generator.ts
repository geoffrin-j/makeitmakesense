import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acGenerator: Topic = {
  id: "ac-generator",
  title: "The AC generator",
  summary: "Spin a coil in a magnetic field and the flux through it rises and falls over and over. The result is an emf that swings back and forth: alternating current.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A coil rotates steadily between the poles of a magnet. At one instant its plane is perpendicular to the field, so the flux through it is at its largest."],
      question: {
        kind: "mcq",
        id: "ac-generator.instant",
        question: "What is the emf at that instant?",
        options: [
          {
            text: "Zero: the flux is momentarily not changing",
            correct: true,
            feedback: "Yes. Largest flux, zero rate of change.",
          },
          { text: "Its largest value", feedback: "The emf depends on the rate of change of flux." },
          { text: "Half its largest value", feedback: "At that instant dΦ/dt = 0." },
        ],
      },
    },
    {
      type: "derivation",
      title: "emf of a rotating coil",
      steps: [
        "A coil of N turns and area A rotates at angular speed ω in a uniform field B. At time t, its normal makes angle θ = ωt with B.",
        "The flux through each turn is $\\Phi = BA\\cos\\omega t$.",
        "Faraday's law: $\\varepsilon = -N\\frac{d\\Phi}{dt} = NBA\\omega\\sin\\omega t$.",
        "The peak emf is $\\varepsilon_0 = NBA\\omega$, so $\\varepsilon = \\varepsilon_0\\sin\\omega t$, with frequency $\\nu = \\frac{\\omega}{2\\pi}$.",
      ],
      result: "\\varepsilon = NBA\\omega\\sin\\omega t",
    },
    {
      type: "chat",
      messages: [
        "The emf is largest when the coil's plane is **parallel** to the field (sin ωt = ±1): the sides are cutting across field lines fastest, while the flux through the coil passes through zero.",
        "The polarity reverses every half turn, so the current in an external circuit alternates. In India, the mains frequency is 50 Hz.",
        "In a power station, a turbine turned by steam, water or wind supplies the mechanical energy that keeps the coil rotating against the opposing magnetic torque.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ac-generator.faster",
        question: "If the coil is spun twice as fast, the peak emf:",
        options: [
          { text: "doubles, and the frequency doubles too", correct: true, feedback: "Yes. ε₀ = NBAω and ν = ω/2π." },
          { text: "doubles, but the frequency stays the same", feedback: "Faster rotation means more cycles per second." },
          { text: "stays the same; only the frequency changes", feedback: "ε₀ ∝ ω." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says a generator creates electrical energy from the magnetic field, which never runs down."],
      question: {
        kind: "mcq",
        id: "ac-generator.energy",
        question: "What's wrong with this?",
        options: [
          {
            text: "The energy comes from the work done turning the coil against the opposing torque from the induced current",
            correct: true,
            feedback: "Yes. A generator converts mechanical energy into electrical energy.",
          },
          { text: "Nothing: the field supplies the energy", feedback: "The field isn't used up; the turbine's work is." },
          { text: "The energy comes from the coil's resistance", feedback: "Resistance turns energy into heat." },
        ],
      },
    },
    {
      type: "visual",
      visual: "ac-generator",
      caption: "Turn the coil. Where is the flux largest, and where is the emf largest?",
    },
    {
      type: "worked",
      problem: "A generator coil has 100 turns of area 0.05 m² and rotates at 50 revolutions per second in a field of 0.2 T. Find the peak emf.",
      steps: [
        "$\\omega = 2\\pi\\nu = 2\\pi \\times 50$ $\\approx 314$ rad s⁻¹.",
        "$\\varepsilon_0 = NBA\\omega = 100 \\times 0.2 \\times 0.05 \\times 314$.",
        "$\\varepsilon_0 \\approx 314$ V.",
      ],
      answer: "About 314 V.",
    },
    {
      type: "explain-it",
      id: "ac-generator.explain",
      prompt: "Explain the working of an AC generator and derive the expression for the emf induced.",
      modelAnswer:
        "An AC generator has a coil of N turns and area A rotated at constant angular speed ω in a uniform magnetic field B, by a turbine or engine. As the coil turns, the angle between its normal and the field is θ = ωt, so the flux through each turn is BA cos ωt and keeps changing. By Faraday's law, the induced emf is ε = −N dΦ/dt = NBAω sin ωt = ε₀ sin ωt, where ε₀ = NBAω is the peak emf. The emf alternates in direction every half rotation, with frequency ω/2π. It is greatest when the plane of the coil is parallel to the field and zero when it is perpendicular. The mechanical work done in turning the coil is converted into electrical energy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ac-generator.exam-peak",
          question: "Write the peak emf of a generator coil of N turns and area A rotating at ω in a field B.",
          modelAnswer: "ε₀ = NBAω.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ac-generator.exam-ar-zero",
          question:
            "**Assertion (A):** The emf of a generator coil is zero when its plane is perpendicular to the field.\n**Reason (R):** At that instant, the flux through the coil is zero.",
          options: ar(2, [
            "R is false: the flux is then at its maximum; it's the rate of change that is zero.",
            "R is false.",
            "Correct. A is true; R is false (the flux is greatest there).",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ac-generator.exam-speed",
          question: "A coil of 50 turns and area 0.08 m² rotates in a field of 0.5 T. At what angular speed must it turn to give a peak emf of 200 V?",
          modelAnswer: "From ε₀ = NBAω, ω = ε₀/(NBA) = 200/(50 × 0.5 × 0.08).\nω = 100 rad s⁻¹ (about 16 revolutions per second).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ac-generator.exam-angle",
          question: "A generator's coil turns from the position of zero emf through 30°. The emf is now:",
          options: [
            { text: "ε₀/2", correct: true, feedback: "Yes. ε = ε₀ sin 30°." },
            { text: "ε₀√3/2", feedback: "Start from zero emf: sin, not cos." },
            { text: "ε₀", feedback: "That's at 90° from the zero position." },
            { text: "zero", feedback: "It has turned away from that position." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\Phi = BA\\cos\\omega t", note: "Flux through each turn." },
        { tex: "\\varepsilon = NBA\\omega\\sin\\omega t", note: "Peak ε₀ = NBAω; frequency ω/2π." },
      ],
      points: [
        "emf zero when the plane ⊥ B (flux largest).",
        "emf largest when the plane ∥ B (flux zero).",
        "Mechanical energy → electrical energy.",
        "Mains in India: 50 Hz.",
      ],
      mistakes: ["Largest flux means zero emf, not largest emf."],
      examTips: ["Convert rev/s to rad/s: ω = 2πν."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-generator.p-ar-source",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** An AC generator converts mechanical energy into electrical energy.\n**Reason (R):** The magnetic field of the generator is the source of the electrical energy it produces.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the energy comes from the work done turning the coil."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ac-generator.p-peak-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A generator coil of 200 turns and area 0.02 m² rotates at 25 revolutions per second in a field of 0.25 T. Find its peak emf. In what position of the coil is the emf at its peak?",
      "modelAnswer": "The angular speed is ω = 2π × 25 ≈ 157 rad s⁻¹.\nThe peak emf is ε₀ = NBAω = 200 × 0.25 × 0.02 × 157 ≈ 157 V.\nThe emf is at its peak when the plane of the coil is parallel to the field, so that the flux through it is zero but changing fastest."
    },
    {
      "id": "ac-generator.p-dynamo-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A bicycle dynamo has a coil of 500 turns, each of area 2 × 10⁻³ m², rotating in a field of 0.1 T. At a certain speed, it turns at 100 rad s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-generator.p-dynamo-e-1",
          "question": "The peak emf is",
          "options": [
            {
              "text": "100 V",
              "feedback": "Check the area: 2 × 10⁻³ m²."
            },
            {
              "text": "1 V",
              "feedback": "Include all 500 turns."
            },
            {
              "text": "0.1 V",
              "feedback": "NBAω = 10 V."
            },
            {
              "text": "10 V",
              "correct": true,
              "feedback": "NBAω = 500 × 0.1 × 2 × 10⁻³ × 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-dynamo-e-2",
          "question": "The frequency of the alternating emf is about",
          "options": [
            {
              "text": "50 Hz",
              "feedback": "That's the mains frequency."
            },
            {
              "text": "16 Hz",
              "correct": true,
              "feedback": "ω/2π = 100/6.28."
            },
            {
              "text": "628 Hz",
              "feedback": "Divide by 2π."
            },
            {
              "text": "100 Hz",
              "feedback": "That's ω in rad s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-dynamo-e-3",
          "question": "If the rider pedals twice as fast, the peak emf",
          "options": [
            {
              "text": "doubles",
              "correct": true,
              "feedback": "ε₀ ∝ ω."
            },
            {
              "text": "quadruples",
              "feedback": "It's proportional to ω."
            },
            {
              "text": "stays the same",
              "feedback": "ε₀ = NBAω."
            },
            {
              "text": "halves",
              "feedback": "Faster rotation, more emf."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-dynamo-e-4",
          "question": "The energy to light the lamp comes from",
          "options": [
            {
              "text": "the magnet, which slowly weakens",
              "feedback": "The magnet isn't used up."
            },
            {
              "text": "the rider, who has to pedal a little harder",
              "correct": true,
              "feedback": "Work is done against the opposing torque."
            },
            {
              "text": "the lamp",
              "feedback": "The lamp uses the energy."
            },
            {
              "text": "nowhere: it's free",
              "feedback": "Energy is conserved."
            }
          ]
        }
      ]
    },
    {
      "id": "ac-generator.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the AC generator and derive the expression for the emf induced in its coil. Where is the emf greatest and where is it zero?",
      "modelAnswer": "An AC generator has a coil of N turns and area A rotated at constant angular speed ω in a uniform magnetic field B, driven by a turbine or engine.\nAt time t the normal to the coil makes an angle ωt with B, so the flux through each turn is Φ = BA cos ωt.\nBy Faraday's law, ε = −N dΦ/dt = NBAω sin ωt = ε₀ sin ωt, with peak emf ε₀ = NBAω and frequency ω/2π.\nThe emf is greatest when the plane of the coil is parallel to the field, where the flux is zero but changing fastest.\nIt is zero when the plane is perpendicular to the field, where the flux is greatest but momentarily not changing."
    },
    {
      "id": "ac-generator.p-omega-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A coil of 50 turns and area 0.04 m² rotates in a field of 0.5 T. What angular speed gives a peak emf of 100 V?",
      "modelAnswer": "From ε₀ = NBAω, ω = ε₀/(NBA) = 100/(50 × 0.5 × 0.04).\nSo ω = 100 rad s⁻¹, about 16 revolutions per second."
    },
    {
      "id": "ac-generator.p-phase",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In an AC generator, the emf is greatest at the instant when the flux through the coil is",
      "options": [
        {
          "text": "half its greatest value",
          "feedback": "ε ∝ sin ωt, Φ ∝ cos ωt."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "That's when the flux changes fastest."
        },
        {
          "text": "greatest",
          "feedback": "Then dΦ/dt = 0."
        },
        {
          "text": "negative and greatest",
          "feedback": "dΦ/dt is zero there too."
        }
      ]
    },
    {
      "id": "ac-generator.p-instant-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 50 Hz generator has a peak emf of 300 V, and its emf is zero at t = 0. Find the emf at t = 1/600 s.",
      "modelAnswer": "The emf is ε = ε₀ sin ωt with ω = 2π × 50, so ωt = 2π × 50/600 = π/6.\nSo ε = 300 sin 30° = 150 V."
    },
    {
      "id": "ac-generator.p-position-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A generator coil of 100 turns and area 0.1 m² rotates at 50 revolutions per second in a uniform field of 0.05 T. The figure shows the emf over two turns of the coil.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-generator.p-position-d-1",
          "question": "Its peak emf is about",
          "options": [
            {
              "text": "50 V",
              "feedback": "Use ω = 2π × 50."
            },
            {
              "text": "157 V",
              "correct": true,
              "feedback": "NBAω = 100 × 0.05 × 0.1 × 314."
            },
            {
              "text": "15.7 V",
              "feedback": "Include all 100 turns."
            },
            {
              "text": "314 V",
              "feedback": "B = 0.05 T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-position-d-2",
          "question": "When the plane of the coil is at 30° to the field, the emf is about",
          "options": [
            {
              "text": "157 V",
              "feedback": "That's with the plane parallel to the field."
            },
            {
              "text": "136 V",
              "correct": true,
              "feedback": "The normal is at 60°, so ε = ε₀ sin 60°."
            },
            {
              "text": "79 V",
              "feedback": "Angle to the plane is 30°, so the normal is at 60°."
            },
            {
              "text": "zero",
              "feedback": "That's with the plane perpendicular to the field."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-position-d-3",
          "question": "At that same instant, the flux through each turn is",
          "options": [
            {
              "text": "5 × 10⁻³ Wb",
              "feedback": "That's the largest flux."
            },
            {
              "text": "0.25 Wb",
              "feedback": "That's the flux linkage of all 100 turns."
            },
            {
              "text": "2.5 × 10⁻³ Wb",
              "correct": true,
              "feedback": "BA cos 60°."
            },
            {
              "text": "4.3 × 10⁻³ Wb",
              "feedback": "Use the angle between B and the normal: 60°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-position-d-4",
          "question": "Doubling the number of turns while halving the area of each, the peak emf",
          "options": [
            {
              "text": "halves",
              "feedback": "N doubles."
            },
            {
              "text": "quadruples",
              "feedback": "NBAω is unchanged."
            },
            {
              "text": "stays the same",
              "correct": true,
              "feedback": "NA is unchanged."
            },
            {
              "text": "doubles",
              "feedback": "The area halves too."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of emf (V) against time (ms): a sine wave between +157 V and −157 V, repeating every 20 ms, drawn from 0 to 40 ms.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (ms)",
              "max": 40,
              "ticks": [
                0,
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "ε (V)",
              "max": 180,
              "ticks": [
                -157,
                0,
                157
              ],
              "min": -180
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.5,
                    24.56
                  ],
                  [
                    1.0,
                    48.516
                  ],
                  [
                    1.5,
                    71.277
                  ],
                  [
                    2.0,
                    92.282
                  ],
                  [
                    2.5,
                    111.016
                  ],
                  [
                    3.0,
                    127.016
                  ],
                  [
                    3.5,
                    139.888
                  ],
                  [
                    4.0,
                    149.316
                  ],
                  [
                    4.5,
                    155.067
                  ],
                  [
                    5.0,
                    157.0
                  ],
                  [
                    5.5,
                    155.067
                  ],
                  [
                    6.0,
                    149.316
                  ],
                  [
                    6.5,
                    139.888
                  ],
                  [
                    7.0,
                    127.016
                  ],
                  [
                    7.5,
                    111.016
                  ],
                  [
                    8.0,
                    92.282
                  ],
                  [
                    8.5,
                    71.277
                  ],
                  [
                    9.0,
                    48.516
                  ],
                  [
                    9.5,
                    24.56
                  ],
                  [
                    10.0,
                    0.0
                  ],
                  [
                    10.5,
                    -24.56
                  ],
                  [
                    11.0,
                    -48.516
                  ],
                  [
                    11.5,
                    -71.277
                  ],
                  [
                    12.0,
                    -92.282
                  ],
                  [
                    12.5,
                    -111.016
                  ],
                  [
                    13.0,
                    -127.016
                  ],
                  [
                    13.5,
                    -139.888
                  ],
                  [
                    14.0,
                    -149.316
                  ],
                  [
                    14.5,
                    -155.067
                  ],
                  [
                    15.0,
                    -157.0
                  ],
                  [
                    15.5,
                    -155.067
                  ],
                  [
                    16.0,
                    -149.316
                  ],
                  [
                    16.5,
                    -139.888
                  ],
                  [
                    17.0,
                    -127.016
                  ],
                  [
                    17.5,
                    -111.016
                  ],
                  [
                    18.0,
                    -92.282
                  ],
                  [
                    18.5,
                    -71.277
                  ],
                  [
                    19.0,
                    -48.516
                  ],
                  [
                    19.5,
                    -24.56
                  ],
                  [
                    20.0,
                    -0.0
                  ],
                  [
                    20.5,
                    24.56
                  ],
                  [
                    21.0,
                    48.516
                  ],
                  [
                    21.5,
                    71.277
                  ],
                  [
                    22.0,
                    92.282
                  ],
                  [
                    22.5,
                    111.016
                  ],
                  [
                    23.0,
                    127.016
                  ],
                  [
                    23.5,
                    139.888
                  ],
                  [
                    24.0,
                    149.316
                  ],
                  [
                    24.5,
                    155.067
                  ],
                  [
                    25.0,
                    157.0
                  ],
                  [
                    25.5,
                    155.067
                  ],
                  [
                    26.0,
                    149.316
                  ],
                  [
                    26.5,
                    139.888
                  ],
                  [
                    27.0,
                    127.016
                  ],
                  [
                    27.5,
                    111.016
                  ],
                  [
                    28.0,
                    92.282
                  ],
                  [
                    28.5,
                    71.277
                  ],
                  [
                    29.0,
                    48.516
                  ],
                  [
                    29.5,
                    24.56
                  ],
                  [
                    30.0,
                    0.0
                  ],
                  [
                    30.5,
                    -24.56
                  ],
                  [
                    31.0,
                    -48.516
                  ],
                  [
                    31.5,
                    -71.277
                  ],
                  [
                    32.0,
                    -92.282
                  ],
                  [
                    32.5,
                    -111.016
                  ],
                  [
                    33.0,
                    -127.016
                  ],
                  [
                    33.5,
                    -139.888
                  ],
                  [
                    34.0,
                    -149.316
                  ],
                  [
                    34.5,
                    -155.067
                  ],
                  [
                    35.0,
                    -157.0
                  ],
                  [
                    35.5,
                    -155.067
                  ],
                  [
                    36.0,
                    -149.316
                  ],
                  [
                    36.5,
                    -139.888
                  ],
                  [
                    37.0,
                    -127.016
                  ],
                  [
                    37.5,
                    -111.016
                  ],
                  [
                    38.0,
                    -92.282
                  ],
                  [
                    38.5,
                    -71.277
                  ],
                  [
                    39.0,
                    -48.516
                  ],
                  [
                    39.5,
                    -24.56
                  ],
                  [
                    40.0,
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
  ],
  // practice-bank:end
};
