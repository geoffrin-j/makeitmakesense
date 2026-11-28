import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acCapacitor: Topic = {
  id: "ac-capacitor",
  title: "AC through a capacitor",
  summary: "A capacitor blocks DC completely, yet AC flows through the circuit happily, as the capacitor charges and discharges over and over. Here the current leads the voltage.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A bulb in series with a capacitor stays dark on a DC supply but glows on an AC supply of the same voltage."],
      question: {
        kind: "mcq",
        id: "ac-capacitor.glow",
        question: "Why does it glow with AC?",
        options: [
          {
            text: "The capacitor keeps charging and discharging, so charge flows back and forth through the bulb",
            correct: true,
            feedback: "Yes. No charge crosses the gap, but the current in the wires alternates.",
          },
          { text: "AC jumps across the gap between the plates", feedback: "No charge crosses the insulator." },
          { text: "The capacitor stores DC and releases it as AC", feedback: "With DC it simply charges once and the current stops." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Current through a capacitor",
      steps: [
        "A source $v = v_m\\sin\\omega t$ is connected across a capacitor C. At every instant, the charge on it is $q = Cv = Cv_m\\sin\\omega t$.",
        "The current is $i = \\frac{dq}{dt} = \\omega Cv_m\\cos\\omega t = i_m\\sin\\left(\\omega t + \\frac{\\pi}{2}\\right)$, with $i_m = \\omega Cv_m$.",
        "The current **leads** the voltage by π/2.",
        "Writing $i_m = \\frac{v_m}{X_C}$ defines the **capacitive reactance** $X_C = \\frac{1}{\\omega C}$, in ohms.",
      ],
      result: "X_C = \\frac{1}{\\omega C},\\quad i \\text{ leads } v \\text{ by } \\frac{\\pi}{2}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ac-capacitor.freq",
        question: "If the frequency is doubled (same voltage), the current through the capacitor:",
        options: [
          { text: "doubles", correct: true, feedback: "Yes. X_C = 1/ωC halves." },
          { text: "halves", feedback: "That's an inductor." },
          { text: "stays the same", feedback: "X_C depends on ω." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At DC, ω = 0, so X_C is infinite: the capacitor blocks DC completely once it has charged. At high frequency, X_C is small and the capacitor passes AC easily.",
        "The power works out like the inductor's: p = vi averages to zero. The capacitor stores energy in its electric field for a quarter-cycle and returns it in the next.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says that in a capacitor the voltage leads the current, as in an inductor."],
      question: {
        kind: "mcq",
        id: "ac-capacitor.leads",
        question: "Which way round is it?",
        options: [
          {
            text: "The current leads: charge must flow onto the plates before the voltage across them can build up",
            correct: true,
            feedback: "Yes. 'ICE': in a capacitor (C), I comes before E (voltage).",
          },
          { text: "The voltage leads, just as in an inductor", feedback: "Capacitors and inductors are opposite." },
          { text: "They are in phase", feedback: "That's a resistor." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 50 μF capacitor is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
      steps: [
        "$X_C = \\frac{1}{2\\pi\\nu C} = \\frac{1}{2\\pi \\times 50 \\times 50 \\times 10^{-6}}$ $\\approx 63.7$ Ω.",
        "$I = \\frac{V}{X_C} = \\frac{220}{63.7}$ $\\approx 3.5$ A.",
      ],
      answer: "63.7 Ω; 3.5 A, leading the voltage by 90°.",
    },
    {
      type: "explain-it",
      id: "ac-capacitor.explain",
      prompt: "Show that the current through a capacitor connected to an AC source leads the voltage by π/2. Why does a capacitor block DC?",
      modelAnswer:
        "With v = v_m sin ωt across a capacitor C, the charge at any instant is q = Cv = Cv_m sin ωt. The current is i = dq/dt = ωCv_m cos ωt = i_m sin(ωt + π/2), where i_m = ωCv_m = v_m/X_C and X_C = 1/ωC is the capacitive reactance. So the current leads the voltage by π/2. For DC, ω = 0, so X_C is infinite: once the capacitor has charged to the supply voltage, no further current flows, and it blocks DC. The average power over a cycle is zero.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ac-capacitor.exam-freq",
          question: "How does capacitive reactance depend on frequency?",
          modelAnswer: "It is inversely proportional to frequency: X_C = 1/(2πνC).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ac-capacitor.exam-ar-dc",
          question:
            "**Assertion (A):** A capacitor blocks direct current.\n**Reason (R):** The reactance of a capacitor is infinite when the frequency is zero.",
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
          id: "ac-capacitor.exam-find-c",
          question: "A capacitor draws 0.5 A rms from a 200 V, 50 Hz supply. Find its capacitance.",
          modelAnswer: "X_C = V/I = 200/0.5 = 400 Ω.\nC = 1/(2πνX_C) = 1/(2π × 50 × 400) ≈ 8 × 10⁻⁶ F = 8 μF.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ac-capacitor.exam-compare",
          question: "An inductor and a capacitor have equal reactance at 100 Hz. At 200 Hz:",
          options: [
            { text: "the inductor's reactance is 4 times the capacitor's", correct: true, feedback: "Yes. X_L doubles and X_C halves." },
            { text: "they are still equal", feedback: "They change in opposite ways." },
            { text: "the capacitor's reactance is 4 times the inductor's", feedback: "X_C falls with frequency." },
            { text: "the inductor's reactance is twice the capacitor's", feedback: "X_L × 2, X_C ÷ 2: ratio 4." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C}", note: "Capacitive reactance (Ω)." },
        { tex: "i_m = \\frac{v_m}{X_C},\\ I = \\frac{V}{X_C}", note: "Current." },
      ],
      points: [
        "Current leads voltage by π/2.",
        "X_C ∝ 1/frequency; infinite for DC (blocks DC).",
        "Average power in a pure capacitor is zero.",
      ],
      mistakes: ["Capacitor: current leads. Inductor: current lags."],
      examTips: ["'CIVIL': in C, I leads V; V leads I in L."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-capacitor.p-ar-dc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A capacitor allows AC to flow in a circuit but blocks DC.\n**Reason (R):** Capacitive reactance is infinite for DC and finite for AC.",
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
      "id": "ac-capacitor.p-react-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A 20 μF capacitor is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current. What would the current be at 100 Hz?",
      "modelAnswer": "The reactance is X_C = 1/(2πνC) = 1/(2π × 50 × 20 × 10⁻⁶) ≈ 159 Ω.\nThe rms current is I = V/X_C = 220/159 ≈ 1.4 A.\nAt 100 Hz, X_C halves, so the current doubles to about 2.8 A."
    },
    {
      "id": "ac-capacitor.p-double",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The frequency of the supply to a capacitor is doubled, keeping the voltage the same. The current",
      "options": [
        {
          "text": "stays the same",
          "feedback": "X_C depends on frequency."
        },
        {
          "text": "halves",
          "feedback": "That's an inductor."
        },
        {
          "text": "doubles",
          "correct": true,
          "feedback": "X_C = 1/ωC halves."
        },
        {
          "text": "quadruples",
          "feedback": "I ∝ ω."
        }
      ]
    },
    {
      "id": "ac-capacitor.p-ar-through",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The current through a capacitor connected to an AC source leads the voltage across it.\n**Reason (R):** Charge flows through the dielectric of the capacitor.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: no charge crosses the dielectric; the plates charge and discharge."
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
  ],
  // practice-bank:end
};
