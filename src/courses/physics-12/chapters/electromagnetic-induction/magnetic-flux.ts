import type { Topic } from "../../schema";
import { ar } from "../shared";

export const magneticFlux: Topic = {
  id: "magnetic-flux",
  title: "Magnetic flux",
  summary: "Magnetic flux counts how much field passes through a surface. It's the quantity whose change induces an emf.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A square loop sits in a uniform magnetic field. You can tilt it."],
      question: {
        kind: "mcq",
        id: "magnetic-flux.tilt",
        question: "In which position do the most field lines pass through it?",
        options: [
          { text: "With its plane perpendicular to the field", correct: true, feedback: "Yes. Then the field passes straight through the whole area." },
          { text: "With its plane parallel to the field", feedback: "Then the lines skim past and none pass through." },
          { text: "At 45° to the field", feedback: "The most is when the plane faces the field squarely." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Magnetic flux",
      statement:
        "The magnetic flux through a plane area A in a uniform field B is BA cos θ, where θ is the angle between B and the normal to the area. Its SI unit is the **weber** (1 Wb = 1 T m²). For a non-uniform field, add up B·dA over the surface.",
      formula: "\\Phi_B = \\vec B \\cdot \\vec A = BA\\cos\\theta",
    },
    {
      type: "chat",
      messages: [
        "Flux is a scalar. It's largest, BA, when the field is along the normal (θ = 0°), zero when the field lies in the plane (θ = 90°), and negative if the field passes through the other way.",
        "For a coil of N turns, each turn has flux Φ through it, so the total **flux linkage** is NΦ.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "magnetic-flux.ways",
        question: "Which of these does NOT change the flux through a loop in a uniform field?",
        options: [
          { text: "Sliding the loop sideways while it stays wholly inside the field", correct: true, feedback: "Yes. B, A and θ all stay the same." },
          { text: "Rotating the loop", feedback: "That changes θ." },
          { text: "Squashing the loop to a smaller area", feedback: "That changes A." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student uses Φ = BA sin θ, with θ the angle between B and the plane of the loop."],
      question: {
        kind: "mcq",
        id: "magnetic-flux.angle",
        question: "Is that right?",
        options: [
          {
            text: "Yes: it's equivalent, since the angle to the plane is 90° minus the angle to the normal",
            correct: true,
            feedback: "Yes. Just be clear which angle you're using.",
          },
          { text: "No: it must be cos θ", feedback: "With θ measured from the plane, sin θ is right." },
          { text: "No: flux doesn't depend on angle", feedback: "It does." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A coil of 50 turns and area 0.02 m² is in a uniform field of 0.5 T whose direction makes 60° with the normal to the coil. Find the flux through each turn and the flux linkage.",
      steps: [
        "$\\Phi = BA\\cos 60° = 0.5 \\times 0.02 \\times 0.5$ $= 5 \\times 10^{-3}$ Wb.",
        "Flux linkage $= N\\Phi = 50 \\times 5 \\times 10^{-3}$ $= 0.25$ Wb.",
      ],
      answer: "5 × 10⁻³ Wb per turn; 0.25 Wb in all.",
    },
    {
      type: "explain-it",
      id: "magnetic-flux.explain",
      prompt: "Define magnetic flux and state its SI unit. In what ways can the flux through a coil be changed?",
      modelAnswer:
        "The magnetic flux through a plane surface of area A in a uniform field B is Φ = B·A = BA cos θ, where θ is the angle between B and the normal to the surface. For a non-uniform field, it is the sum of B·dA over the surface. Its SI unit is the weber, equal to one tesla square metre. The flux through a coil can be changed by changing the strength of the field (for example by moving a magnet or changing a current), by changing the area of the coil inside the field, or by changing the angle between the coil and the field (for example by rotating it).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "magnetic-flux.exam-unit",
          question: "State the SI unit of magnetic flux.",
          modelAnswer: "The weber (Wb), equal to 1 T m².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "magnetic-flux.exam-ar-parallel",
          question:
            "**Assertion (A):** The flux through a loop is zero when its plane is parallel to the magnetic field.\n**Reason (R):** The field is then perpendicular to the normal of the loop, so cos θ = 0.",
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
          id: "magnetic-flux.exam-flip",
          question: "A loop of area 0.1 m² is perpendicular to a field of 0.4 T. It is flipped over (turned through 180°). Find the change in flux.",
          modelAnswer: "Initially Φ = BA = 0.04 Wb; after flipping, the field passes through the other way, so Φ = −0.04 Wb.\nThe change in flux is −0.08 Wb, of size 0.08 Wb."  ,
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "magnetic-flux.exam-circle",
          question: "A circular loop of radius 10 cm lies in a uniform field of 0.2 T with its normal at 30° to the field. The flux through it is about:",
          options: [
            { text: "5.4 × 10⁻³ Wb", correct: true, feedback: "Yes. 0.2 × π × 0.01 × cos 30°." },
            { text: "3.1 × 10⁻³ Wb", feedback: "That uses sin 30°; θ is from the normal, so use cos." },
            { text: "6.3 × 10⁻³ Wb", feedback: "Include the cos 30° factor." },
            { text: "0.054 Wb", feedback: "Check the area: π × 0.1² = 0.0314 m²." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\Phi_B = BA\\cos\\theta", note: "θ from the normal; unit Wb = T m²." },
        { tex: "N\\Phi_B", note: "Flux linkage of N turns." },
      ],
      points: [
        "Maximum BA when the plane is perpendicular to B; zero when parallel.",
        "Change Φ by changing B, A or θ.",
        "Flux is a scalar; it can be negative.",
      ],
      mistakes: ["Check whether θ is measured from the normal or from the plane."],
      examTips: ["Flipping a loop through 180° changes Φ by 2BA."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnetic-flux.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of magnetic flux is the",
      "options": [
        {
          "text": "tesla",
          "feedback": "That's the unit of B."
        },
        {
          "text": "weber",
          "correct": true,
          "feedback": "1 Wb = 1 T m²."
        },
        {
          "text": "henry",
          "feedback": "That's inductance."
        },
        {
          "text": "gauss",
          "feedback": "That's a unit of B."
        }
      ]
    },
    {
      "id": "magnetic-flux.p-linkage-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A coil of 30 turns and area 0.05 m² is in a uniform field of 0.4 T at 60° to its normal. Find the flux through each turn and the flux linkage.",
      "modelAnswer": "The flux through each turn is Φ = BA cos 60° = 0.4 × 0.05 × 0.5 = 0.01 Wb.\nThe flux linkage is NΦ = 30 × 0.01 = 0.3 Wb."
    },
    {
      "id": "magnetic-flux.p-ar-sin",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The flux through a loop is greatest when the plane of the loop is perpendicular to the field.\n**Reason (R):** Flux equals BA sin θ, where θ is the angle between B and the normal to the loop.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: with θ from the normal, Φ = BA cos θ."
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
      "id": "magnetic-flux.p-flip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A loop of area A lies perpendicular to a uniform field B and is flipped over through 180°. The change in flux through it has magnitude",
      "options": [
        {
          "text": "BA",
          "feedback": "The flux reverses, so the change is 2BA."
        },
        {
          "text": "BA/2",
          "feedback": "It changes from +BA to −BA."
        },
        {
          "text": "2BA",
          "correct": true,
          "feedback": "From +BA to −BA."
        },
        {
          "text": "zero",
          "feedback": "The field now passes through the other way."
        }
      ]
    },
    {
      "id": "magnetic-flux.p-flip-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 100-turn coil of area 0.02 m² lies perpendicular to a field of 0.5 T. It is flipped over through 180° in 0.05 s. Find the average emf induced.",
      "modelAnswer": "The flux through each turn changes from +BA to −BA, a change of 2BA = 2 × 0.5 × 0.02 = 0.02 Wb.\nThe average emf is NΔΦ/Δt = 100 × 0.02/0.05 = 40 V."
    },
  ],
  // practice-bank:end
};
