import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acInductor: Topic = {
  id: "ac-inductor",
  title: "AC through an inductor",
  summary: "An inductor fights every change in current, so with AC the current always lags a quarter-cycle behind the voltage, and the faster the AC, the harder the fight.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A coil with almost no resistance is connected first to a 6 V battery, then to a 6 V AC supply."],
      question: {
        kind: "mcq",
        id: "ac-inductor.dc",
        question: "With which supply is the current much smaller?",
        options: [
          {
            text: "With AC: the constantly changing current induces a back emf that limits it",
            correct: true,
            feedback: "Yes. With DC, once the current is steady, only the small resistance limits it.",
          },
          { text: "With DC", feedback: "A steady current induces no back emf, so the current is large." },
          { text: "They're the same", feedback: "The inductor opposes only changing current." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Current through an inductor",
      steps: [
        "A source $v = v_m\\sin\\omega t$ drives a pure inductor L. The loop rule gives $v - L\\frac{di}{dt} = 0$, so $\\frac{di}{dt} = \\frac{v_m}{L}\\sin\\omega t$.",
        "Integrating: $i = -\\frac{v_m}{\\omega L}\\cos\\omega t = i_m\\sin\\left(\\omega t - \\frac{\\pi}{2}\\right)$, with $i_m = \\frac{v_m}{\\omega L}$.",
        "The current **lags** the voltage by π/2 (a quarter of a cycle).",
        "The quantity $X_L = \\omega L$ plays the role of resistance: $i_m = \\frac{v_m}{X_L}$. It's the **inductive reactance**, measured in ohms.",
      ],
      result: "X_L = \\omega L,\\quad i \\text{ lags } v \\text{ by } \\frac{\\pi}{2}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ac-inductor.freq",
        question: "If the frequency of the supply is doubled (same voltage), the current through the inductor:",
        options: [
          { text: "halves", correct: true, feedback: "Yes. X_L = ωL doubles." },
          { text: "doubles", feedback: "Higher frequency, higher reactance." },
          { text: "stays the same", feedback: "X_L depends on ω." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "What about power? The instantaneous power is p = vi = v_m i_m sin ωt × (−cos ωt) = −½v_m i_m sin 2ωt.",
        "This averages to **zero** over a cycle. In one quarter-cycle the inductor stores energy in its magnetic field; in the next it gives it back to the source. A pure inductor uses no power.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: “Since a pure inductor's reactance limits the current, it must get hot like a resistor.”"],
      question: {
        kind: "mcq",
        id: "ac-inductor.heat",
        question: "What's wrong?",
        options: [
          {
            text: "Reactance doesn't dissipate energy: the average power in a pure inductor is zero",
            correct: true,
            feedback: "Yes. The energy flows in and out each cycle.",
          },
          { text: "Nothing: it heats up just like a resistor", feedback: "Only its resistance (if any) produces heat." },
          { text: "It gets hot only at high frequency", feedback: "A pure inductor never dissipates power." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 0.1 H inductor of negligible resistance is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
      steps: [
        "$X_L = \\omega L = 2\\pi \\times 50 \\times 0.1$ $\\approx 31.4$ Ω.",
        "$I = \\frac{V}{X_L} = \\frac{220}{31.4}$ $\\approx 7.0$ A.",
      ],
      answer: "31.4 Ω; 7.0 A, lagging the voltage by 90°.",
    },
    {
      type: "explain-it",
      id: "ac-inductor.explain",
      prompt: "Show that the current in a pure inductor lags the voltage by π/2, and that the average power over a cycle is zero.",
      modelAnswer:
        "With v = v_m sin ωt across an inductor L, the loop rule gives L di/dt = v_m sin ωt. Integrating, i = −(v_m/ωL) cos ωt = i_m sin(ωt − π/2), where i_m = v_m/ωL. So the current lags the voltage by π/2, and the inductive reactance X_L = ωL limits the current like a resistance. The instantaneous power is p = vi = −v_m i_m sin ωt cos ωt = −½v_m i_m sin 2ωt, which averages to zero over a complete cycle: energy stored in the magnetic field during one quarter-cycle is returned to the source in the next.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ac-inductor.exam-dc",
          question: "What is the reactance of an inductor to DC?",
          modelAnswer: "Zero, since ω = 0 for DC.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ac-inductor.exam-ar-power",
          question:
            "**Assertion (A):** The average power consumed by a pure inductor in an AC circuit is zero.\n**Reason (R):** The current in a pure inductor lags the voltage by π/2.",
          options: ar(0, [
            "Correct. cos 90° = 0.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ac-inductor.exam-find-l",
          question: "A pure inductor draws 2 A rms from a 100 V, 50 Hz supply. Find its inductance.",
          modelAnswer: "X_L = V/I = 100/2 = 50 Ω.\nL = X_L/ω = 50/(2π × 50) ≈ 0.16 H.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ac-inductor.exam-graph",
          question: "A graph of inductive reactance X_L against frequency ν is:",
          options: [
            { text: "a straight line through the origin", correct: true, feedback: "Yes. X_L = 2πνL ∝ ν." },
            { text: "a hyperbola", feedback: "That's capacitive reactance." },
            { text: "a horizontal line", feedback: "That's resistance." },
            { text: "a parabola", feedback: "X_L is proportional to ν." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "X_L = \\omega L = 2\\pi\\nu L", note: "Inductive reactance (Ω)." },
        { tex: "i_m = \\frac{v_m}{X_L},\\ I = \\frac{V}{X_L}", note: "Current." },
      ],
      points: [
        "Current lags voltage by π/2.",
        "X_L ∝ frequency; zero for DC.",
        "Average power in a pure inductor is zero.",
      ],
      mistakes: ["Reactance isn't resistance: it doesn't produce heat."],
      examTips: ["Remember 'ELI': in an inductor (L), E (voltage) comes before I."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-inductor.p-lag",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a purely inductive AC circuit, the current",
      "options": [
        {
          "text": "is in phase with the voltage",
          "feedback": "That's a resistor."
        },
        {
          "text": "leads the voltage by π/2",
          "feedback": "That's a capacitor."
        },
        {
          "text": "lags the voltage by π/2",
          "correct": true,
          "feedback": "The back emf delays the current."
        },
        {
          "text": "lags the voltage by π",
          "feedback": "It's a quarter-cycle, π/2."
        }
      ]
    },
    {
      "id": "ac-inductor.p-react-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 0.5 H inductor of negligible resistance is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
      "modelAnswer": "The reactance is X_L = 2πνL = 2π × 50 × 0.5 ≈ 157 Ω.\nThe rms current is I = V/X_L = 220/157 ≈ 1.4 A."
    },
    {
      "id": "ac-inductor.p-ar-lead",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The reactance of an inductor increases with the frequency of the supply.\n**Reason (R):** The current in an inductor leads the voltage by π/2.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: in an inductor the current lags."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (X_L = ωL); R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ac-inductor.p-equal-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "At what frequency are the reactances of a 0.2 H inductor and a 50 μF capacitor equal? What is that reactance?",
      "modelAnswer": "X_L = X_C when ωL = 1/ωC, so ω = 1/√(LC) = 1/√(0.2 × 50 × 10⁻⁶) ≈ 316 rad s⁻¹.\nThe frequency is ω/2π ≈ 50 Hz.\nThe reactance of each is ωL ≈ 316 × 0.2 ≈ 63 Ω."
    },
    {
      "id": "ac-inductor.p-limit-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An engineer wants to reduce the current from a 220 V, 50 Hz supply to 2 A rms. Option A: a resistor in series. Option B: a pure inductor in series. (Ignore the load's own resistance.)",
      "parts": [
        {
          "kind": "mcq",
          "id": "ac-inductor.p-limit-m-1",
          "question": "The resistor needed is",
          "options": [
            {
              "text": "0.35 Ω",
              "feedback": "That's close to L in henry."
            },
            {
              "text": "110 Ω",
              "correct": true,
              "feedback": "220/2."
            },
            {
              "text": "440 Ω",
              "feedback": "R = V/I."
            },
            {
              "text": "55 Ω",
              "feedback": "220/2 = 110."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-inductor.p-limit-m-2",
          "question": "The inductance needed is about",
          "options": [
            {
              "text": "35 H",
              "feedback": "L = X_L/ω."
            },
            {
              "text": "110 H",
              "feedback": "That's X_L in ohms; divide by ω."
            },
            {
              "text": "0.035 H",
              "feedback": "110/314 ≈ 0.35."
            },
            {
              "text": "0.35 H",
              "correct": true,
              "feedback": "X_L = 110 Ω, L = 110/314."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-inductor.p-limit-m-3",
          "question": "The power wasted in the resistor is",
          "options": [
            {
              "text": "110 W",
              "feedback": "Square the current."
            },
            {
              "text": "220 W",
              "feedback": "I²R = 4 × 110."
            },
            {
              "text": "440 W",
              "correct": true,
              "feedback": "I²R = 4 × 110."
            },
            {
              "text": "zero",
              "feedback": "A resistor dissipates power."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ac-inductor.p-limit-m-4",
          "question": "The power wasted in the pure inductor is",
          "options": [
            {
              "text": "it depends on L",
              "feedback": "It's zero for any pure inductor."
            },
            {
              "text": "zero, which is why inductors are preferred for limiting AC",
              "correct": true,
              "feedback": "cos φ = 0."
            },
            {
              "text": "220 W",
              "feedback": "Average power is zero."
            },
            {
              "text": "440 W",
              "feedback": "A pure inductor dissipates no power."
            }
          ]
        }
      ]
    },
    {
      "id": "ac-inductor.p-compare-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the phase relation between current and voltage for (a) a pure inductor, (b) a pure capacitor, connected to v = v_m sin ωt. Give the reactance of each and how it varies with frequency.",
      "modelAnswer": "(a) For an inductor, L di/dt = v_m sin ωt, so i = −(v_m/ωL) cos ωt = i_m sin(ωt − π/2): the current lags the voltage by π/2.\nIts reactance is X_L = ωL, which increases in proportion to the frequency and is zero for DC.\n(b) For a capacitor, q = Cv_m sin ωt, so i = dq/dt = ωCv_m cos ωt = i_m sin(ωt + π/2): the current leads the voltage by π/2.\nIts reactance is X_C = 1/ωC, which decreases as the frequency rises and is infinite for DC.\nIn both cases the average power over a cycle is zero, since the phase difference is π/2."
    },
  ],
  // practice-bank:end
};
