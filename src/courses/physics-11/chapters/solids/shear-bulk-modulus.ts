import type { Topic } from "../../schema";
import { ar } from "../shared";

export const shearBulkModulus: Topic = {
  id: "shear-bulk-modulus",
  title: "Shear modulus, bulk modulus and Poisson's ratio",
  summary: "Squeeze water hard enough and it does shrink, but only a little. Squeeze air and it gives way easily.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Deep in the Indian Ocean, the water pressure is hundreds of times atmospheric pressure."],
      question: {
        kind: "mcq",
        id: "shear-bulk-modulus.deep-water",
        question: "Is the water at the bottom noticeably compressed?",
        options: [
          {
            text: "Slightly: about 1% smaller in volume",
            correct: true,
            feedback: "Yes. Water is hard to compress, but not impossible. At a few kilometres down, it shrinks by roughly 1%.",
          },
          { text: "Not at all: liquids are incompressible", feedback: "Liquids are hard to compress, not impossible. Under huge pressure their volume drops a little." },
          { text: "A lot: to about half its volume", feedback: "That would happen to a gas. Liquids resist compression very strongly." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Stretching isn't the only way to deform a solid. You can **shear** it, sliding its top over its base, or squeeze it equally from all sides. Each kind of deformation has its own modulus.",
      ],
    },
    {
      type: "name-it",
      term: "Shear modulus (modulus of rigidity)",
      statement:
        "The ratio of shearing stress to shearing strain. For most materials $G \\approx Y/3$. Only solids have a shear modulus: fluids can't resist a shearing force, they flow.",
      formula: "G = \\frac{F/A}{\\Delta x/L} = \\frac{F}{A\\,\\theta}",
    },
    {
      type: "predict",
      messages: [
        "An aluminium cube of side 10 cm is fixed at its base. A force of $5.0 \\times 10^4$ N acts along its top face. $G_{Al} = 25 \\times 10^9$ Pa.",
      ],
      question: {
        kind: "mcq",
        id: "shear-bulk-modulus.cube",
        question: "How far does the top face shift sideways?",
        options: [
          {
            text: "0.020 mm",
            correct: true,
            feedback: "Yes. Stress $= 5.0 \\times 10^4/0.010 = 5.0 \\times 10^6$ Pa; $\\theta = 5.0 \\times 10^6/(25 \\times 10^9) = 2.0 \\times 10^{-4}$; $\\Delta x = \\theta L = 2.0 \\times 10^{-5}$ m.",
          },
          { text: "0.20 mm", feedback: "Check the area: the top face is 0.10 m × 0.10 m $= 0.010$ m²." },
          { text: "$2.0 \\times 10^{-4}$ mm", feedback: "$2.0 \\times 10^{-4}$ is the angle in radians. Multiply by the height, 0.10 m." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Bulk modulus and compressibility",
      statement:
        "The ratio of hydraulic stress (pressure $p$) to volume strain. The minus sign makes $B$ positive, since more pressure means less volume. Its reciprocal, $k = 1/B$, is the **compressibility**.",
      formula: "B = -\\frac{p}{\\Delta V/V}, \\qquad k = \\frac{1}{B}",
    },
    {
      type: "predict",
      messages: ["At a depth of 2000 m the extra pressure is $\\rho g h$. $B_{water} = 2.2 \\times 10^9$ Pa; take $g = 10$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "shear-bulk-modulus.ocean",
        question: "By what fraction is the water compressed?",
        options: [
          { text: "About 0.9%", correct: true, feedback: "Yes. $p = 1000 \\times 10 \\times 2000 = 2.0 \\times 10^7$ Pa, and $\\Delta V/V = p/B = 9.1 \\times 10^{-3}$." },
          { text: "About 9%", feedback: "$2.0 \\times 10^7/2.2 \\times 10^9$ is about $0.009$, not $0.09$." },
          { text: "About 0.09%", feedback: "Recheck the pressure: $\\rho g h = 2.0 \\times 10^7$ Pa." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Bulk moduli: steel 160 GPa, water 2.2 GPa, air only about $10^{-4}$ GPa. Gases are roughly a million times more compressible than solids.",
        "The reason is how tightly neighbours are bound: strongly in solids, less in liquids, hardly at all in gases.",
      ],
    },
    {
      type: "trap",
      messages: ["When you stretch a wire, it also gets slightly thinner. The ratio (lateral strain)/(longitudinal strain) is called **Poisson's ratio**."],
      question: {
        kind: "mcq",
        id: "shear-bulk-modulus.poisson",
        question: "What is the unit of Poisson's ratio?",
        options: [
          { text: "It has none", correct: true, feedback: "Yes. It's a ratio of two strains, each already unitless. For steel it's about 0.28 to 0.30." },
          { text: "N m⁻², like the moduli", feedback: "The moduli are stress/strain. Poisson's ratio is strain/strain, so the units cancel." },
          { text: "m", feedback: "$(\\Delta d/d)/(\\Delta L/L)$: every length cancels." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What extra pressure is needed to squeeze 1.0 litre of water into 0.995 litre? ($B_{water} = 2.2 \\times 10^9$ Pa)",
      steps: [
        "Volume strain: $\\frac{\\Delta V}{V} = \\frac{-0.005}{1.0} = -0.005$.",
        "$p = -B\\frac{\\Delta V}{V} = 2.2 \\times 10^9 \\times 0.005$ $= 1.1 \\times 10^7$ Pa.",
        "Atmospheric pressure is about $10^5$ Pa, so that's roughly 110 atmospheres.",
      ],
      answer: "About $1.1 \\times 10^7$ Pa, around 110 atm, just to shrink water by half a percent.",
    },
    {
      type: "explain-it",
      id: "shear-bulk-modulus.explain-fluids",
      prompt: "Why do liquids and gases have a bulk modulus but no shear modulus?",
      modelAnswer:
        "A bulk modulus describes resistance to a change in volume under pressure from all sides. Liquids and gases do resist being squeezed, so they have one. A shear modulus describes resistance to a change in shape. A fluid can't hold a shearing stress: its layers simply slide and it flows, taking the shape of its container. So shear modulus applies only to solids.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "shear-bulk-modulus.exam-compressibility",
          question: "Define compressibility and give its relation to bulk modulus.",
          modelAnswer: "The fractional decrease in volume per unit increase in pressure: $k = -\\dfrac{1}{\\Delta p}\\dfrac{\\Delta V}{V} = \\dfrac{1}{B}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "shear-bulk-modulus.exam-ar-fluid",
          question:
            "**Assertion (A):** A liquid has a bulk modulus but no shear modulus.\n**Reason (R):** A liquid cannot sustain a shearing stress; it flows.",
          options: ar(0, [
            "Correct. Resisting volume change gives a bulk modulus; being unable to resist shape change means no shear modulus.",
            "R is exactly why there's no shear modulus, so it does explain A.",
            "R is true: that's what makes something a fluid.",
            "A is true: water has $B = 2.2 \\times 10^9$ Pa but no $G$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shear-bulk-modulus.exam-table",
          question: "For each elastic modulus (Young's, shear, bulk), state the type of stress, what changes in the body, and which states of matter it applies to.",
          modelAnswer:
            "Young's modulus $Y$: tensile/compressive stress; length changes; solids.\nShear modulus $G$: shearing stress; shape changes, volume doesn't; solids.\nBulk modulus $B$: hydraulic stress; volume changes, shape doesn't; solids, liquids and gases.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "shear-bulk-modulus.exam-glass",
          question: "What pressure reduces the volume of a glass sphere by 0.10%? ($B_{glass} = 37 \\times 10^9$ Pa)",
          options: [
            { text: "$3.7 \\times 10^7$ Pa", correct: true, feedback: "Yes. $p = B \\times \\Delta V/V = 37 \\times 10^9 \\times 1.0 \\times 10^{-3}$." },
            { text: "$3.7 \\times 10^9$ Pa", feedback: "0.10% is $10^{-3}$, not $10^{-1}$." },
            { text: "$3.7 \\times 10^{10}$ Pa", feedback: "That's about the bulk modulus itself. Multiply by the volume strain, $10^{-3}$." },
            { text: "$3.7 \\times 10^4$ Pa", feedback: "Too small by a factor of 1000: $37 \\times 10^9 \\times 10^{-3} = 3.7 \\times 10^7$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Shear modulus", meaning: "Shearing stress ÷ shear strain; solids only." },
        { term: "Bulk modulus", meaning: "Hydraulic stress ÷ volume strain; solids, liquids, gases." },
        { term: "Poisson's ratio", meaning: "Lateral strain ÷ longitudinal strain; no unit (steel ≈ 0.3)." },
      ],
      formulas: [
        { tex: "G = \\frac{F}{A\\theta}", note: "Shear modulus ($G \\approx Y/3$).", units: "Pa" },
        { tex: "B = -\\frac{p}{\\Delta V/V},\\quad k = \\frac{1}{B}", note: "Bulk modulus and compressibility.", units: "$B$: Pa; $k$: Pa⁻¹" },
      ],
      points: [
        "Bulk moduli: solids ≫ liquids ≫ gases (water 2.2 GPa; air ~$10^{-4}$ GPa).",
        "Fluids have no shear modulus: they flow.",
      ],
      mistakes: [
        "Don't give liquids a shear modulus.",
        "Don't give Poisson's ratio a unit.",
      ],
      examTips: [
        "Keep the minus sign in $B$'s definition and explain it.",
        "Table: modulus, stress, what changes, which states.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shear-bulk-modulus.p-bulk-water",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Water has a bulk modulus of $2.2 \\times 10^9$ Pa. By what fraction does its volume decrease under an extra pressure of $1.1 \\times 10^7$ Pa?",
      "modelAnswer": "From $B = -\\dfrac{\\Delta P}{\\Delta V/V}$, the fractional change in volume is $\\dfrac{\\Delta V}{V} = -\\dfrac{\\Delta P}{B}$.\nSo $\\dfrac{\\Delta V}{V} = -\\dfrac{1.1 \\times 10^7}{2.2 \\times 10^9} = -5 \\times 10^{-3}$, a decrease of 0.5%."
    },
    {
      "id": "shear-bulk-modulus.p-shear-cube",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A tangential force of $1.0 \\times 10^5$ N acts on the top face of an aluminium cube of side 10 cm, with the bottom face fixed. The shear modulus is $2.5 \\times 10^{10}$ Pa. Find the shearing stress, the shearing strain and the sideways displacement of the top face.",
      "modelAnswer": "The shearing stress is the force per unit area of the face: $1.0 \\times 10^5/0.01 = 1.0 \\times 10^7$ Pa.\nThe shearing strain is stress divided by the shear modulus: $1.0 \\times 10^7/2.5 \\times 10^{10} = 4 \\times 10^{-4}$.\nThe top face moves sideways by strain × height $= 4 \\times 10^{-4} \\times 0.1 = 4 \\times 10^{-5}$ m, which is 0.04 mm."
    },
    {
      "id": "shear-bulk-modulus.p-three-moduli",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Define Young's modulus, shear modulus and bulk modulus with formulas. Which of these can be defined for solids, liquids and gases? What is compressibility?",
      "modelAnswer": "Young's modulus is longitudinal stress divided by longitudinal strain: $Y = \\dfrac{F/A}{\\Delta L/L}$.\nThe shear modulus (modulus of rigidity) is shearing stress divided by shearing strain: $G = \\dfrac{F/A}{\\Delta x/L}$.\nThe bulk modulus is the hydraulic stress (pressure change) divided by the volume strain: $B = -\\dfrac{\\Delta P}{\\Delta V/V}$.\nSolids have all three moduli, but liquids and gases have only a bulk modulus, since they cannot keep a fixed length or shape.\nCompressibility is the reciprocal of the bulk modulus, $1/B$, the fractional change in volume per unit increase in pressure."
    },
    {
      "id": "shear-bulk-modulus.p-ar-liquids",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Liquids have no shear modulus.\n**Reason (R):** Liquids cannot keep a fixed shape under a shearing force.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. They flow instead of resisting shear."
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
      "id": "shear-bulk-modulus.p-case-moduli",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Solids resist changes in length, shape and volume. Young's modulus $Y$ links tensile stress and strain, the shear modulus $G$ links shearing stress and strain, and the bulk modulus $B$ links pressure change and volume strain. Liquids and gases only have a bulk modulus.",
      "parts": [
        {
          "kind": "mcq",
          "id": "shear-bulk-modulus.p-case-moduli-1",
          "question": "Water's bulk modulus is $2.2 \\times 10^9$ Pa. An extra pressure of $2.2 \\times 10^7$ Pa changes its volume by",
          "options": [
            {
              "text": "100%",
              "feedback": "Liquids are hard to compress."
            },
            {
              "text": "0.1%",
              "feedback": "It's 1%."
            },
            {
              "text": "1%",
              "correct": true,
              "feedback": "$\\Delta V/V = \\Delta P/B = 0.01$."
            },
            {
              "text": "10%",
              "feedback": "$2.2 \\times 10^7/2.2 \\times 10^9 = 0.01$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shear-bulk-modulus.p-case-moduli-2",
          "question": "Compressibility is",
          "options": [
            {
              "text": "$1/Y$",
              "feedback": "It's about volume, so bulk modulus."
            },
            {
              "text": "$B$",
              "feedback": "It's the reciprocal."
            },
            {
              "text": "$1/B$",
              "correct": true,
              "feedback": "The reciprocal of the bulk modulus."
            },
            {
              "text": "$G/B$",
              "feedback": "It's $1/B$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shear-bulk-modulus.p-case-moduli-3",
          "question": "A gas has",
          "options": [
            {
              "text": "all three moduli",
              "feedback": "Only solids have all three."
            },
            {
              "text": "no modulus",
              "feedback": "It resists compression."
            },
            {
              "text": "only a bulk modulus",
              "correct": true,
              "feedback": "It can't resist length or shape changes."
            },
            {
              "text": "only a shear modulus",
              "feedback": "Fluids can't resist shear."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "shear-bulk-modulus.p-case-moduli-4",
          "question": "Which has the largest bulk modulus?",
          "options": [
            {
              "text": "Rubber",
              "feedback": "Steel is far stiffer."
            },
            {
              "text": "Steel",
              "correct": true,
              "feedback": "Solids are the least compressible."
            },
            {
              "text": "Air",
              "feedback": "Air is easy to compress."
            },
            {
              "text": "Water",
              "feedback": "Steel is far harder to compress."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
