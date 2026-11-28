import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricFlux: Topic = {
  id: "electric-flux",
  title: "Electric flux",
  summary: "Hold a ring in a stream of rain: tilt it, and less water passes through. Electric flux counts field 'passing through' a surface the same way.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You hold a hoop in steady vertical rain. First it's horizontal, then you tilt it until it's vertical."],
      question: {
        kind: "mcq",
        id: "electric-flux.hoop",
        question: "How does the amount of rain passing through change?",
        options: [
          {
            text: "It's greatest when horizontal and zero when vertical",
            correct: true,
            feedback: "Yes. What counts is the component of the flow along the hoop's normal: flow × area × cos θ.",
          },
          { text: "It stays the same: the hoop's area is unchanged", feedback: "The orientation matters, not just the area." },
          { text: "It's greatest when vertical", feedback: "A vertical hoop is edge-on to vertical rain: nothing passes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Area vector",
      statement: "A small flat area ΔS is represented by a vector $\\Delta\\vec S$ of magnitude ΔS, along its **normal**. For a closed surface, the normal is taken pointing **outwards**.",
    },
    {
      type: "name-it",
      term: "Electric flux",
      statement:
        "The electric flux through a small area is the product of the area and the component of the field normal to it. For a larger surface, add over all the small areas. Flux is a **scalar**, with SI unit N C⁻¹ m² (= V m).",
      formula: "\\Delta\\phi = \\vec E\\cdot\\Delta\\vec S = E\\,\\Delta S\\cos\\theta, \\qquad \\phi = \\sum \\vec E\\cdot\\Delta\\vec S",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-flux.angle",
        question: "A uniform field E makes an angle of 60° with the normal to a flat area A. The flux is:",
        options: [
          { text: "EA/2", correct: true, feedback: "Yes. EA cos 60°." },
          { text: "EA√3/2", feedback: "That's sin 60°. Flux uses the angle with the normal: cos." },
          { text: "EA", feedback: "Only when E is along the normal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Flux is a measure of the number of field lines crossing the surface. Lines going **out** of a closed surface count as positive flux; lines coming **in** count as negative.",
      ],
    },
    {
      type: "trap",
      messages: ["A closed cube sits in a uniform electric field, with no charge inside."],
      question: {
        kind: "mcq",
        id: "electric-flux.cube",
        question: "What is the total flux through the cube?",
        options: [
          { text: "Zero: every line that enters leaves again", correct: true, feedback: "Yes. Inward flux on one face is cancelled by outward flux on the opposite face." },
          { text: "E times the area of one face", feedback: "That's through one face, but the opposite face gives an equal negative flux." },
          { text: "6 times EA", feedback: "In and out cancel." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A uniform field $\\vec E = 300\\,\\hat i$ N C⁻¹ crosses a flat square of side 10 cm. Find the flux when the square's normal (a) is along x, (b) makes 60° with x, (c) is along y.",
      steps: [
        "Area $A = 0.01$ m². (a) $\\phi = EA = 300 \\times 0.01$ $= 3$ N m² C⁻¹.",
        "(b) $\\phi = EA\\cos 60° = 3 \\times 0.5$ $= 1.5$ N m² C⁻¹.",
        "(c) $\\phi = EA\\cos 90° = 0$.",
      ],
      answer: "3, 1.5 and 0 N m² C⁻¹.",
    },
    {
      type: "explain-it",
      id: "electric-flux.explain",
      prompt: "Define electric flux and explain why it can be positive, negative or zero.",
      modelAnswer:
        "Electric flux through a surface is the sum over the surface of E·ΔS = E ΔS cos θ, where θ is the angle between the field and the normal to each small area; it measures the number of field lines crossing the surface. For a closed surface the normal points outwards, so field lines leaving the surface give positive flux and lines entering give negative flux. If the field is parallel to the surface (θ = 90°) the flux is zero, and for a closed surface with no charge inside, the inward and outward flux cancel, giving zero.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-flux.exam-unit",
          question: "Is electric flux a scalar or a vector? Give its SI unit.",
          modelAnswer: "A scalar; N m² C⁻¹ (or V m).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-flux.exam-ar-parallel",
          question:
            "**Assertion (A):** The flux through a surface is zero if the field is parallel to the surface.\n**Reason (R):** Flux is the product of the area and the field component normal to it.",
          options: ar(0, [
            "Correct. The normal component is zero.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-flux.exam-disc",
          question: "A circular disc of radius 0.1 m is placed in a uniform field of 2 × 10³ N C⁻¹ with its plane at 30° to the field. Find the flux.",
          modelAnswer: "The normal makes 60° with the field, so φ = EA cos 60°.\nφ = 2 × 10³ × π(0.1)² × 0.5 ≈ 31.4 N m² C⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-flux.exam-hemisphere",
          question: "A hemisphere of radius R has its flat face perpendicular to a uniform field E. The flux through its curved surface is:",
          options: [
            { text: "πR²E", correct: true, feedback: "Yes. Every line through the flat face also passes the curved surface: same as the flat disc." },
            { text: "2πR²E", feedback: "Count the lines: they all pass through the circular cross-section πR²." },
            { text: "4πR²E", feedback: "That's a full sphere's area times E." },
            { text: "zero", feedback: "Lines do cross the curved surface." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electric flux", meaning: "The sum over a surface of E·ΔS = E ΔS cos θ; a measure of the field lines crossing it. Scalar, unit N m² C⁻¹." }],
      formulas: [{ tex: "\\phi = \\vec E\\cdot\\vec S = ES\\cos\\theta", note: "Uniform field, flat surface." }],
      points: [
        "Area vector along the normal; outward for closed surfaces.",
        "Outgoing lines: positive flux; incoming: negative.",
        "Closed surface with no charge inside in a uniform field: zero net flux.",
      ],
      mistakes: ["Don't use the angle with the surface: use the angle with the normal."],
      examTips: ["State which angle you use."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-flux.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define electric flux. Write its SI unit.",
      "modelAnswer": "Electric flux through a surface is the sum of E·ΔS = E ΔS cos θ over the surface, a measure of the number of field lines crossing it.\nIts SI unit is N m² C⁻¹ (V m)."
    },
    {
      "id": "electric-flux.p-cube-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A charge q is at the centre of a cube. The flux through one face is",
      "options": [
        {
          "text": "6q/ε₀",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "q/ε₀",
          "feedback": "That's through all six faces."
        },
        {
          "text": "q/8ε₀",
          "feedback": "That's a charge at a corner."
        },
        {
          "text": "q/6ε₀",
          "correct": true,
          "feedback": "Total q/ε₀ split six ways."
        }
      ]
    },
    {
      "id": "electric-flux.p-angle",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A uniform field of 500 N C⁻¹ passes through a flat surface of area 0.02 m² whose normal makes 60° with the field. Find the flux.",
      "modelAnswer": "φ = EA cos θ = 500 × 0.02 × cos 60°.\nSo φ = 10 × 0.5 = 5 N m² C⁻¹."
    },
    {
      "id": "electric-flux.p-ar-zero-flux",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** If the net flux through a closed surface is zero, the field on the surface must be zero everywhere.\n**Reason (R):** The net charge inside a closed surface with zero net flux must be positive.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: equal inward and outward flux gives zero net flux with non-zero E."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: zero flux means zero net enclosed charge, and E can be non-zero on the surface."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electric-flux.p-case-flux",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A uniform field E = (3 × 10³ N C⁻¹) î passes through a closed cylinder of radius 5 cm and length 10 cm whose axis is along x. No charge is inside.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-flux.p-case-flux-1",
          "question": "The flux through the flat face where the field enters is",
          "options": [
            {
              "text": "+23.6 N m² C⁻¹",
              "feedback": "Entering: negative (outward normal opposite to E)."
            },
            {
              "text": "−300 N m² C⁻¹",
              "feedback": "Area = π(0.05)²."
            },
            {
              "text": "−23.6 N m² C⁻¹",
              "correct": true,
              "feedback": "−E × πr² = −3000 × 0.00785."
            },
            {
              "text": "zero",
              "feedback": "E is along this face's normal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-flux.p-case-flux-2",
          "question": "The flux through the curved surface is",
          "options": [
            {
              "text": "94 N m² C⁻¹",
              "feedback": "Zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "E is parallel to the curved surface."
            },
            {
              "text": "−23.6 N m² C⁻¹",
              "feedback": "No lines cross it."
            },
            {
              "text": "+23.6 N m² C⁻¹",
              "feedback": "E is parallel to it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-flux.p-case-flux-3",
          "question": "The total flux through the cylinder is",
          "options": [
            {
              "text": "zero",
              "correct": true,
              "feedback": "In = out; no charge enclosed."
            },
            {
              "text": "−23.6 N m² C⁻¹",
              "feedback": "Add the other face."
            },
            {
              "text": "+47 N m² C⁻¹",
              "feedback": "In and out cancel."
            },
            {
              "text": "3000 N m² C⁻¹",
              "feedback": "Zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-flux.p-case-flux-4",
          "question": "If a charge of +1 nC were placed inside, the total flux would become about",
          "options": [
            {
              "text": "1.13 × 10⁵ N m² C⁻¹",
              "feedback": "That's for 1 μC."
            },
            {
              "text": "23.6 N m² C⁻¹",
              "feedback": "Use q/ε₀."
            },
            {
              "text": "113 N m² C⁻¹",
              "correct": true,
              "feedback": "q/ε₀ = 10⁻⁹/8.854 × 10⁻¹²."
            },
            {
              "text": "zero",
              "feedback": "Enclosed charge gives flux."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
