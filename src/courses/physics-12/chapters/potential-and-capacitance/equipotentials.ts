import type { Topic } from "../../schema";
import { ar } from "../shared";

export const equipotentials: Topic = {
  id: "equipotentials",
  title: "Equipotential surfaces and the field–potential link",
  summary: "Contour lines on a map join points of equal height; the slope is steepest where they crowd together. Equipotentials do the same for voltage.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["On a hiking map, contour lines join points of equal height. Where they're bunched close together, the hill is steep."],
      question: {
        kind: "mcq",
        id: "equipotentials.contours",
        question: "If you draw lines of equal potential round charges, where is the electric field strongest?",
        options: [
          {
            text: "Where the equipotentials are closest together",
            correct: true,
            feedback: "Yes. The field is the 'steepness' of the potential: E = −dV/dr.",
          },
          { text: "Where they're farthest apart", feedback: "Widely spaced lines mean V changes slowly: a weak field." },
          { text: "On the equipotentials themselves", feedback: "It's about how close they are to each other." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Equipotential surface",
      statement:
        "A surface on which the potential has the same value at every point. **No work** is done in moving a charge along it. The electric field is always **perpendicular** to equipotential surfaces, pointing from higher to lower potential.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "equipotentials.uniform",
        question: "In a uniform field along x, the equipotential surfaces are:",
        options: [
          { text: "planes perpendicular to the x-axis, equally spaced for equal steps of V", correct: true, feedback: "Yes." },
          { text: "concentric spheres", feedback: "That's a point charge." },
          { text: "planes parallel to the x-axis", feedback: "They must be perpendicular to E." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Relation between field and potential",
      steps: [
        "Take two close equipotential surfaces: A at potential V and B at potential V + δV (δV > 0), a small perpendicular distance δl apart. The field $\\vec E$ is perpendicular to them and points from B towards A, towards lower potential.",
        "Move a unit positive charge from A to B along the normal, against the field. The external agent does work $|\\vec E|\\,\\delta l$.",
        "This work equals the potential difference: $V_B - V_A = \\delta V$. So $|\\vec E|\\,\\delta l = \\delta V$.",
        "Hence $|\\vec E| = \\frac{\\delta V}{\\delta l}$, and since $\\vec E$ points the way the potential decreases, $E = -\\frac{dV}{dl}$ (l measured along the direction of increasing potential).",
      ],
      result: "E = -\\frac{dV}{dl}",
    },
    {
      type: "chat",
      messages: [
        "The field points along the direction in which the potential **falls** most steeply, and its magnitude is the rate of that fall per metre.",
      ],
    },
    {
      type: "name-it",
      term: "E = −dV/dl",
      statement:
        "The magnitude of the field equals the change in potential per unit displacement normal to the equipotential surface; it points in the direction of steepest **decrease** of potential. In a uniform field, $E = V/d$ for a potential difference V across a distance d.",
      formula: "E = -\\frac{dV}{dl}, \\qquad |E| = \\frac{|\\delta V|}{\\delta l}",
    },
    {
      type: "trap",
      messages: ["Two different equipotential surfaces of a field are drawn crossing each other."],
      question: {
        kind: "mcq",
        id: "equipotentials.cross",
        question: "Is that possible?",
        options: [
          {
            text: "No: at the crossing point the potential would have two values, and the field two directions",
            correct: true,
            feedback: "Yes. Equipotentials of different values never intersect.",
          },
          { text: "Yes, near a dipole", feedback: "Never: each point has a single potential." },
          { text: "Yes, if the field is zero there", feedback: "A point can't have two potentials." },
        ],
      },
    },
    {
      type: "visual",
      visual: "equipotentials",
      caption: "Switch between the sources. How are the equipotentials spaced, and which way does the field cross them?",
    },
    {
      type: "worked",
      problem: "Two parallel plates 5 mm apart are at potentials of 0 V and 300 V. Find the field between them, and the potential at a point 2 mm from the 0 V plate.",
      steps: [
        "$E = \\frac{V}{d} = \\frac{300}{5 \\times 10^{-3}}$ $= 6 \\times 10^4$ V m⁻¹, from the 300 V plate towards the 0 V plate.",
        "Potential rises steadily from 0: $V = E \\times 2 \\times 10^{-3} = 6 \\times 10^4 \\times 2 \\times 10^{-3}$ $= 120$ V.",
      ],
      answer: "E = 6 × 10⁴ V m⁻¹; V = 120 V.",
    },
    {
      type: "explain-it",
      id: "equipotentials.explain",
      prompt: "Explain why the electric field is always perpendicular to an equipotential surface.",
      modelAnswer:
        "All points on an equipotential surface are at the same potential, so no work is done in moving a charge between any two of them. Work done by the field over a small displacement along the surface is qE·dl = qE dl cos θ. For this to be zero for every displacement along the surface, cos θ must be zero, so the field must be at 90° to the surface. If it had a component along the surface, moving a charge along it would involve work, contradicting the constant potential.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "equipotentials.exam-work",
          question: "How much work is done in moving a charge of 5 μC along an equipotential surface?",
          modelAnswer: "Zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "equipotentials.exam-ar-closer",
          question:
            "**Assertion (A):** Equipotential surfaces are closer together where the electric field is stronger.\n**Reason (R):** The magnitude of the field equals the potential gradient |dV/dl|.",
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
          id: "equipotentials.exam-draw",
          question: "Describe the equipotential surfaces for (a) a uniform field along z, (b) an isolated point charge.",
          modelAnswer: "(a) Planes perpendicular to the z-axis (parallel to the xy-plane), equally spaced for equal potential steps.\n(b) Concentric spheres centred on the charge, getting farther apart for equal steps of potential as r increases.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "equipotentials.exam-gradient",
          question: "The potential in a region is V = (100 − 20x) volts, with x in metres. The field is:",
          options: [
            { text: "20 V m⁻¹ along +x", correct: true, feedback: "Yes. E = −dV/dx = +20, along +x (V decreases along +x)." },
            { text: "20 V m⁻¹ along −x", feedback: "E points towards decreasing V: +x." },
            { text: "100 V m⁻¹", feedback: "Differentiate V." },
            { text: "zero", feedback: "V changes with x." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Equipotential surface", meaning: "A surface on which every point has the same potential." }],
      formulas: [
        { tex: "E = -\\frac{dV}{dl}", note: "Field = negative potential gradient." },
        { tex: "E = \\frac{V}{d}", note: "Uniform field." },
      ],
      points: [
        "No work moving a charge along an equipotential.",
        "E ⊥ equipotentials, pointing to lower potential.",
        "Closer equipotentials ⇒ stronger field. Different equipotentials never cross.",
        "Point charge: spheres; uniform field: parallel planes.",
      ],
      mistakes: ["Don't drop the minus sign in E = −dV/dl."],
      examTips: ["Draw equipotentials as dashed lines perpendicular to field lines."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "equipotentials.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The work done in moving a charge between two points on the same equipotential surface is",
      "options": [
        {
          "text": "zero",
          "correct": true,
          "feedback": "W = qΔV and ΔV = 0."
        },
        {
          "text": "dependent on the path taken",
          "feedback": "Electrostatic work never depends on the path."
        },
        {
          "text": "positive",
          "feedback": "There's no potential difference."
        },
        {
          "text": "negative",
          "feedback": "There's no potential difference."
        }
      ]
    },
    {
      "id": "equipotentials.p-ar-perp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Electric field lines are perpendicular to equipotential surfaces.\n**Reason (R):** No work is done moving a charge along an equipotential surface, so the field has no component along it.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Any component along the surface would do work."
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
      "id": "equipotentials.p-surfaces-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An equipotential surface is one on which the potential is the same everywhere. Around an isolated point charge, these surfaces are concentric spheres. In a uniform field, they are parallel planes perpendicular to the field lines. The figure shows a uniform field with three equipotentials.",
      "parts": [
        {
          "kind": "mcq",
          "id": "equipotentials.p-surfaces-e-1",
          "question": "The equipotential surfaces of a uniform field pointing along +x are",
          "options": [
            {
              "text": "spheres",
              "feedback": "That's a point charge."
            },
            {
              "text": "planes perpendicular to the x-axis",
              "correct": true,
              "feedback": "They are perpendicular to the field."
            },
            {
              "text": "cylinders",
              "feedback": "That's a line charge."
            },
            {
              "text": "planes containing the x-axis",
              "feedback": "These would be parallel to the field."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipotentials.p-surfaces-e-2",
          "question": "In a uniform field of 500 V m⁻¹, equipotentials 10 V apart are separated by",
          "options": [
            {
              "text": "50 m",
              "feedback": "Divide ΔV by E."
            },
            {
              "text": "5 cm",
              "feedback": "10/500 = 0.02 m."
            },
            {
              "text": "2 cm",
              "correct": true,
              "feedback": "d = ΔV/E = 10/500 m."
            },
            {
              "text": "0.5 cm",
              "feedback": "10/500 = 0.02 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipotentials.p-surfaces-e-3",
          "question": "The field always points",
          "options": [
            {
              "text": "in no fixed direction",
              "feedback": "It points down the potential."
            },
            {
              "text": "towards decreasing potential",
              "correct": true,
              "feedback": "E = −dV/dr."
            },
            {
              "text": "towards increasing potential",
              "feedback": "The minus sign says decreasing."
            },
            {
              "text": "along an equipotential surface",
              "feedback": "It's perpendicular to them."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equipotentials.p-surfaces-e-4",
          "question": "Two equipotential surfaces cannot intersect because",
          "options": [
            {
              "text": "charges would move along them",
              "feedback": "No work is done along them."
            },
            {
              "text": "the field is zero there",
              "feedback": "The reason is single-valued potential."
            },
            {
              "text": "a point would then have two different potentials",
              "correct": true,
              "feedback": "Each point has one potential."
            },
            {
              "text": "field lines are closed curves",
              "feedback": "Electrostatic lines aren't closed."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A uniform field: parallel field lines (arrows) pointing to the right, crossed at right angles by three dashed equipotential planes labelled V₁, V₂ and V₃ from left to right.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 190,
            "items": [
              {
                "line": [
                  20,
                  30,
                  260,
                  30
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  20,
                  70,
                  260,
                  70
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  20,
                  110,
                  260,
                  110
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  20,
                  150,
                  260,
                  150
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  70,
                  12,
                  70,
                  168
                ],
                "dashed": true,
                "accent": true
              },
              {
                "line": [
                  140,
                  12,
                  140,
                  168
                ],
                "dashed": true,
                "accent": true
              },
              {
                "line": [
                  210,
                  12,
                  210,
                  168
                ],
                "dashed": true,
                "accent": true
              },
              {
                "text": "V₁",
                "at": [
                  70,
                  182
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V₂",
                "at": [
                  140,
                  182
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V₃",
                "at": [
                  210,
                  182
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "E",
                "at": [
                  266,
                  34
                ],
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "equipotentials.p-cross-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why can two equipotential surfaces never intersect? Why must the field be perpendicular to an equipotential surface?",
      "modelAnswer": "If two equipotentials crossed, a point on both would have two different potentials, which is impossible.\nNo work is done moving a charge along an equipotential, so the field can have no component along it and must be perpendicular."
    },
    {
      "id": "equipotentials.p-spheres-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Show that the work done in moving a charge in an electrostatic field doesn't depend on the path. Hence show that the equipotentials of a point charge are spheres, and explain why equipotentials for equal steps in V get further apart as r increases.",
      "modelAnswer": "The force kQq/r² on a test charge is radial, so only the radial part of any displacement does work: dW = F dr.\nThe work between two points is therefore ∫kQq/r² dr, which depends only on the starting and ending distances, not on the path.\nThis allows a potential V = kQ/r, which depends only on r, so every point at the same distance has the same potential: the equipotentials are concentric spheres.\nFor equal steps ΔV, the spacing is Δr ≈ ΔV/E, and the field E = kQ/r² falls with r.\nSo the spacing between equipotentials grows with distance from the charge, as the field becomes weaker."
    },
  ],
  // practice-bank:end
};
