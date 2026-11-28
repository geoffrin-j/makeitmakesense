import type { Topic } from "../../schema";
import { ar } from "../shared";

export const resonance: Topic = {
  id: "resonance",
  title: "Resonance",
  summary: "Turn a radio's tuning knob and one station comes in loud and clear. You've adjusted an LCR circuit until its reactances cancel at that station's frequency.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In a series LCR circuit, you slowly raise the supply frequency, keeping the voltage fixed."],
      question: {
        kind: "mcq",
        id: "resonance.curve",
        question: "How does the current change?",
        options: [
          {
            text: "It rises to a peak at one frequency, then falls again",
            correct: true,
            feedback: "Yes. At that frequency X_L = X_C and the impedance is smallest.",
          },
          { text: "It rises steadily", feedback: "X_L keeps growing, so at high frequency the current falls." },
          { text: "It falls steadily", feedback: "At low frequency X_C is large, so the current starts small." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Resonant frequency",
      steps: [
        "The impedance $Z = \\sqrt{R^2 + (X_C - X_L)^2}$ is smallest when $X_L = X_C$; then Z = R.",
        "$\\omega_0 L = \\frac{1}{\\omega_0 C}$, so $\\omega_0^2 = \\frac{1}{LC}$.",
        "At this frequency, the current amplitude is largest: $i_m = \\frac{v_m}{R}$, and current and voltage are in phase.",
      ],
      result: "\\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
    },
    {
      type: "visual",
      visual: "lcr-resonance",
      caption: "Move the frequency slider through the peak. Then make R smaller and watch the peak grow taller and sharper. Change L or C and watch the peak move.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resonance.r",
        question: "Reducing R (keeping L and C the same) makes the resonance peak:",
        options: [
          { text: "taller and sharper, at the same frequency", correct: true, feedback: "Yes. ω₀ doesn't depend on R; the peak current v_m/R grows." },
          { text: "move to a higher frequency", feedback: "ω₀ = 1/√LC has no R in it." },
          { text: "flatter", feedback: "A smaller R gives a sharper peak." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Resonance needs **both** L and C: their reactances must cancel. An RL or RC circuit never resonates.",
        "At resonance, V_L and V_C are equal and opposite, and each can be many times the supply voltage. In a radio, the tuning capacitor (or inductor) is varied until ν₀ matches the wanted station's frequency, so that station drives a large current while others don't.",
      ],
    },
    {
      type: "trap",
      messages: ["At resonance, a student says, the voltages across L and C are both zero."],
      question: {
        kind: "mcq",
        id: "resonance.vl",
        question: "Is that right?",
        options: [
          {
            text: "No: they are equal and opposite, so they cancel each other, but each can be large",
            correct: true,
            feedback: "Yes. V_L = IX_L, which is large when I is large.",
          },
          { text: "Yes, since Z = R", feedback: "Their sum is zero; each one isn't." },
          { text: "Yes, since no current flows through them", feedback: "The current is at its largest." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A series circuit has L = 50 mH, C = 5 μF and R = 20 Ω on a 10 V rms supply. Find the resonant frequency, the current at resonance, and the voltage across L then.",
      steps: [
        "$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.05 \\times 5 \\times 10^{-6}}}$ $= 2000$ rad s⁻¹, so $\\nu_0 = \\frac{2000}{2\\pi} \\approx 318$ Hz.",
        "$I = \\frac{V}{R} = \\frac{10}{20}$ $= 0.5$ A.",
        "$V_L = I\\omega_0L = 0.5 \\times 2000 \\times 0.05$ $= 50$ V: five times the supply voltage.",
      ],
      answer: "About 318 Hz; 0.5 A; 50 V across L.",
    },
    {
      type: "explain-it",
      id: "resonance.explain",
      prompt: "What is resonance in a series LCR circuit? Derive the resonant frequency and explain its use in tuning a radio.",
      modelAnswer:
        "The impedance of a series LCR circuit is Z = √(R² + (X_C − X_L)²). As the frequency changes, X_L = ωL rises and X_C = 1/ωC falls, and at one frequency they are equal, so Z = R, its smallest value. The current is then largest, v_m/R, and in phase with the voltage: this is resonance. From ω₀L = 1/ω₀C, the resonant angular frequency is ω₀ = 1/√LC, or ν₀ = 1/(2π√LC). In a radio, the antenna picks up signals of many frequencies; the capacitance of the tuning circuit is varied until its resonant frequency matches that of the wanted station, so that station produces a large current while other frequencies produce very little.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "resonance.exam-z",
          question: "What is the impedance of a series LCR circuit at resonance?",
          modelAnswer: "Z = R, its minimum value.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "resonance.exam-ar-rl",
          question:
            "**Assertion (A):** A series circuit of a resistor and an inductor cannot show resonance.\n**Reason (R):** Resonance requires the inductive and capacitive reactances to cancel.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resonance.exam-c",
          question: "What capacitance must be used with a 2 mH inductor to make a circuit resonate at 50 kHz?",
          modelAnswer: "From ω₀² = 1/LC, C = 1/(4π²ν₀²L) = 1/(4π² × 2.5 × 10⁹ × 2 × 10⁻³).\nC ≈ 5.1 × 10⁻⁹ F, about 5 nF.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "resonance.exam-4c",
          question: "In a resonant LCR circuit, C is replaced by 4C. To restore resonance at the same frequency, L must become:",
          options: [
            { text: "L/4", correct: true, feedback: "Yes. LC must stay the same." },
            { text: "4L", feedback: "That would make LC 16 times larger." },
            { text: "L/2", feedback: "ω₀ depends on the product LC." },
            { text: "2L", feedback: "Keep LC constant." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\omega_0 = \\frac{1}{\\sqrt{LC}},\\ \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}", note: "Resonant frequency." },
        { tex: "Z = R,\\ I = \\frac{V}{R}", note: "At resonance: largest current, in phase with V." },
      ],
      points: [
        "X_L = X_C at resonance; V_L and V_C cancel but can each be large.",
        "Smaller R: taller, sharper peak at the same ν₀.",
        "Needs both L and C. Used in radio and TV tuning.",
      ],
      mistakes: ["R doesn't change the resonant frequency."],
      examTips: ["Keep LC constant to keep the same resonant frequency."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resonance.p-f0-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A series circuit has L = 0.1 H, C = 10 μF and R = 10 Ω, on a 20 V rms supply of variable frequency. Find the resonant angular frequency, the resonant frequency and the current at resonance.",
      "modelAnswer": "ω₀ = 1/√(LC) = 1/√(0.1 × 10 × 10⁻⁶) = 1000 rad s⁻¹.\nThe resonant frequency is ν₀ = ω₀/2π ≈ 159 Hz.\nAt resonance Z = R, so I = V/R = 20/10 = 2 A."
    },
    {
      "id": "resonance.p-radio-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An FM radio's tuning circuit has a 2 μH inductor and a variable capacitor. Signals from many stations reach the antenna, but only the one at the circuit's resonant frequency produces a large current.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resonance.p-radio-e-1",
          "question": "The radio selects a station by using",
          "options": [
            {
              "text": "rectification",
              "feedback": "That's converting AC to DC."
            },
            {
              "text": "self-induction alone",
              "feedback": "It needs both L and C."
            },
            {
              "text": "resonance in an LC circuit",
              "correct": true,
              "feedback": "Only the resonant frequency gives a large current."
            },
            {
              "text": "a transformer",
              "feedback": "Tuning uses resonance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-radio-e-2",
          "question": "To tune to 100 MHz, the capacitance needed is about",
          "options": [
            {
              "text": "1.3 μF",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "13 pF",
              "feedback": "1/(39.5 × 10¹⁶ × 2 × 10⁻⁶) ≈ 1.27 × 10⁻¹²."
            },
            {
              "text": "0.13 pF",
              "feedback": "Check the arithmetic."
            },
            {
              "text": "1.3 pF",
              "correct": true,
              "feedback": "C = 1/(4π²ν²L)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-radio-e-3",
          "question": "To tune to a lower-frequency station, the capacitance should be",
          "options": [
            {
              "text": "removed",
              "feedback": "Then there's no resonance."
            },
            {
              "text": "decreased",
              "feedback": "That raises ν₀."
            },
            {
              "text": "increased",
              "correct": true,
              "feedback": "ν₀ ∝ 1/√C."
            },
            {
              "text": "kept the same",
              "feedback": "ν₀ depends on C."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-radio-e-4",
          "question": "At resonance, the impedance of the tuning circuit (in series) is",
          "options": [
            {
              "text": "zero, always",
              "feedback": "R remains."
            },
            {
              "text": "equal to X_L + X_C",
              "feedback": "They cancel."
            },
            {
              "text": "largest",
              "feedback": "The series impedance is smallest."
            },
            {
              "text": "smallest, equal to its resistance",
              "correct": true,
              "feedback": "X_L = X_C."
            }
          ]
        }
      ]
    },
    {
      "id": "resonance.p-ar-max",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** At resonance, the current in a series LCR circuit is at its maximum.\n**Reason (R):** At resonance, the impedance of the circuit is at its minimum, equal to R.",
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "resonance.p-w0-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the resonant angular frequency of a series circuit with L = 4 H and C = 25 μF. Does it depend on R?",
      "modelAnswer": "ω₀ = 1/√(LC) = 1/√(4 × 25 × 10⁻⁶) = 1/√(10⁻⁴) = 100 rad s⁻¹.\nIt doesn't depend on R; R only affects the height and sharpness of the resonance peak."
    },
    {
      "id": "resonance.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is resonance in a series LCR circuit? Derive the resonant frequency and explain how the resistance affects the resonance curve. Find the resonant frequency for L = 0.25 H and C = 10 μF.",
      "modelAnswer": "As the frequency rises, X_L = ωL increases and X_C = 1/ωC decreases; resonance occurs when they are equal, so the impedance Z = R is smallest and the current largest.\nFrom ω₀L = 1/ω₀C, ω₀ = 1/√(LC) and ν₀ = 1/(2π√(LC)).\nThe resonant frequency doesn't depend on R, but a smaller R gives a larger peak current (V/R) and a sharper peak.\nFor L = 0.25 H and C = 10 μF, ω₀ = 1/√(2.5 × 10⁻⁶) ≈ 632 rad s⁻¹.\nSo ν₀ ≈ 632/2π ≈ 101 Hz."
    },
    {
      "id": "resonance.p-ar-tuning",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Radio receivers select stations using resonance.\n**Reason (R):** The resonant frequency of an LCR circuit doesn't depend on its resistance.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. Tuning works because only the resonant frequency gives a large current."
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
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "resonance.p-vl-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A series circuit with L = 0.5 H, C = 8 μF and R = 25 Ω is connected to a 50 V rms supply at its resonant frequency. Find the current and the voltage across the inductor.",
      "modelAnswer": "ω₀ = 1/√(LC) = 1/√(4 × 10⁻⁶) = 500 rad s⁻¹, and at resonance I = V/R = 50/25 = 2 A.\nV_L = Iω₀L = 2 × 500 × 0.5 = 500 V, ten times the supply voltage."
    },
    {
      "id": "resonance.p-find-c-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 0.1 H inductor and a resistor are connected in series to a 50 Hz supply. What capacitance must be added in series to make the current a maximum? What is the power factor then?",
      "modelAnswer": "The current is maximum at resonance, when ω²LC = 1.\nSo C = 1/(ω²L) = 1/((2π × 50)² × 0.1) ≈ 1.0 × 10⁻⁴ F, about 100 μF.\nAt resonance Z = R, so the power factor is 1."
    },
    {
      "id": "resonance.p-experiment-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In an experiment, a 10 Ω resistor, a 0.2 H inductor and a 20 μF capacitor are connected in series to a 10 V rms supply whose frequency can be varied. The figure shows how the rms current varies with the angular frequency ω.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resonance.p-experiment-d-1",
          "question": "The resonant frequency is about",
          "options": [
            {
              "text": "3140 Hz",
              "feedback": "Divide ω₀ by 2π."
            },
            {
              "text": "50 Hz",
              "feedback": "1/(2π√(4 × 10⁻⁶))."
            },
            {
              "text": "80 Hz",
              "correct": true,
              "feedback": "ω₀ = 500 rad s⁻¹; ν₀ = 500/2π."
            },
            {
              "text": "500 Hz",
              "feedback": "That's ω₀ in rad s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-experiment-d-2",
          "question": "The current at resonance is",
          "options": [
            {
              "text": "0.1 A",
              "feedback": "Z = R = 10 Ω."
            },
            {
              "text": "10 A",
              "feedback": "10 V/10 Ω."
            },
            {
              "text": "0.5 A",
              "feedback": "At resonance Z = R."
            },
            {
              "text": "1 A",
              "correct": true,
              "feedback": "V/R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-experiment-d-3",
          "question": "The voltage across the inductor at resonance is",
          "options": [
            {
              "text": "0 V",
              "feedback": "V_L and V_C cancel, but each is large."
            },
            {
              "text": "50 V",
              "feedback": "500 × 0.2 = 100 Ω."
            },
            {
              "text": "100 V",
              "correct": true,
              "feedback": "Iω₀L = 1 × 500 × 0.2."
            },
            {
              "text": "10 V",
              "feedback": "V_L can be far larger than the supply."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resonance.p-experiment-d-4",
          "question": "The power consumed at resonance is",
          "options": [
            {
              "text": "100 W",
              "feedback": "P = I²R."
            },
            {
              "text": "1000 W",
              "feedback": "Only R dissipates power."
            },
            {
              "text": "10 W",
              "correct": true,
              "feedback": "I²R = 1 × 10, with cos φ = 1."
            },
            {
              "text": "zero",
              "feedback": "Power is dissipated in R."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of rms current (A) against angular frequency ω (rad s⁻¹) from 150 to 1000: a sharp peak of 1.0 A at ω = 500 rad s⁻¹, falling to below 0.2 A on either side.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "ω (rad s⁻¹)",
              "max": 1000,
              "ticks": [
                250,
                500,
                750,
                1000
              ],
              "min": 150
            },
            "y": {
              "label": "I (A)",
              "max": 1.1,
              "ticks": [
                0.5,
                1.0
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    150,
                    0.033
                  ],
                  [
                    175,
                    0.04
                  ],
                  [
                    200,
                    0.048
                  ],
                  [
                    225,
                    0.056
                  ],
                  [
                    250,
                    0.067
                  ],
                  [
                    275,
                    0.079
                  ],
                  [
                    300,
                    0.093
                  ],
                  [
                    325,
                    0.112
                  ],
                  [
                    350,
                    0.136
                  ],
                  [
                    375,
                    0.169
                  ],
                  [
                    400,
                    0.217
                  ],
                  [
                    425,
                    0.293
                  ],
                  [
                    450,
                    0.428
                  ],
                  [
                    475,
                    0.698
                  ],
                  [
                    500,
                    1.0
                  ],
                  [
                    525,
                    0.716
                  ],
                  [
                    550,
                    0.464
                  ],
                  [
                    575,
                    0.336
                  ],
                  [
                    600,
                    0.263
                  ],
                  [
                    625,
                    0.217
                  ],
                  [
                    650,
                    0.185
                  ],
                  [
                    675,
                    0.162
                  ],
                  [
                    700,
                    0.144
                  ],
                  [
                    725,
                    0.13
                  ],
                  [
                    750,
                    0.119
                  ],
                  [
                    775,
                    0.11
                  ],
                  [
                    800,
                    0.102
                  ],
                  [
                    825,
                    0.095
                  ],
                  [
                    850,
                    0.09
                  ],
                  [
                    875,
                    0.085
                  ],
                  [
                    900,
                    0.08
                  ],
                  [
                    925,
                    0.076
                  ],
                  [
                    950,
                    0.073
                  ],
                  [
                    975,
                    0.069
                  ],
                  [
                    1000,
                    0.067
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
