import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dipoleInField: Topic = {
  id: "dipole-in-field",
  title: "A dipole in a uniform field",
  summary: "Put a dipole in a uniform field: the pushes on its two ends cancel, yet it twists. Like turning a steering wheel with both hands.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A dipole sits in a uniform electric field, tilted to the field lines. The +q end is pushed along E, the −q end opposite to E, with equal forces."],
      question: {
        kind: "mcq",
        id: "dipole-in-field.what",
        question: "What does the dipole do?",
        options: [
          {
            text: "It rotates towards the field direction but doesn't move as a whole",
            correct: true,
            feedback: "Yes. Equal and opposite forces along different lines: zero net force, but a couple (torque).",
          },
          { text: "It accelerates along the field", feedback: "The forces cancel, so its centre doesn't accelerate." },
          { text: "Nothing at all", feedback: "The forces act at different points, so there's a torque." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Torque on a dipole in a uniform field",
      steps: [
        "Charges +q and −q are 2a apart, with $\\vec p$ at angle θ to the uniform field $\\vec E$.",
        "Force on +q: $q\\vec E$; on −q: $-q\\vec E$. Net force = 0.",
        "The two forces form a couple. Torque = force × perpendicular distance between their lines = $qE \\times 2a\\sin\\theta$.",
        "So $\\tau = pE\\sin\\theta$, and as a vector $\\vec\\tau = \\vec p \\times \\vec E$, tending to align $\\vec p$ with $\\vec E$.",
      ],
      result: "\\vec\\tau = \\vec p \\times \\vec E, \\qquad \\tau = pE\\sin\\theta",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dipole-in-field.max",
        question: "At what angle between p and E is the torque largest?",
        options: [
          { text: "90°", correct: true, feedback: "Yes. sin 90° = 1: τ_max = pE." },
          { text: "0°", feedback: "Aligned: no torque (stable equilibrium)." },
          { text: "180°", feedback: "Anti-aligned: no torque (unstable equilibrium)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At θ = 0 the dipole is in **stable equilibrium**: tilt it slightly and the torque turns it back. At θ = 180° it is in **unstable equilibrium**: tilt it slightly and it swings round.",
        "In a **non-uniform** field, the forces on the two ends differ, so there is also a net force. A dipole aligned with the field is pulled towards the region of stronger field. That's why a charged comb attracts bits of paper: it induces dipoles in the paper and pulls them towards the stronger field near the comb.",
      ],
    },
    {
      type: "trap",
      messages: ["A dipole is placed in a uniform field with p exactly along E."],
      question: {
        kind: "mcq",
        id: "dipole-in-field.aligned",
        question: "What are the net force and torque?",
        options: [
          { text: "Both zero", correct: true, feedback: "Yes. Uniform field: forces cancel; aligned: sin 0 = 0." },
          { text: "Force zero, torque maximum", feedback: "Torque is maximum at 90°, not 0°." },
          { text: "Force along E, torque zero", feedback: "In a uniform field the net force is always zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A dipole of moment 4 × 10⁻⁹ C m is placed at 30° to a uniform field of 5 × 10⁴ N C⁻¹. Find the torque on it.",
      steps: [
        "$\\tau = pE\\sin\\theta = 4 \\times 10^{-9} \\times 5 \\times 10^4 \\times \\sin 30°$.",
        "$\\tau = 2 \\times 10^{-4} \\times 0.5$ $= 1 \\times 10^{-4}$ N m.",
      ],
      answer: "1 × 10⁻⁴ N m, turning p towards E.",
    },
    {
      type: "explain-it",
      id: "dipole-in-field.explain-paper",
      prompt: "Explain why a charged comb attracts small neutral pieces of paper.",
      modelAnswer:
        "The charged comb produces a non-uniform electric field, stronger close to it. This field polarises the paper: the charges in its molecules shift slightly, inducing dipoles aligned with the field. In a non-uniform field, the force on the end of each dipole nearer the comb is larger than the force on the far end, so there is a net force pulling the paper towards the comb, where the field is stronger.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dipole-in-field.exam-force",
          question: "What is the net force on a dipole in a uniform electric field?",
          modelAnswer: "Zero (the forces on the two charges are equal and opposite).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dipole-in-field.exam-ar-nonuniform",
          question:
            "**Assertion (A):** A dipole in a non-uniform electric field may experience a net force.\n**Reason (R):** In a non-uniform field, the forces on the two charges of the dipole are unequal.",
          options: ar(0, [
            "Correct. Unequal forces don't cancel.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dipole-in-field.exam-derive",
          question: "Derive the expression for the torque on an electric dipole in a uniform electric field.",
          modelAnswer:
            "The forces qE on +q and −qE on −q are equal and opposite, so the net force is zero, but they act along different lines and form a couple.\nThe perpendicular distance between their lines of action is 2a sin θ, so τ = qE × 2a sin θ.\nSince p = 2qa, τ = pE sin θ, or τ = p × E in vector form.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dipole-in-field.exam-unstable",
          question: "A dipole is in a uniform field with p antiparallel to E. If slightly disturbed, it:",
          options: [
            { text: "rotates away and ends aligned with E", correct: true, feedback: "Yes: θ = 180° is unstable equilibrium." },
            { text: "returns to its antiparallel position", feedback: "That's stable equilibrium, at θ = 0." },
            { text: "moves along the field", feedback: "The net force is zero in a uniform field." },
            { text: "stays still", feedback: "The torque grows as it turns away." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\vec\\tau = \\vec p \\times \\vec E,\\quad \\tau = pE\\sin\\theta", note: "Uniform field; net force zero." }],
      points: [
        "τ_max = pE at θ = 90°.",
        "θ = 0: stable equilibrium; θ = 180°: unstable.",
        "Non-uniform field: net force towards stronger field (if aligned) as well as torque.",
        "Charged comb attracts paper by inducing dipoles in a non-uniform field.",
      ],
      mistakes: ["Don't say a uniform field pushes a dipole along."],
      examTips: ["Show the couple and the perpendicular distance 2a sin θ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dipole-in-field.p-torque-max",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The torque on a dipole in a uniform field is maximum when the angle between p and E is",
      "options": [
        {
          "text": "45°",
          "feedback": "sin 45° < 1."
        },
        {
          "text": "180°",
          "feedback": "Then τ = 0."
        },
        {
          "text": "0°",
          "feedback": "Then τ = 0."
        },
        {
          "text": "90°",
          "correct": true,
          "feedback": "τ = pE sin θ."
        }
      ]
    },
    {
      "id": "dipole-in-field.p-ar-uniform",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A dipole in a uniform field experiences no net force.\n**Reason (R):** The forces on its two charges are equal and opposite.",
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
      "id": "dipole-in-field.p-torque-derive",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Derive the expression for the torque on an electric dipole in a uniform electric field. When is the dipole in stable equilibrium?",
      "modelAnswer": "The forces on +q and −q are qE and −qE: equal, opposite and along different lines, so the net force is zero but they form a couple.\nThe perpendicular distance between their lines of action is 2a sin θ, so τ = qE × 2a sin θ = pE sin θ, i.e. τ = p × E.\nThe dipole is in stable equilibrium when p is along E (θ = 0), since a small rotation produces a torque that turns it back."
    },
    {
      "id": "dipole-in-field.p-case-dipole-field",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A dipole of moment p = 3 × 10⁻⁹ C m is placed in a uniform field of 2 × 10⁴ N C⁻¹. A student rotates it from θ = 0° to 90° and then to 180°.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dipole-in-field.p-case-dipole-field-1",
          "question": "At θ = 30°, the torque is",
          "options": [
            {
              "text": "zero",
              "feedback": "Only at 0° or 180°."
            },
            {
              "text": "3 × 10⁻⁵ N m",
              "correct": true,
              "feedback": "pE sin 30° = 6 × 10⁻⁵ × 0.5."
            },
            {
              "text": "5.2 × 10⁻⁵ N m",
              "feedback": "That uses cos 30°."
            },
            {
              "text": "6 × 10⁻⁵ N m",
              "feedback": "That's at 90°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dipole-in-field.p-case-dipole-field-2",
          "question": "The maximum torque is",
          "options": [
            {
              "text": "6 × 10⁻⁵ N m at 0°",
              "feedback": "At 0° the torque is zero."
            },
            {
              "text": "1.5 × 10⁻¹³ N m",
              "feedback": "Multiply p and E."
            },
            {
              "text": "6 × 10⁻⁵ N m at 90°",
              "correct": true,
              "feedback": "pE."
            },
            {
              "text": "3 × 10⁻⁵ N m",
              "feedback": "That's at 30°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dipole-in-field.p-case-dipole-field-3",
          "question": "At θ = 180°, the dipole is in",
          "options": [
            {
              "text": "motion along the field",
              "feedback": "Net force is zero."
            },
            {
              "text": "maximum torque",
              "feedback": "Torque is zero there."
            },
            {
              "text": "stable equilibrium",
              "feedback": "That's at 0°."
            },
            {
              "text": "unstable equilibrium",
              "correct": true,
              "feedback": "A small tilt makes it swing round."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dipole-in-field.p-case-dipole-field-4",
          "question": "The net force on the dipole at any angle is",
          "options": [
            {
              "text": "2qE",
              "feedback": "They're opposite."
            },
            {
              "text": "pE",
              "feedback": "That's the maximum torque."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Uniform field."
            },
            {
              "text": "qE",
              "feedback": "The two forces cancel."
            }
          ]
        }
      ]
    },
    {
      "id": "dipole-in-field.p-ar-paper",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A charged comb attracts neutral bits of paper.\n**Reason (R):** The electric field near a dipole falls off as 1/r³.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A (induced dipoles are pulled into the comb's stronger, non-uniform field)."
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
      "id": "dipole-in-field.p-dipole-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the torque on a dipole in a uniform field and explain the conditions for stable and unstable equilibrium. What happens to a dipole placed in a non-uniform field?",
      "modelAnswer": "In a uniform field the forces on +q and −q are qE and −qE, so the net force is zero.\nThey form a couple whose arm is 2a sin θ, so τ = qE × 2a sin θ = pE sin θ, or τ = p × E.\nAt θ = 0 (p along E) the torque is zero and any small displacement produces a restoring torque: stable equilibrium.\nAt θ = 180° the torque is also zero, but a small displacement produces a torque that turns it further away: unstable equilibrium.\nIn a non-uniform field the forces on the two charges differ, so there is a net force as well as a torque; a dipole aligned with the field is pulled towards the stronger field."
    },
  ],
  // practice-bank:end
};
