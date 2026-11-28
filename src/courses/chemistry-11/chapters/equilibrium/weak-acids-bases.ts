import type { Topic } from "../../schema";
import { ar } from "../shared";

export const weakAcidsBases: Topic = {
  id: "weak-acids-bases",
  title: "Weak acids and bases: Ka and Kb",
  summary: "0.1 M HCl has pH 1, but 0.1 M vinegar acid has pH about 2.9. Weak acids only partly ionise.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["0.1 M HCl has pH 1. 0.1 M acetic acid (the acid in vinegar) has pH about 2.9."],
      question: {
        kind: "mcq",
        id: "weak-acids-bases.acetic",
        question: "Why is acetic acid's pH higher at the same concentration?",
        options: [
          {
            text: "Only a small fraction of its molecules ionise",
            correct: true,
            feedback: "Yes. Acetic acid is weak: most molecules stay as CH₃COOH, giving far less H₃O⁺.",
          },
          { text: "It contains fewer hydrogen atoms", feedback: "It has more H atoms than HCl! What matters is how many ionise." },
          { text: "Vinegar is a base", feedback: "It's an acid, just a weak one." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Acid ionisation constant, Ka",
      statement:
        "For a weak acid $\\ce{HA + H2O <=> H3O+ + A-}$, $K_a = \\dfrac{[\\ce{H3O+}][\\ce{A-}]}{[\\ce{HA}]}$. A larger $K_a$ (smaller $\\text{p}K_a = -\\log K_a$) means a stronger acid. For a weak acid of concentration $c$ and degree of ionisation $\\alpha$:",
      formula: "\\begin{gathered} K_a \\approx c\\alpha^2 \\\\ [\\ce{H3O+}] = c\\alpha \\approx \\sqrt{K_a\\,c} \\end{gathered}",
    },
    {
      type: "derivation",
      title: "Ostwald's dilution law: Ka ≈ cα²",
      steps: [
        "Take a weak acid HA of concentration $c$, with a fraction $\\alpha$ ionised at equilibrium.",
        "$[\\ce{HA}] = c(1 - \\alpha)$, $[\\ce{H3O+}] = c\\alpha$, $[\\ce{A-}] = c\\alpha$.",
        "$K_a = \\dfrac{c\\alpha \\cdot c\\alpha}{c(1-\\alpha)} = \\dfrac{c\\alpha^2}{1-\\alpha}$.",
        "For a weak acid $\\alpha$ is small, so $1 - \\alpha \\approx 1$: $K_a \\approx c\\alpha^2$, giving $\\alpha = \\sqrt{K_a/c}$ and $[\\ce{H3O+}] = c\\alpha = \\sqrt{K_a c}$.",
      ],
      result: "\\alpha = \\sqrt{\\dfrac{K_a}{c}}",
    },
    {
      type: "predict",
      messages: ["Acetic acid: $K_a = 1.74 \\times 10^{-5}$, $c = 0.1$ M."],
      question: {
        kind: "mcq",
        id: "weak-acids-bases.ph",
        question: "What's its pH?",
        options: [
          { text: "About 2.88", correct: true, feedback: "Yes. [H₃O⁺] = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ M, so pH ≈ 2.88." },
          { text: "1", feedback: "That's if it ionised fully, like HCl." },
          { text: "About 5.76", feedback: "Square root! [H₃O⁺] = √(Ka c), not Ka × c." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Weak bases work the same way: $\\ce{B + H2O <=> BH+ + OH-}$, with $K_b$. Ammonia: $K_b = 1.77 \\times 10^{-5}$.",
        "For a conjugate acid–base pair, $K_a \\times K_b = K_w$, so $\\text{p}K_a + \\text{p}K_b = 14$ (at 298 K).",
        "**Polybasic acids** ionise in steps: $\\ce{H2CO3}$ has $K_{a1} > K_{a2}$, because removing $\\ce{H+}$ from a negative ion is harder.",
      ],
    },
    {
      type: "trap",
      messages: ["HF: $K_a = 3.5 \\times 10^{-4}$. HCN: $K_a = 4.9 \\times 10^{-10}$."],
      question: {
        kind: "mcq",
        id: "weak-acids-bases.compare",
        question: "Which is the stronger acid, and which has the larger pKa?",
        options: [
          { text: "HF is stronger; HCN has the larger pKa", correct: true, feedback: "Yes. Bigger Ka = stronger acid = smaller pKa." },
          { text: "HCN is stronger; HF has the larger pKa", feedback: "Ka for HF is much larger, so HF ionises more and is stronger." },
          { text: "HF is stronger and has the larger pKa", feedback: "pKa = −log Ka, so a bigger Ka gives a smaller pKa." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For 0.010 M acetic acid ($K_a$ = 1.74 × 10⁻⁵), find the degree of ionisation and the pH.",
      steps: [
        "$\\alpha = \\sqrt{K_a/c}$ = √(1.74 × 10⁻⁵ ÷ 0.010) = √(1.74 × 10⁻³) = 0.042, so about 4.2% is ionised.",
        "$[\\ce{H3O+}] = c\\alpha$ = 0.010 × 0.042 = 4.2 × 10⁻⁴ M.",
        "pH = −log(4.2 × 10⁻⁴) = 3.38.",
      ],
      answer: "α ≈ 0.042 (4.2%); pH ≈ 3.38. Diluting from 0.1 M to 0.01 M raised α, as Ostwald's law predicts.",
    },
    {
      type: "worked",
      problem: "Find the pH of 0.10 M ammonia ($K_b$ = 1.77 × 10⁻⁵), and $K_b$ for the acetate ion.",
      steps: [
        "Weak base: $[\\ce{OH-}] = \\sqrt{K_b c}$ = √(1.77 × 10⁻⁶) = 1.33 × 10⁻³ M.",
        "pOH = −log(1.33 × 10⁻³) = 2.88, so pH = 14 − 2.88 = 11.12.",
        "Acetate is the conjugate base of acetic acid: $K_b = K_w/K_a$ = 1.0 × 10⁻¹⁴ ÷ 1.74 × 10⁻⁵ = 5.7 × 10⁻¹⁰.",
      ],
      answer: "pH of 0.10 M NH₃ ≈ 11.1; $K_b$(acetate) ≈ 5.7 × 10⁻¹⁰, a very weak base, because acetic acid is a fairly weak acid.",
    },
    {
      type: "explain-it",
      id: "weak-acids-bases.explain-ka2",
      prompt: "Why is the second ionisation constant of a dibasic acid like H₂CO₃ always smaller than the first?",
      modelAnswer:
        "The first proton is removed from a neutral molecule (H₂CO₃), giving HCO₃⁻. The second must be removed from a negatively charged ion, which attracts the proton more strongly. It's harder to remove, so Ka₂ < Ka₁.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "weak-acids-bases.exam-relation",
          question: "Write the relation between $K_a$ and $K_b$ for a conjugate acid–base pair.",
          modelAnswer: "$K_a \\times K_b = K_w$ (= 1.0 × 10⁻¹⁴ at 298 K), i.e. pKa + pKb = 14.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "weak-acids-bases.exam-ar-ka2",
          question:
            "**Assertion (A):** $K_{a2}$ of $\\ce{H2CO3}$ is smaller than $K_{a1}$.\n**Reason (R):** It is more difficult to remove a proton from a negatively charged ion than from a neutral molecule.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "weak-acids-bases.exam-nh3",
          question: "Calculate the pH of 0.05 M ammonia ($K_b = 1.77 \\times 10^{-5}$).",
          modelAnswer:
            "[OH⁻] = √(Kb c) = √(1.77 × 10⁻⁵ × 0.05) = √(8.85 × 10⁻⁷) = 9.41 × 10⁻⁴ M.\npOH = 3.03; pH = 14 − 3.03 = 10.97.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "weak-acids-bases.exam-acetate",
          question: "$K_a$ of acetic acid is $1.74 \\times 10^{-5}$. $K_b$ of the acetate ion is:",
          options: [
            { text: "5.75 × 10⁻¹⁰", correct: true, feedback: "Yes. Kb = Kw ÷ Ka = 10⁻¹⁴ ÷ 1.74 × 10⁻⁵." },
            { text: "1.74 × 10⁻⁵", feedback: "Conjugate pairs have Ka × Kb = Kw, not Ka = Kb." },
            { text: "1.74 × 10⁻¹⁹", feedback: "Divide Kw by Ka, don't multiply." },
            { text: "5.75 × 10⁴", feedback: "That's 1/Ka. You need Kw/Ka." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ionisation constant (Ka / Kb)", meaning: "Equilibrium constant for the ionisation of a weak acid / weak base." },
        { term: "Degree of ionisation (α)", meaning: "Fraction of the total molecules that ionise." },
        { term: "pKa", meaning: "−log Ka; smaller pKa = stronger acid." },
      ],
      formulas: [
        { tex: "K_a = \\dfrac{[\\ce{H3O+}][\\ce{A-}]}{[\\ce{HA}]}", note: "Weak acid HA.", units: "mol L⁻¹" },
        { tex: "[\\ce{H3O+}] \\approx \\sqrt{K_a c},\\quad \\alpha \\approx \\sqrt{K_a/c}", note: "When α is small.", units: "$\\alpha$: no unit" },
        { tex: "K_a \\times K_b = K_w,\\quad \\text{p}K_a + \\text{p}K_b = 14", note: "Conjugate pair, 298 K." },
      ],
      points: [
        "Ka values: HF 3.5 × 10⁻⁴, HCOOH 1.8 × 10⁻⁴, CH₃COOH 1.74 × 10⁻⁵, HCN 4.9 × 10⁻¹⁰.",
        "Kb: NH₃ 1.77 × 10⁻⁵; aniline 4.27 × 10⁻¹⁰.",
        "0.1 M acetic acid: pH ≈ 2.88.",
        "Polybasic: Ka₁ > Ka₂ > Ka₃.",
      ],
      mistakes: [
        "Don't treat weak acids as fully ionised.",
        "Don't use $\\sqrt{K_a c}$ when α is large (> 5%).",
      ],
      examTips: [
        "Check the approximation: if α < 5%, √(Ka c) is fine.",
        "For bases, find [OH⁻] first, then convert to pH.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "weak-acids-bases.p-ostwald",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For a weak acid of concentration c, the degree of ionisation α is approximately",
      "options": [
        {
          "text": "$\\sqrt{K_a c}$",
          "feedback": "That gives [H⁺], not α."
        },
        {
          "text": "$\\sqrt{K_a/c}$",
          "correct": true,
          "feedback": "Ostwald's dilution law."
        },
        {
          "text": "$K_a/c$",
          "feedback": "Take the square root."
        },
        {
          "text": "$K_a c$",
          "feedback": "α = √(Ka/c)."
        }
      ]
    },
    {
      "id": "weak-acids-bases.p-ar-dilution",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The degree of ionisation of acetic acid decreases on dilution.\n**Reason (R):** For a weak acid, $\\alpha \\approx \\sqrt{K_a/c}$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: smaller c gives larger α."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "weak-acids-bases.p-formic",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the pH of 0.05 M formic acid ($K_a = 1.8 \\times 10^{-4}$).",
      "modelAnswer": "For a weak acid $[\\ce{H+}] \\approx \\sqrt{K_a c} = \\sqrt{1.8 \\times 10^{-4} \\times 0.05} = \\sqrt{9 \\times 10^{-6}} = 3 \\times 10^{-3}$ M.\nSo the pH of the formic acid solution is $-\\log(3 \\times 10^{-3}) = 3 - 0.48$, about 2.52."
    },
    {
      "id": "weak-acids-bases.p-case-acetic",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Acetic acid is a weak acid: $\\ce{CH3COOH <=> H+ + CH3COO-}$, $K_a = 1.8 \\times 10^{-5}$ at 298 K. In a 0.1 M solution only a small fraction of the molecules is ionised.",
      "parts": [
        {
          "kind": "mcq",
          "id": "weak-acids-bases.p-case-acetic-1",
          "question": "The degree of ionisation in 0.1 M acetic acid is about",
          "options": [
            {
              "text": "0.018%",
              "feedback": "α = √(Ka/c)."
            },
            {
              "text": "1.3%",
              "correct": true,
              "feedback": "√(1.8 × 10⁻⁵/0.1) ≈ 0.0134."
            },
            {
              "text": "13%",
              "feedback": "Check the square root."
            },
            {
              "text": "100%",
              "feedback": "That's a strong acid."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "weak-acids-bases.p-case-acetic-2",
          "question": "$[\\ce{H+}]$ in this solution is about",
          "options": [
            {
              "text": "$1.3 \\times 10^{-2}$ M",
              "feedback": "Multiply α by 0.1."
            },
            {
              "text": "$1.3 \\times 10^{-3}$ M",
              "correct": true,
              "feedback": "αc."
            },
            {
              "text": "$1.8 \\times 10^{-5}$ M",
              "feedback": "That's Ka."
            },
            {
              "text": "0.1 M",
              "feedback": "That's for full ionisation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "weak-acids-bases.p-case-acetic-3",
          "question": "Diluting the solution makes the degree of ionisation",
          "options": [
            {
              "text": "zero",
              "feedback": "It rises."
            },
            {
              "text": "larger",
              "correct": true,
              "feedback": "α rises as c falls."
            },
            {
              "text": "smaller",
              "feedback": "Ostwald's law: α ∝ 1/√c."
            },
            {
              "text": "unchanged",
              "feedback": "It depends on c."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "weak-acids-bases.p-case-acetic-4",
          "question": "Compared with 0.1 M HCl, the pH of 0.1 M acetic acid is",
          "options": [
            {
              "text": "7",
              "feedback": "It's still acidic."
            },
            {
              "text": "higher (about 2.9 vs 1)",
              "correct": true,
              "feedback": "Fewer H⁺ ions."
            },
            {
              "text": "the same",
              "feedback": "Acetic acid is weak."
            },
            {
              "text": "lower",
              "feedback": "Acetic acid gives fewer H⁺."
            }
          ]
        }
      ]
    },
    {
      "id": "weak-acids-bases.p-ammonia",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State Ostwald's dilution law for a weak base. (b) Find the degree of ionisation, $[\\ce{OH-}]$ and pH of 0.01 M ammonia ($K_b = 1.8 \\times 10^{-5}$). (c) What happens to α on diluting the solution tenfold?",
      "modelAnswer": "(a) For a weak base of concentration c, $K_b = \\dfrac{c\\alpha^2}{1-\\alpha} \\approx c\\alpha^2$, so the degree of ionisation is $\\alpha \\approx \\sqrt{K_b/c}$.\n(b) Here $\\alpha = \\sqrt{1.8 \\times 10^{-5}/0.01} = \\sqrt{1.8 \\times 10^{-3}}$, which is about 0.042, so 4.2% of the ammonia is ionised.\nThe hydroxide concentration is $\\alpha c \\approx 4.2 \\times 10^{-4}$ M, so the pOH is about 3.37.\nSo the pH of the ammonia solution is about $14 - 3.37 = 10.63$.\n(c) Diluting tenfold makes c ten times smaller, so α increases by a factor of $\\sqrt{10}$, to about 13%."
    },
    {
      "id": "weak-acids-bases.p-ka-kb",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Show that $K_a \\times K_b = K_w$ for a conjugate acid–base pair. Find $K_b$ for the acetate ion, given $K_a$ of acetic acid = $1.8 \\times 10^{-5}$.",
      "modelAnswer": "For the acid, $K_a = \\dfrac{[\\ce{H+}][\\ce{A-}]}{[\\ce{HA}]}$; for its conjugate base, $K_b = \\dfrac{[\\ce{HA}][\\ce{OH-}]}{[\\ce{A-}]}$.\nMultiplying the two cancels [HA] and [A⁻], leaving $K_aK_b = [\\ce{H+}][\\ce{OH-}] = K_w$.\nSo for the acetate ion, $K_b = 10^{-14}/(1.8 \\times 10^{-5})$, which is about $5.6 \\times 10^{-10}$."
    },
  ],
  // practice-bank:end
};
