import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shmForceLaw: Topic = {
  id: "shm-force-law",
  title: "Force law for SHM: springs",
  summary: "Hang a heavier load on a spring and it bounces more slowly. The period depends on mass and stiffness, not on how far you pull.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A mass on a spring bounces up and down. You pull it down twice as far before letting go."],
      question: {
        kind: "mcq",
        id: "shm-force-law.amplitude",
        question: "What happens to the time for one bounce?",
        options: [
          {
            text: "It stays the same",
            correct: true,
            feedback: "Yes. It travels twice as far, but the spring pulls twice as hard, so it moves twice as fast. The period doesn't depend on amplitude.",
          },
          { text: "It doubles: twice the distance", feedback: "Twice the distance, but also twice the force and speed. The period is unchanged." },
          { text: "It halves: the spring pulls harder", feedback: "The harder pull is exactly balanced by the longer path. Same period." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Newton's second law with $a = -\\omega^2 x$ gives $F = ma = -m\\omega^2 x$. So SHM needs a restoring force proportional to displacement.",
        "A spring gives exactly that: $F = -kx$ (Hooke's law). Match the two and $k = m\\omega^2$.",
      ],
    },
    {
      type: "name-it",
      term: "Force law and period of a spring–mass system",
      statement:
        "A particle moves in SHM when the net force on it is proportional to its displacement and directed towards the mean position. For a mass $m$ on a spring of constant $k$:",
      formula: "F = -kx, \\qquad \\omega = \\sqrt{\\frac{k}{m}}, \\qquad T = 2\\pi\\sqrt{\\frac{m}{k}}",
    },
    {
      type: "derivation",
      title: "Period of a spring–mass system",
      steps: [
        "In SHM, $a = -\\omega^2 x$. By Newton's second law the force must be $F = ma = -m\\omega^2 x$.",
        "A spring obeying Hooke's law exerts $F = -kx$.",
        "Equate the two: $-kx = -m\\omega^2 x$, so $\\omega^2 = k/m$ and $\\omega = \\sqrt{k/m}$.",
        "The period is $T = 2\\pi/\\omega$.",
      ],
      result: "T = 2\\pi\\sqrt{\\frac{m}{k}}",
    },
    {
      type: "predict",
      messages: ["A 0.50 kg mass hangs on a spring with $k = 200$ N/m."],
      question: {
        kind: "mcq",
        id: "shm-force-law.period",
        question: "What is its period?",
        options: [
          { text: "About 0.31 s", correct: true, feedback: "Yes. $\\omega = \\sqrt{200/0.5} = 20$ rad/s; $T = 2\\pi/20 \\approx 0.31$ s." },
          { text: "About 20 s", feedback: "20 is $\\omega$ in rad/s. $T = 2\\pi/\\omega$." },
          { text: "About 0.016 s", feedback: "Check: $T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{0.0025}$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two things set the period: the mass $m$ (inertia, which resists changes in speed) and the spring constant $k$ (stiffness, how hard it pulls back). More mass means slower; a stiffer spring means faster.",
        "Notice the square root: four times the mass only doubles the period.",
      ],
    },
    {
      type: "trap",
      messages: ["A block sits between two identical springs (constant $k$ each), fixed to walls on either side, on a smooth table."],
      question: {
        kind: "mcq",
        id: "shm-force-law.two-springs",
        question: "Displace it by $x$. What is its period?",
        options: [
          { text: "$2\\pi\\sqrt{m/2k}$", correct: true, feedback: "Yes. One spring stretches by $x$ and the other compresses by $x$; both push it back: $F = -2kx$." },
          { text: "$2\\pi\\sqrt{2m/k}$", feedback: "The springs work together, making it stiffer, so the period gets shorter, not longer." },
          { text: "$2\\pi\\sqrt{m/k}$", feedback: "Both springs act on it. The effective constant is $2k$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A spring stretches 4.9 cm when a 0.50 kg mass is hung on it. The mass is pulled down a little and released. Find the period. ($g = 9.8$ m s⁻²)",
      steps: [
        "At rest the spring force balances the weight: $k\\,\\Delta l = mg$.",
        "$k = mg/\\Delta l$ $= 0.50 \\times 9.8/0.049$ $= 100$ N m⁻¹.",
        "$T = 2\\pi\\sqrt{m/k}$ $= 2\\pi\\sqrt{0.50/100}$ $= 2\\pi \\times 0.0707$.",
        "Gravity only shifts the equilibrium position down; it doesn't change the period. (Shortcut: $m/k = \\Delta l/g$, so $T = 2\\pi\\sqrt{\\Delta l/g}$.)",
      ],
      answer: "$T \\approx 0.44$ s.",
    },
    {
      type: "explain-it",
      id: "shm-force-law.explain-mass",
      prompt: "Why does a heavier mass on the same spring oscillate more slowly?",
      modelAnswer:
        "At any displacement the spring exerts the same force, $-kx$, whatever the mass. A larger mass gets a smaller acceleration from that force ($a = -kx/m$), so it speeds up and slows down more sluggishly and takes longer to complete each cycle. Hence $T = 2\\pi\\sqrt{m/k}$ grows with $m$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shm-force-law.exam-condition",
          question: "State the condition on the force for a motion to be simple harmonic.",
          modelAnswer: "The force must be proportional to the displacement from the mean position and directed towards it: $F = -kx$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shm-force-law.exam-ar-amplitude",
          question:
            "**Assertion (A):** The period of a spring–mass system does not depend on the amplitude.\n**Reason (R):** $T = 2\\pi\\sqrt{m/k}$ contains no amplitude term.",
          options: ar(0, [
            "Correct.",
            "R shows exactly why, so it does explain A.",
            "R is true.",
            "A is true (for small enough stretches that Hooke's law holds).",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shm-force-law.exam-balance",
          question: "A spring balance's scale reads 0 to 50 kg over 20 cm. A body hung on it oscillates with period 0.60 s. Find the body's mass. ($g = 9.8$ m s⁻²)",
          modelAnswer: "$k = 50 \\times 9.8/0.20 = 2450$ N m⁻¹.\n$m = kT^2/(4\\pi^2)$ $= 2450 \\times 0.36/39.5$ $\\approx 22$ kg.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shm-force-law.exam-cut",
          question: "A spring–mass system has period $T$. The spring is cut in half and the same mass hung from one half. The new period is:",
          options: [
            { text: "$T/\\sqrt 2$", correct: true, feedback: "Yes. Half a spring stretches half as much for the same force: $k$ doubles, so $T$ falls by $\\sqrt 2$." },
            { text: "$T/2$", feedback: "$T \\propto 1/\\sqrt k$, and $k$ doubles." },
            { text: "$\\sqrt 2\\,T$", feedback: "A shorter spring is stiffer, so the period decreases." },
            { text: "$T$", feedback: "Cutting a spring changes its spring constant." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Restoring force", meaning: "A force that always acts towards the mean position, opposite to the displacement." },
        { term: "Force law for SHM", meaning: "A particle performs SHM when the force on it is proportional to its displacement from the mean position and directed towards it: $F = -kx$." },
        { term: "Spring constant ($k$)", meaning: "The force needed per unit extension or compression of a spring. Unit N m⁻¹." },
      ],
      formulas: [
        { tex: "F = -kx", note: "Force law for SHM.", units: "$k$: N m⁻¹" },
        { tex: "\\omega = \\sqrt{\\frac{k}{m}},\\quad T = 2\\pi\\sqrt{\\frac{m}{k}}", note: "Spring–mass system.", units: "$T$: s" },
      ],
      points: [
        "Period doesn't depend on amplitude.",
        "Two springs on either side of a block: $k_{eff} = 2k$.",
        "Cutting a spring in half doubles its $k$.",
      ],
      mistakes: [
        "Don't think a bigger amplitude changes the period.",
        "Don't use $T = 2\\pi\\sqrt{k/m}$; it's $\\sqrt{m/k}$.",
      ],
      examTips: [
        "Show $F \\propto -x$ to prove SHM.",
        "Spring balance: $k$ = full-scale weight ÷ scale length.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shm-force-law.p-condition",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A particle performs SHM when the force on it is",
      "options": [
        {
          "text": "directed away from the mean position",
          "feedback": "A force away from the mean position would push the particle further away, not bring it back."
        },
        {
          "text": "constant",
          "feedback": "A constant force gives uniform acceleration, not oscillation."
        },
        {
          "text": "proportional to its velocity",
          "feedback": "A force proportional to velocity is like friction or drag."
        },
        {
          "text": "proportional to its displacement and directed towards the mean position",
          "correct": true,
          "feedback": "$F = -kx$."
        }
      ]
    },
    {
      "id": "shm-force-law.p-spring-period",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 1 kg mass is attached to a spring of constant 100 N m⁻¹ on a smooth floor. Find the period of its oscillations.",
      "modelAnswer": "For a mass on a spring, the period of oscillation is $T = 2\\pi\\sqrt{m/k}$.\nSubstituting the values gives $T = 2\\pi\\sqrt{1/100} = 2\\pi \\times 0.1 \\approx 0.63$ s."
    },
    {
      "id": "shm-force-law.p-two-springs",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A block of mass $m$ on a smooth floor is attached to two identical springs of constant $k$, one on each side, fixed to walls. Find its period of oscillation.",
      "modelAnswer": "When the block moves a distance $x$, one spring is stretched and the other compressed by $x$, and both pull it back, so the restoring force is $2kx$.\nThe effective spring constant is $2k$, so the period is $T = 2\\pi\\sqrt{m/2k}$."
    },
    {
      "id": "shm-force-law.p-series-parallel",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two identical springs, each of constant $k$, can be joined in series or in parallel to hold the same mass $m$. Find the effective spring constant in each case and the ratio of the periods.",
      "modelAnswer": "In parallel, both springs stretch by the same amount and their forces add, so the effective spring constant is $2k$.\nIn series, the same force acts on each spring and the extensions add, so the effective spring constant is $k/2$.\nSince $T \\propto 1/\\sqrt{k}$, the ratio of periods is $T_{parallel} : T_{series} = \\sqrt{1/2k} : \\sqrt{2/k} = 1 : 2$."
    },
    {
      "id": "shm-force-law.p-spring-mass-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Show that a mass $m$ on a horizontal spring of constant $k$ performs SHM, and derive its period. (b) Find the period and frequency for $m = 0.5$ kg, $k = 50$ N m⁻¹. (c) What happens to the period if the mass is made four times larger?",
      "modelAnswer": "(a) When the mass is displaced by $x$, the spring pulls it back with $F = -kx$ (Hooke's law).\nBy Newton's second law, $ma = -kx$, so $a = -\\dfrac{k}{m}x$: this is SHM with $\\omega = \\sqrt{k/m}$, giving $T = 2\\pi\\sqrt{m/k}$.\n(b) The period is $T = 2\\pi\\sqrt{0.5/50} = 2\\pi \\times 0.1 \\approx 0.63$ s.\nThe frequency is $1/T \\approx 1.6$ Hz.\n(c) Since $T \\propto \\sqrt m$, making the mass four times larger doubles the period."
    },
    {
      "id": "shm-force-law.p-vertical-spring",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 0.5 kg mass hung from a spring stretches it by 5 cm. It is then pulled down 2 cm further and released. Find (a) the spring constant, (b) the amplitude, (c) the period, (d) the greatest speed, (e) the greatest acceleration. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At equilibrium the spring force balances the weight: $k \\times 0.05 = 0.5 \\times 10$, so $k = 100$ N m⁻¹.\n(b) The mass oscillates about its stretched equilibrium position, and it was released 2 cm from it, so the amplitude is 2 cm.\n(c) The angular frequency is $\\omega = \\sqrt{k/m} = \\sqrt{200} \\approx 14.1$ rad s⁻¹, so the period is $T = 2\\pi/\\omega \\approx 0.44$ s; gravity only shifts the mean position.\n(d) The greatest speed is $\\omega A = 14.1 \\times 0.02 \\approx 0.28$ m s⁻¹, at the equilibrium position.\n(e) The greatest acceleration is $\\omega^2A = 200 \\times 0.02 = 4$ m s⁻², at the top and bottom of the motion.",
      "figure": {
        "alt": "A 0.5 kg mass hanging from a vertical spring fixed to a support; the spring is stretched 5 cm at equilibrium, and the mass is pulled 2 cm below equilibrium.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 200,
            "items": [
              {
                "line": [
                  40,
                  10,
                  140,
                  10
                ]
              },
              {
                "spring": [
                  90,
                  10,
                  90,
                  110
                ]
              },
              {
                "poly": [
                  [
                    72,
                    110
                  ],
                  [
                    108,
                    110
                  ],
                  [
                    108,
                    140
                  ],
                  [
                    72,
                    140
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "0.5 kg",
                "at": [
                  90,
                  130
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  115,
                  125,
                  160,
                  125
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "equilibrium",
                "at": [
                  118,
                  120
                ]
              },
              {
                "line": [
                  150,
                  125,
                  150,
                  155
                ],
                "arrow": true
              },
              {
                "text": "2 cm",
                "at": [
                  154,
                  146
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "shm-force-law.p-ar-towards",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In SHM, the acceleration always points towards the mean position.\n**Reason (R):** Simple harmonic motion is periodic.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The direction comes from $a = -\\omega^2x$."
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
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "shm-force-law.p-ar-spring-g",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The period of a mass on a spring depends on $g$.\n**Reason (R):** The formula $T = 2\\pi\\sqrt{m/k}$ contains $g$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: gravity only shifts the mean position."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: $T = 2\\pi\\sqrt{m/k}$ has no $g$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "shm-force-law.p-case-spring",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 0.4 kg block on a smooth floor is attached to a spring of constant 40 N m⁻¹. It is pulled 10 cm from equilibrium and released.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-spring-1",
          "question": "Its angular frequency is",
          "options": [
            {
              "text": "16 rad s⁻¹",
              "feedback": "√100 = 10."
            },
            {
              "text": "100 rad s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "0.1 rad s⁻¹",
              "feedback": "It's √(k/m)."
            },
            {
              "text": "10 rad s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{40/0.4}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-spring-2",
          "question": "Its period is about",
          "options": [
            {
              "text": "10 s",
              "feedback": "T = 2π/ω."
            },
            {
              "text": "0.63 s",
              "correct": true,
              "feedback": "$2\\pi/10$."
            },
            {
              "text": "1.6 s",
              "feedback": "2π/10 ≈ 0.63."
            },
            {
              "text": "6.3 s",
              "feedback": "Divide by 10."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-spring-3",
          "question": "Its greatest speed is",
          "options": [
            {
              "text": "100 m s⁻¹",
              "feedback": "10 × 0.1 = 1."
            },
            {
              "text": "0.1 m s⁻¹",
              "feedback": "Multiply by ω = 10."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Use A = 0.1 m."
            },
            {
              "text": "1 m s⁻¹",
              "correct": true,
              "feedback": "ωA = 10 × 0.1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-spring-4",
          "question": "Its greatest acceleration is",
          "options": [
            {
              "text": "0",
              "feedback": "It's largest at the extremes."
            },
            {
              "text": "10 m s⁻²",
              "correct": true,
              "feedback": "ω²A = 100 × 0.1."
            },
            {
              "text": "1 m s⁻²",
              "feedback": "Use ω², not ω."
            },
            {
              "text": "100 m s⁻²",
              "feedback": "Multiply by 0.1."
            }
          ]
        }
      ]
    },
    {
      "id": "shm-force-law.p-case-vertical",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 0.2 kg mass hung from a spring stretches it by 10 cm. The mass is then pulled 4 cm below its equilibrium position and released. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-vertical-1",
          "question": "The spring constant is",
          "options": [
            {
              "text": "2 N m⁻¹",
              "feedback": "Divide by 0.1 m."
            },
            {
              "text": "20 N m⁻¹",
              "correct": true,
              "feedback": "2 N ÷ 0.1 m."
            },
            {
              "text": "0.2 N m⁻¹",
              "feedback": "k = mg/x."
            },
            {
              "text": "200 N m⁻¹",
              "feedback": "2 ÷ 0.1 = 20."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-vertical-2",
          "question": "The period of oscillation is about",
          "options": [
            {
              "text": "0.1 s",
              "feedback": "Multiply by 2π."
            },
            {
              "text": "6.3 s",
              "feedback": "√0.01 = 0.1."
            },
            {
              "text": "0.63 s",
              "correct": true,
              "feedback": "$2\\pi\\sqrt{0.2/20}$."
            },
            {
              "text": "2.0 s",
              "feedback": "That would be a 1 m pendulum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-vertical-3",
          "question": "The amplitude is",
          "options": [
            {
              "text": "14 cm",
              "feedback": "Measure from equilibrium."
            },
            {
              "text": "8 cm",
              "feedback": "It swings 4 cm each way."
            },
            {
              "text": "4 cm",
              "correct": true,
              "feedback": "Released 4 cm from equilibrium."
            },
            {
              "text": "10 cm",
              "feedback": "That's the static stretch."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shm-force-law.p-case-vertical-4",
          "question": "The greatest speed is",
          "options": [
            {
              "text": "0.04 m s⁻¹",
              "feedback": "Multiply by ω = 10."
            },
            {
              "text": "1.4 m s⁻¹",
              "feedback": "10 × 0.04 = 0.4."
            },
            {
              "text": "4 m s⁻¹",
              "feedback": "Use A = 0.04 m."
            },
            {
              "text": "0.4 m s⁻¹",
              "correct": true,
              "feedback": "ωA = 10 × 0.04."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
