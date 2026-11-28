import type { Topic } from "../../schema";
import { ar } from "../shared";

export const chargeMotion: Topic = {
  id: "charge-motion",
  title: "Motion of a charge in a magnetic field",
  summary: "A sideways force that never does work bends a charge into a circle. Add some motion along the field and the circle stretches into a helix.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A proton enters a uniform magnetic field at right angles to it."],
      question: {
        kind: "mcq",
        id: "charge-motion.path",
        question: "What path does it follow inside the field?",
        options: [
          {
            text: "A circle at constant speed: the force is always perpendicular to its velocity",
            correct: true,
            feedback: "Yes. A force of constant size, always sideways, is exactly what circular motion needs.",
          },
          { text: "A parabola, like a ball thrown sideways", feedback: "That's a constant force in one direction (as in an electric field)." },
          { text: "A straight line, slowing down", feedback: "The magnetic force does no work, so the speed can't change." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Radius and period of the circle",
      steps: [
        "For v ⊥ B, the force qvB is perpendicular to v and constant in size, so it provides the centripetal force: $qvB = \\frac{mv^2}{r}$.",
        "So the radius is $r = \\frac{mv}{qB}$.",
        "The angular frequency is $\\omega = \\frac{v}{r} = \\frac{qB}{m}$, and the period is $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi m}{qB}$.",
        "The frequency $\\nu = \\frac{qB}{2\\pi m}$ doesn't depend on the speed. (This fact is used in the cyclotron, a particle accelerator.)",
      ],
      result: "r = \\frac{mv}{qB},\\quad T = \\frac{2\\pi m}{qB}",
    },
    {
      type: "visual",
      visual: "charge-in-field",
      caption: "Change the speed and the field. Watch the radius change while the period stays fixed when only the speed changes.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "charge-motion.faster",
        question: "If the proton's speed is doubled, the time for one revolution:",
        options: [
          { text: "stays the same: the radius doubles too", correct: true, feedback: "Yes. T = 2πm/qB has no v in it." },
          { text: "halves", feedback: "It goes twice as fast round a circle twice as big." },
          { text: "doubles", feedback: "T doesn't depend on v." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "What if v is at an angle to B? Split it into v∥ (along B) and v⊥ (across B). The field doesn't affect v∥ at all, while v⊥ gives circular motion.",
        "Together, the charge moves along a **helix**. The radius is mv⊥/qB, and the distance it moves along B in one turn, the **pitch**, is p = v∥T = 2πmv∥/qB.",
        "Charged particles from the Sun spiral like this along the Earth's field lines towards the poles, causing auroras.",
      ],
    },
    {
      type: "trap",
      messages: ["An electron and a proton enter the same field at right angles to it with the same speed."],
      question: {
        kind: "mcq",
        id: "charge-motion.compare",
        question: "How do their circles compare?",
        options: [
          {
            text: "The electron's circle is about 1836 times smaller, and it goes round the opposite way",
            correct: true,
            feedback: "Yes. r ∝ m for the same v, q and B; opposite charge, opposite sense.",
          },
          { text: "They are the same size, since the charges are equal in size", feedback: "The masses differ: r = mv/qB." },
          { text: "The electron's circle is larger, since it's lighter", feedback: "Smaller mass gives a smaller radius." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A proton (m = 1.67 × 10⁻²⁷ kg) moves at 4 × 10⁶ m s⁻¹ perpendicular to a field of 0.5 T. Find the radius of its path and its period.",
      steps: [
        "$r = \\frac{mv}{qB} = \\frac{1.67 \\times 10^{-27} \\times 4 \\times 10^6}{1.6 \\times 10^{-19} \\times 0.5}$ $\\approx 0.084$ m.",
        "$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi \\times 1.67 \\times 10^{-27}}{8 \\times 10^{-20}}$ $\\approx 1.3 \\times 10^{-7}$ s.",
      ],
      answer: "About 8.4 cm; about 0.13 μs.",
    },
    {
      type: "explain-it",
      id: "charge-motion.explain",
      prompt: "Show that a charged particle moving perpendicular to a uniform magnetic field moves in a circle, and derive its radius and frequency. What happens if it enters at an angle?",
      modelAnswer:
        "The magnetic force qv × B is always perpendicular to the velocity and has constant magnitude qvB, so it changes only the direction of motion and acts as a centripetal force. So the particle moves in a circle at constant speed, with qvB = mv²/r, giving r = mv/qB. Its angular frequency is ω = v/r = qB/m, so its frequency is qB/2πm, independent of its speed. If it enters at an angle, the component of velocity along B is unchanged while the perpendicular component gives circular motion, so it moves in a helix with pitch 2πmv∥/qB.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "charge-motion.exam-indep",
          question: "On which quantity does the period of a charged particle in a uniform magnetic field not depend?",
          modelAnswer: "Its speed (or the radius of its path): T = 2πm/qB.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "charge-motion.exam-ar-helix",
          question:
            "**Assertion (A):** A charged particle entering a uniform magnetic field at an angle other than 0° or 90° moves along a helix.\n**Reason (R):** The velocity component along the field is unchanged, while the perpendicular component gives circular motion.",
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
          id: "charge-motion.exam-ke",
          question: "Show that the radius of the circular path of a charged particle of kinetic energy K is √(2mK)/qB.",
          modelAnswer: "The radius is r = mv/qB = p/qB, where p is the momentum.\nSince K = p²/2m, p = √(2mK), so r = √(2mK)/qB.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "charge-motion.exam-alpha",
          question: "A proton and an alpha particle have the same kinetic energy in the same field. The ratio of their radii r_p : r_α is:",
          options: [
            { text: "1 : 1", correct: true, feedback: "Yes. r = √(2mK)/qB: √(1)/1 against √(4)/2." },
            { text: "1 : 2", feedback: "The alpha has 4 times the mass but twice the charge." },
            { text: "2 : 1", feedback: "Work out √m/q for each." },
            { text: "1 : 4", feedback: "Use r ∝ √m/q at the same K." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}", note: "Radius for v ⊥ B." },
        { tex: "T = \\frac{2\\pi m}{qB},\\ \\nu = \\frac{qB}{2\\pi m}", note: "Independent of speed." },
        { tex: "p = v_\\parallel T = \\frac{2\\pi m v_\\parallel}{qB}", note: "Pitch of the helix." },
      ],
      points: [
        "v ⊥ B: circle; v ∥ B: straight line; otherwise: helix.",
        "Speed and kinetic energy stay constant.",
        "Opposite charges circle in opposite senses.",
      ],
      mistakes: ["Don't think a faster particle goes round in less time."],
      examTips: ["For equal kinetic energy, compare √m/q."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "charge-motion.p-proton-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A proton (m = 1.67 × 10⁻²⁷ kg) moves at 2 × 10⁶ m s⁻¹ perpendicular to a field of 0.2 T. Find the radius of its path, its period and its frequency.",
      "modelAnswer": "The radius is r = mv/qB = 1.67 × 10⁻²⁷ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 0.2) ≈ 0.10 m.\nThe period is T = 2πm/qB = 2π × 1.67 × 10⁻²⁷/(3.2 × 10⁻²⁰) ≈ 3.3 × 10⁻⁷ s.\nThe frequency is 1/T ≈ 3.0 × 10⁶ Hz (3 MHz)."
    },
    {
      "id": "charge-motion.p-beam-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a lab demonstration, a beam of electrons moving at 1 × 10⁷ m s⁻¹ enters a uniform magnetic field of 1 × 10⁻³ T at right angles to it. The beam glows as it passes through low-pressure gas. (m = 9.1 × 10⁻³¹ kg) In the figure, the field points into the page.",
      "parts": [
        {
          "kind": "mcq",
          "id": "charge-motion.p-beam-e-1",
          "question": "Inside the field, the beam follows",
          "options": [
            {
              "text": "a parabola",
              "feedback": "That's a uniform electric field."
            },
            {
              "text": "a straight line",
              "feedback": "The force bends it."
            },
            {
              "text": "a helix",
              "feedback": "Only if v has a component along B."
            },
            {
              "text": "a circle",
              "correct": true,
              "feedback": "The force is perpendicular to v."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-beam-e-2",
          "question": "The radius of the circle is about",
          "options": [
            {
              "text": "0.57 mm",
              "feedback": "mv/eB ≈ 0.057 m."
            },
            {
              "text": "57 m",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "5.7 cm",
              "correct": true,
              "feedback": "mv/eB = 9.1 × 10⁻²⁴/1.6 × 10⁻²²."
            },
            {
              "text": "1.7 cm",
              "feedback": "Compute mv/eB."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-beam-e-3",
          "question": "As the electrons go round, their speed",
          "options": [
            {
              "text": "decreases",
              "feedback": "No work is done on them."
            },
            {
              "text": "stays the same",
              "correct": true,
              "feedback": "The magnetic force does no work."
            },
            {
              "text": "increases",
              "feedback": "No work is done on them."
            },
            {
              "text": "changes direction only at the edges",
              "feedback": "Its size stays constant; its direction changes continuously."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-beam-e-4",
          "question": "If faster electrons are used, the time for one revolution",
          "options": [
            {
              "text": "decreases",
              "feedback": "Bigger circle, same time."
            },
            {
              "text": "becomes zero",
              "feedback": "T is fixed by m, e and B."
            },
            {
              "text": "increases",
              "feedback": "T doesn't depend on v."
            },
            {
              "text": "stays the same",
              "correct": true,
              "feedback": "T = 2πm/eB."
            }
          ]
        }
      ],
      "figure": {
        "alt": "An electron beam travelling to the right enters a region of uniform magnetic field (crosses: into the page) at right angles to the field.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    92,
                    8
                  ],
                  [
                    272,
                    8
                  ],
                  [
                    272,
                    162
                  ],
                  [
                    92,
                    162
                  ]
                ],
                "closed": true,
                "dashed": true
              },
              {
                "line": [
                  106,
                  21,
                  114,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  51,
                  114,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  81,
                  114,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  111,
                  114,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  141,
                  114,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  21,
                  144,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  51,
                  144,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  81,
                  144,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  111,
                  144,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  141,
                  144,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  21,
                  174,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  51,
                  174,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  81,
                  174,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  111,
                  174,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  141,
                  174,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  21,
                  204,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  51,
                  204,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  81,
                  204,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  111,
                  204,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  141,
                  204,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  21,
                  234,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  51,
                  234,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  81,
                  234,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  111,
                  234,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  141,
                  234,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  21,
                  264,
                  29
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  51,
                  264,
                  59
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  81,
                  264,
                  89
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  111,
                  264,
                  119
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  141,
                  264,
                  149
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  29,
                  114,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  59,
                  114,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  89,
                  114,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  119,
                  114,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  106,
                  149,
                  114,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  29,
                  144,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  59,
                  144,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  89,
                  144,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  119,
                  144,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  136,
                  149,
                  144,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  29,
                  174,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  59,
                  174,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  89,
                  174,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  119,
                  174,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  166,
                  149,
                  174,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  29,
                  204,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  59,
                  204,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  89,
                  204,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  119,
                  204,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  196,
                  149,
                  204,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  29,
                  234,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  59,
                  234,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  89,
                  234,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  119,
                  234,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  226,
                  149,
                  234,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  29,
                  264,
                  21
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  59,
                  264,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  89,
                  264,
                  81
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  119,
                  264,
                  111
                ],
                "thin": true
              },
              {
                "line": [
                  256,
                  149,
                  264,
                  141
                ],
                "thin": true
              },
              {
                "line": [
                  10,
                  85,
                  92,
                  85
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "e⁻ beam",
                "at": [
                  12,
                  76
                ],
                "small": true
              },
              {
                "text": "B into page",
                "at": [
                  180,
                  160
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "charge-motion.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Show that a charged particle moving perpendicular to a uniform magnetic field moves in a circle. Derive its radius and period. Describe its path if it enters at an angle to the field.",
      "modelAnswer": "The magnetic force q(v × B) is always perpendicular to the velocity and has constant size qvB, so it changes only the direction of motion and the speed stays constant.\nThis force acts as the centripetal force: qvB = mv²/r, so the radius is r = mv/qB.\nThe period is T = 2πr/v = 2πm/qB, which doesn't depend on the speed.\nIf the particle enters at an angle, the component of velocity along B is unaffected, while the perpendicular component gives circular motion.\nSo it moves along a helix, with radius mv⊥/qB and pitch v∥T = 2πmv∥/qB."
    },
    {
      "id": "charge-motion.p-double-v",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The speed of a charged particle moving at right angles to a uniform field is doubled. The radius of its path",
      "options": [
        {
          "text": "quadruples",
          "feedback": "r ∝ v, not v²."
        },
        {
          "text": "doubles",
          "correct": true,
          "feedback": "r = mv/qB."
        },
        {
          "text": "halves",
          "feedback": "r ∝ v."
        },
        {
          "text": "stays the same",
          "feedback": "r depends on v; it's T that doesn't."
        }
      ]
    },
    {
      "id": "charge-motion.p-deuteron-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A proton and a deuteron (same charge, twice the mass) have the same kinetic energy and move perpendicular to the same field. Find the ratio of the radii of their paths.",
      "modelAnswer": "The radius is r = mv/qB = √(2mK)/qB, so for equal K and q, r ∝ √m.\nSo r_p : r_d = 1 : √2."
    },
    {
      "id": "charge-motion.p-helix-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A proton moving at 3 × 10⁶ m s⁻¹ enters a uniform field of 0.3 T at 60° to the field direction. (m = 1.67 × 10⁻²⁷ kg)",
      "parts": [
        {
          "kind": "mcq",
          "id": "charge-motion.p-helix-m-1",
          "question": "The proton's path is",
          "options": [
            {
              "text": "a straight line",
              "feedback": "The perpendicular component is bent."
            },
            {
              "text": "a helix with its axis along the field",
              "correct": true,
              "feedback": "v∥ is unchanged; v⊥ gives circles."
            },
            {
              "text": "a parabola",
              "feedback": "That's an electric field."
            },
            {
              "text": "a circle",
              "feedback": "There's a component along B."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-helix-m-2",
          "question": "The radius of the helix is about",
          "options": [
            {
              "text": "0.9 cm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "9 cm",
              "correct": true,
              "feedback": "mv sin 60°/qB."
            },
            {
              "text": "10.4 cm",
              "feedback": "Use only v⊥ = v sin 60°."
            },
            {
              "text": "5.2 cm",
              "feedback": "v⊥ = v sin 60°, not v cos 60°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-helix-m-3",
          "question": "The time for one turn is about",
          "options": [
            {
              "text": "It depends on the angle",
              "feedback": "T doesn't depend on v or the angle."
            },
            {
              "text": "0.22 μs",
              "correct": true,
              "feedback": "2πm/qB."
            },
            {
              "text": "2.2 μs",
              "feedback": "2π × 1.67 × 10⁻²⁷/4.8 × 10⁻²⁰."
            },
            {
              "text": "0.022 μs",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-helix-m-4",
          "question": "The pitch of the helix is about",
          "options": [
            {
              "text": "9 cm",
              "feedback": "That's the radius."
            },
            {
              "text": "33 cm",
              "correct": true,
              "feedback": "v cos 60° × T = 1.5 × 10⁶ × 2.19 × 10⁻⁷."
            },
            {
              "text": "57 cm",
              "feedback": "Use v∥ = v cos 60°."
            },
            {
              "text": "3.3 cm",
              "feedback": "Check the powers of ten."
            }
          ]
        }
      ]
    },
    {
      "id": "charge-motion.p-momentum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A proton and an alpha particle with equal momenta move perpendicular to the same field. The ratio r_p : r_α is",
      "options": [
        {
          "text": "4 : 1",
          "feedback": "r ∝ 1/q at fixed p."
        },
        {
          "text": "1 : 1",
          "feedback": "Equal p but different q."
        },
        {
          "text": "1 : 2",
          "feedback": "Larger charge, smaller radius."
        },
        {
          "text": "2 : 1",
          "correct": true,
          "feedback": "r = p/qB; the alpha has twice the charge."
        }
      ]
    },
    {
      "id": "charge-motion.p-ar-period",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The period of revolution of a charged particle in a uniform magnetic field doesn't depend on its speed.\n**Reason (R):** The radius of its circular path doesn't depend on its speed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: r = mv/qB grows with v."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false. The radius grows with v, so the time stays the same."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "charge-motion.p-isotopes-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Ions of two neon isotopes, mass 20 u and 22 u, each with charge +e, are accelerated from rest through the same potential difference V and then enter a uniform field B at right angles. They travel half-circles and strike a detector.",
      "parts": [
        {
          "kind": "mcq",
          "id": "charge-motion.p-isotopes-d-1",
          "question": "For an ion accelerated through V, the radius of its path is",
          "options": [
            {
              "text": "2mV/qB",
              "feedback": "Find v from ½mv² = qV first."
            },
            {
              "text": "√(qV/2m)/B",
              "feedback": "r = mv/qB with v = √(2qV/m)."
            },
            {
              "text": "mV/qB",
              "feedback": "Find v first."
            },
            {
              "text": "√(2mV/q)/B",
              "correct": true,
              "feedback": "½mv² = qV gives v; then r = mv/qB."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-isotopes-d-2",
          "question": "The ratio of the radii r₂₂ : r₂₀ is about",
          "options": [
            {
              "text": "1.1",
              "feedback": "r ∝ √m."
            },
            {
              "text": "1.21",
              "feedback": "r ∝ √m, not m²."
            },
            {
              "text": "1",
              "feedback": "The masses differ."
            },
            {
              "text": "1.05",
              "correct": true,
              "feedback": "√(22/20)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-isotopes-d-3",
          "question": "If B is doubled, every radius",
          "options": [
            {
              "text": "stays the same",
              "feedback": "r depends on B."
            },
            {
              "text": "falls to a quarter",
              "feedback": "r ∝ 1/B."
            },
            {
              "text": "doubles",
              "feedback": "Stronger field, tighter circle."
            },
            {
              "text": "halves",
              "correct": true,
              "feedback": "r ∝ 1/B."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "charge-motion.p-isotopes-d-4",
          "question": "The ratio of the times the two ions take for their half-circles, t₂₂ : t₂₀, is",
          "options": [
            {
              "text": "1.05",
              "feedback": "Time depends on m, not √m."
            },
            {
              "text": "1.1",
              "correct": true,
              "feedback": "T ∝ m at the same q and B."
            },
            {
              "text": "1",
              "feedback": "T = 2πm/qB depends on m."
            },
            {
              "text": "0.91",
              "feedback": "The heavier ion takes longer."
            }
          ]
        }
      ]
    },
    {
      "id": "charge-motion.p-helix-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain why a charged particle entering a uniform magnetic field at an angle moves along a helix, and derive its radius and pitch. An electron enters a field of 1 × 10⁻³ T at 4 × 10⁶ m s⁻¹, at 30° to the field: find the radius and pitch. (m = 9.1 × 10⁻³¹ kg)",
      "modelAnswer": "The velocity can be split into v∥ along B, on which the magnetic force has no effect, and v⊥ across B, which gives uniform circular motion.\nThe combination is a helix with radius r = mv⊥/qB, period T = 2πm/qB, and pitch p = v∥T = 2πmv∥/qB.\nHere v⊥ = 4 × 10⁶ × sin 30° = 2 × 10⁶ m s⁻¹, so r = 9.1 × 10⁻³¹ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 10⁻³) ≈ 1.1 cm.\nThe period is T = 2π × 9.1 × 10⁻³¹/(1.6 × 10⁻²²) ≈ 3.6 × 10⁻⁸ s.\nWith v∥ = 4 × 10⁶ × cos 30° ≈ 3.46 × 10⁶ m s⁻¹, the pitch is about 3.46 × 10⁶ × 3.6 × 10⁻⁸ ≈ 12 cm."
    },
  ],
  // practice-bank:end
};
