import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dielectricCapacitance: Topic = {
  id: "dielectric-capacitance",
  title: "Effect of a dielectric on capacitance",
  summary: "Slide a sheet of glass between the plates and the capacitance jumps up by a factor of 5 or more. The dielectric weakens the field, so the voltage falls.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An isolated charged capacitor reads 100 V. A slab of glass is slid in to fill the gap."],
      question: {
        kind: "mcq",
        id: "dielectric-capacitance.voltage",
        question: "What happens to the voltage?",
        options: [
          {
            text: "It falls, because the glass reduces the field between the plates",
            correct: true,
            feedback: "Yes. With charge fixed, V = Ed falls by the factor K, so C = Q/V rises by K.",
          },
          { text: "It rises", feedback: "Polarisation reduces the field, so V falls." },
          { text: "It stays at 100 V", feedback: "The field inside drops: V changes." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Capacitance with a dielectric filling the gap",
      steps: [
        "With vacuum, the field between the plates is $E_0 = \\frac{\\sigma}{\\varepsilon_0}$ and $C_0 = \\frac{\\varepsilon_0 A}{d}$.",
        "The dielectric is polarised: induced surface charges $\\pm\\sigma_p$ on its faces reduce the field to $E = \\frac{\\sigma - \\sigma_p}{\\varepsilon_0}$.",
        "For a linear dielectric this reduction is a fixed factor: $\\sigma - \\sigma_p = \\frac{\\sigma}{K}$, so $E = \\frac{E_0}{K}$.",
        "Then $V = Ed = \\frac{Qd}{K\\varepsilon_0 A}$, and $C = \\frac{Q}{V} = \\frac{K\\varepsilon_0 A}{d} = KC_0$.",
      ],
      result: "C = \\frac{K\\varepsilon_0 A}{d} = KC_0",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dielectric-capacitance.connected",
        question: "If the capacitor stays connected to the battery while the dielectric is inserted, what changes?",
        options: [
          {
            text: "V stays fixed; C rises by K, so the charge rises by K",
            correct: true,
            feedback: "Yes. The battery supplies extra charge to keep V constant.",
          },
          { text: "The charge stays fixed and V falls", feedback: "That's for an isolated capacitor." },
          { text: "Nothing changes", feedback: "C increases, so with V fixed Q must increase." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Dielectric constant from capacitance",
      statement:
        "The dielectric constant can be defined as the ratio of the capacitance with the dielectric to that with vacuum: $K = C/C_0$. The permittivity of the medium is $\\varepsilon = K\\varepsilon_0$, so the formula becomes $C = \\varepsilon A/d$.",
    },
    {
      type: "trap",
      messages: ["A metal slab, just as thick as the gap, is pushed into a capacitor."],
      question: {
        kind: "mcq",
        id: "dielectric-capacitance.metal",
        question: "What effective K does it have?",
        options: [
          { text: "Infinite: the field inside a conductor is zero, so the plates would be shorted", correct: true, feedback: "Yes. A metal can be thought of as K → ∞; filling the gap shorts the plates." },
          { text: "1, like vacuum", feedback: "Metal cancels the field inside completely." },
          { text: "About 5, like glass", feedback: "A conductor removes the field entirely." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A capacitor of 8 pF in air is charged to 100 V and disconnected. The gap is then filled with a dielectric of K = 4. Find the new capacitance, charge and voltage.",
      steps: [
        "Charge (unchanged): $Q = C_0V_0 = 8 \\times 10^{-12} \\times 100$ $= 8 \\times 10^{-10}$ C.",
        "$C = KC_0 = 32$ pF.",
        "$V = \\frac{Q}{C} = \\frac{8 \\times 10^{-10}}{32 \\times 10^{-12}}$ $= 25$ V.",
      ],
      answer: "C = 32 pF, Q = 0.8 nC (unchanged), V = 25 V.",
    },
    {
      type: "explain-it",
      id: "dielectric-capacitance.explain",
      prompt: "Explain why inserting a dielectric between the plates of a capacitor increases its capacitance.",
      modelAnswer:
        "The field between the plates polarises the dielectric, inducing charges of opposite sign on its faces next to each plate. These induced charges produce a field opposing the original one, so the net field between the plates falls by a factor K. For a given charge Q, the potential difference V = Ed falls by K, so the capacitance C = Q/V increases by the factor K: C = Kε₀A/d.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dielectric-capacitance.exam-formula",
          question: "Write the capacitance of a parallel plate capacitor filled with a dielectric of constant K.",
          modelAnswer: "C = Kε₀A/d.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dielectric-capacitance.exam-ar-isolated",
          question:
            "**Assertion (A):** When a dielectric is inserted into an isolated charged capacitor, the potential difference across it decreases.\n**Reason (R):** The charge on an isolated capacitor remains constant, while its capacitance increases.",
          options: ar(0, [
            "Correct. V = Q/C.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dielectric-capacitance.exam-connected",
          question: "A 5 μF air capacitor is connected to a 10 V battery. A dielectric of K = 3 is inserted to fill it with the battery still connected. Find the charge before and after.",
          modelAnswer: "Before: Q = CV = 5 × 10⁻⁶ × 10 = 50 μC.\nAfter: C = 15 μF and V stays 10 V, so Q = 150 μC.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dielectric-capacitance.exam-half",
          question: "A dielectric slab of K = 4 fills only half the gap (half the thickness) of a parallel plate capacitor of capacitance C₀. The new capacitance is:",
          options: [
            { text: "1.6 C₀", correct: true, feedback: "Yes. Two capacitors in series: 2KC₀ (dielectric half) and 2C₀ (air half): 1/C = 1/8C₀ + 1/2C₀ = 5/8C₀." },
            { text: "4 C₀", feedback: "Only half the gap is filled." },
            { text: "2.5 C₀", feedback: "That would be side-by-side halves (parallel). Here it's series." },
            { text: "2 C₀", feedback: "Combine the two halves in series." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "C = \\frac{K\\varepsilon_0 A}{d} = KC_0", note: "Dielectric filling the gap." },
        { tex: "E = \\frac{E_0}{K}", note: "Field reduced by the dielectric." },
      ],
      points: [
        "Isolated (Q fixed): V and E fall by K; C rises by K.",
        "Connected (V fixed): Q rises by K; C rises by K.",
        "K = C/C₀; ε = Kε₀. A conductor acts like K → ∞.",
      ],
      mistakes: ["Don't forget which quantity is fixed: battery connected or not."],
      examTips: ["Make a table of Q, V, C, E before and after."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dielectric-capacitance.p-isolated",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A dielectric of K = 5 fills the gap of an isolated capacitor charged to a voltage V. The new voltage is",
      "options": [
        {
          "text": "V/25",
          "feedback": "V ∝ 1/C."
        },
        {
          "text": "5V",
          "feedback": "Voltage falls."
        },
        {
          "text": "V/5",
          "correct": true,
          "feedback": "Q fixed, C × 5, so V ÷ 5."
        },
        {
          "text": "V",
          "feedback": "C changes, so V changes."
        }
      ]
    },
    {
      "id": "dielectric-capacitance.p-ar-battery",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Inserting a dielectric slab into a capacitor connected to a battery increases the charge on it.\n**Reason (R):** The capacitance increases while the battery keeps the voltage fixed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Q = CV rises with C."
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
      "id": "dielectric-capacitance.p-energy-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 10 pF air capacitor is charged to 50 V and disconnected. Its gap is then filled with a dielectric of K = 5. Find the new voltage and the energy before and after.",
      "modelAnswer": "The charge stays fixed at Q = CV = 10 × 10⁻¹² × 50 = 5 × 10⁻¹⁰ C, and the capacitance becomes 50 pF, so V = Q/C = 10 V.\nThe energy before is ½CV² = ½ × 10 × 10⁻¹² × 2500 = 1.25 × 10⁻⁸ J.\nThe energy after is Q²/2C = (5 × 10⁻¹⁰)²/(2 × 50 × 10⁻¹²) = 2.5 × 10⁻⁹ J, one fifth of the original."
    },
    {
      "id": "dielectric-capacitance.p-slab-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 20 pF air capacitor is connected to a 100 V battery. A slab of dielectric constant 3 is slid in to fill the gap completely while the battery stays connected.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-slab-m-1",
          "question": "The new capacitance is",
          "options": [
            {
              "text": "6.7 pF",
              "feedback": "Multiply by K."
            },
            {
              "text": "20 pF",
              "feedback": "The dielectric increases C."
            },
            {
              "text": "23 pF",
              "feedback": "Multiply, don't add."
            },
            {
              "text": "60 pF",
              "correct": true,
              "feedback": "KC₀."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-slab-m-2",
          "question": "The charge on the capacitor now is",
          "options": [
            {
              "text": "0.67 nC",
              "feedback": "Q rises with C."
            },
            {
              "text": "6 nC",
              "correct": true,
              "feedback": "Q = 60 pF × 100 V."
            },
            {
              "text": "2 nC",
              "feedback": "That was before."
            },
            {
              "text": "60 nC",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-slab-m-3",
          "question": "Compared with before, the stored energy is",
          "options": [
            {
              "text": "one third as large",
              "feedback": "That's for an isolated capacitor."
            },
            {
              "text": "the same",
              "feedback": "C changes."
            },
            {
              "text": "9 times as large",
              "feedback": "U ∝ C at fixed V."
            },
            {
              "text": "3 times as large",
              "correct": true,
              "feedback": "½CV² with V fixed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-slab-m-4",
          "question": "If the battery had been disconnected before inserting the slab, the voltage would become about",
          "options": [
            {
              "text": "11 V",
              "feedback": "V ∝ 1/K."
            },
            {
              "text": "100 V",
              "feedback": "Without the battery, V changes."
            },
            {
              "text": "33 V",
              "correct": true,
              "feedback": "Q fixed: V = 100/3."
            },
            {
              "text": "300 V",
              "feedback": "V falls."
            }
          ]
        }
      ]
    },
    {
      "id": "dielectric-capacitance.p-polar-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain how a dielectric slab placed between capacitor plates reduces the field. Derive the capacitance when it fills the gap, and state what happens to Q and V when it is inserted (a) with the battery connected, (b) with the capacitor isolated.",
      "modelAnswer": "The field of the plates polarises the dielectric, inducing a surface charge −σp on the face next to the positive plate and +σp next to the negative plate.\nThese induced charges produce a field opposing the original one, so the net field is (σ − σp)/ε₀ = σ/(Kε₀) = E₀/K.\nThe potential difference becomes V = Ed = Qd/(Kε₀A), so C = Q/V = Kε₀A/d = KC₀.\nWith the battery connected, V stays the same and the charge increases K times.\nWith the capacitor isolated, Q stays the same and the potential difference falls to 1/K of its value."
    },
    {
      "id": "dielectric-capacitance.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A slab of dielectric constant 2 and thickness d/2 is placed in a parallel plate capacitor of separation d and capacitance C₀. The new capacitance is",
      "options": [
        {
          "text": "3C₀/2",
          "feedback": "Use d − t + t/K."
        },
        {
          "text": "C₀",
          "feedback": "The slab does increase C."
        },
        {
          "text": "2C₀",
          "feedback": "Only half the gap is filled."
        },
        {
          "text": "4C₀/3",
          "correct": true,
          "feedback": "C = ε₀A/(d − t + t/K) = ε₀A/(3d/4)."
        }
      ]
    },
    {
      "id": "dielectric-capacitance.p-slab-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A dielectric slab of thickness t and dielectric constant K is placed between the plates of a parallel plate capacitor of plate area A and separation d (t < d). Derive the capacitance.",
      "modelAnswer": "With charge Q on the plates, the field in the air gaps is E₀ = Q/(ε₀A), and inside the slab it is E₀/K.\nThe potential difference is V = E₀(d − t) + (E₀/K)t = (Q/ε₀A)(d − t + t/K).\nSo C = Q/V = ε₀A/(d − t + t/K), which is C₀ when t = 0 and Kε₀A/d when t = d."
    },
    {
      "id": "dielectric-capacitance.p-partial-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A parallel plate capacitor has capacitance C₀ = 10 pF with air between its plates, a distance d apart. Different slabs, each the same area as the plates, are placed in the gap parallel to the plates. The figure shows a slab in the gap.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-partial-d-1",
          "question": "With a dielectric slab of K = 4 and thickness d/2, the capacitance becomes",
          "options": [
            {
              "text": "40 pF",
              "feedback": "Only half the gap is filled."
            },
            {
              "text": "25 pF",
              "feedback": "Use d − t + t/K."
            },
            {
              "text": "20 pF",
              "feedback": "That's a metal slab of thickness d/2."
            },
            {
              "text": "16 pF",
              "correct": true,
              "feedback": "C₀d/(d − t + t/K) = 10/(0.5 + 0.125)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-partial-d-2",
          "question": "With a metal slab of thickness d/2 instead, the capacitance becomes",
          "options": [
            {
              "text": "10 pF",
              "feedback": "The metal reduces the effective gap."
            },
            {
              "text": "infinite",
              "feedback": "Only if it fills the gap."
            },
            {
              "text": "20 pF",
              "correct": true,
              "feedback": "The field inside metal is zero: effective gap d/2."
            },
            {
              "text": "40 pF",
              "feedback": "The effective gap is d/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-partial-d-3",
          "question": "Inside the metal slab, the electric field is",
          "options": [
            {
              "text": "doubled",
              "feedback": "It's zero."
            },
            {
              "text": "the same as in the air gaps",
              "feedback": "Charges in the metal cancel it."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "It's a conductor in electrostatics."
            },
            {
              "text": "halved",
              "feedback": "It's cancelled completely."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dielectric-capacitance.p-partial-d-4",
          "question": "A metal slab filling the whole gap would",
          "options": [
            {
              "text": "have no effect",
              "feedback": "It joins the plates."
            },
            {
              "text": "make the capacitance zero",
              "feedback": "It connects the plates."
            },
            {
              "text": "short the plates together",
              "correct": true,
              "feedback": "Like K → ∞: the plates would be connected."
            },
            {
              "text": "double the capacitance",
              "feedback": "The plates would be joined."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Side view of a parallel plate capacitor: two horizontal plates a distance d apart; a slab of the same area and thickness d/2 lies on the lower plate.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 150,
            "items": [
              {
                "line": [
                  40,
                  20,
                  220,
                  20
                ]
              },
              {
                "line": [
                  40,
                  130,
                  220,
                  130
                ]
              },
              {
                "poly": [
                  [
                    40,
                    75
                  ],
                  [
                    220,
                    75
                  ],
                  [
                    220,
                    130
                  ],
                  [
                    40,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "slab",
                "at": [
                  130,
                  108
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  244,
                  20,
                  244,
                  130
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  244,
                  130,
                  244,
                  20
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "d",
                "at": [
                  252,
                  80
                ]
              },
              {
                "line": [
                  30,
                  75,
                  30,
                  130
                ],
                "thin": true
              },
              {
                "text": "d/2",
                "at": [
                  24,
                  106
                ],
                "anchor": "end",
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "dielectric-capacitance.p-slab-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the capacitance of a parallel plate capacitor with a dielectric slab of thickness t and dielectric constant K between its plates. Discuss the cases t = 0, t = d, and a metal slab of thickness t.",
      "modelAnswer": "With charges ±Q on plates of area A, the field in air is E₀ = Q/(ε₀A); the dielectric is polarised and reduces the field inside it to E₀/K.\nThe potential difference is V = E₀(d − t) + E₀t/K = (Q/ε₀A)(d − t + t/K).\nSo the capacitance is C = ε₀A/(d − t + t/K).\nFor t = 0, this gives C₀ = ε₀A/d; for t = d, it gives Kε₀A/d, the result for a gap completely filled.\nFor a metal slab, the field inside is zero (K → ∞), so C = ε₀A/(d − t), larger than C₀ because the effective gap is reduced."
    },
  ],
  // practice-bank:end
};
