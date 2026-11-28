import type { Topic } from "../../schema";
import { ar } from "../shared";

export const percentageComposition: Topic = {
  id: "percentage-composition",
  title: "Percentage composition and formulas",
  summary: "Glucose and formaldehyde are completely different substances, yet they have identical percentage composition.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Glucose ($\\ce{C6H12O6}$) is the sugar in your blood. Formaldehyde ($\\ce{HCHO}$) is a sharp-smelling preservative.",
      ],
      question: {
        kind: "mcq",
        id: "percentage-composition.same",
        question: "Do they have the same percentages of C, H and O by mass?",
        options: [
          {
            text: "Yes",
            correct: true,
            feedback: "Yes. Both have the C : H : O ratio 1 : 2 : 1, so their percentages are identical. Different molecules, same simplest ratio.",
          },
          { text: "No, glucose is much bigger", feedback: "Size doesn't matter for percentages. $\\ce{C6H12O6}$ is just six times $\\ce{CH2O}$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Mass percent** of an element = (mass of that element in 1 mol ÷ molar mass) × 100.",
        "Glucose (180.16 g mol⁻¹): C = 72.07 ÷ 180.16 × 100 = 40.0%, H = 12.10 ÷ 180.16 × 100 = 6.7%, O = 53.3%.",
      ],
    },
    {
      type: "worked",
      problem: "Urea, $\\ce{CO(NH2)2}$, is the most widely used nitrogen fertiliser. Calculate its percentage of nitrogen by mass. (C = 12.01, O = 16.00, N = 14.01, H = 1.008)",
      steps: [
        "Count the atoms in one formula: 1 C, 1 O, 2 N, 4 H.",
        "Molar mass = 12.01 + 16.00 + 2 × 14.01 + 4 × 1.008 = 60.06 g mol⁻¹.",
        "Mass of nitrogen in one mole = 2 × 14.01 = 28.02 g.",
        "Mass percent of N = 28.02 ÷ 60.06 × 100 = 46.65%.",
      ],
      answer: "Urea is 46.65% nitrogen by mass, which is why so little of it feeds a field.",
    },
    {
      type: "name-it",
      term: "Empirical and molecular formula",
      statement:
        "The **empirical formula** gives the simplest whole-number ratio of atoms in a compound. The **molecular formula** gives the exact number of each atom in a molecule. Molecular formula = $n$ × empirical formula, where $n$ = molar mass ÷ empirical formula mass.",
    },
    {
      type: "chat",
      messages: [
        "To find an empirical formula: (1) assume 100 g, so percentages become grams; (2) divide by atomic mass to get moles; (3) divide all by the smallest; (4) make them whole numbers.",
        "From 40.0% C, 6.7% H, 53.3% O: moles C 3.33, H 6.65, O 3.33 → ratio 1 : 2 : 1 → $\\ce{CH2O}$. With a molar mass of 180: $n$ = 180 ÷ 30 = 6, giving $\\ce{C6H12O6}$.",
      ],
    },
    {
      type: "trap",
      messages: ["An iron oxide gives the mole ratio Fe : O = 1 : 1.5."],
      question: {
        kind: "mcq",
        id: "percentage-composition.fe-o",
        question: "What is its empirical formula?",
        options: [
          { text: "FeO", feedback: "Rounding 1.5 down loses information. Multiply both by 2 instead." },
          { text: "$\\ce{FeO2}$", feedback: "Rounding 1.5 up to 2 is just as wrong. Multiply both by 2: 2 : 3." },
          { text: "$\\ce{Fe2O3}$", correct: true, feedback: "Yes. 1 : 1.5 × 2 = 2 : 3." },
        ],
      },
      after: ["Ratios ending in .5 → multiply by 2; .33 or .67 → multiply by 3; .25 → multiply by 4."],
    },
    {
      type: "worked",
      problem: "A hydrocarbon contains 85.7% carbon and 14.3% hydrogen by mass. Its molar mass is 56 g mol⁻¹. Find its empirical and molecular formulas.",
      steps: [
        "Assume 100 g: 85.7 g C and 14.3 g H.",
        "Moles: C = 85.7 ÷ 12.01 = 7.14 mol; H = 14.3 ÷ 1.008 = 14.19 mol.",
        "Divide by the smaller: C = 7.14 ÷ 7.14 = 1; H = 14.19 ÷ 7.14 = 1.99 ≈ 2. Empirical formula $\\ce{CH2}$.",
        "Empirical formula mass = 12 + 2 = 14 g mol⁻¹, so $n$ = 56 ÷ 14 = 4.",
      ],
      answer: "Empirical formula $\\ce{CH2}$; molecular formula $\\ce{C4H8}$.",
    },
    {
      type: "explain-it",
      id: "percentage-composition.explain-difference",
      prompt: "Explain the difference between empirical and molecular formula, using benzene (C₆H₆) as an example.",
      modelAnswer:
        "The empirical formula shows the simplest whole-number ratio of atoms; the molecular formula shows the actual number of each atom in one molecule. Benzene has six C and six H atoms per molecule, so its molecular formula is C₆H₆, but the simplest ratio is 1 : 1, so its empirical formula is CH. Molecular formula = 6 × empirical formula.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "percentage-composition.exam-define",
          question: "Define empirical formula.",
          modelAnswer: "The formula showing the simplest whole-number ratio of the atoms of different elements in a compound.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "percentage-composition.exam-ar-benzene",
          question:
            "**Assertion (A):** Benzene ($\\ce{C6H6}$) and ethyne ($\\ce{C2H2}$) have the same empirical formula.\n**Reason (R):** Both have C and H atoms in the simplest ratio 1 : 1.",
          options: ar(0, [
            "Correct. Both reduce to CH.",
            "R explains A.",
            "R is true.",
            "A is true: both are CH.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "percentage-composition.exam-hydrocarbon",
          question: "A hydrocarbon contains 85.7% C and 14.3% H by mass. Its molar mass is 56 g mol⁻¹. Find its empirical and molecular formulas.",
          modelAnswer:
            "Moles in 100 g: C = 85.7 ÷ 12 = 7.14; H = 14.3 ÷ 1 = 14.3.\nRatio 7.14 : 14.3 = 1 : 2 → empirical formula CH₂ (mass 14).\nn = 56 ÷ 14 = 4 → molecular formula C₄H₈.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "percentage-composition.exam-water",
          question: "The mass percentage of oxygen in water ($\\ce{H2O}$, 18.02 g mol⁻¹) is about:",
          options: [
            { text: "88.8%", correct: true, feedback: "Yes. 16.00 ÷ 18.02 × 100." },
            { text: "33.3%", feedback: "That's oxygen's share of the **atoms** (1 of 3). Use masses." },
            { text: "11.2%", feedback: "That's hydrogen's mass percentage." },
            { text: "50.0%", feedback: "Oxygen is far heavier than two hydrogens: 16 of 18 g." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass percent", meaning: "Mass of an element in one mole of compound ÷ molar mass × 100." },
        { term: "Empirical formula", meaning: "Simplest whole-number ratio of atoms in a compound." },
        { term: "Molecular formula", meaning: "Exact number of each type of atom in a molecule." },
      ],
      formulas: [
        { tex: "\\text{mass \\%} = \\dfrac{\\text{mass of element in 1 mol}}{\\text{molar mass}} \\times 100", note: "Percentage composition.", units: "%" },
        { tex: "n = \\dfrac{\\text{molar mass}}{\\text{empirical formula mass}}", note: "Molecular formula = n × empirical formula." },
      ],
      points: [
        "Steps: % → grams (100 g) → moles → ÷ smallest → whole numbers.",
        "Glucose: C 40.0%, H 6.7%, O 53.3%; empirical formula CH₂O.",
        "Benzene C₆H₆ and ethyne C₂H₂ both have empirical formula CH.",
        "Ratio .5 → ×2; .33/.67 → ×3; .25 → ×4.",
      ],
      mistakes: [
        "Don't round ratios like 1.5 or 1.33; multiply to get whole numbers.",
        "Don't confuse empirical formula with molecular formula.",
      ],
      examTips: [
        "Show a table: element, %, atomic mass, moles, simplest ratio. Examiners award marks for each column.",
        "Never round a ratio like 1.5 to 1 or 2.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "percentage-composition.p-water",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is mass percentage composition? Find the mass percentage of hydrogen and of oxygen in water. (H = 1, O = 16)",
      "modelAnswer": "Mass percentage of an element is its mass in one mole of the compound divided by the molar mass, times 100.\nWater has a molar mass of 18 g mol⁻¹, with 2 g of hydrogen, so hydrogen is $2/18 \\times 100 \\approx 11.1\\%$.\nOxygen makes up the remaining 16 g, so oxygen is $16/18 \\times 100 \\approx 88.9\\%$."
    },
    {
      "id": "percentage-composition.p-empirical",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A compound contains 40% carbon, 6.67% hydrogen and 53.3% oxygen, and its molar mass is 180 g mol⁻¹. Find its empirical and molecular formulas. (C = 12, H = 1, O = 16)",
      "modelAnswer": "Dividing each percentage by the atomic mass gives a mole ratio C : H : O of 3.33 : 6.67 : 3.33, i.e. 1 : 2 : 1, so the empirical formula is $\\ce{CH2O}$ (30 g mol⁻¹).\nThe molar mass is $180/30 = 6$ times the empirical mass, so the molecular formula is $\\ce{C6H12O6}$."
    },
    {
      "id": "percentage-composition.p-combustion",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "0.30 g of a compound burns completely to give 0.88 g of $\\ce{CO2}$ and 0.54 g of $\\ce{H2O}$. Its molar mass is 30 g mol⁻¹. Find its empirical and molecular formulas. (C = 12, H = 1, O = 16)",
      "modelAnswer": "The mass of carbon is $0.88 \\times 12/44 = 0.24$ g and the mass of hydrogen is $0.54 \\times 2/18 = 0.06$ g, which together make the whole 0.30 g: it is a hydrocarbon.\nThe moles are $0.24/12 = 0.02$ of carbon and $0.06/1 = 0.06$ of hydrogen, a ratio of 1 : 3, so the empirical formula is $\\ce{CH3}$ (15 g mol⁻¹).\nThe molar mass is twice that, so the molecular formula is $\\ce{C2H6}$, ethane."
    },
  ],
  // practice-bank:end
};
