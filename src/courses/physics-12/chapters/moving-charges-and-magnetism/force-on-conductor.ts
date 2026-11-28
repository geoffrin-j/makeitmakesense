import type { Topic } from "../../schema";
import { ar } from "../shared";

export const forceOnConductor: Topic = {
  id: "force-on-conductor",
  title: "Force on a current-carrying conductor",
  summary: "Add up the tiny force on every drifting electron and you get a force on the whole wire: the force that turns every electric motor.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A straight wire carrying a current is placed between the poles of a strong horseshoe magnet."],
      question: {
        kind: "mcq",
        id: "force-on-conductor.jump",
        question: "What happens when the current is switched on?",
        options: [
          { text: "The wire is pushed sideways, at right angles to both the current and the field", correct: true, feedback: "Yes. Each moving charge feels q(v × B), and the wire feels the total." },
          { text: "The wire is pulled towards the north pole", feedback: "The force is perpendicular to B, not along it." },
          { text: "Nothing: copper isn't magnetic", feedback: "The force is on the moving charges, not the copper itself." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Force on a straight conductor",
      steps: [
        "A rod of length l and cross-section A has n free electrons per unit volume, each drifting with velocity $\\vec v_d$.",
        "The force on each is $-e(\\vec v_d \\times \\vec B)$, and there are nAl of them: $\\vec F = -enAl(\\vec v_d \\times \\vec B)$.",
        "The current is $I = neAv_d$, flowing opposite to the electrons' drift. Let $\\vec l$ have length l, pointing along the current.",
        "Then $-enAl\\,\\vec v_d = I\\vec l$, so $\\vec F = I\\vec l \\times \\vec B$.",
      ],
      result: "\\vec F = I\\,\\vec l \\times \\vec B,\\quad F = IlB\\sin\\theta",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "force-on-conductor.along",
        question: "A wire carrying a current lies along the direction of a magnetic field. The force on it is:",
        options: [
          { text: "zero", correct: true, feedback: "Yes. l × B = 0 when they are parallel." },
          { text: "IlB", feedback: "That's when the wire is perpendicular to B." },
          { text: "IlB/2", feedback: "sin 0° = 0." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A horizontal wire of mass 50 g and length 0.5 m is to be held up, against gravity, by a horizontal magnetic field of 0.5 T at right angles to it."],
      question: {
        kind: "mcq",
        id: "force-on-conductor.levitate",
        question: "What current is needed? (g = 9.8 m s⁻²)",
        options: [
          { text: "About 2 A", correct: true, feedback: "Yes. BIl = mg: I = 0.05 × 9.8/(0.5 × 0.5) ≈ 1.96 A." },
          { text: "About 0.2 A", feedback: "Use mass in kg: 0.05 kg." },
          { text: "About 20 A", feedback: "I = mg/(Bl) = 0.49/0.25." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A wire 0.5 m long carries 3 A in a uniform field of 0.2 T. Find the force on it when it is (a) perpendicular to the field, (b) at 30° to it.",
      steps: [
        "(a) $F = IlB = 3 \\times 0.5 \\times 0.2$ $= 0.3$ N.",
        "(b) $F = IlB\\sin 30°$ $= 0.15$ N.",
      ],
      answer: "0.3 N; 0.15 N.",
    },
    {
      type: "explain-it",
      id: "force-on-conductor.explain",
      prompt: "Derive the expression for the force on a straight conductor carrying a current in a uniform magnetic field.",
      modelAnswer:
        "Consider a rod of length l and area of cross-section A with n free electrons per unit volume drifting with velocity v_d. Each electron feels a force −e(v_d × B), and the rod contains nAl electrons, so the total force is F = −enAl(v_d × B). The current is I = neAv_d, directed opposite to the drift of the electrons, so if l is a vector of length l along the current, −enAl v_d = Il. Hence F = I l × B, with magnitude IlB sin θ, where θ is the angle between the wire and the field.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "force-on-conductor.exam-max",
          question: "When is the force on a current-carrying wire in a magnetic field greatest?",
          modelAnswer: "When the wire is perpendicular to the field (θ = 90°): F = IlB.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "force-on-conductor.exam-ar-closed",
          question:
            "**Assertion (A):** The net magnetic force on a closed current loop in a uniform magnetic field is zero.\n**Reason (R):** The forces on opposite parts of the loop are equal and opposite, since their currents flow in opposite directions.",
          options: ar(0, [
            "Correct. Σ I dl = 0 round a closed loop.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "force-on-conductor.exam-mass",
          question: "A wire of linear mass density 0.04 kg m⁻¹ is held horizontally in a horizontal field of 0.8 T at right angles to it. What current must it carry to float? (g = 10 m s⁻²)",
          modelAnswer: "For balance, BIl = mg, so I = (m/l)g/B.\nI = 0.04 × 10/0.8 = 0.5 A.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "force-on-conductor.exam-bent",
          question: "A wire bent into a semicircle of radius R carries current I in a uniform field B perpendicular to its plane. The net force on it equals that on:",
          options: [
            { text: "a straight wire of length 2R joining its ends", correct: true, feedback: "Yes. In a uniform field, only the end-to-end vector matters: F = 2IRB." },
            { text: "a straight wire of length πR", feedback: "The sideways parts cancel; it's the chord that counts." },
            { text: "nothing: the force is zero", feedback: "That's for a closed loop." },
            { text: "a wire of length R", feedback: "The ends are 2R apart." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\vec F = I\\,\\vec l \\times \\vec B", note: "Straight wire in a uniform field." },
        { tex: "F = IlB\\sin\\theta", note: "Maximum IlB at 90°." },
      ],
      points: [
        "Force is perpendicular to both the wire and B.",
        "Zero when the wire is along B.",
        "Closed loop in a uniform field: zero net force.",
        "Floating wire: BIl = mg.",
      ],
      mistakes: ["l points along the current, not the electron flow."],
      examTips: ["Curved wire in a uniform field: use the straight line joining its ends."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "force-on-conductor.p-angles-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A wire 20 cm long carrying 4 A is placed in a uniform field of 0.5 T. Find the force on it when it is (a) perpendicular to the field, (b) at 30° to it, (c) along it.",
      "modelAnswer": "(a) Perpendicular to the field, F = IlB = 4 × 0.2 × 0.5 = 0.4 N.\n(b) At 30°, F = IlB sin 30° = 0.4 × 0.5 = 0.2 N.\n(c) Along the field, sin 0° = 0, so there is no force."
    },
    {
      "id": "force-on-conductor.p-ar-loop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The net force on a closed current loop in a uniform field is greatest when its plane is parallel to the field.\n**Reason (R):** The torque on a current loop in a uniform field is always zero.",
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
          "feedback": "A is false: the net force is always zero in a uniform field."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. The net force is always zero, and the torque generally isn't."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "force-on-conductor.p-curved",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A wire of any shape joins points A and B, 0.5 m apart, and carries 2 A in its plane, which is perpendicular to a uniform field of 0.4 T. The net force on it is",
      "options": [
        {
          "text": "it depends on the shape",
          "feedback": "In a uniform field, it doesn't."
        },
        {
          "text": "zero",
          "feedback": "That's for a closed loop."
        },
        {
          "text": "0.4 N",
          "correct": true,
          "feedback": "Only the straight line AB matters: IlB = 2 × 0.5 × 0.4."
        },
        {
          "text": "0.8 N",
          "feedback": "Use l = 0.5 m."
        }
      ]
    },
  ],
  // practice-bank:end
};
