import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lorentzForce: Topic = {
  id: "lorentz-force",
  title: "Magnetic field and the Lorentz force",
  summary: "A magnetic field pushes only on moving charges, and always sideways. That one fact explains motors, auroras and particle accelerators.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["In 1820, Oersted noticed that a compass needle swung when a current was switched on in a nearby wire."],
      question: {
        kind: "mcq",
        id: "lorentz-force.oersted",
        question: "What did this show?",
        options: [
          { text: "Moving charges (currents) produce magnetic fields", correct: true, feedback: "Yes. Electricity and magnetism are linked." },
          { text: "Compasses are attracted to copper", feedback: "Copper isn't magnetic; the current made the field." },
          { text: "Static charges produce magnetic fields", feedback: "Only moving charges, here the current, do." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Static charges produce electric fields. Moving charges, currents, also produce **magnetic fields**, B. And a magnetic field exerts a force on a moving charge.",
        "Experiments show the magnetic force on a charge q moving with velocity v is proportional to q, to v and to B, and depends on the angle between v and B. It acts at right angles to both.",
      ],
    },
    {
      type: "name-it",
      term: "Lorentz force",
      statement:
        "The total force on a charge q moving with velocity v in an electric field E and a magnetic field B is the **Lorentz force**. The magnetic part, q(v × B), has magnitude qvB sin θ and is perpendicular to both v and B.",
      formula: "\\vec F = q\\left[\\vec E + \\vec v \\times \\vec B\\right]",
    },
    {
      type: "chat",
      messages: [
        "Three things follow from v × B. A charge at rest feels no magnetic force. A charge moving **along** B (θ = 0° or 180°) feels none either.",
        "And because the force is always perpendicular to v, it does **no work**: it can change the direction of motion but never the speed or kinetic energy.",
        "The SI unit of B is the **tesla**: a charge of 1 C moving at 1 m s⁻¹ at right angles to a 1 T field feels 1 N. The Earth's field is about 3.6 × 10⁻⁵ T; a lab electromagnet, about 1 T. The **gauss** (10⁻⁴ T) is also used.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lorentz-force.parallel",
        question: "An electron moves parallel to a uniform magnetic field. The magnetic force on it is:",
        options: [
          { text: "zero", correct: true, feedback: "Yes. sin 0° = 0." },
          { text: "evB, along its motion", feedback: "The force is perpendicular to v and zero when v ∥ B." },
          { text: "evB, at right angles to its motion", feedback: "That's when v ⊥ B." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: “A magnetic field can speed up a charged particle, as long as the field is strong enough.”"],
      question: {
        kind: "mcq",
        id: "lorentz-force.work",
        question: "Is this right?",
        options: [
          {
            text: "No: the magnetic force is always perpendicular to the velocity, so it does no work and can't change the speed",
            correct: true,
            feedback: "Yes. Only an electric field can change a charge's kinetic energy.",
          },
          { text: "Yes, a strong field speeds it up", feedback: "Strength changes the force, not its direction relative to v." },
          { text: "Yes, if the particle moves along the field", feedback: "Then the force is zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A proton moves at 2 × 10⁶ m s⁻¹ at right angles to a uniform field of 0.5 T. Find the magnetic force on it. What would it be at 30° to the field?",
      steps: [
        "$F = qvB = 1.6 \\times 10^{-19} \\times 2 \\times 10^6 \\times 0.5$ $= 1.6 \\times 10^{-13}$ N.",
        "At 30°: $F = qvB\\sin 30°$ $= 0.8 \\times 10^{-13}$ N.",
      ],
      answer: "1.6 × 10⁻¹³ N; 8 × 10⁻¹⁴ N at 30°.",
    },
    {
      type: "explain-it",
      id: "lorentz-force.explain",
      prompt: "Write the expression for the Lorentz force and state three features of the magnetic part of it.",
      modelAnswer:
        "The Lorentz force on a charge q moving with velocity v in fields E and B is F = q[E + v × B]. The magnetic force q(v × B) depends on q, v and B, and its magnitude is qvB sin θ. It is zero for a charge at rest and for a charge moving parallel or antiparallel to B. It is always perpendicular to both v and B, so it does no work on the charge and cannot change its speed or kinetic energy, only its direction. For a negative charge the force is opposite to that on a positive charge.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lorentz-force.exam-tesla",
          question: "Define one tesla.",
          modelAnswer: "The field in which a charge of 1 C moving at 1 m s⁻¹ perpendicular to it feels a force of 1 N.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lorentz-force.exam-ar-ke",
          question:
            "**Assertion (A):** The kinetic energy of a charged particle moving in a magnetic field stays constant.\n**Reason (R):** The magnetic force on a charged particle is always perpendicular to its velocity.",
          options: ar(0, [
            "Correct. A force perpendicular to v does no work.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "lorentz-force.exam-num",
          question: "An alpha particle (charge 3.2 × 10⁻¹⁹ C) moves at 1.5 × 10⁶ m s⁻¹ perpendicular to a field of 0.2 T. Find the force on it.",
          modelAnswer: "F = qvB = 3.2 × 10⁻¹⁹ × 1.5 × 10⁶ × 0.2.\nF = 9.6 × 10⁻¹⁴ N, perpendicular to both v and B.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lorentz-force.exam-direction",
          question: "A proton moves along +x in a magnetic field along +y. The force on it is along:",
          options: [
            { text: "+z", correct: true, feedback: "Yes. x̂ × ŷ = ẑ, and q is positive." },
            { text: "−z", feedback: "That's for an electron." },
            { text: "+y", feedback: "The force is perpendicular to B." },
            { text: "−x", feedback: "The force is perpendicular to v." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Lorentz force", meaning: "F = q[E + v × B], the total electric and magnetic force on a moving charge." },
        { term: "Tesla", meaning: "1 T = 1 N s C⁻¹ m⁻¹; 1 gauss = 10⁻⁴ T." },
      ],
      formulas: [{ tex: "F = qvB\\sin\\theta", note: "Magnetic force; perpendicular to v and B." }],
      points: [
        "Zero for a charge at rest or moving along B.",
        "Does no work: speed and kinetic energy stay constant.",
        "Negative charges feel the opposite force.",
      ],
      mistakes: ["Don't say a magnetic field can speed a charge up."],
      examTips: ["Use x̂ × ŷ = ẑ (cyclic order) for directions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lorentz-force.p-rest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The magnetic force on a charge at rest in a magnetic field is",
      "options": [
        {
          "text": "qB",
          "feedback": "The force needs the charge to move."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "F = qvB sin θ and v = 0."
        },
        {
          "text": "along the field",
          "feedback": "It's zero."
        },
        {
          "text": "maximum",
          "feedback": "No motion, no magnetic force."
        }
      ]
    },
    {
      "id": "lorentz-force.p-ar-along",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A charged particle moving along a magnetic field line feels no magnetic force.\n**Reason (R):** The SI unit of magnetic field is the tesla.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the unit doesn't explain A (sin 0° = 0 does)."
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
      "id": "lorentz-force.p-electron-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An electron moves at 3 × 10⁶ m s⁻¹ perpendicular to a field of 0.1 T. Find the force on it. How would the force on a proton at the same velocity differ?",
      "modelAnswer": "F = qvB = 1.6 × 10⁻¹⁹ × 3 × 10⁶ × 0.1 = 4.8 × 10⁻¹⁴ N.\nA proton feels a force of the same size but in the opposite direction, since its charge is opposite."
    },
    {
      "id": "lorentz-force.p-accelerated-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A proton is accelerated from rest through 1000 V and then enters a field of 0.1 T at right angles. Find the radius of its path. (m = 1.67 × 10⁻²⁷ kg)",
      "modelAnswer": "Its speed is v = √(2qV/m) = √(2 × 1.6 × 10⁻¹⁹ × 1000/1.67 × 10⁻²⁷) ≈ 4.4 × 10⁵ m s⁻¹.\nThe radius is r = mv/qB = 1.67 × 10⁻²⁷ × 4.4 × 10⁵/(1.6 × 10⁻¹⁹ × 0.1) ≈ 4.6 cm."
    },
  ],
  // practice-bank:end
};
