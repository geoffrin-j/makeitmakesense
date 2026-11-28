import type { Topic } from "../../schema";
import { ar } from "../shared";

export const magnetInField: Topic = {
  id: "magnet-in-field",
  title: "A magnetic dipole in a uniform field",
  summary: "A compass needle in a uniform field feels a twist but no pull. The twist turns it to line up with the field, its position of lowest energy.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A compass needle is placed in a uniform magnetic field, pointing across the field."],
      question: {
        kind: "mcq",
        id: "magnet-in-field.what",
        question: "What happens?",
        options: [
          { text: "It turns to line up with the field, but doesn't move bodily", correct: true, feedback: "Yes. A uniform field gives a torque but no net force." },
          { text: "It moves towards the stronger end of the field", feedback: "A uniform field has no stronger end." },
          { text: "Nothing: compasses only respond to the Earth's field", feedback: "Any magnetic field turns it." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Torque on a magnetic dipole",
      statement:
        "A magnetic dipole of moment m in a uniform field B feels a torque of magnitude mB sin θ, where θ is the angle between m and B. It tends to turn m towards B.",
      formula: "\\vec\\tau = \\vec m \\times \\vec B",
    },
    {
      type: "derivation",
      title: "Potential energy of a magnetic dipole",
      steps: [
        "To turn the dipole slowly through dθ against the torque, you do work $dW = \\tau\\,d\\theta = mB\\sin\\theta\\,d\\theta$.",
        "Integrating: $U(\\theta) = \\int mB\\sin\\theta\\,d\\theta = -mB\\cos\\theta$, choosing U = 0 at θ = 90°.",
        "In vector form, $U = -\\vec m \\cdot \\vec B$.",
        "U is least (−mB) at θ = 0°, the stable position, and greatest (+mB) at θ = 180°, the unstable position.",
      ],
      result: "U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta",
    },
    {
      type: "visual",
      visual: "magnetic-dipole",
      caption: "Turn the magnet and watch the torque and the potential energy. Where is the torque zero? Where is it largest?",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "magnet-in-field.work",
        question: "How much work is needed to turn a magnet from the stable to the unstable position?",
        options: [
          { text: "2mB", correct: true, feedback: "Yes. From −mB to +mB." },
          { text: "mB", feedback: "That's from 0° to 90°." },
          { text: "Zero", feedback: "The energy changes from −mB to +mB." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An iron nail near a bar magnet is pulled towards it, but a compass needle in a uniform field isn't pulled anywhere."],
      question: {
        kind: "mcq",
        id: "magnet-in-field.nail",
        question: "Why the difference?",
        options: [
          {
            text: "Near a bar magnet the field is non-uniform: the forces on the nail's induced poles don't cancel, giving a net force",
            correct: true,
            feedback: "Yes. In a uniform field the net force on a dipole is zero.",
          },
          { text: "Iron is attracted by all fields; compass needles aren't", feedback: "Both are dipoles; uniformity is what matters." },
          { text: "The nail has no magnetic moment", feedback: "It's magnetised by the magnet's field." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A bar magnet of moment 2 A m² is in a uniform field of 0.2 T. Find the torque when it is at 30° to the field, its potential energy at 60°, and the work needed to turn it from 0° to 180°.",
      steps: [
        "$\\tau = mB\\sin 30° = 2 \\times 0.2 \\times 0.5$ $= 0.2$ N m.",
        "$U(60°) = -mB\\cos 60°$ $= -0.2$ J.",
        "$W = U(180°) - U(0°) = mB - (-mB)$ $= 0.8$ J.",
      ],
      answer: "0.2 N m; −0.2 J; 0.8 J.",
    },
    {
      type: "explain-it",
      id: "magnet-in-field.explain",
      prompt: "Derive the potential energy of a magnetic dipole in a uniform magnetic field, and identify its stable and unstable positions.",
      modelAnswer:
        "A dipole of moment m at angle θ to a uniform field B feels a torque τ = mB sin θ, which tends to align it with the field. To turn it slowly through dθ against this torque needs work mB sin θ dθ, which is stored as potential energy. Integrating and taking U = 0 at θ = 90° gives U = −mB cos θ = −m·B. The energy is minimum, −mB, at θ = 0°, where m is along B: this is stable equilibrium. It is maximum, +mB, at θ = 180°, where m is opposite to B: this is unstable equilibrium. The net force on the dipole is zero in a uniform field.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "magnet-in-field.exam-u",
          question: "Write the potential energy of a magnetic dipole m in a field B.",
          modelAnswer: "U = −m·B = −mB cos θ.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "magnet-in-field.exam-ar-force",
          question:
            "**Assertion (A):** A bar magnet in a uniform magnetic field feels no net force.\n**Reason (R):** The forces on its two poles are equal and opposite.",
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
          id: "magnet-in-field.exam-moment",
          question: "A magnet at 30° to a uniform field of 0.25 T feels a torque of 0.05 N m. Find its magnetic moment and the largest torque it can feel in this field.",
          modelAnswer: "m = τ/(B sin 30°) = 0.05/(0.25 × 0.5) = 0.4 A m².\nThe largest torque, at 90°, is mB = 0.4 × 0.25 = 0.1 N m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "magnet-in-field.exam-90",
          question: "Turning a magnet from θ = 0° to θ = 90° in a field takes work W. Turning it from 90° to 180° takes:",
          options: [
            { text: "W", correct: true, feedback: "Yes. Each step raises U by mB." },
            { text: "2W", feedback: "−mB → 0 → +mB: equal steps." },
            { text: "zero", feedback: "U rises from 0 to +mB." },
            { text: "W/2", feedback: "Each step is mB." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\vec\\tau = \\vec m \\times \\vec B", note: "τ = mB sin θ." },
        { tex: "U = -\\vec m \\cdot \\vec B", note: "U = 0 at 90°." },
        { tex: "W = mB(\\cos\\theta_1 - \\cos\\theta_2)", note: "Work to turn from θ₁ to θ₂." },
      ],
      points: [
        "Uniform field: torque, no net force.",
        "0°: stable, U = −mB. 180°: unstable, U = +mB.",
        "Non-uniform field: net force too (iron nail near a magnet).",
      ],
      mistakes: ["Use cos θ for energy, sin θ for torque."],
      examTips: ["Work from 0° to 180° is 2mB."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnet-in-field.p-ar-align",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A compass needle free to turn in a uniform field lines up with the field.\n**Reason (R):** Magnetic field lines never intersect.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. The torque m × B turns the needle."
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
      "id": "magnet-in-field.p-torque-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A bar magnet of moment 1.5 A m² is placed at right angles to a uniform field of 0.4 T. Find the torque on it and its potential energy.",
      "modelAnswer": "τ = mB sin 90° = 1.5 × 0.4 = 0.6 N m.\nU = −mB cos 90° = 0, since the zero of energy is taken at 90°."
    },
    {
      "id": "magnet-in-field.p-compass-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A compass needle has a magnetic moment of 0.02 A m². It is placed where the horizontal magnetic field is 3 × 10⁻⁵ T, uniform over the size of the needle.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-compass-e-1",
          "question": "When the needle is at right angles to the field, the torque on it is",
          "options": [
            {
              "text": "3 × 10⁻⁷ N m",
              "feedback": "sin 90° = 1."
            },
            {
              "text": "6 × 10⁻⁷ N m",
              "correct": true,
              "feedback": "mB = 0.02 × 3 × 10⁻⁵."
            },
            {
              "text": "6 × 10⁻⁵ N m",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "zero",
              "feedback": "That's when it's aligned."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-compass-e-2",
          "question": "The needle comes to rest",
          "options": [
            {
              "text": "at right angles to the field",
              "feedback": "The torque is largest there."
            },
            {
              "text": "opposite to the field",
              "feedback": "That's unstable."
            },
            {
              "text": "in any direction",
              "feedback": "It turns to align."
            },
            {
              "text": "with its magnetic moment along the field",
              "correct": true,
              "feedback": "Lowest energy: stable."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-compass-e-3",
          "question": "The work needed to turn it from its rest position to the opposite direction is",
          "options": [
            {
              "text": "6 × 10⁻⁷ J",
              "feedback": "That's to 90°."
            },
            {
              "text": "3 × 10⁻⁷ J",
              "feedback": "It's 2mB."
            },
            {
              "text": "zero",
              "feedback": "Energy rises from −mB to +mB."
            },
            {
              "text": "1.2 × 10⁻⁶ J",
              "correct": true,
              "feedback": "2mB."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-compass-e-4",
          "question": "The net force on the needle in this uniform field is",
          "options": [
            {
              "text": "mB",
              "feedback": "That's a torque, in N m."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Equal and opposite forces on the two poles."
            },
            {
              "text": "towards the north",
              "feedback": "Only a torque acts."
            },
            {
              "text": "2mB",
              "feedback": "The net force is zero."
            }
          ]
        }
      ]
    },
    {
      "id": "magnet-in-field.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the potential energy of a magnetic dipole in a uniform magnetic field. State the positions of stable and unstable equilibrium. Find the work needed to turn a magnet of moment 2 A m² from the stable to the unstable position in a field of 0.1 T.",
      "modelAnswer": "A dipole m at angle θ to a uniform field B feels a torque τ = mB sin θ.\nTurning it slowly through dθ against this torque needs work mB sin θ dθ, stored as potential energy; integrating with U = 0 at 90° gives U = −mB cos θ = −m·B.\nU is least (−mB) at θ = 0°, where m is along B: stable equilibrium.\nU is greatest (+mB) at θ = 180°, where m is opposite to B: unstable equilibrium.\nThe work from stable to unstable is 2mB = 2 × 2 × 0.1 = 0.4 J."
    },
    {
      "id": "magnet-in-field.p-work-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A magnet of moment 0.5 A m² is in a uniform field of 0.2 T. Find the work needed to turn it from 60° to 180° with the field.",
      "modelAnswer": "W = mB(cos θ₁ − cos θ₂) = 0.5 × 0.2 × (cos 60° − cos 180°).\nW = 0.1 × (0.5 + 1) = 0.15 J."
    },
    {
      "id": "magnet-in-field.p-energy-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A magnet at 30° to a uniform field of 0.16 T feels a torque of 0.032 N m. Find its magnetic moment, its potential energy, and the work needed to turn it to 90°.",
      "modelAnswer": "m = τ/(B sin 30°) = 0.032/(0.16 × 0.5) = 0.4 A m².\nU = −mB cos 30° = −0.4 × 0.16 × 0.866 ≈ −0.055 J.\nAt 90°, U = 0, so the work needed is 0 − (−0.055) ≈ 0.055 J."
    },
    {
      "id": "magnet-in-field.p-sixty",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The work needed to turn a magnetic dipole from θ = 0° to θ = 60° in a uniform field is",
      "options": [
        {
          "text": "mB",
          "feedback": "That's to 90°."
        },
        {
          "text": "mB/2",
          "correct": true,
          "feedback": "mB(cos 0° − cos 60°)."
        },
        {
          "text": "2mB",
          "feedback": "That's to 180°."
        },
        {
          "text": "mB√3/2",
          "feedback": "Use cosines, not sines."
        }
      ]
    },
    {
      "id": "magnet-in-field.p-ar-nonuniform",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A magnetic dipole in a non-uniform field can feel a net force.\n**Reason (R):** The torque on a magnetic dipole is always zero in a non-uniform field.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: there's generally a torque too."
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
    {
      "id": "magnet-in-field.p-from-torque-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A magnet feels a largest torque of 0.1 N m in a uniform field. Find its potential energy when it is aligned with the field, and the work to turn it through 180° from there.",
      "modelAnswer": "The largest torque is mB = 0.1 N m, so the aligned energy is U = −mB = −0.1 J.\nThe work to turn it through 180° is 2mB = 0.2 J."
    },
    {
      "id": "magnet-in-field.p-energy-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A bar magnet of moment 2 A m² can turn freely in a uniform field of 0.05 T.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-energy-d-1",
          "question": "The torque on it at 30° to the field is",
          "options": [
            {
              "text": "0.087 N m",
              "feedback": "Use sin 30°."
            },
            {
              "text": "0.1 N m",
              "feedback": "That's the largest torque, at 90°."
            },
            {
              "text": "zero",
              "feedback": "Only at 0° and 180°."
            },
            {
              "text": "0.05 N m",
              "correct": true,
              "feedback": "mB sin 30° = 0.1 × 0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-energy-d-2",
          "question": "Its potential energies at 0°, 90° and 180° are",
          "options": [
            {
              "text": "0, 0.1 J, 0",
              "feedback": "Use −mB cos θ."
            },
            {
              "text": "+0.1 J, 0, −0.1 J",
              "feedback": "Aligned is lowest."
            },
            {
              "text": "−0.1 J, 0, +0.1 J",
              "correct": true,
              "feedback": "U = −mB cos θ."
            },
            {
              "text": "0, −0.1 J, 0",
              "feedback": "U = 0 at 90°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-energy-d-3",
          "question": "The work needed to turn it from 30° to 150° is about",
          "options": [
            {
              "text": "0.17 J",
              "correct": true,
              "feedback": "mB(cos 30° − cos 150°) = 0.1 × 1.732."
            },
            {
              "text": "0.1 J",
              "feedback": "Compute both cosines."
            },
            {
              "text": "zero",
              "feedback": "The energy rises."
            },
            {
              "text": "0.2 J",
              "feedback": "That's from 0° to 180°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnet-in-field.p-energy-d-4",
          "question": "Released from rest at 150°, the magnet will",
          "options": [
            {
              "text": "stay at 150°",
              "feedback": "There's a torque there."
            },
            {
              "text": "turn to 180° and stop",
              "feedback": "180° is unstable."
            },
            {
              "text": "move bodily towards one pole",
              "feedback": "A uniform field gives no net force."
            },
            {
              "text": "swing towards 0°, overshoot, and oscillate about the field direction",
              "correct": true,
              "feedback": "The torque points it back towards the field."
            }
          ]
        }
      ]
    },
    {
      "id": "magnet-in-field.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the expressions for the torque on and potential energy of a magnetic dipole in a uniform field. A magnet of moment 3 A m² is in a field of 0.05 T: find the largest torque, the work needed to turn it from 0° to 180°, and its energy at 60°.",
      "modelAnswer": "The forces on a magnetic dipole in a uniform field form a couple, giving a torque τ = m × B of size mB sin θ, which tends to align m with B.\nTurning it through dθ against this torque needs work mB sin θ dθ; integrating with U = 0 at 90° gives U = −mB cos θ = −m·B.\nThe largest torque, at 90°, is mB = 3 × 0.05 = 0.15 N m.\nThe work from 0° to 180° is U(180°) − U(0°) = 2mB = 0.3 J.\nAt 60°, U = −mB cos 60° = −0.075 J."
    },
  ],
  // practice-bank:end
};
