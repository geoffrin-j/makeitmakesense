import type { Topic } from "../../schema";
import { ar } from "../shared";

export const faradayLaw: Topic = {
  id: "faraday-law",
  title: "Faraday's law of induction",
  summary: "The induced emf equals the rate at which the flux through a circuit changes. Fast changes, big emfs: that's how generators, transformers and induction cooktops work.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You plunge a magnet into a coil quickly, then slowly, through the same distance."],
      question: {
        kind: "mcq",
        id: "faraday-law.fast",
        question: "How do the two cases compare?",
        options: [
          {
            text: "The fast push gives a larger emf for a shorter time",
            correct: true,
            feedback: "Yes. The same change of flux, but at a faster rate.",
          },
          { text: "They give the same emf, as the flux change is the same", feedback: "The emf depends on the rate of change." },
          { text: "The slow push gives the larger emf", feedback: "Slower change, smaller emf." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Faraday's law",
      statement:
        "The magnitude of the emf induced in a circuit equals the rate of change of magnetic flux through it. For a coil of N turns, each linked by flux Φ, the emf is multiplied by N. The minus sign shows the direction (Lenz's law, next).",
      formula: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}",
    },
    {
      type: "chat",
      messages: [
        "Since Φ = BA cos θ, there are three ways to induce an emf: change **B** (move a magnet, change a current), change **A** (stretch a loop, slide a rod on rails), or change **θ** (rotate a coil, as in a generator).",
        "If the coil is part of a closed circuit of resistance R, the induced current is I = ε/R.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "faraday-law.turns",
        question: "A coil is rewound with twice as many turns, everything else unchanged. The induced emf for the same change in field:",
        options: [
          { text: "doubles", correct: true, feedback: "Yes. ε ∝ N." },
          { text: "halves", feedback: "More turns, more emf." },
          { text: "stays the same", feedback: "Each turn adds its own emf." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Charge that flows through the circuit",
      steps: [
        "The induced current is $I = \\frac{|\\varepsilon|}{R} = \\frac{N}{R}\\frac{d\\Phi}{dt}$.",
        "The charge that flows is $q = \\int I\\,dt = \\frac{N}{R}\\int d\\Phi$.",
        "So $q = \\frac{N\\Delta\\Phi}{R}$: it depends only on the total change of flux, not on how fast it happens.",
      ],
      result: "q = \\frac{N\\Delta\\Phi}{R}",
    },
    {
      type: "trap",
      messages: ["The flux through a coil is at its maximum value at some instant."],
      question: {
        kind: "mcq",
        id: "faraday-law.max",
        question: "Is the induced emf also largest at that instant?",
        options: [
          {
            text: "Not necessarily: the emf depends on the rate of change, which can be zero when the flux is largest",
            correct: true,
            feedback: "Yes. In a rotating coil, the emf is zero when the flux is largest.",
          },
          { text: "Yes: largest flux, largest emf", feedback: "Faraday's law involves dΦ/dt, not Φ." },
          { text: "Yes, if the coil has many turns", feedback: "N scales the emf, but it's still the rate of change." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A coil of 100 turns and area 0.01 m² lies perpendicular to a field that rises steadily from 0.2 T to 0.6 T in 0.1 s. The coil's resistance is 8 Ω. Find the emf, the current, and the charge that flows.",
      steps: [
        "$\\Delta\\Phi = \\Delta B \\times A = 0.4 \\times 0.01$ $= 4 \\times 10^{-3}$ Wb.",
        "$|\\varepsilon| = N\\frac{\\Delta\\Phi}{\\Delta t} = 100 \\times \\frac{4 \\times 10^{-3}}{0.1}$ $= 4$ V.",
        "$I = \\frac{4}{8}$ $= 0.5$ A, and $q = I\\Delta t$ $= 0.05$ C (or $N\\Delta\\Phi/R$).",
      ],
      answer: "4 V; 0.5 A; 0.05 C.",
    },
    {
      type: "explain-it",
      id: "faraday-law.explain",
      prompt: "State Faraday's law of electromagnetic induction. Show that the charge that flows in a coil depends only on the change in flux.",
      modelAnswer:
        "Faraday's law states that the magnitude of the emf induced in a circuit equals the rate of change of the magnetic flux linked with it: ε = −N dΦ/dt for a coil of N turns, the minus sign giving the direction by Lenz's law. If the coil has resistance R, the induced current is I = (N/R) dΦ/dt in magnitude. The charge that flows is q = ∫I dt = (N/R)∫dΦ = NΔΦ/R. So the charge depends only on the total change in flux and the resistance, not on how quickly the flux changes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "faraday-law.exam-state",
          question: "State Faraday's law of electromagnetic induction.",
          modelAnswer: "The induced emf equals the rate of change of magnetic flux linked with the circuit: ε = −dΦ/dt.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "faraday-law.exam-ar-rate",
          question:
            "**Assertion (A):** Moving a magnet into a coil faster induces a larger emf.\n**Reason (R):** The induced emf is proportional to the rate of change of flux.",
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
          id: "faraday-law.exam-decay",
          question: "The flux through a 200-turn coil falls uniformly from 5 × 10⁻³ Wb to zero in 0.02 s. Find the average induced emf.",
          modelAnswer: "|ε| = NΔΦ/Δt = 200 × 5 × 10⁻³/0.02.\n|ε| = 50 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "faraday-law.exam-graph",
          question: "The flux through a coil rises linearly from 0 to 0.2 Wb in 2 s, stays constant for 2 s, then falls linearly to 0 in 1 s. The induced emf (one turn) in the three intervals is:",
          options: [
            { text: "0.1 V, 0, 0.2 V (opposite sign)", correct: true, feedback: "Yes. Slopes 0.1, 0, −0.2 Wb s⁻¹." },
            { text: "0.1 V, 0.1 V, 0.2 V", feedback: "Constant flux gives no emf." },
            { text: "0.2 V, 0.2 V, 0.2 V", feedback: "Use the slope in each interval." },
            { text: "0, 0.2 V, 0", feedback: "The emf comes from changing flux." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}", note: "Faraday's law." },
        { tex: "I = \\frac{|\\varepsilon|}{R}", note: "Induced current." },
        { tex: "q = \\frac{N\\Delta\\Phi}{R}", note: "Charge: independent of time taken." },
      ],
      points: [
        "Change B, A or θ to induce an emf.",
        "emf ∝ rate of change; constant flux gives no emf.",
        "emf ∝ number of turns.",
      ],
      mistakes: ["Large flux doesn't mean large emf."],
      examTips: ["On a Φ–t graph, the emf is minus the slope."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "faraday-law.p-ar-steady",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** No emf is induced in a coil at rest in a steady magnetic field.\n**Reason (R):** An emf is induced only when the flux linked with a coil changes.",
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
      "id": "faraday-law.p-avg-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The flux through each turn of a 500-turn coil changes by 2 × 10⁻³ Wb in 0.1 s. Find the average induced emf.",
      "modelAnswer": "By Faraday's law, |ε| = NΔΦ/Δt = 500 × 2 × 10⁻³/0.1.\nSo the average induced emf is 10 V."
    },
    {
      "id": "faraday-law.p-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The charge that flows through a coil when the flux through it changes does NOT depend on",
      "options": [
        {
          "text": "the number of turns",
          "feedback": "q ∝ N."
        },
        {
          "text": "the change in flux",
          "feedback": "q ∝ ΔΦ."
        },
        {
          "text": "the time taken for the change",
          "correct": true,
          "feedback": "q = NΔΦ/R."
        },
        {
          "text": "the resistance of the coil",
          "feedback": "q ∝ 1/R."
        }
      ]
    },
    {
      "id": "faraday-law.p-q-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The flux through each turn of a 100-turn coil of resistance 20 Ω changes by 4 × 10⁻³ Wb. How much charge flows through the coil?",
      "modelAnswer": "The charge is q = NΔΦ/R = 100 × 4 × 10⁻³/20.\nSo q = 0.02 C, whatever the time taken."
    },
    {
      "id": "faraday-law.p-graph-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The flux through each turn of a 10-turn coil of resistance 2 Ω rises steadily from 0 to 0.03 Wb in 0.1 s, stays constant for the next 0.1 s, and then falls steadily to zero in 0.05 s. The figure shows the flux.",
      "parts": [
        {
          "kind": "mcq",
          "id": "faraday-law.p-graph-m-1",
          "question": "The emf while the flux rises is",
          "options": [
            {
              "text": "0.3 V",
              "feedback": "Multiply by the 10 turns."
            },
            {
              "text": "3 V",
              "correct": true,
              "feedback": "10 × 0.03/0.1."
            },
            {
              "text": "30 V",
              "feedback": "0.03/0.1 = 0.3 per turn."
            },
            {
              "text": "6 V",
              "feedback": "That's while it falls."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-law.p-graph-m-2",
          "question": "The emf while the flux is constant is",
          "options": [
            {
              "text": "3 V",
              "feedback": "Constant flux induces nothing."
            },
            {
              "text": "0.03 V",
              "feedback": "It's zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "No change, no emf."
            },
            {
              "text": "0.3 V",
              "feedback": "dΦ/dt = 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-law.p-graph-m-3",
          "question": "The emf while the flux falls is",
          "options": [
            {
              "text": "3 V, same sign",
              "feedback": "The rate is twice as large and the flux is falling."
            },
            {
              "text": "6 V, same sign",
              "feedback": "A falling flux reverses the emf."
            },
            {
              "text": "6 V, opposite in sign to the first",
              "correct": true,
              "feedback": "Twice the rate, opposite direction."
            },
            {
              "text": "zero",
              "feedback": "The flux is changing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-law.p-graph-m-4",
          "question": "The charge that flows while the flux rises is",
          "options": [
            {
              "text": "1.5 C",
              "feedback": "NΔΦ/R."
            },
            {
              "text": "0.015 C",
              "feedback": "Include the 10 turns."
            },
            {
              "text": "0.15 C",
              "correct": true,
              "feedback": "NΔΦ/R = 10 × 0.03/2."
            },
            {
              "text": "0.3 C",
              "feedback": "Divide by R = 2 Ω."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of flux per turn (Wb) against time (s): rising in a straight line from 0 to 0.03 Wb between 0 and 0.1 s, constant until 0.2 s, then falling in a straight line to zero at 0.25 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (s)",
              "max": 0.3,
              "ticks": [
                0,
                0.1,
                0.2,
                0.3
              ]
            },
            "y": {
              "label": "Φ (Wb)",
              "max": 0.035,
              "ticks": [
                0,
                0.01,
                0.02,
                0.03
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    0.1,
                    0.03
                  ],
                  [
                    0.2,
                    0.03
                  ],
                  [
                    0.25,
                    0
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "faraday-law.p-ar-rate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The charge that flows through a coil because of a change in flux doesn't depend on how fast the change happens.\n**Reason (R):** The emf induced in a coil doesn't depend on the rate of change of flux.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the emf is proportional to the rate of change."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (q = NΔΦ/R); R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "faraday-law.p-graph-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State Faraday's law. Show that the charge that flows in a coil depends only on the change of flux, not the rate. A 50-turn coil of resistance 5 Ω has the flux through each turn rise uniformly from 0 to 0.02 Wb in 0.1 s and then fall to zero in 0.4 s: find the emf and charge in each stage.",
      "modelAnswer": "Faraday's law: the induced emf equals the rate of change of flux linkage, ε = −N dΦ/dt.\nThe current is (N/R) dΦ/dt in size, so the charge is q = ∫I dt = (N/R)∫dΦ = NΔΦ/R, which depends only on the total change of flux.\nWhile the flux rises, |ε| = 50 × 0.02/0.1 = 10 V, and q = 50 × 0.02/5 = 0.2 C.\nWhile it falls, |ε| = 50 × 0.02/0.4 = 2.5 V, in the opposite direction.\nThe charge in the second stage is again 0.2 C (in the opposite direction), since the change of flux is the same."
    },
  ],
  // practice-bank:end
};
