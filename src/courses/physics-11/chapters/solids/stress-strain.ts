import type { Topic } from "../../schema";
import { ar } from "../shared";

export const stressStrain: Topic = {
  id: "stress-strain",
  title: "Stress and strain",
  summary: "A thin wire snaps under a load that a thick one shrugs off. Force alone doesn't tell you why.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Two steel wires, one thick and one thin, each hold up the same 50 kg sack of rice.",
      ],
      question: {
        kind: "mcq",
        id: "stress-strain.thin-wire",
        question: "Which wire is closer to snapping?",
        options: [
          {
            text: "The thin one",
            correct: true,
            feedback: "Yes. The same force is shared by fewer atoms across a smaller cross-section, so each bit of the wire is pulled harder.",
          },
          { text: "Both equally: the force is the same", feedback: "The force is the same, but the thin wire spreads it over a smaller area. What matters is force per unit area." },
          { text: "The thick one, because it's heavier", feedback: "The wire's own weight is tiny compared with the sack. The thin wire has less area to share the load." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When you pull a wire, its atoms are pulled slightly apart, and they pull back. That internal pull is the **restoring force**.",
        "In equilibrium the restoring force equals the applied force. Divide it by the area it's spread over, and you get a fair measure of how hard the material is working.",
      ],
    },
    {
      type: "name-it",
      term: "Stress and strain",
      statement:
        "**Stress** is the restoring force per unit area, $\\sigma = F/A$ (unit N m⁻² or pascal, Pa; dimensions $[ML^{-1}T^{-2}]$). **Strain** is the fractional change in size: $\\Delta L/L$ for length. Strain is a ratio, so it has no unit.",
      formula: "\\text{stress} = \\frac{F}{A}, \\qquad \\text{longitudinal strain} = \\frac{\\Delta L}{L}",
    },
    {
      type: "predict",
      messages: ["A load of 100 N hangs from a wire with a cross-section of 1.0 mm²."],
      question: {
        kind: "mcq",
        id: "stress-strain.calc",
        question: "What is the stress in the wire?",
        options: [
          { text: "$1.0 \\times 10^8$ N m⁻²", correct: true, feedback: "Yes. $1.0$ mm² $= 1.0 \\times 10^{-6}$ m², so $\\sigma = 100/10^{-6} = 10^8$ Pa." },
          { text: "100 N m⁻²", feedback: "The area must be in m²: 1 mm² is $10^{-6}$ m², not 1 m²." },
          { text: "$1.0 \\times 10^5$ N m⁻²", feedback: "Check the conversion: 1 mm $= 10^{-3}$ m, so 1 mm² $= 10^{-6}$ m²." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "There are three ways to deform a solid. Pull or push along its length (**tensile** or **compressive** stress): the length changes.",
        "Push its top face sideways while the bottom is held (**shearing** stress): the shape changes by an angle $\\theta$, and shear strain $= \\Delta x/L = \\tan\\theta \\approx \\theta$.",
        "Squeeze it equally from all sides, like a ball deep in the sea (**hydraulic** stress): the volume shrinks, and volume strain $= \\Delta V/V$.",
      ],
    },
    {
      type: "trap",
      messages: ["You press down on a thick book and push its top cover sideways. The pages slide over one another."],
      question: {
        kind: "mcq",
        id: "stress-strain.shear-volume",
        question: "What has changed?",
        options: [
          { text: "Its shape, not its volume", correct: true, feedback: "Yes. Shear tilts the book into a slanted block of the same volume. Only hydraulic stress changes volume." },
          { text: "Its volume, since the pages moved", feedback: "The pages slide but none are squeezed. The slanted block has the same base and height, so the same volume." },
          { text: "Its length", feedback: "Length changes under tensile or compressive stress. A sideways push causes shear: a change of shape." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["The top of a 5.0 cm thick rubber pad shifts sideways by 1.0 mm under a shearing force."],
      question: {
        kind: "mcq",
        id: "stress-strain.shear-strain",
        question: "What is the shear strain?",
        options: [
          { text: "0.020", correct: true, feedback: "Yes. $\\Delta x/L = 1.0$ mm $/ 50$ mm $= 0.020$, an angle of 0.020 rad (about 1.1°)." },
          { text: "0.20", feedback: "Use the same units: 1.0 mm over 50 mm, not 5.0." },
          { text: "5.0", feedback: "That's the thickness in cm. Strain is displacement ÷ thickness." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A wire 2.0 m long with cross-section 2.0 mm² stretches by 1.0 mm under a 100 N load. Find the stress and the strain.",
      steps: [
        "Stress $= \\frac{F}{A} = \\frac{100}{2.0 \\times 10^{-6}}$ $= 5.0 \\times 10^7$ Pa.",
        "Strain $= \\frac{\\Delta L}{L} = \\frac{1.0 \\times 10^{-3}}{2.0}$ $= 5.0 \\times 10^{-4}$, with no unit.",
      ],
      answer: "Stress $5.0 \\times 10^7$ Pa; strain $5.0 \\times 10^{-4}$.",
    },
    {
      type: "explain-it",
      id: "stress-strain.explain-why-area",
      prompt: "Why do engineers compare materials using stress rather than just the force applied?",
      modelAnswer:
        "The same force has a very different effect on a thin wire and a thick rod, because in the thick rod it is shared over a larger cross-section. Stress, force per unit area, measures how hard each part of the material is being pulled or pushed. Whether a material stretches a lot or breaks depends on the stress, not the total force, so stress lets you compare samples of any size.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "stress-strain.exam-dimensions",
          question: "Write the SI unit and the dimensional formula of stress.",
          modelAnswer: "N m⁻² (pascal); $[ML^{-1}T^{-2}]$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "stress-strain.exam-ar-strain",
          question:
            "**Assertion (A):** Strain has no unit.\n**Reason (R):** Strain is the ratio of a change in a dimension to the original dimension.",
          options: ar(0, [
            "Correct. A ratio of two lengths (or two volumes) cancels the unit.",
            "R is exactly why strain is unitless, so it does explain A.",
            "R is true: that's the definition of strain.",
            "A is true: strain is a pure number.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "stress-strain.exam-three-types",
          question: "Name the three types of stress. For each, state what changes in the body: length, shape or volume.",
          modelAnswer:
            "Tensile or compressive (longitudinal) stress: length changes.\nShearing (tangential) stress: shape changes, by an angle $\\theta$.\nHydraulic stress: volume changes, with no change of shape.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "stress-strain.exam-diameter",
          question: "A wire carries a load. It is replaced by a wire of the same material with half the diameter, carrying the same load. The stress becomes:",
          options: [
            { text: "4 times as large", correct: true, feedback: "Yes. Area $\\propto d^2$, so halving $d$ quarters the area and quadruples $F/A$." },
            { text: "2 times as large", feedback: "Area goes as the square of the diameter: $(1/2)^2 = 1/4$." },
            { text: "Unchanged", feedback: "Same force, smaller area: the stress rises." },
            { text: "Half as large", feedback: "A thinner wire has less area, so the stress goes up, not down." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stress", meaning: "Restoring force per unit area, $F/A$; unit Pa (N m⁻²), dimensions $[ML^{-1}T^{-2}]$." },
        { term: "Strain", meaning: "Fractional change in size; no unit." },
      ],
      formulas: [
        { tex: "\\sigma = \\frac{F}{A}", note: "Stress.", units: "Pa = N m⁻², $[ML^{-1}T^{-2}]$" },
        { tex: "\\frac{\\Delta L}{L},\\quad \\frac{\\Delta x}{L} = \\tan\\theta \\approx \\theta,\\quad \\frac{\\Delta V}{V}", note: "Longitudinal, shear and volume strain.", units: "no unit" },
      ],
      points: [
        "Tensile/compressive stress changes length; shear changes shape; hydraulic stress changes volume.",
        "Same force on a thinner wire gives larger stress ($\\propto 1/d^2$).",
      ],
      mistakes: [
        "Don't use the force alone to compare materials; use stress.",
        "Don't give strain a unit.",
        "Don't say shear changes volume; it changes shape.",
      ],
      examTips: [
        "Convert mm² to m² ($10^{-6}$).",
        "Name all three types with what each changes.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "stress-strain.p-stress-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of stress is",
      "options": [
        {
          "text": "no unit",
          "feedback": "Strain has no unit; stress does."
        },
        {
          "text": "N m⁻¹",
          "feedback": "That is force per unit length, like surface tension."
        },
        {
          "text": "N",
          "feedback": "Stress is force divided by area, not force alone."
        },
        {
          "text": "N m⁻² (pascal)",
          "correct": true,
          "feedback": "Stress is force per unit area."
        }
      ]
    },
    {
      "id": "stress-strain.p-strain-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Strain has no unit because",
      "options": [
        {
          "text": "it depends on the material",
          "feedback": "That doesn't explain having no unit."
        },
        {
          "text": "it is a ratio of two lengths (or volumes)",
          "correct": true,
          "feedback": "The units cancel."
        },
        {
          "text": "it is always very small",
          "feedback": "Smallness doesn't remove units."
        },
        {
          "text": "it is measured in pascals",
          "feedback": "Stress is in pascals; strain has no unit."
        }
      ]
    },
    {
      "id": "stress-strain.p-hooke",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Hooke's law and define the modulus of elasticity.",
      "modelAnswer": "Hooke's law: within the elastic limit, stress is directly proportional to strain.\nThe constant of proportionality, stress divided by strain, is called the modulus of elasticity of the material."
    },
    {
      "id": "stress-strain.p-three-strains",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name and define the three types of strain.",
      "modelAnswer": "Longitudinal strain is the change in length divided by the original length, $\\Delta L/L$, produced by stretching or compressing.\nShearing strain is the sideways displacement of one face divided by the distance between the faces, $\\Delta x/L$ (equal to the angle of shear).\nVolume strain is the change in volume divided by the original volume, $\\Delta V/V$, produced by pressure from all sides."
    },
    {
      "id": "stress-strain.p-elasticity-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define elasticity and plasticity. (b) Define stress and name its three kinds. (c) State Hooke's law. (d) Name the three moduli of elasticity.",
      "modelAnswer": "(a) Elasticity is the property by which a body regains its original shape and size when the deforming force is removed.\nPlasticity is the property by which a body does not regain its shape and stays permanently deformed; putty and clay are nearly plastic.\n(b) Stress is the restoring force per unit area inside a deformed body, and its three kinds are tensile (or compressive), shearing and hydraulic stress.\n(c) Hooke's law: within the elastic limit, stress is directly proportional to strain.\n(d) The three moduli are Young's modulus (for length), the shear modulus or modulus of rigidity (for shape) and the bulk modulus (for volume)."
    },
    {
      "id": "stress-strain.p-ar-hooke",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Within the elastic limit, the extension of a wire is proportional to the load.\n**Reason (R):** Young's modulus has the unit pascal.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Proportional extension follows from Hooke's law."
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
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "stress-strain.p-case-wire",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A metal wire 2 m long with a cross-section of 1 mm² ($10^{-6}$ m²) stretches by 1 mm under a load of 100 N.",
      "parts": [
        {
          "kind": "mcq",
          "id": "stress-strain.p-case-wire-1",
          "question": "The stress in the wire is",
          "options": [
            {
              "text": "$10^2$ Pa",
              "feedback": "Divide by the area in m²."
            },
            {
              "text": "$5 \\times 10^{-4}$",
              "feedback": "That's the strain."
            },
            {
              "text": "$10^{-4}$ Pa",
              "feedback": "Stress = force ÷ area."
            },
            {
              "text": "$10^8$ Pa",
              "correct": true,
              "feedback": "100 N ÷ 10⁻⁶ m²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain.p-case-wire-2",
          "question": "The strain is",
          "options": [
            {
              "text": "$2 \\times 10^{3}$",
              "feedback": "Extension ÷ length."
            },
            {
              "text": "$10^8$",
              "feedback": "That's the stress."
            },
            {
              "text": "$5 \\times 10^{-4}$",
              "correct": true,
              "feedback": "0.001 ÷ 2."
            },
            {
              "text": "0.001",
              "feedback": "Divide by the 2 m length."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain.p-case-wire-3",
          "question": "The Young's modulus is",
          "options": [
            {
              "text": "$5 \\times 10^{11}$ Pa",
              "feedback": "10⁸ ÷ 5 × 10⁻⁴."
            },
            {
              "text": "$10^8$ Pa",
              "feedback": "Divide by the strain."
            },
            {
              "text": "$2 \\times 10^{11}$ Pa",
              "correct": true,
              "feedback": "Stress ÷ strain."
            },
            {
              "text": "$5 \\times 10^{4}$ Pa",
              "feedback": "Stress ÷ strain."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain.p-case-wire-4",
          "question": "Strain has",
          "options": [
            {
              "text": "the unit newton",
              "feedback": "Strain has no unit."
            },
            {
              "text": "the unit pascal",
              "feedback": "That's stress."
            },
            {
              "text": "the unit metre",
              "feedback": "Units cancel."
            },
            {
              "text": "no unit",
              "correct": true,
              "feedback": "It's a ratio of lengths."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
