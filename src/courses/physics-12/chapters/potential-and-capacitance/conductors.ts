import type { Topic } from "../../schema";
import { ar } from "../shared";

export const conductors: Topic = {
  id: "conductors",
  title: "Electrostatics of conductors",
  summary: "Charge put on a metal rushes to the outside surface and spreads until nothing inside moves. That simple fact explains shielding and lightning rods.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You give some charge to a hollow metal sphere, putting it on the inside wall through a small hole."],
      question: {
        kind: "mcq",
        id: "conductors.inside",
        question: "Where does the charge end up?",
        options: [
          {
            text: "On the outer surface",
            correct: true,
            feedback: "Yes. In equilibrium the field inside the metal is zero, and Gauss's law then forces all excess charge to the outer surface.",
          },
          { text: "Where you put it, on the inner wall", feedback: "Free charges in the metal move until the field inside the conductor is zero: they go outside." },
          { text: "Spread evenly through the metal", feedback: "Inside the bulk of the conductor there's no net charge." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electrostatic properties of conductors",
      statement:
        "In electrostatic equilibrium: (1) **E = 0 inside** the conductor (otherwise free electrons would move). (2) Just outside, **E is perpendicular** to the surface. (3) There is **no net charge inside**; any excess charge lies on the **surface**. (4) The **potential is constant** throughout the conductor and on its surface. (5) Just outside, $E = \\frac{\\sigma}{\\varepsilon_0}\\hat n$. (6) In a **cavity** with no charge inside, E = 0, whatever the charges outside.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conductors.surface-field",
        question: "Why must the field just outside a charged conductor be perpendicular to its surface?",
        options: [
          {
            text: "Any component along the surface would push surface charges along it, so it couldn't be in equilibrium",
            correct: true,
            feedback: "Yes. In equilibrium, the tangential component must be zero.",
          },
          { text: "Because the surface is curved", feedback: "It's because charges would move along the surface." },
          { text: "It isn't; it can be at any angle", feedback: "In equilibrium it's normal to the surface." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Point (6) is **electrostatic shielding**: a cavity inside a conductor is free of electric field from outside. Sensitive instruments are kept in metal boxes, and a car is a safe place in a thunderstorm.",
        "Charge density is greatest where the surface is most sharply curved, so the field is strongest near sharp points. That's how lightning conductors work: charge leaks off their sharp tips.",
      ],
    },
    {
      type: "trap",
      messages: ["A charge +q is placed inside a cavity of a neutral metal block."],
      question: {
        kind: "mcq",
        id: "conductors.cavity",
        question: "What charges appear on the block's surfaces?",
        options: [
          {
            text: "−q on the cavity wall and +q on the outer surface",
            correct: true,
            feedback: "Yes. A Gaussian surface inside the metal encloses zero net charge, so −q is induced on the cavity wall; the block stays neutral, so +q appears outside.",
          },
          { text: "Nothing: the metal shields it", feedback: "Shielding works for charges outside; a charge inside induces charges." },
          { text: "+q on the cavity wall", feedback: "The induced charge on the cavity wall is −q." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "conductors.explain",
      prompt: "Using Gauss's law, show that the excess charge on a conductor in electrostatic equilibrium resides on its surface.",
      modelAnswer:
        "In electrostatic equilibrium, the field inside the material of a conductor is zero, because otherwise the free electrons would move. Take a Gaussian surface lying entirely inside the conductor, just below its surface. The field is zero everywhere on it, so the flux through it is zero, and by Gauss's law the net charge enclosed is zero. Since this is true for any such surface, there can be no net charge inside the conductor: any excess charge must lie on its surface.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "conductors.exam-field",
          question: "What is the electric field inside a charged conductor in electrostatic equilibrium?",
          modelAnswer: "Zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "conductors.exam-ar-potential",
          question:
            "**Assertion (A):** The surface of a charged conductor is an equipotential surface.\n**Reason (R):** The electric field just outside a conductor is perpendicular to its surface.",
          options: ar(0, [
            "Correct. No tangential field means no work along the surface.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "conductors.exam-shielding",
          question: "What is electrostatic shielding? Give one practical use.",
          modelAnswer: "Electrostatic shielding is the fact that the field inside a cavity in a conductor (with no charge in the cavity) is zero, whatever the external charges and fields.\nIt is used to protect sensitive instruments by enclosing them in metal boxes (and makes a car safe in a thunderstorm).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "conductors.exam-sigma",
          question: "A conductor has σ = 1.77 × 10⁻⁶ C m⁻² at a point on its surface. The field just outside is about:",
          options: [
            { text: "2 × 10⁵ N C⁻¹", correct: true, feedback: "Yes. σ/ε₀ = 1.77 × 10⁻⁶/8.85 × 10⁻¹²." },
            { text: "1 × 10⁵ N C⁻¹", feedback: "That's σ/2ε₀, for an isolated sheet." },
            { text: "zero", feedback: "That's inside." },
            { text: "2 × 10⁻⁶ N C⁻¹", feedback: "Divide by ε₀." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Inside a conductor: E = 0, no net charge, V constant.",
        "Excess charge on the surface; E just outside = σ/ε₀, normal to the surface.",
        "Cavity with no charge: E = 0 (electrostatic shielding).",
        "Charge in a cavity induces equal and opposite charge on the cavity wall.",
        "σ is largest at sharp points.",
      ],
      mistakes: ["Don't say V = 0 inside a conductor: it's constant."],
      examTips: ["Use a Gaussian surface just inside the conductor to justify surface charge."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conductors.p-ar-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The electric field inside a charged conductor is greatest at its centre.\n**Reason (R):** In electrostatics, the charge on a conductor is spread uniformly through its volume.",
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
          "feedback": "A is false: the field inside is zero everywhere."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. The field inside is zero, and the charge resides on the surface."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "conductors.p-props-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three electrostatic properties of a conductor.",
      "modelAnswer": "The electric field inside a conductor is zero in electrostatics.\nAny net charge resides on the outer surface of the conductor, and the field just outside is perpendicular to the surface.\nThe potential is the same throughout the conductor and on its surface."
    },
    {
      "id": "conductors.p-box-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Delicate instruments are often kept inside closed metal boxes. When the box is placed in a strong external field, charges on the box rearrange themselves so that the field inside the box is zero. This is called electrostatic shielding.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conductors.p-box-e-1",
          "question": "The induced charges on the box reside",
          "options": [
            {
              "text": "only at the corners",
              "feedback": "They cover the outer surface (denser at sharp corners)."
            },
            {
              "text": "on the instrument inside",
              "feedback": "The instrument is shielded."
            },
            {
              "text": "on its outer surface",
              "correct": true,
              "feedback": "Charge on a conductor sits on the surface."
            },
            {
              "text": "uniformly through the metal",
              "feedback": "There's no charge inside a conductor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-box-e-2",
          "question": "Just outside the surface of the box, the field is",
          "options": [
            {
              "text": "parallel to the surface",
              "feedback": "That would move surface charges."
            },
            {
              "text": "at 45° to the surface",
              "feedback": "It's normal."
            },
            {
              "text": "zero",
              "feedback": "Only inside is it zero."
            },
            {
              "text": "perpendicular to the surface",
              "correct": true,
              "feedback": "Otherwise charges would move along it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-box-e-3",
          "question": "If the surface charge density at a point is σ, the field just outside is",
          "options": [
            {
              "text": "σ/2ε₀",
              "feedback": "That's a thin sheet with both sides open."
            },
            {
              "text": "σ/ε₀",
              "correct": true,
              "feedback": "From Gauss's law with a small pillbox."
            },
            {
              "text": "zero",
              "feedback": "That's inside."
            },
            {
              "text": "2σ/ε₀",
              "feedback": "It's σ/ε₀."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-box-e-4",
          "question": "During a lightning storm, the safest place among these is",
          "options": [
            {
              "text": "under a tall tree",
              "feedback": "Tall objects attract strikes."
            },
            {
              "text": "on a hilltop",
              "feedback": "High ground is risky."
            },
            {
              "text": "in an open field",
              "feedback": "You'd be the tallest object."
            },
            {
              "text": "inside a car with the windows closed",
              "correct": true,
              "feedback": "The metal body shields its inside."
            }
          ]
        }
      ]
    },
    {
      "id": "conductors.p-surface-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using the fact that the field inside a conductor is zero, explain why (a) a charge given to a conductor resides on its surface, (b) the field just outside is perpendicular to the surface.",
      "modelAnswer": "Take a Gaussian surface just inside the conductor: the field is zero on it, so the flux and the enclosed charge are zero.\nSo there can be no net charge inside, and any charge given to the conductor must reside on its surface.\nIf the field just outside had a component along the surface, it would move surface charges, so in equilibrium the field must be perpendicular to the surface."
    },
    {
      "id": "conductors.p-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A hollow metal sphere of radius 10 cm carries a charge of 2 nC. The potential at its centre is (k = 9 × 10⁹ N m² C⁻²)",
      "options": [
        {
          "text": "zero",
          "feedback": "The field is zero inside; the potential isn't."
        },
        {
          "text": "180 V",
          "correct": true,
          "feedback": "Inside, V equals the surface value kq/R."
        },
        {
          "text": "1800 V",
          "feedback": "kq/R = 18/0.1."
        },
        {
          "text": "infinite",
          "feedback": "No charge is at the centre."
        }
      ]
    },
    {
      "id": "conductors.p-ar-hollow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Every point inside a hollow charged conducting sphere is at the same potential.\n**Reason (R):** The electric field inside the cavity of a charged conductor is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Zero field means no change in potential."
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
      "id": "conductors.p-spheres-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two conducting spheres of radii r₁ and r₂ (r₁ > r₂) are connected by a thin wire. Show that the surface charge density is larger on the smaller sphere, and use this to explain why charge collects at sharp points.",
      "modelAnswer": "Connected conductors are at the same potential, so kq₁/r₁ = kq₂/r₂, giving q₁/q₂ = r₁/r₂.\nThe surface charge densities are σ = q/(4πr²), so σ₁/σ₂ = (q₁/q₂)(r₂²/r₁²) = r₂/r₁, which is larger on the smaller sphere.\nA sharp point behaves like a sphere of very small radius, so the charge density and the field near it are very high."
    },
    {
      "id": "conductors.p-storm-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Before a lightning strike, the base of a thundercloud, 1 km above flat ground, may be at a potential of about 10⁸ V relative to the ground. Assume the field between the cloud base and the ground is uniform.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conductors.p-storm-d-1",
          "question": "The field between the cloud and the ground is about",
          "options": [
            {
              "text": "1 × 10⁸ V m⁻¹",
              "feedback": "Divide by the 1000 m."
            },
            {
              "text": "1 × 10¹¹ V m⁻¹",
              "feedback": "Divide, don't multiply."
            },
            {
              "text": "100 V m⁻¹",
              "feedback": "10⁸/10³ = 10⁵."
            },
            {
              "text": "1 × 10⁵ V m⁻¹",
              "correct": true,
              "feedback": "E = V/d = 10⁸/10³."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-storm-d-2",
          "question": "The equipotential surfaces between them are",
          "options": [
            {
              "text": "spheres around the cloud",
              "feedback": "For a uniform field they're planes."
            },
            {
              "text": "horizontal planes",
              "correct": true,
              "feedback": "Perpendicular to the vertical field."
            },
            {
              "text": "there are none",
              "feedback": "Every field has equipotentials."
            },
            {
              "text": "vertical planes",
              "feedback": "They're perpendicular to the field lines."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-storm-d-3",
          "question": "If 10 C of charge flows to the ground in a strike, the energy released is about",
          "options": [
            {
              "text": "10⁷ J",
              "feedback": "Multiply q by V."
            },
            {
              "text": "5 × 10⁸ J",
              "feedback": "For charge moved through V, use qV."
            },
            {
              "text": "10⁵ J",
              "feedback": "Use qV."
            },
            {
              "text": "10⁹ J",
              "correct": true,
              "feedback": "qV = 10 × 10⁸."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductors.p-storm-d-4",
          "question": "Lightning tends to strike tall, pointed objects because",
          "options": [
            {
              "text": "the field is weaker near the ground",
              "feedback": "It's stronger near sharp points."
            },
            {
              "text": "charge collects at sharp points, making the field there very strong",
              "correct": true,
              "feedback": "σ ∝ 1/r of curvature."
            },
            {
              "text": "pointed objects have higher capacitance",
              "feedback": "It's about charge density at points."
            },
            {
              "text": "metal attracts lightning",
              "feedback": "Height and sharpness matter."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
