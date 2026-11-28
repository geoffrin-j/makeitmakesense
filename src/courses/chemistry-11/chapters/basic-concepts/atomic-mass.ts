import type { Topic } from "../../schema";
import { ar } from "../shared";

export const atomicMass: Topic = {
  id: "atomic-mass",
  title: "Dalton's theory and atomic mass",
  summary: "A hydrogen atom weighs 0.000000000000000000000001674 g. Chemists needed a better way to compare atoms.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["One hydrogen atom has a mass of about $1.674 \\times 10^{-24}$ g. An oxygen atom, about $2.657 \\times 10^{-23}$ g."],
      question: {
        kind: "mcq",
        id: "atomic-mass.scale",
        question: "How do chemists make such numbers manageable?",
        options: [
          {
            text: "Compare atoms on a relative scale, against a standard atom",
            correct: true,
            feedback: "Yes. Masses are measured relative to carbon-12, in atomic mass units.",
          },
          { text: "Weigh atoms in tonnes", feedback: "Bigger units make atomic masses even tinier. A relative scale works better." },
          { text: "Round them all to zero", feedback: "Then every atom would weigh the same. Comparisons need a relative scale." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In 1808, John Dalton proposed his **atomic theory**: matter is made of indivisible atoms; atoms of one element are identical in mass and properties; compounds form when atoms combine in fixed ratios; reactions rearrange atoms, never creating or destroying them.",
        "It explained the laws of conservation of mass, definite and multiple proportions, but not Gay-Lussac's law of gaseous volumes.",
      ],
    },
    {
      type: "name-it",
      intro: "Masses are compared against one standard atom. Since 1961 it has been carbon-12, given exactly 12 u: it's common, stable, and can be weighed very precisely in a mass spectrometer.",
      term: "Atomic mass unit",
      statement:
        "One atomic mass unit (amu, now written u, the unified mass) is exactly one-twelfth of the mass of one carbon-12 atom: 1 u = $1.66056 \\times 10^{-24}$ g. On this scale, H = 1.0080 u and O = 16.00 u.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "atomic-mass.why-fraction",
        question: "Periodic tables give chlorine's atomic mass as 35.5 u. Why isn't it a whole number?",
        options: [
          { text: "Chlorine is a natural mixture of atoms with different masses", correct: true, feedback: "Yes. Chlorine is a mix of isotopes, and the table gives their average mass." },
          { text: "Measurements of chlorine are not precise enough", feedback: "Mass spectrometers are very precise. The fraction is real: chlorine atoms don't all have the same mass." },
          { text: "A chlorine atom contains half a proton", feedback: "Protons can't be split. The reason is that chlorine is a mix of atoms of different masses." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Most elements are mixtures of **isotopes**, so their atomic masses are weighted averages. Chlorine: 75.77% $\\ce{^{35}Cl}$ (34.9689 u) and 24.23% $\\ce{^{37}Cl}$ (36.9659 u).",
        "Average = 0.7577 × 34.9689 + 0.2423 × 36.9659 = 35.453 u. That's why tables list Cl as 35.5, not a whole number.",
      ],
    },
    {
      type: "worked",
      problem: "Copper occurs naturally as 69.15% copper-63 (mass 62.93 u) and 30.85% copper-65 (mass 64.93 u). Calculate the average atomic mass of copper.",
      steps: [
        "Average atomic mass = Σ (fractional abundance × isotope mass). Turn the percentages into fractions: 0.6915 and 0.3085.",
        "Copper-63: 0.6915 × 62.93 = 43.52 u.",
        "Copper-65: 0.3085 × 64.93 = 20.03 u.",
        "Add them: 43.52 + 20.03 = 63.55 u. It sits closer to 63 because copper-63 is more abundant.",
      ],
      answer: "Average atomic mass of copper = 63.55 u.",
    },
    {
      type: "predict",
      messages: ["**Molecular mass** = sum of the atomic masses in the molecule. Methane, $\\ce{CH4}$: C = 12.011 u, H = 1.008 u."],
      question: {
        kind: "mcq",
        id: "atomic-mass.ch4",
        question: "What's the molecular mass of methane?",
        options: [
          { text: "16.043 u", correct: true, feedback: "Yes. 12.011 + 4 × 1.008." },
          { text: "13.019 u", feedback: "That's C + one H. Methane has four hydrogens." },
          { text: "12.011 u", feedback: "Add the hydrogens too: + 4 × 1.008." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Sodium chloride, NaCl: 22.99 + 35.5 = 58.5 u."],
      question: {
        kind: "mcq",
        id: "atomic-mass.formula-mass",
        question: "What should you call 58.5 u for NaCl?",
        options: [
          { text: "Molecular mass", feedback: "NaCl is ionic: a 3D lattice of ions, with no separate molecules. So 'molecular' doesn't apply." },
          { text: "Formula mass", correct: true, feedback: "Yes. For ionic compounds we use the formula unit." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "atomic-mass.explain-fractional",
      prompt: "Why are the atomic masses of most elements not whole numbers?",
      modelAnswer:
        "Most elements exist as a mixture of isotopes with different masses. The atomic mass in tables is the average of the isotope masses, weighted by their natural abundances, so it is usually fractional. For example, chlorine's 75.77% ³⁵Cl and 24.23% ³⁷Cl give an average of 35.453 u.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "atomic-mass.exam-amu",
          question: "Define one atomic mass unit.",
          modelAnswer: "One-twelfth of the mass of one atom of carbon-12; 1 u = 1.66056 × 10⁻²⁴ g.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "atomic-mass.exam-ar-average",
          question:
            "**Assertion (A):** The atomic masses of most elements are fractional.\n**Reason (R):** Atomic masses are averages of isotopic masses weighted by their natural abundances.",
          options: ar(0, [
            "Correct. Averaging isotopes gives fractional values.",
            "R is the reason for A.",
            "R is true.",
            "A is true: e.g. Cl 35.453 u.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "atomic-mass.exam-glucose",
          question: "Calculate the molecular mass of glucose, $\\ce{C6H12O6}$. (C = 12.011 u, H = 1.008 u, O = 16.00 u)",
          modelAnswer: "6(12.011) + 12(1.008) + 6(16.00) = 72.066 + 12.096 + 96.00 = 180.162 u.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "atomic-mass.exam-boron",
          question: "Boron is 19.9% $\\ce{^{10}B}$ (10.013 u) and 80.1% $\\ce{^{11}B}$ (11.009 u). Its average atomic mass is about:",
          options: [
            { text: "10.81 u", correct: true, feedback: "Yes. 0.199 × 10.013 + 0.801 × 11.009 ≈ 10.81 u." },
            { text: "10.51 u", feedback: "That's a simple average of the two masses. Weight each by its abundance." },
            { text: "11.00 u", feedback: "¹¹B is more common, but ¹⁰B still pulls the average down." },
            { text: "10.20 u", feedback: "Too close to ¹⁰B, which is only 19.9%." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Atomic mass unit (u)", meaning: "One-twelfth of the mass of a carbon-12 atom; 1 u = 1.66056 × 10⁻²⁴ g." },
        { term: "Average atomic mass", meaning: "Mean mass of an element's isotopes, weighted by natural abundance." },
        { term: "Molecular mass", meaning: "Sum of the atomic masses of all atoms in a molecule." },
        { term: "Formula mass", meaning: "Sum of atomic masses in one formula unit of an ionic compound (NaCl: 58.5 u)." },
      ],
      formulas: [
        { tex: "\\bar{A} = \\sum (\\text{fractional abundance} \\times \\text{isotopic mass})", note: "Average atomic mass.", units: "u (unified atomic mass unit); molar mass in g mol⁻¹" },
      ],
      points: [
        "Dalton (1808): atoms indivisible, identical within an element, combine in fixed ratios, rearranged in reactions.",
        "Dalton's theory couldn't explain Gay-Lussac's law.",
        "Cl: 75.77% ³⁵Cl + 24.23% ³⁷Cl → 35.453 u.",
        "CH₄ 16.043 u; H₂O 18.02 u; C₆H₁₂O₆ 180.16 u.",
      ],
      mistakes: [
        "Don't use percentages directly; divide by 100.",
        "Don't call the average atomic mass the mass of any real atom (Cl is never 35.5 u).",
      ],
      examTips: [
        "Convert percentages to fractions (÷ 100) before weighting.",
        "Use 'formula mass' for ionic compounds like NaCl.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-mass.p-avg-cl",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is one atomic mass unit? Chlorine has two isotopes, ³⁵Cl (75%) and ³⁷Cl (25%). Find its average atomic mass.",
      "modelAnswer": "One atomic mass unit is one-twelfth of the mass of one carbon-12 atom.\nThe average atomic mass is the weighted average of the isotope masses: $0.75 \\times 35 + 0.25 \\times 37$.\nThis gives $26.25 + 9.25 = 35.5$ u, which is why chlorine's atomic mass is not a whole number."
    },
    {
      "id": "atomic-mass.p-ar-fraction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The atomic mass of chlorine is 35.5 u, not a whole number.\n**Reason (R):** Chlorine occurs naturally as a mixture of isotopes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The atomic mass is a weighted average of the isotopes."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "atomic-mass.p-case-isotopes",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Most elements exist as mixtures of isotopes, so their atomic masses are weighted averages of the isotope masses. Atomic masses are measured in atomic mass units (u), based on carbon-12.",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-mass.p-case-isotopes-1",
          "question": "An element has 90% of an isotope of mass 20 u and 10% of mass 22 u. Its average atomic mass is",
          "options": [
            {
              "text": "20 u",
              "feedback": "Include the heavier isotope."
            },
            {
              "text": "21 u",
              "feedback": "That's the simple average; weight by abundance."
            },
            {
              "text": "20.2 u",
              "correct": true,
              "feedback": "0.9 × 20 + 0.1 × 22."
            },
            {
              "text": "22 u",
              "feedback": "Only 10% is the heavy isotope."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-mass.p-case-isotopes-2",
          "question": "Boron is 20% ¹⁰B and 80% ¹¹B. Its average atomic mass is",
          "options": [
            {
              "text": "11 u",
              "feedback": "Include the ¹⁰B."
            },
            {
              "text": "10.5 u",
              "feedback": "Weight by abundance."
            },
            {
              "text": "10.2 u",
              "feedback": "Most boron is ¹¹B."
            },
            {
              "text": "10.8 u",
              "correct": true,
              "feedback": "0.2 × 10 + 0.8 × 11."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-mass.p-case-isotopes-3",
          "question": "One atomic mass unit is defined as",
          "options": [
            {
              "text": "the mass of a hydrogen atom",
              "feedback": "It's based on carbon-12."
            },
            {
              "text": "the mass of a proton",
              "feedback": "It's based on carbon-12."
            },
            {
              "text": "one-sixteenth of an oxygen atom",
              "feedback": "That was an older standard."
            },
            {
              "text": "one-twelfth of the mass of a carbon-12 atom",
              "correct": true,
              "feedback": "That's the standard."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-mass.p-case-isotopes-4",
          "question": "Atomic masses are usually not whole numbers because",
          "options": [
            {
              "text": "they're measured inaccurately",
              "feedback": "They're averages, not errors."
            },
            {
              "text": "electrons have large masses",
              "feedback": "Electrons add very little."
            },
            {
              "text": "they are averages over isotopes",
              "correct": true,
              "feedback": "Weighted by natural abundance."
            },
            {
              "text": "protons have fractional masses",
              "feedback": "It's about averaging isotopes."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
