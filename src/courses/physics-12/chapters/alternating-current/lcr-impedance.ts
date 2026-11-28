import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lcrImpedance: Topic = {
  id: "lcr-impedance",
  title: "The series LCR circuit: impedance",
  summary: "Put a resistor, an inductor and a capacitor in series. Their voltages are out of step, so they don't simply add. Phasors give the total opposition: the impedance.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["In a series LCR circuit on AC, a voltmeter reads 30 V across R, 80 V across L and 40 V across C."],
      question: {
        kind: "mcq",
        id: "lcr-impedance.sum",
        question: "What does a voltmeter across the whole combination read?",
        options: [
          { text: "50 V", correct: true, feedback: "Yes. √(30² + (80 − 40)²) = 50 V. The voltages add as phasors." },
          { text: "150 V", feedback: "They're out of phase, so they don't add directly." },
          { text: "70 V", feedback: "V_L and V_C are opposite, but V_R is at right angles to both." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Impedance from the phasor diagram",
      steps: [
        "The same current $i = i_m\\sin(\\omega t + \\phi)$ flows through all three. Draw its phasor; then $V_{Rm} = i_mR$ is along it, $V_{Lm} = i_mX_L$ leads it by π/2, and $V_{Cm} = i_mX_C$ lags it by π/2.",
        "$V_{Lm}$ and $V_{Cm}$ point in opposite directions, so they combine to $(V_{Cm} - V_{Lm})$, at right angles to $V_{Rm}$.",
        "So $v_m^2 = V_{Rm}^2 + (V_{Cm} - V_{Lm})^2 = i_m^2\\left[R^2 + (X_C - X_L)^2\\right]$.",
        "So $i_m = \\frac{v_m}{Z}$, where the **impedance** is $Z = \\sqrt{R^2 + (X_C - X_L)^2}$.",
      ],
      result: "Z = \\sqrt{R^2 + (X_C - X_L)^2}",
    },
    {
      type: "name-it",
      term: "Phase angle",
      statement:
        "The angle φ between the voltage and current phasors is given by the impedance triangle. If X_C > X_L, the circuit is mainly capacitive and the current leads the voltage; if X_L > X_C, it is mainly inductive and the current lags.",
      formula: "\\tan\\phi = \\frac{X_C - X_L}{R}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lcr-impedance.lag",
        question: "In an LCR circuit, X_L = 100 Ω and X_C = 60 Ω. The current:",
        options: [
          { text: "lags the voltage", correct: true, feedback: "Yes. X_L > X_C: the circuit behaves inductively." },
          { text: "leads the voltage", feedback: "That's when X_C > X_L." },
          { text: "is in phase with the voltage", feedback: "Only when X_L = X_C." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says Z = R + X_L + X_C, like resistors in series."],
      question: {
        kind: "mcq",
        id: "lcr-impedance.add",
        question: "What's wrong?",
        options: [
          {
            text: "The voltages are out of phase: X_L and X_C partly cancel, and R adds at right angles to their difference",
            correct: true,
            feedback: "Yes. Z = √(R² + (X_C − X_L)²).",
          },
          { text: "Nothing: impedances add like resistances", feedback: "Only for components in phase with each other." },
          { text: "X_C should be subtracted from R", feedback: "X_C and X_L oppose each other; R is at right angles." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A series LCR circuit has R = 30 Ω, X_L = 80 Ω and X_C = 40 Ω, on a 220 V rms supply. Find the impedance, the rms current, and the phase angle.",
      steps: [
        "$Z = \\sqrt{30^2 + (40 - 80)^2}$ $= \\sqrt{900 + 1600} = 50$ Ω.",
        "$I = \\frac{V}{Z} = \\frac{220}{50}$ $= 4.4$ A.",
        "$\\tan\\phi = \\frac{40 - 80}{30}$, so $|\\phi| \\approx 53°$; X_L > X_C, so the current lags the voltage by 53°.",
      ],
      answer: "50 Ω; 4.4 A; current lags by about 53°.",
    },
    {
      type: "explain-it",
      id: "lcr-impedance.explain",
      prompt: "Using a phasor diagram, derive the impedance of a series LCR circuit and the phase angle between current and voltage.",
      modelAnswer:
        "The same current, of peak value i_m, flows through R, L and C. Taking its phasor as reference, the voltage across R, i_mR, is in phase with it; the voltage across L, i_mX_L, leads it by π/2; and the voltage across C, i_mX_C, lags it by π/2. The inductor and capacitor phasors are opposite, giving a net (V_Cm − V_Lm) at right angles to V_Rm. Adding as vectors, v_m² = i_m²[R² + (X_C − X_L)²], so i_m = v_m/Z, with impedance Z = √(R² + (X_C − X_L)²). The phase angle φ between voltage and current is given by tan φ = (X_C − X_L)/R.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lcr-impedance.exam-z",
          question: "Write the impedance of a series LCR circuit.",
          modelAnswer: "Z = √(R² + (X_C − X_L)²).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lcr-impedance.exam-ar-exceed",
          question:
            "**Assertion (A):** In a series LCR circuit, the voltage across the inductor can be larger than the supply voltage.\n**Reason (R):** The voltages across L and C are in opposite phase and can largely cancel each other.",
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
          id: "lcr-impedance.exam-num",
          question: "A series circuit has R = 8 Ω, X_L = 10 Ω and X_C = 4 Ω on a 100 V rms supply. Find Z and the rms current.",
          modelAnswer: "Z = √(8² + (4 − 10)²) = √(64 + 36) = 10 Ω.\nI = V/Z = 100/10 = 10 A.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lcr-impedance.exam-rc",
          question: "A 30 Ω resistor and a capacitor of reactance 40 Ω are in series on a 100 V rms supply. The voltage across the capacitor is:",
          options: [
            { text: "80 V", correct: true, feedback: "Yes. Z = 50 Ω, I = 2 A, V_C = 2 × 40." },
            { text: "57 V", feedback: "Find I = V/Z first; Z = 50 Ω." },
            { text: "100 V", feedback: "Part of the voltage is across R." },
            { text: "40 V", feedback: "V_C = I X_C with I = 2 A." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "Z = \\sqrt{R^2 + (X_C - X_L)^2}", note: "Impedance (Ω)." },
        { tex: "\\tan\\phi = \\frac{X_C - X_L}{R}", note: "Phase angle." },
        { tex: "V = \\sqrt{V_R^2 + (V_C - V_L)^2}", note: "Supply voltage from component voltages (rms)." },
      ],
      points: [
        "X_L > X_C: inductive, current lags. X_C > X_L: capacitive, current leads.",
        "V_L or V_C can exceed the supply voltage.",
      ],
      mistakes: ["Never add V_R, V_L and V_C arithmetically."],
      examTips: ["Draw the impedance triangle: R horizontal, (X_C − X_L) vertical, Z the hypotenuse."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lcr-impedance.p-z-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A series circuit has R = 6 Ω, X_L = 12 Ω and X_C = 4 Ω on a 100 V rms supply. Find the impedance, the rms current, and whether the current leads or lags.",
      "modelAnswer": "The impedance is Z = √(R² + (X_L − X_C)²) = √(36 + 64) = 10 Ω.\nThe rms current is I = V/Z = 100/10 = 10 A.\nSince X_L > X_C, the circuit is inductive and the current lags the voltage, by tan⁻¹(8/6) ≈ 53°."
    },
    {
      "id": "lcr-impedance.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using a phasor diagram, derive the impedance of a series LCR circuit and the phase angle between the current and the supply voltage.",
      "modelAnswer": "The same current, of peak i_m, flows through R, L and C; take its phasor as the reference.\nThe voltage across R, i_mR, is in phase with the current; across L, i_mX_L, it leads by π/2; across C, i_mX_C, it lags by π/2.\nThe L and C phasors are opposite, giving a net voltage i_m(X_C − X_L) at right angles to the R phasor.\nAdding as vectors, v_m² = i_m²[R² + (X_C − X_L)²], so i_m = v_m/Z with Z = √(R² + (X_C − X_L)²).\nThe phase angle is given by tan φ = (X_C − X_L)/R; the current lags if X_L > X_C and leads if X_C > X_L."
    },
    {
      "id": "lcr-impedance.p-volts-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In a series LCR circuit, the rms voltages across R, L and C are 60 V, 120 V and 40 V. Find the supply voltage.",
      "modelAnswer": "The voltages across L and C are opposite in phase, giving a net 120 − 40 = 80 V at right angles to V_R.\nSo V = √(60² + 80²) = 100 V."
    },
    {
      "id": "lcr-impedance.p-circuit-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 20 Ω resistor, a 0.1 H inductor and a 50 μF capacitor are connected in series to a 220 V rms, 50 Hz supply.",
      "parts": [
        {
          "kind": "mcq",
          "id": "lcr-impedance.p-circuit-m-1",
          "question": "The inductive and capacitive reactances are about",
          "options": [
            {
              "text": "31 Ω and 64 Ω",
              "correct": true,
              "feedback": "2π × 50 × 0.1 and 1/(2π × 50 × 50 × 10⁻⁶)."
            },
            {
              "text": "5 Ω and 0.0025 Ω",
              "feedback": "Multiply by 2πν."
            },
            {
              "text": "64 Ω and 31 Ω",
              "feedback": "Check which is which."
            },
            {
              "text": "31 Ω and 31 Ω",
              "feedback": "Work out X_C separately."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lcr-impedance.p-circuit-m-2",
          "question": "The impedance is about",
          "options": [
            {
              "text": "20 Ω",
              "feedback": "That's only at resonance."
            },
            {
              "text": "38 Ω",
              "correct": true,
              "feedback": "√(20² + 32²)."
            },
            {
              "text": "115 Ω",
              "feedback": "Don't add them arithmetically."
            },
            {
              "text": "52 Ω",
              "feedback": "Subtract X_L from X_C first."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lcr-impedance.p-circuit-m-3",
          "question": "The current",
          "options": [
            {
              "text": "is 11 A and in phase",
              "feedback": "That's at resonance."
            },
            {
              "text": "is about 5.8 A and leads the voltage",
              "correct": true,
              "feedback": "X_C > X_L: capacitive."
            },
            {
              "text": "is about 5.8 A and lags the voltage",
              "feedback": "X_C > X_L, so the current leads."
            },
            {
              "text": "is zero",
              "feedback": "Current flows."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lcr-impedance.p-circuit-m-4",
          "question": "The resonant frequency of this circuit is about",
          "options": [
            {
              "text": "50 Hz",
              "feedback": "That's the supply frequency."
            },
            {
              "text": "159 Hz",
              "feedback": "Use L = 0.1 H and C = 50 μF."
            },
            {
              "text": "71 Hz",
              "correct": true,
              "feedback": "1/(2π√(LC))."
            },
            {
              "text": "447 Hz",
              "feedback": "That's ω₀ in rad s⁻¹."
            }
          ]
        }
      ]
    },
    {
      "id": "lcr-impedance.p-vl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A series LCR circuit is at resonance, with X_L = 3R. The rms voltage across the inductor, compared with the supply voltage V, is",
      "options": [
        {
          "text": "V/3",
          "feedback": "V_L = (V/R) × 3R."
        },
        {
          "text": "3V",
          "correct": true,
          "feedback": "I = V/R, so V_L = IX_L = 3V."
        },
        {
          "text": "V",
          "feedback": "V_L can exceed V."
        },
        {
          "text": "zero",
          "feedback": "V_L and V_C cancel each other, but each is large."
        }
      ]
    },
    {
      "id": "lcr-impedance.p-unknown-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 40 Ω resistor in series with an unknown pure reactance draws 2 A rms from a 100 V, 50 Hz supply. Find the reactance. If it is an inductor, find L.",
      "modelAnswer": "The impedance is Z = V/I = 100/2 = 50 Ω.\nSo the reactance is X = √(Z² − R²) = √(2500 − 1600) = 30 Ω.\nIf it is an inductor, L = X/ω = 30/(2π × 50) ≈ 0.095 H."
    },
    {
      "id": "lcr-impedance.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 10 Ω resistor, a 0.1 H inductor and a 100 μF capacitor are in series with a 100 V rms supply of variable frequency. Find the resonant frequency, the current and power at resonance, and the voltage across the inductor then. Explain why this voltage can exceed the supply voltage.",
      "modelAnswer": "The resonant angular frequency is ω₀ = 1/√(LC) = 1/√(0.1 × 10⁻⁴) ≈ 316 rad s⁻¹, so ν₀ ≈ 50 Hz.\nAt resonance Z = R = 10 Ω, so the rms current is I = 100/10 = 10 A.\nThe power is I²R = 100 × 10 = 1000 W, with a power factor of 1.\nThe voltage across the inductor is Iω₀L = 10 × 316 × 0.1 ≈ 316 V, and the voltage across C is the same.\nThese two voltages are exactly opposite in phase and cancel, so the supply only has to provide the 100 V across R."
    },
  ],
  // practice-bank:end
};
