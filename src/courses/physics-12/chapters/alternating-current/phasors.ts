import type { Topic } from "../../schema";
import { ar } from "../shared";

export const phasors: Topic = {
  id: "phasors",
  title: "Phasors",
  summary: "Sine waves are awkward to add. Draw each one as an arrow spinning round a circle instead, and adding them becomes adding vectors.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Imagine an arrow of length v_m spinning anticlockwise about the origin at angular speed ω, starting along the x-axis."],
      question: {
        kind: "mcq",
        id: "phasors.projection",
        question: "What is its projection on the y-axis at time t?",
        options: [
          { text: "v_m sin ωt: exactly an AC voltage", correct: true, feedback: "Yes. A spinning arrow's projection traces a sine wave." },
          { text: "v_m, always", feedback: "That's its length; the projection changes." },
          { text: "v_m cos ωt", feedback: "That's the projection on the x-axis." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Phasor",
      statement:
        "A phasor is a vector that rotates anticlockwise about the origin with angular speed ω. Its length is the peak value (v_m or i_m) of an alternating quantity, and its projection on the vertical axis gives the instantaneous value. The angle between two phasors is the **phase difference** between the quantities.",
    },
    {
      type: "chat",
      messages: [
        "For a resistor, the voltage and current phasors point the same way at every instant: they're in phase.",
        "Since all the phasors in a circuit spin together at the same ω, the angles between them never change. So we can draw them frozen at any instant and add them like ordinary vectors. This is what makes LCR circuits easy to analyse.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "phasors.ahead",
        question: "Phasor A is 90° ahead of phasor B (further round anticlockwise). Which quantity reaches its peak first?",
        options: [
          { text: "A, a quarter of a cycle before B", correct: true, feedback: "Yes. A leads B by π/2." },
          { text: "B", feedback: "The leading phasor reaches the top first." },
          { text: "They peak together", feedback: "Only if they're in phase." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student adds two AC voltages of 3 V and 4 V peak, 90° out of phase, and says the total peak is 7 V."],
      question: {
        kind: "mcq",
        id: "phasors.add",
        question: "What is the actual peak of their sum?",
        options: [
          { text: "5 V: add the phasors as vectors at right angles", correct: true, feedback: "Yes. √(3² + 4²) = 5." },
          { text: "7 V", feedback: "That's only true if they're in phase." },
          { text: "1 V", feedback: "That's if they're in exact opposition." },
        ],
      },
    },
    {
      type: "visual",
      visual: "ac-phasors",
      caption: "Turn the phasors. For each element, which one is ahead: the voltage or the current?",
    },
    {
      type: "worked",
      problem: "A supply gives v = 311 sin(100πt) volts. Find its peak voltage, rms voltage, angular frequency and frequency.",
      steps: [
        "Peak: $v_m = 311$ V; rms: $V = \\frac{311}{\\sqrt2}$ $\\approx 220$ V.",
        "$\\omega = 100\\pi$ $\\approx 314$ rad s⁻¹.",
        "$\\nu = \\frac{\\omega}{2\\pi}$ $= 50$ Hz.",
      ],
      answer: "311 V peak, 220 V rms, 314 rad s⁻¹, 50 Hz.",
    },
    {
      type: "explain-it",
      id: "phasors.explain",
      prompt: "What is a phasor? How does it represent an alternating voltage, and why are phasors useful?",
      modelAnswer:
        "A phasor is a vector rotating anticlockwise about the origin with the angular frequency ω of the alternating quantity. Its length equals the peak value, and its projection on the vertical axis at any instant gives the instantaneous value: for a phasor of length v_m starting along the x-axis, the projection is v_m sin ωt. The angle between two phasors gives the phase difference between the quantities they represent. Because all phasors in a circuit rotate together, the angles between them stay fixed, so alternating voltages can be added by adding their phasors as vectors, which greatly simplifies the analysis of AC circuits.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "phasors.exam-length",
          question: "What does the length of a phasor represent?",
          modelAnswer: "The peak value (amplitude) of the alternating quantity.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "phasors.exam-ar-add",
          question:
            "**Assertion (A):** Alternating voltages in a series circuit can be added as vectors using phasors.\n**Reason (R):** All the phasors rotate at the same angular frequency, so the angles between them stay fixed.",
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
          id: "phasors.exam-sum",
          question: "Two alternating voltages of peak values 6 V and 8 V, of the same frequency, are 90° out of phase. Find the peak value of their sum.",
          modelAnswer: "The phasors are at right angles, so they add like perpendicular vectors.\nThe peak of the sum is √(6² + 8²) = 10 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "phasors.exam-instant",
          question: "A current phasor of length 4 A makes an angle of 30° with the horizontal axis at some instant. The instantaneous current is:",
          options: [
            { text: "2 A", correct: true, feedback: "Yes. The vertical projection is 4 sin 30°." },
            { text: "3.46 A", feedback: "That's the horizontal projection." },
            { text: "4 A", feedback: "That's the peak value." },
            { text: "2.83 A", feedback: "That's the rms value, 4/√2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Phasor: rotating vector, length = peak, vertical projection = instantaneous value.",
        "Angle between phasors = phase difference.",
        "Same ω, so add phasors like vectors.",
        "Resistor: V and I phasors in phase.",
      ],
      mistakes: ["Don't add peak values of out-of-phase voltages directly."],
      examTips: ["Read ω and v_m straight off v = v_m sin ωt."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "phasors.p-add",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The figure shows their phasors. Two alternating voltages of the same frequency, with peaks of 5 V and 12 V, are 90° out of phase. The peak of their sum is",
      "options": [
        {
          "text": "8.5 V",
          "feedback": "Add the phasors as vectors."
        },
        {
          "text": "13 V",
          "correct": true,
          "feedback": "√(5² + 12²)."
        },
        {
          "text": "17 V",
          "feedback": "That's if they're in phase."
        },
        {
          "text": "7 V",
          "feedback": "That's if they're opposite."
        }
      ],
      "figure": {
        "alt": "Phasor diagram: a 5 V phasor drawn to the right from the origin and a 12 V phasor drawn straight up from it, at 90°. A dashed arrow from the origin to the corner of the rectangle they make shows their sum.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 165,
            "items": [
              {
                "line": [
                  40,
                  145,
                  90,
                  145
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  40,
                  145,
                  40,
                  25
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  40,
                  145,
                  90,
                  25
                ],
                "arrow": true,
                "dashed": true
              },
              {
                "line": [
                  90,
                  145,
                  90,
                  25
                ],
                "thin": true
              },
              {
                "line": [
                  40,
                  25,
                  90,
                  25
                ],
                "thin": true
              },
              {
                "text": "5 V",
                "at": [
                  65,
                  162
                ],
                "anchor": "middle"
              },
              {
                "text": "12 V",
                "at": [
                  34,
                  85
                ],
                "anchor": "end"
              },
              {
                "text": "sum",
                "at": [
                  96,
                  70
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
