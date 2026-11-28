import type { Topic } from "../../schema";
import { ar } from "../shared";

export const capacitorEnergy: Topic = {
  id: "capacitor-energy",
  title: "Energy stored in a capacitor",
  summary: "A defibrillator charges a capacitor for a few seconds and releases about 200 J into a heart in milliseconds. Where is that energy kept? In the field.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A capacitor is charged by moving charge from one plate to the other, a little at a time."],
      question: {
        kind: "mcq",
        id: "capacitor-energy.half",
        question: "Why is the energy stored ½QV and not QV?",
        options: [
          {
            text: "The voltage grows from 0 to V as charge builds up, so on average each bit of charge is moved through V/2",
            correct: true,
            feedback: "Yes. The first charges move through almost no voltage, the last through nearly V.",
          },
          { text: "Half the energy leaks away", feedback: "For a slowly charged capacitor, it's the average voltage that is V/2." },
          { text: "Only one plate stores energy", feedback: "It's about the voltage rising during charging." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Energy stored in a capacitor",
      steps: [
        "At some stage the plates hold charge Q′, so the potential difference is $V' = Q'/C$.",
        "Moving a further small charge δQ′ from the negative to the positive plate needs work $\\delta W = V'\\,\\delta Q' = \\frac{Q'}{C}\\delta Q'$.",
        "Total work to charge from 0 to Q: $W = \\int_0^Q \\frac{Q'}{C}dQ' = \\frac{Q^2}{2C}$.",
        "Using Q = CV, the stored energy is $U = \\frac{Q^2}{2C} = \\frac12 CV^2 = \\frac12 QV$.",
      ],
      result: "U = \\frac{Q^2}{2C} = \\frac12 CV^2 = \\frac12 QV",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "capacitor-energy.double-v",
        question: "Doubling the voltage across a capacitor multiplies the stored energy by:",
        options: [
          { text: "4", correct: true, feedback: "Yes. U = ½CV²." },
          { text: "2", feedback: "U ∝ V²." },
          { text: "8", feedback: "U ∝ V², not V³." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Energy density of an electric field",
      steps: [
        "For a parallel plate capacitor, $U = \\frac12 CV^2 = \\frac12\\frac{\\varepsilon_0 A}{d}(Ed)^2 = \\frac12\\varepsilon_0E^2(Ad)$.",
        "Ad is the volume between the plates, where the field is.",
        "So the energy per unit volume is $u = \\frac12\\varepsilon_0E^2$. This holds for any electric field: energy is stored in the field itself.",
      ],
      result: "u = \\frac12\\varepsilon_0 E^2",
    },
    {
      type: "trap",
      messages: ["An isolated charged capacitor has its plates pulled further apart."],
      question: {
        kind: "mcq",
        id: "capacitor-energy.pull",
        question: "What happens to the stored energy?",
        options: [
          {
            text: "It increases: Q is fixed and C falls, so Q²/2C rises; the extra comes from the work you do pulling the plates",
            correct: true,
            feedback: "Yes. The plates attract, so separating them takes work.",
          },
          { text: "It decreases, as C decreases", feedback: "With Q fixed, U = Q²/2C rises when C falls." },
          { text: "It stays the same", feedback: "C changes with Q fixed: U changes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 900 pF capacitor is charged to 100 V and disconnected. It is then connected to an identical uncharged capacitor. Find the energy stored before and after.",
      steps: [
        "Before: $U = \\frac12 CV^2 = \\frac12 \\times 900 \\times 10^{-12} \\times 100^2$ $= 4.5 \\times 10^{-6}$ J.",
        "Charge $Q = 9 \\times 10^{-8}$ C shares equally: each gets $4.5 \\times 10^{-8}$ C at $V = 50$ V.",
        "After: $U = 2 \\times \\frac12 \\times 900 \\times 10^{-12} \\times 50^2$ $= 2.25 \\times 10^{-6}$ J.",
      ],
      answer: "4.5 μJ before, 2.25 μJ after: half is lost as heat and radiation during the charge transfer.",
    },
    {
      type: "explain-it",
      id: "capacitor-energy.explain",
      prompt: "Derive an expression for the energy stored in a capacitor, and show that it can be written in terms of the energy density of the field.",
      modelAnswer:
        "When the charge on a capacitor is Q′, its voltage is Q′/C, so moving a further small charge dQ′ across needs work (Q′/C)dQ′. Integrating from 0 to Q gives W = Q²/2C, which is stored as energy U = Q²/2C = ½CV² = ½QV. For a parallel plate capacitor, C = ε₀A/d and V = Ed, so U = ½(ε₀A/d)(Ed)² = ½ε₀E² × Ad. Since Ad is the volume containing the field, the energy per unit volume is u = ½ε₀E²: the energy is stored in the electric field.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "capacitor-energy.exam-density",
          question: "Write the energy density of an electric field E in vacuum.",
          modelAnswer: "u = ½ε₀E².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "capacitor-energy.exam-ar-loss",
          question:
            "**Assertion (A):** When a charged capacitor is connected to an identical uncharged one, the total stored energy decreases.\n**Reason (R):** Total charge is conserved when the capacitors are connected.",
          options: ar(1, [
            "Both are true, but charge conservation alone doesn't explain the energy loss (it's dissipated as heat and radiation in the connecting wires).",
            "Correct. Both are true, but R doesn't explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "capacitor-energy.exam-num",
          question: "A 10 μF capacitor is charged to 200 V. Find the energy stored and the charge.",
          modelAnswer: "U = ½CV² = ½ × 10 × 10⁻⁶ × 200² = 0.2 J.\nQ = CV = 10 × 10⁻⁶ × 200 = 2 × 10⁻³ C.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "capacitor-energy.exam-dielectric",
          question: "A dielectric (K) is inserted into a capacitor kept connected to a battery. The stored energy:",
          options: [
            { text: "increases K times", correct: true, feedback: "Yes. V fixed, C → KC: ½CV² rises by K." },
            { text: "decreases K times", feedback: "That's for an isolated capacitor (Q fixed)." },
            { text: "is unchanged", feedback: "C changes with V fixed." },
            { text: "increases K² times", feedback: "U ∝ C at fixed V." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "U = \\frac{Q^2}{2C} = \\frac12CV^2 = \\frac12QV", note: "Energy stored." },
        { tex: "u = \\frac12\\varepsilon_0E^2", note: "Energy density of the field.", units: "J m⁻³" },
      ],
      points: [
        "Energy is stored in the electric field.",
        "Isolated: U = Q²/2C (use when Q fixed). Connected: U = ½CV² (use when V fixed).",
        "Sharing charge between capacitors loses energy as heat.",
      ],
      mistakes: ["Don't use QV for the stored energy (it's ½QV)."],
      examTips: ["Choose the energy formula with the fixed quantity in it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "capacitor-energy.p-energy-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 4 μF capacitor is charged to 50 V. Find the charge on it and the energy stored.",
      "modelAnswer": "The charge on it is Q = CV = 4 × 10⁻⁶ × 50 = 2 × 10⁻⁴ C.\nThe energy stored is U = ½CV² = ½ × 4 × 10⁻⁶ × 2500 = 5 × 10⁻³ J."
    },
    {
      "id": "capacitor-energy.p-flash-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A camera flash unit charges a 100 μF capacitor to 300 V. When the button is pressed, the capacitor discharges through the flash tube in about a millisecond, giving a bright burst of light.",
      "parts": [
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-flash-e-1",
          "question": "The charge stored on the capacitor is",
          "options": [
            {
              "text": "3 C",
              "feedback": "Convert μF to F."
            },
            {
              "text": "3 × 10⁻⁷ C",
              "feedback": "Multiply C by V."
            },
            {
              "text": "0.3 C",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "0.03 C",
              "correct": true,
              "feedback": "Q = CV = 10⁻⁴ × 300."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-flash-e-2",
          "question": "The energy stored is",
          "options": [
            {
              "text": "45 J",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "9 J",
              "feedback": "Don't forget the ½."
            },
            {
              "text": "4.5 J",
              "correct": true,
              "feedback": "½CV² = ½ × 10⁻⁴ × 9 × 10⁴."
            },
            {
              "text": "0.015 J",
              "feedback": "Square the voltage."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-flash-e-3",
          "question": "If the capacitor is charged to only 150 V, the energy becomes",
          "options": [
            {
              "text": "the same",
              "feedback": "Energy depends on V."
            },
            {
              "text": "one quarter as much",
              "correct": true,
              "feedback": "U ∝ V²."
            },
            {
              "text": "twice as much",
              "feedback": "Less voltage, less energy."
            },
            {
              "text": "half as much",
              "feedback": "Energy goes as V²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-flash-e-4",
          "question": "The energy of a charged capacitor is stored",
          "options": [
            {
              "text": "in the battery that charged it",
              "feedback": "It has left the battery."
            },
            {
              "text": "in the connecting wires",
              "feedback": "It's in the field."
            },
            {
              "text": "in the electric field between the plates",
              "correct": true,
              "feedback": "Energy density ½ε₀E²."
            },
            {
              "text": "in the metal of the plates",
              "feedback": "It's in the field."
            }
          ]
        }
      ]
    },
    {
      "id": "capacitor-energy.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive an expression for the energy stored in a capacitor. Hence find the energy density of the field between the plates of a parallel plate capacitor.",
      "modelAnswer": "When the capacitor has charge Q′, the potential difference is Q′/C, so moving a further charge dQ′ needs work (Q′/C)dQ′.\nThe total work in charging from 0 to Q is W = ∫(Q′/C)dQ′ = Q²/2C, which is stored as potential energy.\nSo U = Q²/2C = ½CV² = ½QV.\nFor a parallel plate capacitor, C = ε₀A/d and V = Ed, so U = ½(ε₀A/d)(Ed)² = ½ε₀E² × Ad.\nSince Ad is the volume between the plates, the energy density is u = ½ε₀E²."
    },
    {
      "id": "capacitor-energy.p-ar-net",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A charged capacitor stores energy.\n**Reason (R):** The total charge on a charged capacitor is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the zero total charge doesn't explain the stored energy (it's work done separating the charges)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: the plates carry +Q and −Q."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "capacitor-energy.p-share",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 2 μF capacitor charged to 120 V is connected across an uncharged 4 μF capacitor. The common voltage is",
      "options": [
        {
          "text": "120 V",
          "feedback": "Charge spreads to the second capacitor."
        },
        {
          "text": "60 V",
          "feedback": "Charge divides in proportion to C, not equally."
        },
        {
          "text": "80 V",
          "feedback": "Q/(C₁ + C₂) = 240/6."
        },
        {
          "text": "40 V",
          "correct": true,
          "feedback": "Charge 240 μC shared by 6 μF."
        }
      ]
    },
    {
      "id": "capacitor-energy.p-ar-apart",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** When the plates of an isolated charged capacitor are pulled apart, its stored energy increases.\n**Reason (R):** The charge on the capacitor decreases as the plates are separated.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: an isolated capacitor keeps its charge."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. Q is fixed and C falls, so Q²/2C rises; the extra comes from the work done separating the plates."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "capacitor-energy.p-halves-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A capacitor C charged to V is connected to an identical uncharged capacitor. Show that half the stored energy is lost.",
      "modelAnswer": "The charge CV is shared equally, so each capacitor ends at V/2, and the total energy is 2 × ½C(V/2)² = ¼CV².\nThis is half the original ½CV²; the other half is dissipated as heat (and radiation) in the connecting wires."
    },
    {
      "id": "capacitor-energy.p-density-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A parallel plate capacitor with plates of area 0.02 m², 1 mm apart in air, has a field of 1 × 10⁵ V m⁻¹ between its plates. Find the energy density, and the total energy by two methods. (ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)",
      "modelAnswer": "The energy density is u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × 10¹⁰ = 0.044 J m⁻³.\nThe volume between the plates is 0.02 × 10⁻³ = 2 × 10⁻⁵ m³, so U = u × volume = 8.9 × 10⁻⁷ J.\nCheck: C = ε₀A/d = 1.77 × 10⁻¹⁰ F and V = Ed = 100 V, so ½CV² = 8.9 × 10⁻⁷ J, the same."
    },
    {
      "id": "capacitor-energy.p-loss-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 4 μF capacitor is charged to 100 V and disconnected from the supply. It is then connected across an uncharged 2 μF capacitor, and charge flows until both are at the same voltage.",
      "parts": [
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-loss-d-1",
          "question": "The common voltage is about",
          "options": [
            {
              "text": "33 V",
              "feedback": "That's the fraction of charge on the 2 μF."
            },
            {
              "text": "50 V",
              "feedback": "Charge divides in proportion to C."
            },
            {
              "text": "67 V",
              "correct": true,
              "feedback": "400 μC shared over 6 μF."
            },
            {
              "text": "100 V",
              "feedback": "Charge spreads out."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-loss-d-2",
          "question": "The energy stored before connecting is",
          "options": [
            {
              "text": "0.04 J",
              "feedback": "Include the ½."
            },
            {
              "text": "0.2 J",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "2 × 10⁻⁴ J",
              "feedback": "Square the voltage."
            },
            {
              "text": "0.02 J",
              "correct": true,
              "feedback": "½ × 4 × 10⁻⁶ × 10⁴."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-loss-d-3",
          "question": "The energy stored after connecting is about",
          "options": [
            {
              "text": "0.02 J",
              "feedback": "Energy is lost in sharing."
            },
            {
              "text": "0.007 J",
              "feedback": "That's the loss."
            },
            {
              "text": "0.027 J",
              "feedback": "It can't increase."
            },
            {
              "text": "0.013 J",
              "correct": true,
              "feedback": "½ × 6 × 10⁻⁶ × 66.7²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-energy.p-loss-d-4",
          "question": "The lost energy has gone",
          "options": [
            {
              "text": "into the plates, raising their capacitance",
              "feedback": "Capacitance is fixed by geometry; the energy leaves as heat."
            },
            {
              "text": "into the battery",
              "feedback": "The battery was disconnected."
            },
            {
              "text": "nowhere: energy isn't conserved here",
              "feedback": "Energy is conserved; it leaves as heat and radiation."
            },
            {
              "text": "into heat and radiation in the connecting wires",
              "correct": true,
              "feedback": "Charge flowing through resistance loses energy."
            }
          ]
        }
      ]
    },
    {
      "id": "capacitor-energy.p-share-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the energy stored in a capacitor. A capacitor C₁ charged to V₁ is connected to an uncharged capacitor C₂. Find the common voltage and show that energy is lost. Where does it go?",
      "modelAnswer": "Charging from 0 to Q needs work ∫(Q′/C)dQ′ = Q²/2C, so the stored energy is U = Q²/2C = ½CV².\nWhen connected, the charge C₁V₁ is shared at a common voltage V = C₁V₁/(C₁ + C₂).\nThe final energy is ½(C₁ + C₂)V² = ½C₁²V₁²/(C₁ + C₂).\nThe loss is ½C₁V₁² − ½C₁²V₁²/(C₁ + C₂) = C₁C₂V₁²/2(C₁ + C₂), which is always positive.\nThe lost energy is dissipated as heat in the resistance of the connecting wires (and some as electromagnetic radiation)."
    },
  ],
  // practice-bank:end
};
