import type { Topic } from "../../schema";
import { ar } from "../shared";

export const quantitativeAnalysis: Topic = {
  id: "quantitative-analysis",
  title: "Quantitative analysis: how much of each element",
  summary: "Burn a compound, weigh the CO₂ and water, and work backwards to its percentage composition.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Lassaigne's test tells you **which** elements are present. To find a formula, you need **how much** of each.",
        "Burn 0.20 g of a compound completely: you collect 0.44 g of $\\ce{CO2}$ and 0.18 g of water.",
      ],
      question: {
        kind: "mcq",
        id: "quantitative-analysis.carbon",
        question: "What percentage of the compound is carbon?",
        options: [
          { text: "60%", correct: true, feedback: "Yes. Carbon in CO₂ = 12/44 × 0.44 = 0.12 g; 0.12 ÷ 0.20 × 100 = 60%." },
          { text: "44%", feedback: "That's using the mass of CO₂ directly. Only 12/44 of CO₂ is carbon." },
          { text: "12%", feedback: "Find the carbon mass (12/44 × 0.44 = 0.12 g), then divide by the sample mass." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Estimating elements",
      statement:
        "**C and H (Liebig):** burn in O₂ with CuO; water is absorbed in anhydrous $\\ce{CaCl2}$ and $\\ce{CO2}$ in KOH. **N:** Dumas method (N₂ gas collected and measured) or Kjeldahl's method (N → $\\ce{(NH4)2SO4}$ → $\\ce{NH3}$, absorbed in standard acid). **Halogens:** Carius method (weighed as AgX). **S:** Carius method (weighed as $\\ce{BaSO4}$). **P:** weighed as $\\ce{Mg2P2O7}$ or ammonium phosphomolybdate. **O:** by difference.",
    },
    {
      type: "chat",
      messages: [
        "Formulas: %C = $\\dfrac{12}{44} \\times \\dfrac{m(\\ce{CO2})}{m} \\times 100$; %H = $\\dfrac{2}{18} \\times \\dfrac{m(\\ce{H2O})}{m} \\times 100$; %X = $\\dfrac{A(\\text{X})}{M(\\text{AgX})} \\times \\dfrac{m(\\text{AgX})}{m} \\times 100$; %S = $\\dfrac{32}{233} \\times \\dfrac{m(\\ce{BaSO4})}{m} \\times 100$.",
        "From the hook: %H = 2/18 × 0.18/0.20 × 100 = 10%. If only C, H and O are present, O = 100 − 60 − 10 = 30%.",
      ],
    },
    {
      type: "trap",
      messages: ["Kjeldahl's method converts nitrogen to ammonium sulphate by heating with conc. $\\ce{H2SO4}$."],
      question: {
        kind: "mcq",
        id: "quantitative-analysis.kjeldahl",
        question: "Which compound's nitrogen can it NOT estimate?",
        options: [
          { text: "Nitrobenzene", correct: true, feedback: "Yes. N in nitro and azo groups, and in rings like pyridine, isn't converted to ammonium sulphate." },
          { text: "Aniline", feedback: "Aniline's –NH₂ nitrogen is converted fine." },
          { text: "Urea", feedback: "Urea works with Kjeldahl's method." },
        ],
      },
      after: ["For such compounds, use the Dumas method."],
    },
    {
      type: "worked",
      problem: "Kjeldahl's method: the ammonia from 0.60 g of a compound exactly neutralises 10.0 mL of 0.50 M $\\ce{H2SO4}$. Find the percentage of nitrogen.",
      steps: [
        "Moles of $\\ce{H2SO4}$ = 0.50 × 0.0100 = 5.0 × 10⁻³ mol.",
        "$\\ce{2NH3 + H2SO4 -> (NH4)2SO4}$, so moles of $\\ce{NH3}$ = 2 × 5.0 × 10⁻³ = 1.0 × 10⁻² mol. Each $\\ce{NH3}$ holds one N.",
        "Mass of N = 1.0 × 10⁻² × 14 = 0.14 g.",
        "% N = 0.14 ÷ 0.60 × 100 = 23.3%.",
      ],
      answer: "23.3% nitrogen.",
    },
    {
      type: "worked",
      problem: "Carius method: 0.15 g of an organic compound gives 0.287 g of AgCl. Find the percentage of chlorine. (Ag = 108, Cl = 35.5)",
      steps: [
        "Molar mass of AgCl = 108 + 35.5 = 143.5 g mol⁻¹, of which 35.5 g is chlorine.",
        "Mass of Cl = 35.5 ÷ 143.5 × 0.287 = 0.0710 g.",
        "% Cl = 0.0710 ÷ 0.15 × 100 = 47.3%.",
      ],
      answer: "47.3% chlorine.",
    },
    {
      type: "explain-it",
      id: "quantitative-analysis.explain-oxygen",
      prompt: "How is the percentage of oxygen in an organic compound usually found, and why?",
      modelAnswer:
        "Oxygen is usually found by difference: % O = 100 − (sum of percentages of all other elements). Direct estimation of oxygen is difficult, so once all other elements have been measured, the remainder is taken as oxygen.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "quantitative-analysis.exam-absorb",
          question: "In Liebig's method, which substances absorb water and carbon dioxide?",
          modelAnswer: "Water: anhydrous calcium chloride. Carbon dioxide: potassium hydroxide (KOH) solution.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "quantitative-analysis.exam-ar-pyridine",
          question:
            "**Assertion (A):** Kjeldahl's method cannot be used for pyridine.\n**Reason (R):** Nitrogen in a ring is not converted into ammonium sulphate.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "quantitative-analysis.exam-sulphur",
          question: "In a Carius estimation, 0.16 g of a compound gave 0.233 g of $\\ce{BaSO4}$. Find the percentage of sulphur.",
          modelAnswer: "%S = (32/233) × (0.233/0.16) × 100 = 0.1373 × 1.456 × 100 ≈ 20.0%.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "quantitative-analysis.exam-chlorine",
          question: "0.15 g of a compound gave 0.287 g of AgCl in the Carius method. The percentage of chlorine is about: (Cl = 35.5, AgCl = 143.5)",
          options: [
            { text: "47.3%", correct: true, feedback: "Yes. (35.5/143.5) × (0.287/0.15) × 100." },
            { text: "24.7%", feedback: "That's 35.5/143.5 as a percentage. Multiply by 0.287/0.15 as well." },
            { text: "191%", feedback: "Over 100% is impossible. You've left out the 35.5/143.5 factor." },
            { text: "35.5%", feedback: "That's chlorine's atomic mass, not its percentage." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Liebig's method", meaning: "Estimation of C and H by combustion; CO₂ absorbed in KOH, H₂O in anhydrous CaCl₂." },
        { term: "Dumas method", meaning: "Estimation of N by converting it to N₂ gas and measuring its volume." },
        { term: "Kjeldahl's method", meaning: "Estimation of N by converting it to ammonium sulphate, liberating NH₃ and absorbing it in standard acid." },
        { term: "Carius method", meaning: "Estimation of halogens (as AgX) and sulphur (as BaSO₄) by heating with fuming HNO₃." },
      ],
      formulas: [
        { tex: "\\%\\text{C} = \\dfrac{12}{44} \\times \\dfrac{m_{\\ce{CO2}}}{m} \\times 100", note: "Liebig.", units: "%" },
        { tex: "\\%\\text{H} = \\dfrac{2}{18} \\times \\dfrac{m_{\\ce{H2O}}}{m} \\times 100", note: "Liebig.", units: "%" },
        { tex: "\\%\\text{S} = \\dfrac{32}{233} \\times \\dfrac{m_{\\ce{BaSO4}}}{m} \\times 100", note: "Carius.", units: "%" },
        { tex: "\\%\\text{Cl} = \\dfrac{35.5}{143.5} \\times \\dfrac{m_{\\ce{AgCl}}}{m} \\times 100", note: "Carius (Br: 80/188; I: 127/235).", units: "%" },
      ],
      points: [
        "Kjeldahl fails for nitro, azo and ring nitrogen (pyridine): use Dumas.",
        "Phosphorus: weighed as Mg₂P₂O₇ or ammonium phosphomolybdate.",
        "Oxygen: by difference.",
      ],
      mistakes: [
        "Don't forget the mass ratio factor (12/44 for C, 2/18 for H).",
        "Don't let percentages add to more than 100; oxygen is found by difference.",
      ],
      examTips: [
        "Write the fraction (element mass ÷ compound mass) explicitly before multiplying by 100.",
        "Check that all percentages add up to 100.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "quantitative-analysis.p-dumas",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Dumas' method is used to estimate",
      "options": [
        {
          "text": "carbon and hydrogen",
          "feedback": "That's Liebig's method."
        },
        {
          "text": "oxygen",
          "feedback": "Oxygen is found by difference."
        },
        {
          "text": "halogens",
          "feedback": "That's Carius' method."
        },
        {
          "text": "nitrogen",
          "correct": true,
          "feedback": "Nitrogen gas is collected and measured."
        }
      ]
    },
    {
      "id": "quantitative-analysis.p-carius-br",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In Carius' method, 0.15 g of an organic compound gave 0.12 g of silver bromide. Find the percentage of bromine. (Ag = 108, Br = 80)",
      "modelAnswer": "The molar mass of AgBr is 188 g mol⁻¹, so the mass of bromine is $\\tfrac{80}{188} \\times 0.12 \\approx 0.051$ g.\nSo the percentage of bromine is $\\tfrac{0.051}{0.15} \\times 100$, which is about 34.0%."
    },
    {
      "id": "quantitative-analysis.p-dumas-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "In Dumas' method, 0.30 g of an organic compound gave 50 mL of nitrogen measured at STP. Find the percentage of nitrogen.",
      "modelAnswer": "At STP, 22 400 mL of nitrogen has a mass of 28 g.\nSo 50 mL of nitrogen has a mass of $\\tfrac{28}{22\\,400} \\times 50 = 0.0625$ g.\nThe percentage of nitrogen is therefore $\\tfrac{0.0625}{0.30} \\times 100$, which is about 20.8%."
    },
    {
      "id": "quantitative-analysis.p-case-kjeldahl",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In Kjeldahl's method, 0.50 g of an organic compound is heated with concentrated sulfuric acid, turning its nitrogen into ammonium sulfate. The ammonia set free by alkali is absorbed in 10 mL of 0.50 M $\\ce{H2SO4}$, which it just neutralises.",
      "parts": [
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-kjeldahl-1",
          "question": "The moles of $\\ce{H2SO4}$ neutralised are",
          "options": [
            {
              "text": "$0.50$",
              "feedback": "Multiply by volume in L."
            },
            {
              "text": "$5.0 \\times 10^{-2}$",
              "feedback": "Convert 10 mL to 0.010 L."
            },
            {
              "text": "$1.0 \\times 10^{-2}$",
              "feedback": "That's the ammonia."
            },
            {
              "text": "$5.0 \\times 10^{-3}$",
              "correct": true,
              "feedback": "0.50 × 0.010."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-kjeldahl-2",
          "question": "The moles of ammonia are",
          "options": [
            {
              "text": "$1.0 \\times 10^{-2}$",
              "correct": true,
              "feedback": "2NH₃ + H₂SO₄ → (NH₄)₂SO₄."
            },
            {
              "text": "$5.0 \\times 10^{-3}$",
              "feedback": "Two NH₃ per H₂SO₄."
            },
            {
              "text": "$2.0 \\times 10^{-2}$",
              "feedback": "2 × 5 × 10⁻³ = 10⁻²."
            },
            {
              "text": "$2.5 \\times 10^{-3}$",
              "feedback": "Multiply by 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-kjeldahl-3",
          "question": "The percentage of nitrogen is",
          "options": [
            {
              "text": "2.8%",
              "feedback": "0.14/0.50 × 100 = 28."
            },
            {
              "text": "28%",
              "correct": true,
              "feedback": "0.14 g N in 0.50 g."
            },
            {
              "text": "14%",
              "feedback": "Use the moles of NH₃, not H₂SO₄."
            },
            {
              "text": "56%",
              "feedback": "Check the ratio."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-kjeldahl-4",
          "question": "Kjeldahl's method can't be used for",
          "options": [
            {
              "text": "amides",
              "feedback": "It works for amides."
            },
            {
              "text": "proteins",
              "feedback": "It's widely used for proteins."
            },
            {
              "text": "nitro compounds and pyridine",
              "correct": true,
              "feedback": "Their nitrogen isn't turned into ammonium sulfate."
            },
            {
              "text": "amines",
              "feedback": "It works for amines."
            }
          ]
        }
      ]
    },
    {
      "id": "quantitative-analysis.p-liebig",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "0.30 g of an organic compound containing C, H and O gave 0.66 g of $\\ce{CO2}$ and 0.36 g of water on complete combustion. Find the percentage of each element and the empirical formula.",
      "modelAnswer": "The mass of carbon is $\\tfrac{12}{44} \\times 0.66 = 0.18$ g, so carbon is $\\tfrac{0.18}{0.30} \\times 100 = 60.0\\%$.\nThe mass of hydrogen is $\\tfrac{2}{18} \\times 0.36 = 0.040$ g, so hydrogen is $\\tfrac{0.040}{0.30} \\times 100 \\approx 13.3\\%$.\nOxygen is found by difference: $100 - 60.0 - 13.3 = 26.7\\%$.\nDividing by atomic masses gives C : H : O = 5.0 : 13.3 : 1.67, which simplifies to 3 : 8 : 1.\nSo the empirical formula of the compound is $\\ce{C3H8O}$."
    },
    {
      "id": "quantitative-analysis.p-kjeldahl-no",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Kjeldahl's method can't be used to estimate nitrogen in",
      "options": [
        {
          "text": "acetamide",
          "feedback": "It works for amides."
        },
        {
          "text": "aniline",
          "feedback": "It works for amines."
        },
        {
          "text": "urea",
          "feedback": "It works for urea."
        },
        {
          "text": "nitrobenzene",
          "correct": true,
          "feedback": "Nitro nitrogen isn't turned into ammonium sulfate."
        }
      ]
    },
    {
      "id": "quantitative-analysis.p-carius-s",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In Carius' method, 0.16 g of an organic compound gave 0.233 g of barium sulfate. Find the percentage of sulfur. (Ba = 137, S = 32, O = 16)",
      "modelAnswer": "The molar mass of $\\ce{BaSO4}$ is 233 g mol⁻¹, so the mass of sulfur is $\\tfrac{32}{233} \\times 0.233 = 0.032$ g.\nSo the percentage of sulfur in the compound is $\\tfrac{0.032}{0.16} \\times 100 = 20\\%$."
    },
    {
      "id": "quantitative-analysis.p-mol-formula",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An organic compound contains 40.0% carbon, 6.67% hydrogen and the rest oxygen. Its molar mass is 60 g mol⁻¹. Find its empirical and molecular formulas.",
      "modelAnswer": "Oxygen is $100 - 40.0 - 6.67 = 53.3\\%$, and dividing by atomic masses gives C : H : O = 3.33 : 6.67 : 3.33, which simplifies to 1 : 2 : 1.\nSo the empirical formula is $\\ce{CH2O}$, with an empirical formula mass of 30 g mol⁻¹.\nThe molar mass is twice this, so the molecular formula is $\\ce{C2H4O2}$ (for example, acetic acid)."
    },
    {
      "id": "quantitative-analysis.p-case-carius",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In Carius' method, a known mass of an organic compound is heated with fuming nitric acid and silver nitrate in a sealed tube. The halogen forms a silver halide precipitate, which is filtered, dried and weighed. In one experiment, 0.25 g of a compound gave 0.287 g of AgCl. (Ag = 108, Cl = 35.5)",
      "parts": [
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-carius-1",
          "question": "The moles of AgCl formed are",
          "options": [
            {
              "text": "$8.1 \\times 10^{-3}$",
              "feedback": "Divide by AgCl's molar mass, 143.5."
            },
            {
              "text": "$2.0 \\times 10^{-2}$",
              "feedback": "Check the decimal: 0.287/143.5."
            },
            {
              "text": "$2.0 \\times 10^{-3}$",
              "correct": true,
              "feedback": "0.287 ÷ 143.5."
            },
            {
              "text": "$2.7 \\times 10^{-3}$",
              "feedback": "Divide by 143.5, not 108."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-carius-2",
          "question": "The mass of chlorine is",
          "options": [
            {
              "text": "0.216 g",
              "feedback": "That's the silver."
            },
            {
              "text": "0.035 g",
              "feedback": "2 × 10⁻³ × 35.5 = 0.071."
            },
            {
              "text": "0.071 g",
              "correct": true,
              "feedback": "2.0 × 10⁻³ × 35.5."
            },
            {
              "text": "0.287 g",
              "feedback": "That's the AgCl."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-carius-3",
          "question": "The percentage of chlorine in the compound is",
          "options": [
            {
              "text": "14.2%",
              "feedback": "0.071/0.25 = 0.284."
            },
            {
              "text": "28.4%",
              "correct": true,
              "feedback": "0.071/0.25 × 100."
            },
            {
              "text": "35.5%",
              "feedback": "That's the atomic mass."
            },
            {
              "text": "71%",
              "feedback": "Divide by 0.25 g."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantitative-analysis.p-case-carius-4",
          "question": "Fuming nitric acid is used to",
          "options": [
            {
              "text": "dissolve the silver halide",
              "feedback": "The halide must precipitate."
            },
            {
              "text": "oxidise the compound and release the halogen as halide ions",
              "correct": true,
              "feedback": "So it can precipitate with Ag⁺."
            },
            {
              "text": "act as an indicator",
              "feedback": "It oxidises the compound."
            },
            {
              "text": "reduce the silver nitrate",
              "feedback": "It's an oxidising agent."
            }
          ]
        }
      ]
    },
    {
      "id": "quantitative-analysis.p-carius-cl",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Describe Carius' method for estimating halogens. (b) 0.25 g of an organic compound gave 0.287 g of silver chloride. Find the percentage of chlorine. (Ag = 108, Cl = 35.5)",
      "modelAnswer": "(a) A known mass of the compound is heated with fuming nitric acid and silver nitrate in a sealed hard-glass tube (the Carius tube) in a furnace.\nThe carbon and hydrogen are oxidised, and the halogen forms a silver halide precipitate, which is filtered, washed, dried and weighed.\n(b) The molar mass of AgCl is 143.5 g mol⁻¹, so the moles of AgCl are $0.287/143.5 = 2.0 \\times 10^{-3}$ mol.\nThe mass of chlorine is $2.0 \\times 10^{-3} \\times 35.5 = 0.071$ g.\nSo the percentage of chlorine in the compound is $\\tfrac{0.071}{0.25} \\times 100 = 28.4\\%$."
    },
  ],
  // practice-bank:end
};
