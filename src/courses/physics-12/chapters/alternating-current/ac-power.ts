import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acPower: Topic = {
  id: "ac-power",
  title: "Power in AC circuits: the power factor",
  summary: "In an AC circuit, volts times amps isn't the whole story. Only the part of the current in step with the voltage delivers power; the rest just sloshes back and forth.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A coil draws 5 A rms from a 220 V supply, but a wattmeter shows it uses far less than 220 × 5 = 1100 W."],
      question: {
        kind: "mcq",
        id: "ac-power.less",
        question: "Why?",
        options: [
          {
            text: "The current lags the voltage, so for part of each cycle energy flows back to the source",
            correct: true,
            feedback: "Yes. The average power is VI cos φ, less than VI.",
          },
          { text: "The wattmeter is faulty", feedback: "It's a real effect of the phase difference." },
          { text: "rms values can't be multiplied", feedback: "They can, but the phase angle matters too." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Average power in an AC circuit",
      steps: [
        "Let $v = v_m\\sin\\omega t$ and $i = i_m\\sin(\\omega t + \\phi)$. The instantaneous power is $p = vi = v_mi_m\\sin\\omega t\\sin(\\omega t + \\phi)$.",
        "Using $2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)$: $p = \\frac{v_mi_m}{2}\\left[\\cos\\phi - \\cos(2\\omega t + \\phi)\\right]$.",
        "The second term averages to zero over a cycle, so $\\bar P = \\frac{v_mi_m}{2}\\cos\\phi$.",
        "With rms values $V = \\frac{v_m}{\\sqrt2}$, $I = \\frac{i_m}{\\sqrt2}$: $\\bar P = VI\\cos\\phi$. The factor cos φ is the **power factor**; for a series LCR circuit, $\\cos\\phi = \\frac{R}{Z}$.",
      ],
      result: "P = VI\\cos\\phi,\\quad \\cos\\phi = \\frac{R}{Z}",
    },
    {
      type: "chat",
      messages: [
        "**Resistor only:** φ = 0, cos φ = 1: full power VI.",
        "**Pure L or pure C:** φ = ±π/2, cos φ = 0: no power at all, even though current flows. Such a current is called **wattless**.",
        "**LCR circuit:** cos φ = R/Z, between 0 and 1. **At resonance:** Z = R, so cos φ = 1 and the power is largest.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ac-power.lowpf",
        question: "A factory's machines have a low power factor. To deliver the same power at the same voltage, the supply must provide:",
        options: [
          {
            text: "a larger current, increasing I²R losses in the supply lines",
            correct: true,
            feedback: "Yes. I = P/(V cos φ): smaller cos φ means larger I.",
          },
          { text: "a smaller current", feedback: "Low cos φ needs more current for the same power." },
          { text: "the same current", feedback: "I depends on cos φ." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says a wattless current does nothing at all, so it doesn't matter."],
      question: {
        kind: "mcq",
        id: "ac-power.wattless",
        question: "What's wrong?",
        options: [
          {
            text: "It delivers no average power, but it still flows through the wires and wastes energy as heat in their resistance",
            correct: true,
            feedback: "Yes. That's why power companies want power factors close to 1, often adding capacitors to improve it.",
          },
          { text: "Nothing: a wattless current is harmless", feedback: "The wires still carry it." },
          { text: "Wattless currents can't flow", feedback: "They flow; they just deliver no average power." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A series LCR circuit has R = 30 Ω and Z = 50 Ω on a 220 V rms supply. Find the rms current, the power factor and the average power.",
      steps: [
        "$I = \\frac{V}{Z} = \\frac{220}{50}$ $= 4.4$ A.",
        "$\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50}$ $= 0.6$.",
        "$P = VI\\cos\\phi = 220 \\times 4.4 \\times 0.6$ $\\approx 581$ W. Check: $I^2R = 4.4^2 \\times 30$ $\\approx 581$ W.",
      ],
      answer: "4.4 A; 0.6; about 581 W, all dissipated in R.",
    },
    {
      type: "explain-it",
      id: "ac-power.explain",
      prompt: "Derive the expression for the average power in an AC circuit. What is the power factor, and what are its values for a pure resistor, a pure inductor and an LCR circuit at resonance?",
      modelAnswer:
        "With v = v_m sin ωt and i = i_m sin(ωt + φ), the instantaneous power is p = v_m i_m sin ωt sin(ωt + φ) = ½v_m i_m[cos φ − cos(2ωt + φ)]. The second term averages to zero over a cycle, so the average power is ½v_m i_m cos φ = VI cos φ, where V and I are rms values. The factor cos φ is the power factor; in a series LCR circuit cos φ = R/Z. For a pure resistor, φ = 0 and cos φ = 1, giving the full power VI. For a pure inductor or capacitor, φ = ±π/2 and cos φ = 0, so no power is consumed (wattless current). At resonance, Z = R, so cos φ = 1 and the power is maximum.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ac-power.exam-wattless",
          question: "What is meant by a wattless current?",
          modelAnswer: "A current in a circuit whose power factor is zero (pure L or C), so it consumes no average power.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ac-power.exam-ar-resonance",
          question:
            "**Assertion (A):** The power factor of a series LCR circuit at resonance is 1.\n**Reason (R):** At resonance, the impedance equals the resistance.",
          options: ar(0, [
            "Correct. cos φ = R/Z = 1.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ac-power.exam-num",
          question: "A device draws 2 A rms from a 230 V supply and consumes 276 W. Find its power factor and the phase angle.",
          modelAnswer: "cos φ = P/(VI) = 276/(230 × 2) = 0.6.\nSo φ = cos⁻¹ 0.6 ≈ 53°.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ac-power.exam-improve",
          question: "An inductive load has a power factor of 0.7. Connecting a suitable capacitor across it raises the power factor. For the same power delivered, the supply current:",
          options: [
            { text: "decreases", correct: true, feedback: "Yes. I = P/(V cos φ)." },
            { text: "increases", feedback: "A higher power factor needs less current." },
            { text: "stays the same", feedback: "I depends on cos φ." },
            { text: "becomes zero", feedback: "Current is still needed to deliver power." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "P = VI\\cos\\phi", note: "Average power (rms values)." },
        { tex: "\\cos\\phi = \\frac{R}{Z}", note: "Power factor, series LCR." },
      ],
      points: [
        "Resistor: cos φ = 1. Pure L or C: cos φ = 0 (wattless current).",
        "Resonance: cos φ = 1, maximum power.",
        "Low power factor: more current for the same power, more line losses.",
        "Power is dissipated only in R: P = I²R.",
      ],
      mistakes: ["Don't multiply V and I without cos φ in AC circuits."],
      examTips: ["Check your answer: VI cos φ should equal I²R."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-power.p-ar-inductor",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The average power consumed by a pure inductor in an AC circuit is zero.\n**Reason (R):** A pure inductor has a large resistance.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: a pure inductor has no resistance; the power is zero because φ = π/2."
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
      "id": "ac-power.p-resonance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The power factor of a series LCR circuit at resonance is",
      "options": [
        {
          "text": "0.5",
          "feedback": "At resonance, φ = 0."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Z = R, so cos φ = R/Z = 1."
        },
        {
          "text": "0",
          "feedback": "That's a pure L or C."
        },
        {
          "text": "1/√2",
          "feedback": "φ = 0 at resonance."
        }
      ]
    },
    {
      "id": "ac-power.p-p-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A device draws 5 A rms from a 220 V supply at a power factor of 0.8. Find the average power it consumes.",
      "modelAnswer": "The average power is P = VI cos φ = 220 × 5 × 0.8.\nSo the device consumes P = 880 W on average."
    },
    {
      "id": "ac-power.p-rl-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 40 Ω resistor and an inductor of reactance 30 Ω are in series on a 200 V rms supply. Find the impedance, the current, the power factor and the power.",
      "modelAnswer": "Z = √(40² + 30²) = 50 Ω, so the rms current is I = 200/50 = 4 A.\nThe power factor is cos φ = R/Z = 40/50 = 0.8.\nThe average power is VI cos φ = 200 × 4 × 0.8 = 640 W, the same as I²R = 16 × 40."
    },
    {
      "id": "ac-power.p-factory-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A factory takes 50 kW from a 400 V supply. With its present machines, the power factor is 0.5. Adding capacitors could raise it to 0.9.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-power.p-factory-m-1",
          "question": "At a power factor of 0.5, the current drawn is",
          "options": [
            {
              "text": "100 A",
              "feedback": "I = P/(V cos φ)."
            },
            {
              "text": "125 A",
              "feedback": "Divide by V cos φ."
            },
            {
              "text": "250 A",
              "correct": true,
              "feedback": "P/(V cos φ) = 50 000/200."
            },
            {
              "text": "500 A",
              "feedback": "Check: 400 × 0.5 = 200."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-factory-m-2",
          "question": "At a power factor of 0.9, the current drawn is about",
          "options": [
            {
              "text": "125 A",
              "feedback": "P/(V cos φ) = 50 000/360."
            },
            {
              "text": "139 A",
              "correct": true,
              "feedback": "50 000/360."
            },
            {
              "text": "225 A",
              "feedback": "Divide by 0.9."
            },
            {
              "text": "250 A",
              "feedback": "The current falls."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-factory-m-3",
          "question": "The I²R losses in the supply cables fall by a factor of about",
          "options": [
            {
              "text": "0.9",
              "feedback": "They fall, by (250/139)²."
            },
            {
              "text": "1.8",
              "feedback": "Losses go as I²."
            },
            {
              "text": "3.2",
              "correct": true,
              "feedback": "(250/139)²."
            },
            {
              "text": "10",
              "feedback": "(1.8)² ≈ 3.2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-factory-m-4",
          "question": "The extra current at a low power factor is",
          "options": [
            {
              "text": "stored permanently in the machines",
              "feedback": "Energy flows back and forth."
            },
            {
              "text": "largely wattless: it delivers no average power but still heats the cables",
              "correct": true,
              "feedback": "It's out of phase with the voltage."
            },
            {
              "text": "only present at start-up",
              "feedback": "It flows all the time."
            },
            {
              "text": "used by the machines to do more work",
              "feedback": "The useful power is still 50 kW."
            }
          ]
        }
      ]
    },
    {
      "id": "ac-power.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the expression for the average power in an AC circuit. Define the power factor and find its value for (a) a pure resistor, (b) a pure capacitor, (c) an LCR circuit at resonance. What is a wattless current?",
      "modelAnswer": "With v = v_m sin ωt and i = i_m sin(ωt + φ), the power is p = vi = ½v_mi_m[cos φ − cos(2ωt + φ)].\nThe second term averages to zero, so the average power is ½v_mi_m cos φ = VI cos φ, where cos φ is the power factor (R/Z in a series LCR circuit).\n(a) For a pure resistor φ = 0, so cos φ = 1; (b) for a pure capacitor φ = π/2, so cos φ = 0.\n(c) At resonance Z = R, so cos φ = 1 and the power is maximum.\nA wattless current flows in a circuit whose power factor is zero: it consumes no average power."
    },
    {
      "id": "ac-power.p-ar-losses",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A low power factor increases the energy wasted in transmission lines.\n**Reason (R):** For the same power delivered, a lower power factor needs a larger current.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Line losses go as I²."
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
      "id": "ac-power.p-find-pf-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A circuit draws 5 A rms from a 220 V supply and consumes 600 W. Find its resistance and its power factor.",
      "modelAnswer": "The power is dissipated only in R: I²R = 600, so R = 600/25 = 24 Ω.\nThe impedance is Z = 220/5 = 44 Ω, so cos φ = R/Z = 24/44 ≈ 0.55."
    },
    {
      "id": "ac-power.p-coil-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A coil with resistance 30 Ω and some inductance is connected to a 230 V, 50 Hz supply and draws 4.6 A rms.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-power.p-coil-d-1",
          "question": "The impedance of the coil is",
          "options": [
            {
              "text": "30 Ω",
              "feedback": "That's only the resistance."
            },
            {
              "text": "1058 Ω",
              "feedback": "Divide V by I."
            },
            {
              "text": "50 Ω",
              "correct": true,
              "feedback": "V/I = 230/4.6."
            },
            {
              "text": "40 Ω",
              "feedback": "That's the reactance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-coil-d-2",
          "question": "Its inductance is about",
          "options": [
            {
              "text": "0.096 H",
              "feedback": "X_L = 40 Ω."
            },
            {
              "text": "0.16 H",
              "feedback": "Use X_L = 40 Ω, not Z."
            },
            {
              "text": "0.13 H",
              "correct": true,
              "feedback": "X_L = √(50² − 30²) = 40 Ω; L = 40/314."
            },
            {
              "text": "40 H",
              "feedback": "That's X_L in ohms; divide by ω."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-coil-d-3",
          "question": "Its power factor is",
          "options": [
            {
              "text": "0.8",
              "feedback": "That's X_L/Z."
            },
            {
              "text": "0.6",
              "correct": true,
              "feedback": "R/Z = 30/50."
            },
            {
              "text": "0.75",
              "feedback": "R/Z = 0.6."
            },
            {
              "text": "1",
              "feedback": "It isn't purely resistive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-power.p-coil-d-4",
          "question": "The average power it consumes is about",
          "options": [
            {
              "text": "zero",
              "feedback": "The resistance dissipates power."
            },
            {
              "text": "635 W",
              "correct": true,
              "feedback": "VI cos φ = 230 × 4.6 × 0.6 = I²R."
            },
            {
              "text": "846 W",
              "feedback": "cos φ = 0.6."
            },
            {
              "text": "1058 W",
              "feedback": "Include the power factor."
            }
          ]
        }
      ]
    },
    {
      "id": "ac-power.p-coil-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Show that the average power in an AC circuit is VI cos φ. A coil of resistance 30 Ω draws 4.6 A from a 230 V, 50 Hz supply: find its inductance, power factor and average power, and show that the power equals I²R.",
      "modelAnswer": "With v = v_m sin ωt and i = i_m sin(ωt + φ), p = ½v_mi_m[cos φ − cos(2ωt + φ)], and the second term averages to zero, so P = ½v_mi_m cos φ = VI cos φ.\nFor the coil, Z = 230/4.6 = 50 Ω, so X_L = √(50² − 30²) = 40 Ω and L = 40/(2π × 50) ≈ 0.13 H.\nThe power factor is cos φ = R/Z = 30/50 = 0.6.\nThe average power is VI cos φ = 230 × 4.6 × 0.6 ≈ 635 W.\nThis equals I²R = 4.6² × 30 ≈ 635 W, since the inductance itself consumes no average power."
    },
  ],
  // practice-bank:end
};
