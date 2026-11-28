import type { Topic } from "../../schema";
import { ar } from "../shared";

export const conductance: Topic = {
  id: "conductance",
  title: "Conductance: resistivity, conductivity and molar conductivity",
  summary: "Tap water conducts, distilled water barely does. To compare solutions fairly you need conductivity, and then molar conductivity, per mole of electrolyte.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Two copper wires carry the same current. One is 1 m long, the other 2 m long, same thickness."],
      question: {
        kind: "mcq",
        id: "conductance.wire",
        question: "Which has the larger resistance?",
        options: [
          {
            text: "The 2 m wire: resistance is proportional to length",
            correct: true,
            feedback: "Yes. R ∝ l and R ∝ 1/A. To compare materials fairly, we need a property that doesn't depend on size.",
          },
          { text: "They're equal: same material", feedback: "Same material, but the longer path gives more resistance." },
          { text: "The 1 m wire", feedback: "A shorter path has less resistance." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For any conductor, $R = \\rho\\dfrac{l}{A}$. The constant $\\rho$ is the **resistivity**, the resistance of a 1 m cube of the material; its unit is Ω m (often Ω cm).",
        "Chemists usually prefer the inverse: **conductance** $G = 1/R$ (unit siemens, S = Ω⁻¹) and **conductivity** $\\kappa = 1/\\rho$ (S m⁻¹). Conductivity is the conductance of a 1 m cube of the material: the same comparison, flipped.",
      ],
    },
    {
      type: "name-it",
      term: "Conductivity (κ)",
      statement:
        "**Conductivity** κ is the reciprocal of resistivity: $\\kappa = \\dfrac{1}{\\rho} = \\dfrac{l}{RA}$. It is the conductance of a material 1 m long with 1 m² cross-section. SI unit S m⁻¹ (1 S cm⁻¹ = 100 S m⁻¹). Metals conduct through electrons (**electronic conductance**); electrolyte solutions conduct through ions (**ionic conductance**).",
    },
    {
      type: "chat",
      messages: [
        "Ionic conductivity depends on the nature of the electrolyte, the size of its ions and how they're solvated, the solvent's viscosity, the temperature (it **rises** with temperature), and the **concentration**.",
        "Metals behave the other way with temperature: their conductivity **falls** as they warm, because the vibrating atoms scatter electrons more. Pure water barely conducts (κ ≈ 3.5 × 10⁻⁵ S m⁻¹); its few ions come from $\\ce{2H2O <=> H3O+ + OH-}$.",
      ],
    },
    {
      type: "predict",
      messages: ["A 0.1 M KCl solution and a 0.001 M KCl solution are compared. The 0.1 M solution has a much higher conductivity."],
      question: {
        kind: "mcq",
        id: "conductance.fair",
        question: "To compare how well KCl conducts per mole at the two concentrations, what should you do?",
        options: [
          { text: "Divide the conductivity by the concentration", correct: true, feedback: "Yes. That gives the molar conductivity, conductivity per mole of electrolyte." },
          { text: "Use the conductivities as they are", feedback: "The 0.1 M solution simply has 100 times as many ions per cm³. That's not a fair per-mole comparison." },
          { text: "Multiply the conductivity by the volume", feedback: "Dividing by concentration is what puts both on a per-mole basis." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Molar conductivity (Λm)",
      statement:
        "**Molar conductivity** $\\Lambda_m = \\dfrac{\\kappa}{c}$: the conductivity per unit molar concentration. It is the conductance of the volume of solution containing 1 mol of electrolyte placed between electrodes 1 unit apart. With κ in S cm⁻¹ and c in mol L⁻¹: $\\Lambda_m\\ (\\text{S cm}^2\\text{ mol}^{-1}) = \\dfrac{\\kappa \\times 1000}{c}$.",
    },
    {
      type: "worked",
      problem: "A 0.020 M solution of a salt has a conductivity of 0.00248 S cm⁻¹ at 298 K. Find its molar conductivity in S cm² mol⁻¹ and in S m² mol⁻¹.",
      steps: [
        "$\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}$ $= \\dfrac{0.00248 \\times 1000}{0.020}$.",
        "$\\Lambda_m = 124$ S cm² mol⁻¹.",
        "1 S cm² = 10⁻⁴ S m², so $\\Lambda_m = 124 \\times 10^{-4}$ $= 1.24 \\times 10^{-2}$ S m² mol⁻¹.",
      ],
      answer: "124 S cm² mol⁻¹ = 0.0124 S m² mol⁻¹.",
    },
    {
      type: "trap",
      messages: ["A student says: \"Conductivity and molar conductivity both fall when a solution is diluted.\""],
      question: {
        kind: "mcq",
        id: "conductance.dilution",
        question: "Is that right?",
        options: [
          {
            text: "No: conductivity falls (fewer ions per cm³), but molar conductivity rises",
            correct: true,
            feedback: "Yes. Each mole of electrolyte conducts better when diluted, as its ions are freer (and weak electrolytes ionise more).",
          },
          { text: "Yes, both fall", feedback: "Molar conductivity rises on dilution; that's the next lesson's key graph." },
          { text: "No: both rise", feedback: "Conductivity falls, since there are fewer ions per unit volume." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "conductance.explain",
      prompt: "Define conductivity and molar conductivity, give their units, and explain how each changes on dilution.",
      modelAnswer:
        "Conductivity κ is the reciprocal of resistivity: the conductance of a solution 1 m long with 1 m² cross-section, in S m⁻¹. Molar conductivity Λm is the conductivity divided by the molar concentration, Λm = κ/c, in S m² mol⁻¹ (or S cm² mol⁻¹). On dilution, conductivity decreases because the number of ions per unit volume falls. Molar conductivity increases, because Λm refers to one mole of electrolyte, whose ions move more freely (and, for weak electrolytes, ionise more) in a larger volume.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "conductance.exam-unit",
          question: "Write the SI unit of molar conductivity.",
          modelAnswer: "S m² mol⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "conductance.exam-ar-metal",
          question:
            "**Assertion (A):** The conductivity of a metal decreases as the temperature rises.\n**Reason (R):** Electrolyte solutions conduct electricity by the movement of ions.",
          options: ar(1, [
            "R doesn't explain A: metals conduct by electrons, and warming increases scattering.",
            "Correct. Both true, but R is about electrolytes, not metals.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "conductance.exam-calc",
          question: "The conductivity of 0.10 M NaOH is 0.0221 S cm⁻¹. Calculate its molar conductivity.",
          modelAnswer: "Λm = κ × 1000/c = 0.0221 × 1000 ÷ 0.10.\nΛm = 221 S cm² mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "conductance.exam-convert",
          question: "A solution has Λm = 150 S cm² mol⁻¹. In SI units this is",
          options: [
            { text: "0.0150 S m² mol⁻¹", correct: true, feedback: "Yes. 1 cm² = 10⁻⁴ m²." },
            { text: "1.50 S m² mol⁻¹", feedback: "Multiply by 10⁻⁴, not 10⁻²." },
            { text: "1.5 × 10⁶ S m² mol⁻¹", feedback: "cm² to m² makes the number smaller." },
            { text: "150 S m² mol⁻¹", feedback: "The unit change needs a factor of 10⁻⁴." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resistivity (ρ)", meaning: "Resistance of a conductor of unit length and unit cross-section; R = ρ l/A." },
        { term: "Conductance (G)", meaning: "Reciprocal of resistance, G = 1/R; unit siemens (S)." },
        { term: "Conductivity (κ)", meaning: "Reciprocal of resistivity: conductance of unit length and unit cross-section; S m⁻¹." },
        { term: "Molar conductivity (Λm)", meaning: "Conductivity divided by molar concentration, Λm = κ/c; S m² mol⁻¹." },
      ],
      formulas: [
        { tex: "R = \\rho\\,\\dfrac{l}{A},\\ \\ \\kappa = \\dfrac{1}{\\rho}", note: "" },
        { tex: "\\Lambda_m = \\dfrac{1000\\,\\kappa}{c}", note: "κ in S cm⁻¹, c in mol L⁻¹, Λm in S cm² mol⁻¹." },
      ],
      points: [
        "Ionic conductivity depends on the electrolyte, ion size and solvation, solvent viscosity, temperature and concentration.",
        "Electrolytes conduct better when warmer; metals conduct worse.",
        "On dilution, κ falls but Λm rises.",
      ],
      mistakes: ["S cm² mol⁻¹ × 10⁻⁴ = S m² mol⁻¹.", "Use c in mol L⁻¹ with the factor 1000 and κ in S cm⁻¹."],
      examTips: ["State the units at each step of a conductivity calculation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conductance.p-kappa-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of conductivity is",
      "options": [
        {
          "text": "Ω m",
          "feedback": "That's resistivity."
        },
        {
          "text": "S m⁻¹",
          "correct": true,
          "feedback": "Siemens per metre."
        },
        {
          "text": "S m² mol⁻¹",
          "feedback": "That's molar conductivity."
        },
        {
          "text": "S",
          "feedback": "That's conductance."
        }
      ]
    },
    {
      "id": "conductance.p-ar-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The conductivity of an electrolyte solution increases with temperature.\n**Reason (R):** The SI unit of conductivity is S m⁻¹.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: ions move faster when warm."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but the unit is irrelevant to the temperature effect."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "conductance.p-molar-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define molar conductivity. How is it related to conductivity?",
      "modelAnswer": "Molar conductivity is the conductivity of a solution divided by its molar concentration: the conducting power of all the ions produced by one mole of electrolyte.\nΛm = κ/c, or Λm (S cm² mol⁻¹) = 1000 κ (S cm⁻¹)/c (mol L⁻¹)."
    },
    {
      "id": "conductance.p-case-water",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student measures the conductivity of three samples at 298 K: distilled water 3.5 × 10⁻⁵ S m⁻¹, tap water 0.05 S m⁻¹, and sea water 5 S m⁻¹. She also warms the tap water and finds its conductivity rises.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conductance.p-case-water-1",
          "question": "Distilled water conducts slightly because",
          "options": [
            {
              "text": "it contains electrons",
              "feedback": "Water conducts through ions."
            },
            {
              "text": "a few water molecules ionise into H₃O⁺ and OH⁻",
              "correct": true,
              "feedback": "Self-ionisation gives a few ions."
            },
            {
              "text": "it is a metal",
              "feedback": "It's a molecular liquid."
            },
            {
              "text": "it contains dissolved salts",
              "feedback": "Distilled water has almost none."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductance.p-case-water-2",
          "question": "Sea water conducts best because it has",
          "options": [
            {
              "text": "no ions at all",
              "feedback": "It is rich in Na⁺ and Cl⁻."
            },
            {
              "text": "the most dissolved ions",
              "correct": true,
              "feedback": "Conductivity depends on the ions present."
            },
            {
              "text": "the lowest temperature",
              "feedback": "Temperature was the same."
            },
            {
              "text": "the highest viscosity",
              "feedback": "Higher viscosity would lower conductivity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductance.p-case-water-3",
          "question": "Warming the tap water raises its conductivity because",
          "options": [
            {
              "text": "ions move faster in warmer water",
              "correct": true,
              "feedback": "Lower viscosity, faster ions."
            },
            {
              "text": "ions are destroyed",
              "feedback": "Ions aren't destroyed by warming."
            },
            {
              "text": "water becomes a metal",
              "feedback": "No."
            },
            {
              "text": "more electrons are released",
              "feedback": "Ions carry the charge."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conductance.p-case-water-4",
          "question": "In solutions, current is carried by",
          "options": [
            {
              "text": "protons only",
              "feedback": "All ions present contribute."
            },
            {
              "text": "ions",
              "correct": true,
              "feedback": "Ionic (electrolytic) conductance."
            },
            {
              "text": "electrons",
              "feedback": "That's metals."
            },
            {
              "text": "water molecules",
              "feedback": "Neutral molecules don't carry charge."
            }
          ]
        }
      ]
    },
    {
      "id": "conductance.p-terms-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define resistivity, conductance, conductivity and molar conductivity, giving their SI units. How do conductivity and molar conductivity change with dilution?",
      "modelAnswer": "Resistivity ρ is the resistance of a conductor of unit length and unit cross-section; R = ρl/A, and its unit is Ω m.\nConductance G is the reciprocal of resistance, G = 1/R; its unit is the siemens, S.\nConductivity κ is the reciprocal of resistivity, the conductance of unit length and cross-section; its unit is S m⁻¹.\nMolar conductivity Λm = κ/c is the conductivity per unit molar concentration; its unit is S m² mol⁻¹.\nOn dilution κ decreases, because there are fewer ions per unit volume, while Λm increases because each mole of electrolyte conducts better."
    },
    {
      "id": "conductance.p-lam-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The conductivity of a 0.050 M solution of an electrolyte is 6.0 × 10⁻³ S cm⁻¹. Calculate its molar conductivity in S cm² mol⁻¹ and in S m² mol⁻¹, and say how it would change on dilution.",
      "modelAnswer": "Λm = 1000κ/c = 1000 × 6.0 × 10⁻³ ÷ 0.050 = 120 S cm² mol⁻¹.\nIn SI units, 120 × 10⁻⁴ = 1.20 × 10⁻² S m² mol⁻¹.\nOn dilution Λm would increase, because the ions are freer and (for a weak electrolyte) more ionised."
    },
  ],
  // practice-bank:end
};
