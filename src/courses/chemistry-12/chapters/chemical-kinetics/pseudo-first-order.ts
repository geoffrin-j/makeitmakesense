import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pseudoFirstOrder: Topic = {
  id: "pseudo-first-order",
  title: "Pseudo first-order reactions",
  summary: "Ethyl acetate reacts with water, but there's so much water that its concentration barely changes. The reaction behaves as if only the ester mattered.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["$\\ce{CH3COOC2H5 + H2O ->[H+] CH3COOH + C2H5OH}$. You mix 0.01 mol of ester with 10 mol of water."],
      question: {
        kind: "mcq",
        id: "pseudo-first-order.water",
        question: "By the end, how much has [H₂O] changed?",
        options: [
          {
            text: "Hardly at all: only 0.01 mol of 10 mol is used, a 0.1% change",
            correct: true,
            feedback: "Yes. Water's concentration stays effectively constant, so it drops out of the rate law.",
          },
          { text: "It halves", feedback: "Only 0.01 mol of the 10 mol of water can react." },
          { text: "It falls to zero", feedback: "There's a thousand times more water than ester." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The true rate law is second order: Rate $= k'[\\ce{CH3COOC2H5}][\\ce{H2O}]$. But [H₂O] is so large it hardly changes, so we can fold it into the constant: $k = k'[\\ce{H2O}]$.",
        "Then Rate $= k[\\ce{CH3COOC2H5}]$: it looks first order. Reactions like this are called **pseudo first order**.",
      ],
    },
    {
      type: "name-it",
      term: "Pseudo first-order reaction",
      statement:
        "A **pseudo first-order** reaction is one whose true order is higher than one but which behaves as first order because one reactant is present in such large excess that its concentration remains practically constant. Examples: acid hydrolysis of ethyl acetate, and **inversion of cane sugar**: $\\ce{C12H22O11 + H2O ->[H+] C6H12O6 (glucose) + C6H12O6 (fructose)}$, with Rate $= k[\\ce{C12H22O11}]$.",
    },
    {
      type: "predict",
      messages: ["A pseudo first-order hydrolysis has an observed rate constant k = 4.0 × 10⁻⁴ s⁻¹ in water, where [H₂O] ≈ 55.5 mol L⁻¹."],
      question: {
        kind: "mcq",
        id: "pseudo-first-order.kprime",
        question: "The true second-order rate constant k′ is about",
        options: [
          { text: "7.2 × 10⁻⁶ L mol⁻¹ s⁻¹", correct: true, feedback: "Yes. k′ = k/[H₂O] = 4.0 × 10⁻⁴ / 55.5." },
          { text: "4.0 × 10⁻⁴ L mol⁻¹ s⁻¹", feedback: "That's the observed k, which includes [H₂O]." },
          { text: "2.2 × 10⁻² L mol⁻¹ s⁻¹", feedback: "Divide by [H₂O], don't multiply." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In the acid hydrolysis of methyl acetate (pseudo first order), the ester concentration falls from 0.60 to 0.15 mol L⁻¹ in 40 minutes. Find the rate constant and half-life.",
      steps: [
        "Treat it as first order: $k = \\dfrac{2.303}{40}\\log\\dfrac{0.60}{0.15}$ $= \\dfrac{2.303 \\times 0.602}{40}$.",
        "$k = 0.0347$ min⁻¹.",
        "$t_{1/2} = \\dfrac{0.693}{0.0347}$ $= 20$ min. (Check: 0.60 → 0.30 → 0.15 is two half-lives in 40 minutes.)",
      ],
      answer: "k = 0.0347 min⁻¹; t½ = 20 minutes.",
    },
    {
      type: "trap",
      messages: ["A student says: \"Inversion of cane sugar is a first-order reaction, so its molecularity is one.\""],
      question: {
        kind: "mcq",
        id: "pseudo-first-order.molecularity",
        question: "What's the flaw?",
        options: [
          {
            text: "It's only pseudo first order: sucrose and water both react, so the step involves two molecules",
            correct: true,
            feedback: "Yes. The observed order is 1 because water is in excess; the reaction itself is bimolecular.",
          },
          { text: "There is no flaw", feedback: "Water takes part too; it just doesn't show up in the rate law." },
          { text: "Molecularity is always zero for sugar reactions", feedback: "Molecularity is never zero." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "pseudo-first-order.explain",
      prompt: "What is a pseudo first-order reaction? Explain with the example of the acid hydrolysis of ethyl acetate.",
      modelAnswer:
        "A pseudo first-order reaction is one that is really of higher order but behaves as first order because one reactant is in large excess, so its concentration hardly changes. In the acid hydrolysis of ethyl acetate, CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, the true rate law is rate = k′[ester][H₂O], which is second order. Water is the solvent and is present in large excess (for example 10 mol of water to 0.01 mol of ester), so [H₂O] stays practically constant. Writing k = k′[H₂O], the rate becomes k[ester], so the reaction follows first-order kinetics.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pseudo-first-order.exam-example",
          question: "Give one example of a pseudo first-order reaction.",
          modelAnswer: "Inversion of cane sugar (or acid hydrolysis of ethyl acetate).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pseudo-first-order.exam-ar",
          question:
            "**Assertion (A):** Hydrolysis of ethyl acetate in dilute acid follows first-order kinetics.\n**Reason (R):** Water is present in large excess, so its concentration remains nearly constant.",
          options: ar(0, [
            "Correct. Constant [H₂O] is absorbed into k.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pseudo-first-order.exam-sucrose",
          question: "Write the equation for the inversion of cane sugar and its rate law.",
          modelAnswer: "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose), in the presence of H⁺.\nRate = k[C₁₂H₂₂O₁₁], because water is in large excess.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pseudo-first-order.exam-why",
          question: "If ethyl acetate and water were mixed in equal molar amounts in an inert solvent, the hydrolysis would follow",
          options: [
            { text: "second-order kinetics", correct: true, feedback: "Yes. With no excess, [H₂O] changes too, and its true order shows." },
            { text: "first-order kinetics", feedback: "Only when water is in large excess." },
            { text: "zero-order kinetics", feedback: "Both concentrations affect the rate." },
            { text: "no kinetics at all", feedback: "It still reacts at a measurable rate." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Pseudo first-order reaction", meaning: "A reaction of higher order that behaves as first order because one reactant is in large excess and its concentration stays nearly constant." }],
      formulas: [{ tex: "\\text{Rate} = k'[\\ce{A}][\\ce{H2O}] = k[\\ce{A}],\\ \\ k = k'[\\ce{H2O}]", note: "Water in excess." }],
      points: [
        "Acid hydrolysis of ethyl acetate: rate = k[CH₃COOC₂H₅].",
        "Inversion of cane sugar: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose (H⁺); rate = k[C₁₂H₂₂O₁₁].",
        "Use first-order equations (t½ = 0.693/k) for them.",
      ],
      mistakes: ["Pseudo first order is not the same as molecularity one.", "The observed k includes the excess reactant's concentration."],
      examTips: ["Explain with numbers: 0.01 mol ester in 10 mol water changes [H₂O] by only 0.1%."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pseudo-first-order.p-define-pseudo",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a pseudo first-order reaction? Give one example.",
      "modelAnswer": "A pseudo first-order reaction is one of higher order that behaves as first order because one reactant is in large excess, so its concentration stays practically constant.\nAn example is the acid hydrolysis of ethyl acetate, CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, with water in excess."
    },
    {
      "id": "pseudo-first-order.p-ar-sucrose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Inversion of cane sugar is a pseudo first-order reaction.\n**Reason (R):** Inversion of cane sugar gives equal amounts of glucose and fructose.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it's pseudo first order because water is in excess."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R isn't the reason."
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
      "id": "pseudo-first-order.p-case-ester",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Methyl acetate is hydrolysed in dilute HCl: $\\ce{CH3COOCH3 + H2O -> CH3COOH + CH3OH}$. The ester concentration falls from 0.40 to 0.10 mol L⁻¹ in 60 minutes. Water is present in large excess.",
      "parts": [
        {
          "kind": "mcq",
          "id": "pseudo-first-order.p-case-ester-1",
          "question": "The reaction is",
          "options": [
            {
              "text": "zero order",
              "feedback": "The rate depends on [ester]."
            },
            {
              "text": "pseudo first order",
              "correct": true,
              "feedback": "Water's concentration stays nearly constant."
            },
            {
              "text": "third order",
              "feedback": "It behaves as first order."
            },
            {
              "text": "truly first order with molecularity 1",
              "feedback": "Water takes part, so it's bimolecular."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pseudo-first-order.p-case-ester-2",
          "question": "The observed rate constant is about",
          "options": [
            {
              "text": "0.0462 min⁻¹",
              "feedback": "0.40 → 0.10 is two half-lives in 60 min, not in 30."
            },
            {
              "text": "0.0231 min⁻¹",
              "correct": true,
              "feedback": "(2.303/60) log 4."
            },
            {
              "text": "0.0050 min⁻¹",
              "feedback": "That's zero-order thinking: 0.30/60."
            },
            {
              "text": "0.0693 min⁻¹",
              "feedback": "That's for t½ = 10 min."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pseudo-first-order.p-case-ester-3",
          "question": "The half-life is",
          "options": [
            {
              "text": "60 minutes",
              "feedback": "In 60 min the ester falls to a quarter."
            },
            {
              "text": "45 minutes",
              "feedback": "0.693 ÷ 0.0231 = 30."
            },
            {
              "text": "30 minutes",
              "correct": true,
              "feedback": "Two half-lives in 60 minutes."
            },
            {
              "text": "15 minutes",
              "feedback": "Two halvings take 60 min."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pseudo-first-order.p-case-ester-4",
          "question": "HCl in this reaction acts as",
          "options": [
            {
              "text": "a reactant",
              "feedback": "Its amount doesn't change."
            },
            {
              "text": "an inhibitor",
              "feedback": "It speeds up the hydrolysis."
            },
            {
              "text": "a catalyst",
              "correct": true,
              "feedback": "It isn't used up."
            },
            {
              "text": "a product",
              "feedback": "It's added at the start."
            }
          ]
        }
      ]
    },
    {
      "id": "pseudo-first-order.p-ar-excess",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Acid hydrolysis of methyl acetate in a large excess of water follows first-order kinetics, though its molecularity is two.\n**Reason (R):** The concentration of water hardly changes, so it is absorbed into the rate constant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
      "id": "pseudo-first-order.p-pseudo-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain what is meant by a pseudo first-order reaction using the acid hydrolysis of an ester. The observed rate constant in water (55.5 mol L⁻¹) is 4.0 × 10⁻⁴ s⁻¹. Calculate the true second-order rate constant and the half-life, and explain whether the half-life would change if the ester concentration were doubled.",
      "modelAnswer": "In the acid hydrolysis CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, the true rate law is rate = k′[ester][H₂O], second order.\nWater is in large excess, so [H₂O] stays nearly constant and rate = k[ester] with k = k′[H₂O]: the reaction behaves as first order.\nk′ = k/[H₂O] = 4.0 × 10⁻⁴ ÷ 55.5 = 7.2 × 10⁻⁶ L mol⁻¹ s⁻¹.\nt½ = 0.693/k = 0.693 ÷ 4.0 × 10⁻⁴ ≈ 1733 s (about 29 minutes).\nDoubling the ester concentration wouldn't change t½, as it is first order in the ester (as long as water stays in excess)."
    },
  ],
  // practice-bank:end
};
