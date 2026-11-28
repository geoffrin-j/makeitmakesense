import type { Topic } from "../../schema";
import { ar } from "../shared";

export const peExternal: Topic = {
  id: "pe-external",
  title: "Potential energy in an external field",
  summary: "A charge in someone else's field has energy qV. A dipole's energy depends on which way it points: lowest when lined up with the field.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["An electric dipole is free to turn in a uniform field. You rotate it from lined up with the field to pointing against it."],
      question: {
        kind: "mcq",
        id: "pe-external.rotate",
        question: "Does that take work?",
        options: [
          {
            text: "Yes: its potential energy rises from −pE to +pE, so you do 2pE of work",
            correct: true,
            feedback: "Yes. The aligned position is the lowest-energy (stable) one.",
          },
          { text: "No: the net force on a dipole in a uniform field is zero", feedback: "Zero force, but there's a torque, and turning against it takes work." },
          { text: "Only if the field is non-uniform", feedback: "A uniform field still exerts a torque." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Single charge in an external field",
      statement: "If an external field (from charges not counted in the system) has potential V(r) at point r, a charge q placed there has potential energy:",
      formula: "U = qV(\\vec r)",
    },
    {
      type: "name-it",
      term: "Two charges in an external field",
      statement: "Add each charge's energy in the external field and their mutual energy:",
      formula: "U = q_1V(\\vec r_1) + q_2V(\\vec r_2) + \\frac{q_1q_2}{4\\pi\\varepsilon_0 r_{12}}",
    },
    {
      type: "derivation",
      title: "Potential energy of a dipole in a uniform field",
      steps: [
        "The torque on a dipole at angle θ to $\\vec E$ is $\\tau = pE\\sin\\theta$.",
        "Work done by an external agent turning it slowly from $\\theta_0$ to $\\theta_1$: $W = \\int_{\\theta_0}^{\\theta_1} pE\\sin\\theta\\,d\\theta = pE(\\cos\\theta_0 - \\cos\\theta_1)$.",
        "This equals the change in potential energy. Choosing the zero of energy at θ₀ = 90° gives $U(\\theta) = -pE\\cos\\theta$.",
        "In vector form: $U = -\\vec p\\cdot\\vec E$.",
      ],
      result: "U(\\theta) = -pE\\cos\\theta = -\\vec p\\cdot\\vec E",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pe-external.minimum",
        question: "At which angle is the dipole's potential energy lowest?",
        options: [
          { text: "θ = 0°, p along E: U = −pE", correct: true, feedback: "Yes: stable equilibrium." },
          { text: "θ = 90°", feedback: "There U = 0 (our chosen zero)." },
          { text: "θ = 180°", feedback: "That's the highest: U = +pE (unstable)." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An electron is taken from a point at potential 10 V to one at 60 V."],
      question: {
        kind: "mcq",
        id: "pe-external.electron",
        question: "Its potential energy:",
        options: [
          { text: "decreases by 50 eV", correct: true, feedback: "Yes. U = qV with q = −e: ΔU = −e × 50 V = −50 eV." },
          { text: "increases by 50 eV", feedback: "For a negative charge, higher potential means lower energy." },
          { text: "is unchanged", feedback: "ΔV = 50 V: it changes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A dipole of moment 2 × 10⁻⁸ C m is in a uniform field of 5 × 10⁴ N C⁻¹. Find the work needed to turn it from θ = 0° to θ = 180°.",
      steps: [
        "$U(0°) = -pE = -2 \\times 10^{-8} \\times 5 \\times 10^4$ $= -1 \\times 10^{-3}$ J.",
        "$U(180°) = +pE = +1 \\times 10^{-3}$ J.",
        "$W = U(180°) - U(0°)$ $= 2 \\times 10^{-3}$ J.",
      ],
      answer: "2 × 10⁻³ J.",
    },
    {
      type: "explain-it",
      id: "pe-external.explain",
      prompt: "Derive the potential energy of an electric dipole in a uniform electric field and identify the positions of stable and unstable equilibrium.",
      modelAnswer:
        "The torque on a dipole at angle θ to E is pE sin θ. Turning it slowly from θ₀ to θ₁ against this torque needs work W = ∫pE sin θ dθ = pE(cos θ₀ − cos θ₁), which is stored as potential energy. Taking U = 0 at θ = 90° gives U = −pE cos θ = −p·E. U is minimum, −pE, at θ = 0 (dipole along the field): stable equilibrium. U is maximum, +pE, at θ = 180° (dipole opposite to the field): unstable equilibrium.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pe-external.exam-formula",
          question: "Write the potential energy of a dipole p in a uniform field E.",
          modelAnswer: "U = −p·E = −pE cos θ.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pe-external.exam-ar-stable",
          question:
            "**Assertion (A):** A dipole aligned with a uniform field is in stable equilibrium.\n**Reason (R):** Its potential energy is minimum in that position.",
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
          id: "pe-external.exam-work",
          question: "Find the work needed to rotate a dipole of moment 10⁻⁷ C m from θ = 60° to θ = 90° in a field of 10⁴ N C⁻¹.",
          modelAnswer: "W = pE(cos 60° − cos 90°) = 10⁻⁷ × 10⁴ × (0.5 − 0).\nW = 5 × 10⁻⁴ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pe-external.exam-system",
          question: "Two charges in an external field: their total potential energy includes:",
          options: [
            { text: "each charge's energy in the external field plus their mutual energy", correct: true, feedback: "Yes. q₁V₁ + q₂V₂ + kq₁q₂/r₁₂." },
            { text: "only their mutual energy", feedback: "The external field contributes too." },
            { text: "only qV for each", feedback: "Don't forget their interaction with each other." },
            { text: "nothing, if the field is uniform", feedback: "A uniform field still has potential differences." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "U = qV(\\vec r)", note: "Charge in an external field." },
        { tex: "U = q_1V_1 + q_2V_2 + \\frac{q_1q_2}{4\\pi\\varepsilon_0 r_{12}}", note: "Two charges in an external field." },
        { tex: "U = -\\vec p\\cdot\\vec E = -pE\\cos\\theta", note: "Dipole; U = 0 at 90°." },
        { tex: "W = pE(\\cos\\theta_0 - \\cos\\theta_1)", note: "Work to rotate a dipole." },
      ],
      points: ["U min at 0° (stable), max at 180° (unstable).", "Negative charges have lower energy at higher potential."],
      mistakes: ["Don't use sin θ in the energy (that's torque)."],
      examTips: ["Work to turn a dipole = U(final) − U(initial)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pe-external.p-ar-min",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The potential energy of a dipole in a uniform field is least when it points along the field.\n**Reason (R):** The net force on a dipole in a uniform field is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but zero net force doesn't explain where the energy is least (U = −pE cos θ does)."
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
      "id": "pe-external.p-rotate-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A dipole of moment 4 × 10⁻⁹ C m is aligned with a uniform field of 2 × 10⁴ N C⁻¹. Find the work needed to turn it through 90°.",
      "modelAnswer": "The work done is W = pE(cos θ₀ − cos θ₁) = pE(cos 0° − cos 90°).\nSo W = 4 × 10⁻⁹ × 2 × 10⁴ × 1 = 8 × 10⁻⁵ J."
    },
    {
      "id": "pe-external.p-water-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A water molecule has a permanent dipole moment of about 6.2 × 10⁻³⁰ C m. In a microwave oven, the electric field reverses direction billions of times a second, and the molecules keep trying to turn with it. Take the field strength as 1 × 10⁵ N C⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "pe-external.p-water-m-1",
          "question": "The potential energy of a molecule aligned with the field is",
          "options": [
            {
              "text": "+6.2 × 10⁻²⁵ J",
              "feedback": "Aligned is the lowest energy: negative."
            },
            {
              "text": "zero",
              "feedback": "That's at 90°."
            },
            {
              "text": "−6.2 × 10⁻²⁵ J",
              "correct": true,
              "feedback": "−pE."
            },
            {
              "text": "−1.24 × 10⁻²⁴ J",
              "feedback": "That's 2pE."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-external.p-water-m-2",
          "question": "The work needed to turn it from aligned to opposite is",
          "options": [
            {
              "text": "3.1 × 10⁻²⁵ J",
              "feedback": "It's 2pE."
            },
            {
              "text": "6.2 × 10⁻²⁵ J",
              "feedback": "From −pE to +pE is 2pE."
            },
            {
              "text": "zero",
              "feedback": "Energy changes."
            },
            {
              "text": "1.24 × 10⁻²⁴ J",
              "correct": true,
              "feedback": "2pE."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-external.p-water-m-3",
          "question": "The torque on the molecule is greatest when its dipole is",
          "options": [
            {
              "text": "opposite to the field",
              "feedback": "Torque is zero there too."
            },
            {
              "text": "at 90° to the field",
              "correct": true,
              "feedback": "τ = pE sin θ."
            },
            {
              "text": "at 45° to the field",
              "feedback": "sin θ is largest at 90°."
            },
            {
              "text": "along the field",
              "feedback": "Torque is zero there."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pe-external.p-water-m-4",
          "question": "A molecule with its dipole opposite to the field is in",
          "options": [
            {
              "text": "no equilibrium",
              "feedback": "Torque is zero there."
            },
            {
              "text": "neutral equilibrium",
              "feedback": "Energy changes with angle."
            },
            {
              "text": "unstable equilibrium",
              "correct": true,
              "feedback": "Zero torque, but maximum energy."
            },
            {
              "text": "stable equilibrium",
              "feedback": "That's aligned."
            }
          ]
        }
      ]
    },
    {
      "id": "pe-external.p-alpha",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An α particle (charge 2e) accelerated from rest through 1 kV gains a kinetic energy of",
      "options": [
        {
          "text": "1 keV",
          "feedback": "Its charge is 2e."
        },
        {
          "text": "2 keV",
          "correct": true,
          "feedback": "qV = 2e × 1000 V."
        },
        {
          "text": "0.5 keV",
          "feedback": "Multiply by 2."
        },
        {
          "text": "4 keV",
          "feedback": "Energy is proportional to charge, not its square."
        }
      ]
    },
    {
      "id": "pe-external.p-dipole-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the potential energy of a dipole in a uniform electric field. A dipole of moment 10⁻⁸ C m is in a uniform field of 10⁴ N C⁻¹. Find the work needed to turn it from θ = 0° to θ = 60°, and from θ = 0° to θ = 180°.",
      "modelAnswer": "The torque on the dipole at angle θ is τ = pE sin θ, so turning it slowly from θ₀ to θ₁ needs work W = ∫pE sin θ dθ = pE(cos θ₀ − cos θ₁).\nTaking U = 0 at θ = 90°, the potential energy is U = −pE cos θ = −p·E.\nFrom 0° to 60°, W = pE(cos 0° − cos 60°) = 10⁻⁸ × 10⁴ × 0.5 = 5 × 10⁻⁵ J.\nFrom 0° to 180°, W = pE(1 − (−1)) = 2pE = 2 × 10⁻⁴ J.\nThe aligned position (θ = 0°) has the least energy and is stable; the opposite position has the most and is unstable."
    },
  ],
  // practice-bank:end
};
