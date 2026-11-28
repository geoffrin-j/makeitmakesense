import type { Topic } from "../../schema";
import { ar } from "../shared";

export const saltHydrolysis: Topic = {
  id: "salt-hydrolysis",
  title: "Hydrolysis of salts",
  summary: "Sodium acetate solution is basic and ammonium chloride is acidic, even though both are 'salts'.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Dissolve sodium acetate ($\\ce{CH3COONa}$) in pure water and test it with red litmus."],
      question: {
        kind: "mcq",
        id: "salt-hydrolysis.acetate",
        question: "What happens?",
        options: [
          { text: "It turns blue: the solution is basic", correct: true, feedback: "Yes. Acetate ions react with water to make OH⁻." },
          { text: "Nothing: salts are always neutral", feedback: "Only salts of strong acids with strong bases are neutral." },
          { text: "It turns redder: acidic", feedback: "Acetate is the conjugate base of a weak acid, so it makes the solution basic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why should a salt change pH at all? Acetate is the conjugate base of a **weak** acid, so it's strong enough to pull a proton off water, leaving $\\ce{OH-}$ behind.",
        "Chloride is the conjugate base of a **strong** acid (HCl), so it's far too weak to do that. Ions from strong acids and bases just float about without reacting.",
      ],
    },
    {
      type: "name-it",
      term: "Salt hydrolysis",
      statement:
        "The reaction of a salt's cation or anion with water, changing the pH. Salt of a **strong acid + strong base** (NaCl): no hydrolysis, pH 7. **Weak acid + strong base** ($\\ce{CH3COONa}$): the anion hydrolyses, so the solution is basic. **Strong acid + weak base** ($\\ce{NH4Cl}$): the cation hydrolyses, so it's acidic. **Weak acid + weak base** ($\\ce{CH3COONH4}$): both hydrolyse; pH depends on $\\text{p}K_a$ vs $\\text{p}K_b$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "salt-hydrolysis.neutral",
        question: "Which salt gives a neutral solution in water?",
        options: [
          { text: "NaCl", correct: true, feedback: "Yes. Na⁺ and Cl⁻ come from a strong base and a strong acid, so neither reacts with water." },
          { text: "$\\ce{CH3COONa}$", feedback: "Acetate comes from a weak acid, so it takes protons from water and makes OH⁻: basic." },
          { text: "$\\ce{NH4Cl}$", feedback: "Ammonium comes from a weak base, so it gives protons to water: acidic." },
          { text: "$\\ce{Na2CO3}$", feedback: "Carbonate comes from a weak acid and hydrolyses to give OH⁻: basic (washing soda feels slippery)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Acetate: $\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$. Ammonium: $\\ce{NH4+ + H2O <=> NH4OH + H+}$.",
        "Formulas: weak acid/strong base salt: $\\text{pH} = 7 + \\tfrac{1}{2}(\\text{p}K_a + \\log c)$. Weak acid/weak base salt: $\\text{pH} = 7 + \\tfrac{1}{2}(\\text{p}K_a - \\text{p}K_b)$.",
      ],
    },
    {
      type: "predict",
      messages: ["Ammonium chloride, $\\ce{NH4Cl}$: from HCl (strong) and $\\ce{NH4OH}$ (weak)."],
      question: {
        kind: "mcq",
        id: "salt-hydrolysis.nh4cl",
        question: "Its solution is:",
        options: [
          { text: "Acidic", correct: true, feedback: "Yes. NH₄⁺ hydrolyses to release H⁺." },
          { text: "Basic", feedback: "The weak partner is the base, so its conjugate acid (NH₄⁺) makes the solution acidic." },
          { text: "Neutral", feedback: "Only strong acid + strong base salts are neutral." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Ammonium acetate: acetic acid ($\\text{p}K_a$ 4.76) and ammonia ($\\text{p}K_b$ 4.75)."],
      question: {
        kind: "mcq",
        id: "salt-hydrolysis.ammonium-acetate",
        question: "What's the pH of its solution?",
        options: [
          { text: "About 7", correct: true, feedback: "Yes. pH = 7 + ½(4.76 − 4.75) ≈ 7.01. Both ions hydrolyse about equally." },
          { text: "Strongly acidic", feedback: "Both ions hydrolyse, and almost equally, so the effects cancel." },
          { text: "Strongly basic", feedback: "pKa and pKb are nearly equal, so the solution is nearly neutral." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the pH of (a) 0.10 M sodium acetate (p$K_a$ of acetic acid 4.76) and (b) 0.10 M ammonium chloride (p$K_b$ of ammonia 4.75).",
      steps: [
        "(a) Weak acid / strong base salt: pH = 7 + ½(p$K_a$ + log $c$) = 7 + ½(4.76 + log 0.10) = 7 + ½(4.76 − 1) = 8.88.",
        "(b) Strong acid / weak base salt: pH = 7 − ½(p$K_b$ + log $c$).",
        "= 7 − ½(4.75 − 1) = 7 − 1.875 = 5.13.",
      ],
      answer: "(a) pH ≈ 8.9 (basic); (b) pH ≈ 5.1 (acidic).",
    },
    {
      type: "explain-it",
      id: "salt-hydrolysis.explain-na2co3",
      prompt: "Explain why an aqueous solution of sodium carbonate is basic.",
      modelAnswer:
        "Na₂CO₃ is the salt of a strong base (NaOH) and a weak acid (H₂CO₃). Na⁺ doesn't react with water, but CO₃²⁻ is the conjugate base of a weak acid and hydrolyses: CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻. The OH⁻ produced makes the solution basic.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "salt-hydrolysis.exam-kno3",
          question: "Predict whether solutions of (a) KNO₃ and (b) $\\ce{CH3COONa}$ are acidic, basic or neutral.",
          modelAnswer: "(a) Neutral (strong acid + strong base). (b) Basic (weak acid + strong base).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "salt-hydrolysis.exam-ar-nh4cl",
          question:
            "**Assertion (A):** An aqueous solution of $\\ce{NH4Cl}$ is acidic.\n**Reason (R):** $\\ce{NH4+}$ ions hydrolyse to produce $\\ce{H+}$ ions.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "salt-hydrolysis.exam-ph",
          question: "Calculate the pH of 0.1 M sodium acetate. ($\\text{p}K_a$ of acetic acid = 4.76)",
          modelAnswer: "pH = 7 + ½(pKa + log c) = 7 + ½(4.76 + log 0.1) = 7 + ½(4.76 − 1) = 7 + 1.88 = 8.88.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "salt-hydrolysis.exam-acidic",
          question: "Which salt gives a solution with pH below 7?",
          options: [
            { text: "NaCl", feedback: "Strong acid + strong base: neutral." },
            { text: "$\\ce{CH3COONa}$", feedback: "Weak acid + strong base: basic." },
            { text: "$\\ce{NH4Cl}$", correct: true, feedback: "Yes. Strong acid + weak base: acidic." },
            { text: "$\\ce{Na2CO3}$", feedback: "Weak acid + strong base: basic." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Salt hydrolysis", meaning: "Interaction of a salt's cation, anion or both with water, changing the pH of the solution." },
      ],
      formulas: [
        { tex: "\\text{pH} = 7 + \\tfrac{1}{2}(\\text{p}K_a + \\log c)", note: "Weak acid + strong base salt (basic)." },
        { tex: "\\text{pH} = 7 - \\tfrac{1}{2}(\\text{p}K_b + \\log c)", note: "Strong acid + weak base salt (acidic)." },
        { tex: "\\text{pH} = 7 + \\tfrac{1}{2}(\\text{p}K_a - \\text{p}K_b)", note: "Weak acid + weak base salt (independent of c)." },
      ],
      points: [
        "Strong acid + strong base (NaCl, KNO₃): neutral, pH 7.",
        "Weak acid + strong base (CH₃COONa, Na₂CO₃): basic.",
        "Strong acid + weak base (NH₄Cl, CuSO₄): acidic.",
        "Weak acid + weak base (CH₃COONH₄): depends on pKa vs pKb (≈ 7 here).",
      ],
      mistakes: [
        "Don't say every salt solution is neutral.",
        "Don't use the weak-acid salt formula for a weak-base salt.",
      ],
      examTips: [
        "First identify the parent acid and base and whether each is strong or weak.",
        "Write the hydrolysis equation for the ion that reacts.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "salt-hydrolysis.p-nature",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Predict whether aqueous solutions of $\\ce{NH4Cl}$, $\\ce{CH3COONa}$ and $\\ce{KNO3}$ are acidic, basic or neutral. Give a reason for each.",
      "modelAnswer": "$\\ce{NH4Cl}$ is the salt of a weak base and a strong acid, so $\\ce{NH4+}$ hydrolyses to give $\\ce{H3O+}$ and the solution is acidic.\n$\\ce{CH3COONa}$ is the salt of a weak acid and a strong base, so the acetate ion hydrolyses to give $\\ce{OH-}$ and the solution is basic.\n$\\ce{KNO3}$ comes from a strong acid and a strong base, so neither ion hydrolyses and the solution is neutral."
    },
    {
      "id": "salt-hydrolysis.p-ar-carbonate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** An aqueous solution of sodium carbonate is basic.\n**Reason (R):** Sodium carbonate is the salt of a strong acid and a weak base.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: it's the salt of a weak acid and a strong base."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "salt-hydrolysis.p-acetate-ph",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Find the pH of 0.1 M sodium acetate solution. ($pK_a$ of acetic acid = 4.74)",
      "modelAnswer": "The acetate ion hydrolyses: $\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$, so the solution is basic.\nFor a salt of a weak acid and a strong base, $\\text{pH} = 7 + \\tfrac{1}{2}(pK_a + \\log c)$.\nSo the pH is $7 + \\tfrac{1}{2}(4.74 + \\log 0.1) = 7 + \\tfrac{1}{2}(3.74)$, about 8.87."
    },
    {
      "id": "salt-hydrolysis.p-case-salts",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The pH of a salt solution depends on the acid and base it comes from. For a salt of a weak acid and a weak base, such as ammonium acetate, $\\text{pH} = 7 + \\tfrac{1}{2}(pK_a - pK_b)$, independent of concentration. ($pK_a$ of acetic acid = 4.76; $pK_b$ of ammonia = 4.75)",
      "parts": [
        {
          "kind": "mcq",
          "id": "salt-hydrolysis.p-case-salts-1",
          "question": "The pH of ammonium acetate solution is about",
          "options": [
            {
              "text": "2.4",
              "feedback": "The two hydrolyses almost cancel."
            },
            {
              "text": "4.76",
              "feedback": "Use the formula."
            },
            {
              "text": "7.0",
              "correct": true,
              "feedback": "7 + ½(4.76 − 4.75) ≈ 7.01."
            },
            {
              "text": "9.25",
              "feedback": "That's pKa of NH₄⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "salt-hydrolysis.p-case-salts-2",
          "question": "In ammonium acetate solution",
          "options": [
            {
              "text": "only NH₄⁺ hydrolyses",
              "feedback": "Acetate does too."
            },
            {
              "text": "only acetate hydrolyses",
              "feedback": "NH₄⁺ does too."
            },
            {
              "text": "neither ion hydrolyses",
              "feedback": "Both come from weak partners."
            },
            {
              "text": "both ions hydrolyse",
              "correct": true,
              "feedback": "NH₄⁺ gives H⁺ and acetate gives OH⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "salt-hydrolysis.p-case-salts-3",
          "question": "A solution of $\\ce{NH4Cl}$ is acidic because",
          "options": [
            {
              "text": "it contains OH⁻",
              "feedback": "It's acidic."
            },
            {
              "text": "NH₄⁺ hydrolyses to give H₃O⁺",
              "correct": true,
              "feedback": "Cl⁻ doesn't hydrolyse."
            },
            {
              "text": "Cl⁻ hydrolyses to give HCl",
              "feedback": "Cl⁻ is the conjugate of a strong acid."
            },
            {
              "text": "NH₄Cl is a strong acid",
              "feedback": "It's a salt."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "salt-hydrolysis.p-case-salts-4",
          "question": "Diluting ammonium acetate solution makes its pH",
          "options": [
            {
              "text": "become 14",
              "feedback": "It stays near 7."
            },
            {
              "text": "rise",
              "feedback": "It's independent of c."
            },
            {
              "text": "fall",
              "feedback": "It's independent of c."
            },
            {
              "text": "stay about the same",
              "correct": true,
              "feedback": "The formula has no concentration term."
            }
          ]
        }
      ]
    },
    {
      "id": "salt-hydrolysis.p-nh4cl-ph",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Write the hydrolysis reaction of ammonium chloride. (b) Show that its hydrolysis constant is $K_h = K_w/K_b$. (c) Show that $[\\ce{H+}] = \\sqrt{K_hc}$. (d) Find the pH of 0.1 M $\\ce{NH4Cl}$ ($pK_b$ of ammonia = 4.74).",
      "modelAnswer": "(a) The ammonium ion reacts with water: $\\ce{NH4+ + H2O <=> NH3 + H3O+}$, so the solution is acidic; the chloride ion doesn't react.\n(b) $K_h = \\dfrac{[\\ce{NH3}][\\ce{H3O+}]}{[\\ce{NH4+}]}$; multiplying top and bottom by $[\\ce{OH-}]$ gives $K_h = K_w/K_b$.\n(c) Since $[\\ce{NH3}] = [\\ce{H3O+}]$ and nearly all the ammonium stays unhydrolysed, $K_h \\approx [\\ce{H+}]^2/c$, so $[\\ce{H+}] = \\sqrt{K_hc}$.\nTaking logs gives $\\text{pH} = 7 - \\tfrac{1}{2}(pK_b + \\log c)$ for a salt of a weak base and a strong acid.\n(d) For 0.1 M ammonium chloride, $\\text{pH} = 7 - \\tfrac{1}{2}(4.74 - 1) = 7 - 1.87$, which is about 5.13."
    },
  ],
  // practice-bank:end
};
