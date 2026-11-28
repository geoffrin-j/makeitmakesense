import type { Topic } from "../../schema";
import { ar } from "../shared";

export const selfInductance: Topic = {
  id: "self-inductance",
  title: "Self-inductance",
  summary: "A coil fights changes in its own current. Switch off a big electromagnet and that fight can produce a spark across the switch.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A large coil is connected to a 6 V battery through a switch. When the switch is opened, a spark jumps across its contacts."],
      question: {
        kind: "mcq",
        id: "self-inductance.spark",
        question: "Where does the high voltage come from?",
        options: [
          {
            text: "The collapsing current changes the coil's own flux very fast, inducing a large emf in the coil itself",
            correct: true,
            feedback: "Yes. That's self-induction.",
          },
          { text: "The battery's voltage rises when disconnected", feedback: "The battery stays at 6 V." },
          { text: "Static charge builds up on the switch", feedback: "It's induced by the coil." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Self-inductance",
      statement:
        "The flux linkage of a coil due to its own current is proportional to that current: NΦ = LI. The constant L is the **self-inductance**. A changing current induces an emf in the coil itself, called the **back emf**, which opposes the change. Unit: henry (H).",
      formula: "\\varepsilon = -L\\frac{dI}{dt}",
    },
    {
      type: "derivation",
      title: "Self-inductance of a long solenoid",
      steps: [
        "A solenoid of length l, cross-section A, with n turns per unit length (N = nl in all), carries current I.",
        "The field inside is $B = \\mu_0 nI$, so the flux linkage is $N\\Phi = (nl)(\\mu_0 nI)A$.",
        "So $L = \\frac{N\\Phi}{I} = \\mu_0 n^2 Al$. With a core of relative permeability μᵣ, $L = \\mu_r\\mu_0 n^2 Al$.",
      ],
      result: "L = \\mu_0 n^2 Al",
    },
    {
      type: "chat",
      messages: [
        "Inductance is the electrical version of inertia. Mass resists changes in velocity; inductance resists changes in current.",
        "So current in an inductor can't jump suddenly: it rises gradually when switched on and falls gradually when switched off, unless something forces it, as when the switch opens and the spark gives the current a path.",
      ],
    },
    {
      type: "derivation",
      title: "Energy stored in an inductor",
      steps: [
        "As the current grows, the source must push against the back emf $|\\varepsilon| = L\\frac{dI}{dt}$.",
        "Power needed: $P = |\\varepsilon| I = LI\\frac{dI}{dt}$, so the work in time dt is $dW = LI\\,dI$.",
        "Total work to build the current from 0 to I: $W = \\int_0^I LI\\,dI = \\frac12 LI^2$. This energy is stored in the magnetic field (compare ½mv²).",
      ],
      result: "U = \\frac12 LI^2",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "self-inductance.turns",
        question: "A solenoid is rewound with twice as many turns over the same length and area. Its self-inductance:",
        options: [
          { text: "quadruples", correct: true, feedback: "Yes. L ∝ n²: twice the field, through twice the turns." },
          { text: "doubles", feedback: "n appears squared." },
          { text: "stays the same", feedback: "L depends on n²." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A coil of L = 2 H carries a steady 3 A."],
      question: {
        kind: "mcq",
        id: "self-inductance.steady",
        question: "What's the back emf across it?",
        options: [
          { text: "Zero: the current isn't changing (though it stores 9 J)", correct: true, feedback: "Yes. ε = −L dI/dt = 0; energy ½LI² = 9 J." },
          { text: "6 V", feedback: "That's L × I, which isn't an emf." },
          { text: "9 V", feedback: "9 J is the stored energy, not an emf." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A solenoid 25 cm long has 500 turns of area 4 cm². Find its self-inductance, the energy stored at 2 A, and the average back emf if this current is switched off in 1 ms.",
      steps: [
        "$n = \\frac{500}{0.25} = 2000$ m⁻¹; $L = \\mu_0 n^2 Al = 4\\pi \\times 10^{-7} \\times 2000^2 \\times 4 \\times 10^{-4} \\times 0.25$ $\\approx 5.0 \\times 10^{-4}$ H.",
        "$U = \\frac12 LI^2 = \\frac12 \\times 5.0 \\times 10^{-4} \\times 4$ $= 1.0 \\times 10^{-3}$ J.",
        "$|\\varepsilon| = L\\frac{\\Delta I}{\\Delta t} = 5.0 \\times 10^{-4} \\times \\frac{2}{10^{-3}}$ $= 1.0$ V.",
      ],
      answer: "0.5 mH; 1 mJ; 1 V.",
    },
    {
      type: "explain-it",
      id: "self-inductance.explain",
      prompt: "Define self-inductance. Derive the self-inductance of a long solenoid and the energy stored in an inductor.",
      modelAnswer:
        "Self-inductance L is the flux linkage of a coil per unit current in it, NΦ = LI, so a changing current induces a back emf ε = −L dI/dt in the coil itself, opposing the change. For a long solenoid of length l, area A and n turns per unit length, the field μ₀nI passes through all nl turns, so NΦ = μ₀n²AlI and L = μ₀n²Al. To build up a current against the back emf, the source supplies power LI dI/dt, so the work done in raising the current from 0 to I is ∫LI dI = ½LI². This energy is stored in the magnetic field of the inductor.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "self-inductance.exam-energy",
          question: "Write the energy stored in an inductor L carrying current I.",
          modelAnswer: "U = ½LI².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "self-inductance.exam-ar-inertia",
          question:
            "**Assertion (A):** The current in an inductor cannot change suddenly.\n**Reason (R):** A sudden change would need an infinite back emf, since ε = −L dI/dt.",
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
          id: "self-inductance.exam-num",
          question: "The current in a coil falls steadily from 5 A to 0 in 0.1 s, inducing an average emf of 200 V. Find the self-inductance and the energy that was stored.",
          modelAnswer: "L = |ε|Δt/ΔI = 200 × 0.1/5 = 4 H.\nThe energy stored at 5 A was ½LI² = ½ × 4 × 25 = 50 J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "self-inductance.exam-core",
          question: "An iron core of relative permeability 500 is inserted into a solenoid carrying a fixed current. The energy stored in it becomes:",
          options: [
            { text: "500 times as large", correct: true, feedback: "Yes. L → 500L at the same I, so ½LI² × 500." },
            { text: "the same", feedback: "L changes with the core." },
            { text: "500² times as large", feedback: "U ∝ L at fixed I." },
            { text: "1/500 as large", feedback: "The core increases L." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "N\\Phi = LI,\\ \\varepsilon = -L\\frac{dI}{dt}", note: "Self-inductance; back emf." },
        { tex: "L = \\mu_r\\mu_0 n^2 Al", note: "Long solenoid." },
        { tex: "U = \\frac12 LI^2", note: "Energy in the magnetic field." },
      ],
      points: [
        "Inductance is electrical inertia: current can't change suddenly.",
        "L ∝ n²; an iron core multiplies it by μᵣ.",
        "Breaking an inductive circuit can cause a spark.",
      ],
      mistakes: ["LI is flux linkage, not a voltage."],
      examTips: ["Compare ½LI² with ½mv²."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "self-inductance.p-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The energy stored in an inductor L carrying current I is",
      "options": [
        {
          "text": "½L²I",
          "feedback": "It's ½LI²."
        },
        {
          "text": "½LI²",
          "correct": true,
          "feedback": "Work done against the back emf."
        },
        {
          "text": "LI",
          "feedback": "That's the flux linkage."
        },
        {
          "text": "LI²",
          "feedback": "Don't forget the ½."
        }
      ]
    },
    {
      "id": "self-inductance.p-coil-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The current in a 0.5 H inductor rises steadily from 0 to 4 A in 0.2 s. Find the back emf while it rises and the energy stored at 4 A. Which way does the back emf act?",
      "modelAnswer": "The back emf is |ε| = L dI/dt = 0.5 × 4/0.2 = 10 V.\nThe energy stored at 4 A is ½LI² = ½ × 0.5 × 16 = 4 J.\nThe back emf opposes the rise in current, acting against the source that drives it."
    },
    {
      "id": "self-inductance.p-turns",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A solenoid is rewound with twice as many turns over the same length and area. Its self-inductance",
      "options": [
        {
          "text": "doubles",
          "feedback": "n appears squared."
        },
        {
          "text": "stays the same",
          "feedback": "L depends on n²."
        },
        {
          "text": "halves",
          "feedback": "More turns, more L."
        },
        {
          "text": "becomes 4 times as large",
          "correct": true,
          "feedback": "L ∝ n²."
        }
      ]
    },
    {
      "id": "self-inductance.p-ar-spark",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A spark may jump across a switch when a circuit containing a large inductor is broken.\n**Reason (R):** The rapid fall in current induces a large back emf in the inductor.",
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
      "id": "self-inductance.p-solenoid-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A solenoid 50 cm long has 1000 turns of area 10 cm². Find its self-inductance and the energy stored at 3 A. What would L be with an iron core of μᵣ = 100?",
      "modelAnswer": "n = 1000/0.5 = 2000 m⁻¹, so L = μ₀n²Al = 4π × 10⁻⁷ × 4 × 10⁶ × 10⁻³ × 0.5 ≈ 2.5 × 10⁻³ H.\nThe energy stored at 3 A is ½LI² = ½ × 2.5 × 10⁻³ × 9 ≈ 0.011 J.\nWith the iron core, L = μᵣ × 2.5 × 10⁻³ ≈ 0.25 H."
    },
    {
      "id": "self-inductance.p-magnet-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A large electromagnet has a self-inductance of 0.2 H and carries a steady 5 A. It is switched off, and the current falls to zero in 0.01 s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "self-inductance.p-magnet-m-1",
          "question": "The energy stored in it before switching off is",
          "options": [
            {
              "text": "0.5 J",
              "feedback": "Square the current."
            },
            {
              "text": "2.5 J",
              "correct": true,
              "feedback": "½LI² = ½ × 0.2 × 25."
            },
            {
              "text": "5 J",
              "feedback": "Include the ½."
            },
            {
              "text": "1 J",
              "feedback": "That's LI."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-magnet-m-2",
          "question": "The average back emf while it switches off is",
          "options": [
            {
              "text": "2.5 V",
              "feedback": "That's the energy in joules."
            },
            {
              "text": "10 V",
              "feedback": "0.2 × 500 = 100."
            },
            {
              "text": "1 V",
              "feedback": "Divide by 0.01 s."
            },
            {
              "text": "100 V",
              "correct": true,
              "feedback": "L ΔI/Δt = 0.2 × 5/0.01."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-magnet-m-3",
          "question": "This back emf",
          "options": [
            {
              "text": "helps the current fall faster",
              "feedback": "It opposes the change."
            },
            {
              "text": "only appears in AC circuits",
              "feedback": "Any changing current induces it."
            },
            {
              "text": "is zero, as the switch is open",
              "feedback": "The rapid change induces a large emf."
            },
            {
              "text": "tries to keep the current flowing, which can cause a spark at the switch",
              "correct": true,
              "feedback": "It opposes the fall in current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-magnet-m-4",
          "question": "Inductance is often compared with",
          "options": [
            {
              "text": "capacitance",
              "feedback": "The mechanical analogue is mass."
            },
            {
              "text": "mass (inertia), resisting changes in current as mass resists changes in velocity",
              "correct": true,
              "feedback": "½LI² ↔ ½mv²."
            },
            {
              "text": "friction",
              "feedback": "Friction dissipates energy; inductance stores it."
            },
            {
              "text": "resistance",
              "feedback": "Resistance doesn't oppose change specifically."
            }
          ]
        }
      ]
    },
    {
      "id": "self-inductance.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Define self-inductance and its SI unit. Derive the self-inductance of a long solenoid and the energy stored in an inductor. Find both for a solenoid with 800 turns per metre, length 0.5 m and area 4 × 10⁻⁴ m², carrying 2 A.",
      "modelAnswer": "Self-inductance L is the flux linkage of a coil per unit current, NΦ = LI, so that ε = −L dI/dt; its unit is the henry, the inductance in which a current changing at 1 A s⁻¹ induces 1 V.\nFor a long solenoid, B = μ₀nI passes through all nl turns of area A, so NΦ = μ₀n²AlI and L = μ₀n²Al.\nBuilding up the current against the back emf takes power LI dI/dt, so the energy stored is ∫LI dI = ½LI².\nHere L = 4π × 10⁻⁷ × 800² × 4 × 10⁻⁴ × 0.5 ≈ 1.6 × 10⁻⁴ H.\nThe energy stored at 2 A is ½ × 1.6 × 10⁻⁴ × 4 ≈ 3.2 × 10⁻⁴ J."
    },
    {
      "id": "self-inductance.p-ar-n2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The energy stored in an inductor carrying a current I is ½LI².\n**Reason (R):** The self-inductance of a long solenoid is proportional to the square of its number of turns per unit length.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. A comes from the work done against the back emf."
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
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "self-inductance.p-sine-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The current in a 50 mH inductor varies as I = 2 sin(100πt) amperes. Find the largest back emf across it.",
      "modelAnswer": "The back emf is ε = −L dI/dt = −L × 2 × 100π cos(100πt).\nIts largest value is L × 200π = 0.05 × 628 ≈ 31 V."
    },
    {
      "id": "self-inductance.p-density-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Show that the energy per unit volume stored in a magnetic field B is B²/2μ₀. Find the energy stored in a region of volume 1 × 10⁻⁴ m³ where B = 0.5 T.",
      "modelAnswer": "For a long solenoid, L = μ₀n²Al and B = μ₀nI, so the stored energy ½LI² = ½μ₀n²AlI² = (B²/2μ₀) × Al.\nSince Al is the volume inside the solenoid, the energy per unit volume is B²/2μ₀.\nHere u = 0.25/(2 × 4π × 10⁻⁷) ≈ 9.9 × 10⁴ J m⁻³, so the energy is about 9.9 × 10⁴ × 10⁻⁴ ≈ 9.9 J."
    },
    {
      "id": "self-inductance.p-switch-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A coil of self-inductance 0.4 H and resistance 8 Ω is connected to a 12 V supply. When the switch is opened, the current falls to zero in about 2 ms.",
      "parts": [
        {
          "kind": "mcq",
          "id": "self-inductance.p-switch-d-1",
          "question": "The steady current in the coil is",
          "options": [
            {
              "text": "4.8 A",
              "feedback": "I = V/R = 12/8."
            },
            {
              "text": "30 A",
              "feedback": "In the steady state only R limits the current."
            },
            {
              "text": "0.67 A",
              "feedback": "Divide V by R."
            },
            {
              "text": "1.5 A",
              "correct": true,
              "feedback": "V/R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-switch-d-2",
          "question": "The energy stored in the coil is",
          "options": [
            {
              "text": "0.9 J",
              "feedback": "Include the ½."
            },
            {
              "text": "28.8 J",
              "feedback": "Use ½LI²."
            },
            {
              "text": "0.45 J",
              "correct": true,
              "feedback": "½ × 0.4 × 1.5²."
            },
            {
              "text": "0.6 J",
              "feedback": "That's LI in Wb, not energy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-switch-d-3",
          "question": "The average emf induced when it switches off is",
          "options": [
            {
              "text": "12 V",
              "feedback": "The induced emf can be far larger than the supply."
            },
            {
              "text": "0.3 V",
              "feedback": "Divide by 0.002 s."
            },
            {
              "text": "300 V",
              "correct": true,
              "feedback": "L ΔI/Δt = 0.4 × 1.5/0.002."
            },
            {
              "text": "3 V",
              "feedback": "0.6/0.002 = 300."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "self-inductance.p-switch-d-4",
          "question": "The stored energy mainly ends up as",
          "options": [
            {
              "text": "heat and light in the spark at the switch, and heat in the coil",
              "correct": true,
              "feedback": "It's dissipated as the current collapses."
            },
            {
              "text": "energy returned to the supply",
              "feedback": "The circuit is broken."
            },
            {
              "text": "energy that stays in the coil",
              "feedback": "With no current, the field is gone."
            },
            {
              "text": "kinetic energy of the coil",
              "feedback": "The coil doesn't move."
            }
          ]
        }
      ]
    },
    {
      "id": "self-inductance.p-density-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain what is meant by the back emf of an inductor and why inductance is called electrical inertia. Derive the energy stored in an inductor and hence show that the energy density of a magnetic field is B²/2μ₀. Find it for B = 0.2 T.",
      "modelAnswer": "When the current in a coil changes, the changing flux linked with it induces an emf ε = −L dI/dt in the coil itself, called the back emf, which opposes the change.\nSo an inductor resists changes in current, as mass resists changes in velocity; the stored energy ½LI² corresponds to ½mv².\nTo build up the current against the back emf, the source supplies power LI dI/dt, so the work done is ∫LI dI = ½LI², stored in the magnetic field.\nFor a long solenoid, L = μ₀n²Al and B = μ₀nI, so ½LI² = (B²/2μ₀)(Al), and since Al is the volume, the energy density is B²/2μ₀.\nFor B = 0.2 T, u = 0.04/(2 × 4π × 10⁻⁷) ≈ 1.6 × 10⁴ J m⁻³."
    },
  ],
  // practice-bank:end
};
