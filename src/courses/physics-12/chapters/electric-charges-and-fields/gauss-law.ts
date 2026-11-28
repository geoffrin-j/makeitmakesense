import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gaussLaw: Topic = {
  id: "gauss-law",
  title: "Gauss's law",
  summary: "Draw any closed surface you like round some charges. The total flux out of it depends only on the charge inside: nothing else.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A charge q sits at the centre of a sphere. You replace the sphere with a lumpy, potato-shaped closed surface around the same charge."],
      question: {
        kind: "mcq",
        id: "gauss-law.potato",
        question: "What happens to the total flux out of the surface?",
        options: [
          {
            text: "It stays exactly the same",
            correct: true,
            feedback: "Yes. Every field line leaving q crosses any closed surface around it exactly once (net). So the flux depends only on q.",
          },
          { text: "It increases because the surface is larger", feedback: "A bigger area is offset by a weaker field farther out. Count the lines: the same number." },
          { text: "It becomes zero", feedback: "The charge is still inside, so the flux is q/ε₀." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Flux from a point charge through a sphere",
      steps: [
        "Take a sphere of radius r centred on charge q. On its surface the field $E = \\frac{q}{4\\pi\\varepsilon_0 r^2}$ points radially outwards, along every area vector.",
        "So $\\vec E\\cdot\\Delta\\vec S = E\\,\\Delta S$ everywhere, and the total flux is $\\phi = E \\times 4\\pi r^2$.",
        "$\\phi = \\frac{q}{4\\pi\\varepsilon_0 r^2} \\times 4\\pi r^2 = \\frac{q}{\\varepsilon_0}$, independent of r.",
      ],
      result: "\\phi = \\frac{q}{\\varepsilon_0}",
    },
    {
      type: "name-it",
      term: "Gauss's law",
      statement:
        "The total electric flux through any closed surface (a **Gaussian surface**) equals $1/\\varepsilon_0$ times the total charge enclosed by the surface. Charges outside contribute no net flux. The E in the formula is the total field due to all charges, inside and outside.",
      formula: "\\oint \\vec E\\cdot d\\vec S = \\frac{q_{enclosed}}{\\varepsilon_0}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gauss-law.outside",
        question: "A charge sits just outside a closed surface. What net flux does it produce through the surface?",
        options: [
          { text: "Zero: its lines that enter also leave", correct: true, feedback: "Yes. Only enclosed charge gives net flux." },
          { text: "q/ε₀", feedback: "That's for a charge inside." },
          { text: "q/2ε₀", feedback: "Every line in is matched by one out: zero." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Points to note: (i) Gauss's law holds for **any** closed surface, of any shape or size. (ii) The surface can't pass through a discrete charge. (iii) It's most useful when symmetry lets us pick a surface on which E is constant and perpendicular (or parallel) to the surface. (iv) It follows from the inverse-square law: any deviation from 1/r² would break it.",
      ],
    },
    {
      type: "trap",
      messages: ["A charge q is placed at the centre of a cube."],
      question: {
        kind: "mcq",
        id: "gauss-law.cube",
        question: "What is the flux through one face?",
        options: [
          { text: "q/6ε₀", correct: true, feedback: "Yes. Total q/ε₀, shared equally by six symmetric faces." },
          { text: "q/ε₀", feedback: "That's the total through all six faces." },
          { text: "zero", feedback: "Lines cross every face." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The net flux out of a closed surface is 8.0 × 10³ N m² C⁻¹. Find the net charge enclosed. If the radius of the surface were doubled, what would the flux be?",
      steps: [
        "$q = \\varepsilon_0\\phi = 8.854 \\times 10^{-12} \\times 8.0 \\times 10^3$ $\\approx 7.1 \\times 10^{-8}$ C.",
        "Doubling the size doesn't change the enclosed charge, so the flux stays 8.0 × 10³ N m² C⁻¹.",
      ],
      answer: "About 71 nC; the flux is unchanged.",
    },
    {
      type: "explain-it",
      id: "gauss-law.explain",
      prompt: "State Gauss's law and explain why the flux through a closed surface does not depend on its shape or size.",
      modelAnswer:
        "Gauss's law states that the total electric flux through any closed surface is q_enclosed/ε₀, where q_enclosed is the net charge inside. The flux measures the number of field lines crossing the surface. All the field lines starting on the enclosed charge must cross the closed surface, whatever its shape or size, while lines from outside charges enter and leave, giving no net flux. Mathematically, for a sphere the field falls as 1/r² while the area grows as r², so the product, q/ε₀, is independent of r.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gauss-law.exam-state",
          question: "State Gauss's law in electrostatics.",
          modelAnswer: "The total electric flux through a closed surface is 1/ε₀ times the net charge enclosed: ∮E·dS = q/ε₀.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gauss-law.exam-ar-dipole",
          question:
            "**Assertion (A):** The net flux through a closed surface enclosing an electric dipole is zero.\n**Reason (R):** The net charge of a dipole is zero.",
          options: ar(0, [
            "Correct. q_enclosed = +q − q = 0.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gauss-law.exam-sphere",
          question: "Show, for a point charge at the centre of a sphere, that the flux through the sphere is q/ε₀.",
          modelAnswer: "On the sphere of radius r, E = q/(4πε₀r²) is radial, parallel to every area element, so φ = E × 4πr².\nφ = q/(4πε₀r²) × 4πr² = q/ε₀, independent of r.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gauss-law.exam-corner",
          question: "A charge q is placed at one corner of a cube. The flux through the cube is:",
          options: [
            { text: "q/8ε₀", correct: true, feedback: "Yes. Eight such cubes around the corner would enclose q; each gets 1/8." },
            { text: "q/ε₀", feedback: "The charge isn't enclosed by this one cube." },
            { text: "q/6ε₀", feedback: "That's for a charge at the centre, per face." },
            { text: "zero", feedback: "Some lines do pass through this cube." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gaussian surface", meaning: "Any closed surface chosen to apply Gauss's law." },
        { term: "Gauss's law", meaning: "Total flux through a closed surface = (net charge enclosed)/ε₀." },
      ],
      formulas: [{ tex: "\\oint \\vec E\\cdot d\\vec S = \\frac{q_{enc}}{\\varepsilon_0}", note: "Any closed surface." }],
      points: [
        "Charges outside give zero net flux; E in the integral includes all charges.",
        "Shape and size of the surface don't matter.",
        "Choose surfaces using symmetry; don't pass them through point charges.",
        "Charge at a cube's centre: q/6ε₀ per face; at a corner: q/8ε₀ through the cube.",
      ],
      mistakes: ["Don't say E on the surface is due only to enclosed charges."],
      examTips: ["State the Gaussian surface and why E is constant on it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gauss-law.p-ar-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The flux through a closed surface depends on the shape of the surface.\n**Reason (R):** The flux through a closed surface depends on the charges outside it.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: the flux depends only on enclosed charge."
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
          "feedback": "Correct. Both are false: only the enclosed charge matters, not the shape or outside charges."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "gauss-law.p-state",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Gauss's law. A closed surface encloses charges +3 μC, −5 μC and +4 μC. Find the net flux through it.",
      "modelAnswer": "Gauss's law states that the total electric flux through a closed surface equals the net charge enclosed divided by ε₀.\nThe net enclosed charge is +3 − 5 + 4 = +2 μC.\nSo the flux is 2 × 10⁻⁶/8.854 × 10⁻¹² ≈ 2.26 × 10⁵ N m² C⁻¹."
    },
    {
      "id": "gauss-law.p-cube-face",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A charge of 2 μC is at the centre of a cube of side 10 cm. Find the flux through (a) the whole cube, (b) one face. Would it change if the cube's side were doubled?",
      "modelAnswer": "(a) By Gauss's law, φ = q/ε₀ = 2 × 10⁻⁶/8.854 × 10⁻¹² ≈ 2.26 × 10⁵ N m² C⁻¹.\n(b) By symmetry, each of the six faces gets one sixth: about 3.8 × 10⁴ N m² C⁻¹.\nDoubling the side doesn't change the enclosed charge, so neither flux changes."
    },
    {
      "id": "gauss-law.p-case-cube",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A cube of side 20 cm surrounds a region in which there are charges of +5 nC and −3 nC. A further charge of +10 nC lies just outside the cube. (ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²)",
      "parts": [
        {
          "kind": "mcq",
          "id": "gauss-law.p-case-cube-1",
          "question": "The net charge enclosed is",
          "options": [
            {
              "text": "−3 nC",
              "feedback": "Add both inside charges."
            },
            {
              "text": "+12 nC",
              "feedback": "The +10 nC is outside."
            },
            {
              "text": "+2 nC",
              "correct": true,
              "feedback": "+5 − 3."
            },
            {
              "text": "+18 nC",
              "feedback": "Only inside charges count."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-law.p-case-cube-2",
          "question": "The net flux through the cube is about",
          "options": [
            {
              "text": "zero",
              "feedback": "The enclosed charge isn't zero."
            },
            {
              "text": "1356 N m² C⁻¹",
              "feedback": "That includes the outside charge."
            },
            {
              "text": "2.26 × 10⁵ N m² C⁻¹",
              "feedback": "Check: 2 nC, not 2 μC."
            },
            {
              "text": "226 N m² C⁻¹",
              "correct": true,
              "feedback": "2 × 10⁻⁹/8.854 × 10⁻¹²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-law.p-case-cube-3",
          "question": "The +10 nC charge outside",
          "options": [
            {
              "text": "makes the flux negative",
              "feedback": "Its net flux is zero."
            },
            {
              "text": "adds to the flux",
              "feedback": "Outside charges give zero net flux."
            },
            {
              "text": "affects the field on the surface but not the net flux",
              "correct": true,
              "feedback": "Its lines enter and leave."
            },
            {
              "text": "has no effect on the field",
              "feedback": "It changes E at the surface."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-law.p-case-cube-4",
          "question": "If the cube were replaced by a sphere enclosing the same charges, the flux would",
          "options": [
            {
              "text": "decrease",
              "feedback": "Same enclosed charge."
            },
            {
              "text": "become zero",
              "feedback": "Same enclosed charge."
            },
            {
              "text": "stay the same",
              "correct": true,
              "feedback": "Shape doesn't matter."
            },
            {
              "text": "increase",
              "feedback": "Only enclosed charge matters."
            }
          ]
        }
      ]
    },
    {
      "id": "gauss-law.p-gauss-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Gauss's law and prove it for a point charge enclosed by a sphere. Explain why the shape of the surface and charges outside it do not affect the total flux.",
      "modelAnswer": "Gauss's law states that the total flux through a closed surface equals the enclosed charge divided by ε₀: ∮E·dS = q/ε₀.\nFor a charge q at the centre of a sphere of radius r, E = q/(4πε₀r²) is radial and parallel to every area element.\nSo the flux is E × 4πr² = q/ε₀, independent of r.\nFor any other closed surface round q, the same field lines cross it, so the flux is the same: the shape doesn't matter.\nA charge outside sends lines that enter and then leave the surface, giving zero net flux."
    },
    {
      "id": "gauss-law.p-corner",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A charge q is placed at a corner of a cube. The flux through the cube is",
      "options": [
        {
          "text": "q/ε₀",
          "feedback": "The charge isn't enclosed."
        },
        {
          "text": "zero",
          "feedback": "Some lines pass through."
        },
        {
          "text": "q/8ε₀",
          "correct": true,
          "feedback": "Eight cubes would surround the corner."
        },
        {
          "text": "q/6ε₀",
          "feedback": "That's centre, per face."
        }
      ]
    },
  ],
  // practice-bank:end
};
