import type { Topic } from "../../schema";
import { ar } from "../shared";

export const equilibriumConstant: Topic = {
  id: "equilibrium-constant",
  title: "The equilibrium constant",
  summary: "Start with any amounts of H₂, I₂ and HI: at equilibrium, one particular ratio always comes out the same.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Chemists ran $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ at 700 K many times, starting with different amounts each time. The equilibrium concentrations were different every time.",
        "But one combination always gave the same number: about 57.",
      ],
      question: {
        kind: "mcq",
        id: "equilibrium-constant.ratio",
        question: "Which combination stayed constant?",
        options: [
          { text: "$\\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]}$", correct: true, feedback: "Yes. Products over reactants, each raised to its coefficient." },
          { text: "$\\dfrac{[\\ce{HI}]}{[\\ce{H2}][\\ce{I2}]}$", feedback: "Close, but HI's coefficient is 2, so it must be squared." },
          { text: "$[\\ce{H2}] + [\\ce{I2}] + [\\ce{HI}]$", feedback: "A sum changes with the starting amounts. The constant is a ratio." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The constant combination was $\\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]}$. Products on top, reactants below.",
        "And notice the square: HI has a coefficient of 2 in the equation, so its concentration is raised to the power 2. The coefficients become the powers.",
      ],
    },
    {
      type: "name-it",
      intro: "Guldberg and Waage generalised this as the law of mass action.",
      term: "Equilibrium constant, Kc",
      statement:
        "For $\\ce{aA + bB <=> cC + dD}$, at a given temperature, the product of the equilibrium concentrations of the products, each raised to its coefficient, divided by the same for the reactants, is a constant (the **law of chemical equilibrium**).",
      formula: "K_c = \\dfrac{[\\ce{C}]^c[\\ce{D}]^d}{[\\ce{A}]^a[\\ce{B}]^b}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "equilibrium-constant.write-nh3",
        question: "Write $K_c$ for $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$.",
        options: [
          { text: "$\\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$", correct: true, feedback: "Yes. Products over reactants, each raised to its coefficient." },
          { text: "$\\dfrac{[\\ce{N2}][\\ce{H2}]^3}{[\\ce{NH3}]^2}$", feedback: "That's upside down: it's $1/K_c$, the constant for the reverse reaction. Products go on top." },
          { text: "$\\dfrac{2[\\ce{NH3}]}{[\\ce{N2}] \\times 3[\\ce{H2}]}$", feedback: "Coefficients become powers, not multipliers: $[\\ce{NH3}]^2$ and $[\\ce{H2}]^3$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "$K_c$ depends only on **temperature**, not on starting amounts.",
        "Handy rules: reverse the equation → $1/K_c$. Multiply the equation by $n$ → $K_c^n$. Halve it → $\\sqrt{K_c}$.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{H2 + I2 <=> 2HI}$ has $K_c = 57.0$ at 700 K."],
      question: {
        kind: "mcq",
        id: "equilibrium-constant.reverse",
        question: "What is $K_c$ for $\\ce{2HI <=> H2 + I2}$ at 700 K?",
        options: [
          { text: "57.0", feedback: "Reversing the equation swaps top and bottom, so K becomes its reciprocal." },
          { text: "0.0175", correct: true, feedback: "Yes. 1 ÷ 57.0." },
          { text: "−57.0", feedback: "K is never negative. Reversing gives 1/K." },
          { text: "7.55", feedback: "That's √57, which you'd get by halving the equation, not reversing it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "What about units? Written with concentrations, $K_c$ has units that depend on the equation: none for $\\ce{H2 + I2 <=> 2HI}$, but L² mol⁻² for ammonia synthesis.",
        "In the strict thermodynamic form, each concentration is divided by the standard value, 1 mol L⁻¹, so K is a pure number. Either way, K depends only on temperature.",
      ],
    },
    {
      type: "worked",
      problem: "At 700 K, an equilibrium mixture contains $[\\ce{H2}]$ = 0.10 M, $[\\ce{I2}]$ = 0.040 M and $[\\ce{HI}]$ = 0.48 M. Find $K_c$ for (a) $\\ce{H2 + I2 <=> 2HI}$, (b) $\\ce{2HI <=> H2 + I2}$ and (c) $\\ce{1/2H2 + 1/2I2 <=> HI}$.",
      steps: [
        "(a) $K_c$ = [HI]² ÷ ([H₂][I₂]) = 0.48² ÷ (0.10 × 0.040) = 0.2304 ÷ 0.0040 = 57.6.",
        "(b) Reversed equation: $K_c' = 1/K_c$ = 1 ÷ 57.6 = 0.0174.",
        "(c) Halved equation: $K_c'' = \\sqrt{K_c}$ = √57.6 = 7.59.",
      ],
      answer: "(a) 57.6; (b) 1.74 × 10⁻²; (c) 7.59. Always state the equation along with K.",
    },
    {
      type: "explain-it",
      id: "equilibrium-constant.explain-temp",
      prompt: "Why does the value of Kc depend only on temperature and not on the initial concentrations?",
      modelAnswer:
        "Whatever amounts you start with, the reaction adjusts until the forward and backward rates are equal. The ratio of product to reactant concentrations (each raised to its coefficient) that satisfies this balance is fixed for a given reaction at a given temperature. Changing temperature changes the rate constants of the forward and backward reactions differently, so K changes only with temperature.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "equilibrium-constant.exam-nh3",
          question: "Write the expression for $K_c$ for $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$.",
          modelAnswer: "$K_c = \\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "equilibrium-constant.exam-ar-reverse",
          question:
            "**Assertion (A):** $K_c$ for the reverse reaction is the reciprocal of $K_c$ for the forward reaction.\n**Reason (R):** Reversing a reaction interchanges the reactants and products in the equilibrium expression.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "equilibrium-constant.exam-half",
          question: "$K_c$ for $\\ce{N2 + 3H2 <=> 2NH3}$ is $K$. What is $K_c$ for $\\ce{1/2N2 + 3/2H2 <=> NH3}$?",
          modelAnswer: "The equation is halved, so $K_c' = K^{1/2} = \\sqrt{K}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "equilibrium-constant.exam-calc",
          question: "At equilibrium, $[\\ce{H2}] = 0.10$ M, $[\\ce{I2}] = 0.10$ M and $[\\ce{HI}] = 0.76$ M. $K_c$ for $\\ce{H2 + I2 <=> 2HI}$ is about:",
          options: [
            { text: "58", correct: true, feedback: "Yes. 0.76² ÷ (0.10 × 0.10) = 0.5776 ÷ 0.01 ≈ 58." },
            { text: "76", feedback: "HI must be squared: 0.76² = 0.5776." },
            { text: "7.6", feedback: "Square HI and divide by the product of H₂ and I₂ concentrations." },
            { text: "0.017", feedback: "That's products and reactants upside down." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Law of chemical equilibrium (mass action)", meaning: "At a given temperature, the ratio of product concentrations to reactant concentrations, each raised to its stoichiometric coefficient, is constant." },
        { term: "Equilibrium constant (Kc)", meaning: "The value of that ratio at equilibrium, in terms of molar concentrations." },
      ],
      formulas: [
        { tex: "K_c = \\dfrac{[\\ce{C}]^c[\\ce{D}]^d}{[\\ce{A}]^a[\\ce{B}]^b}", note: "For aA + bB ⇌ cC + dD.", units: "depend on $\\Delta n$ (often quoted without units)" },
        { tex: "K_{\\text{reverse}} = \\dfrac{1}{K},\\quad K_{n\\times} = K^n", note: "Manipulating equations." },
      ],
      points: [
        "Kc depends only on temperature.",
        "H₂ + I₂ ⇌ 2HI: Kc = 57.0 at 700 K.",
        "Products on top, reactants below; powers = coefficients.",
        "Adding two equations: multiply their K values.",
      ],
      mistakes: [
        "Don't include pure solids or liquids in $K$.",
        "Don't forget to raise concentrations to their coefficients.",
        "Don't change $K$ by changing concentration; only temperature changes it.",
      ],
      examTips: [
        "Write the balanced equation before the K expression.",
        "State the temperature when quoting a K value.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "equilibrium-constant.p-kc-nh3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c$ is",
      "options": [
        {
          "text": "$\\dfrac{[\\ce{N2}][\\ce{H2}]^3}{[\\ce{NH3}]^2}$",
          "feedback": "That's upside down: products go on top."
        },
        {
          "text": "$\\dfrac{[\\ce{NH3}]}{[\\ce{N2}][\\ce{H2}]}$",
          "feedback": "The coefficients must appear as powers."
        },
        {
          "text": "$\\dfrac{2[\\ce{NH3}]}{[\\ce{N2}] \\cdot 3[\\ce{H2}]}$",
          "feedback": "Coefficients are powers, not multipliers."
        },
        {
          "text": "$\\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$",
          "correct": true,
          "feedback": "Products over reactants, each raised to its coefficient."
        }
      ]
    },
    {
      "id": "equilibrium-constant.p-ar-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The equilibrium constant of a reaction changes with temperature.\n**Reason (R):** The equilibrium constant changes when the concentration of a reactant is changed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: changing a concentration shifts the equilibrium, but K stays the same."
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
      "id": "equilibrium-constant.p-write-kc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the expression for $K_c$ for (i) $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ and (ii) $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$.",
      "modelAnswer": "(i) For hydrogen iodide, $K_c = \\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]}$, with the HI concentration squared because of its coefficient 2.\n(ii) For the dissociation of phosphorus pentachloride, $K_c = \\dfrac{[\\ce{PCl3}][\\ce{Cl2}]}{[\\ce{PCl5}]}$."
    },
    {
      "id": "equilibrium-constant.p-case-size",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The size of an equilibrium constant tells us how far a reaction goes. At 298 K: $\\ce{H2 + Cl2 <=> 2HCl}$, $K_c \\approx 4 \\times 10^{31}$; $\\ce{N2 + O2 <=> 2NO}$, $K_c \\approx 5 \\times 10^{-31}$; $\\ce{H2 + I2 <=> 2HI}$ (at 700 K), $K_c \\approx 57$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-size-1",
          "question": "Which reaction goes almost to completion?",
          "options": [
            {
              "text": "$\\ce{H2 + I2}$",
              "feedback": "K = 57 leaves noticeable reactants."
            },
            {
              "text": "None of them",
              "feedback": "The HCl reaction does."
            },
            {
              "text": "$\\ce{H2 + Cl2}$",
              "correct": true,
              "feedback": "A huge K means products dominate."
            },
            {
              "text": "$\\ce{N2 + O2}$",
              "feedback": "Its K is tiny."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-size-2",
          "question": "For $\\ce{N2 + O2 <=> 2NO}$ at 298 K, the equilibrium mixture is",
          "options": [
            {
              "text": "almost all NO",
              "feedback": "K is very small."
            },
            {
              "text": "almost all nitrogen and oxygen",
              "correct": true,
              "feedback": "A tiny K means very little product."
            },
            {
              "text": "only NO and oxygen",
              "feedback": "Hardly any NO forms."
            },
            {
              "text": "half NO",
              "feedback": "K is far less than 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-size-3",
          "question": "In the $\\ce{H2 + I2}$ mixture at equilibrium, there are",
          "options": [
            {
              "text": "only reactants",
              "feedback": "Products are favoured."
            },
            {
              "text": "only products",
              "feedback": "K = 57 isn't that large."
            },
            {
              "text": "no molecules",
              "feedback": "Both are present."
            },
            {
              "text": "appreciable amounts of both reactants and products",
              "correct": true,
              "feedback": "K between about 10⁻³ and 10³."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-size-4",
          "question": "K for $\\ce{2HI <=> H2 + I2}$ at 700 K is about",
          "options": [
            {
              "text": "114",
              "feedback": "Invert, don't double."
            },
            {
              "text": "0.018",
              "correct": true,
              "feedback": "1/57 for the reverse reaction."
            },
            {
              "text": "57",
              "feedback": "Reversing the reaction inverts K."
            },
            {
              "text": "−57",
              "feedback": "K is never negative."
            }
          ]
        }
      ]
    },
    {
      "id": "equilibrium-constant.p-kp-kc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $K_p = K_c(RT)^x$, where x is",
      "options": [
        {
          "text": "3",
          "feedback": "Δn = 2 − 3 = −1."
        },
        {
          "text": "+1",
          "feedback": "Products minus reactants: 2 − 3."
        },
        {
          "text": "−1",
          "correct": true,
          "feedback": "Δn = 2 − 3."
        },
        {
          "text": "0",
          "feedback": "The number of gas moles changes."
        }
      ]
    },
    {
      "id": "equilibrium-constant.p-manipulate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ the equilibrium constant is K. Write the equilibrium constants for (i) $\\ce{2NH3 <=> N2 + 3H2}$ and (ii) $\\ce{1/2N2 + 3/2H2 <=> NH3}$.",
      "modelAnswer": "(i) Reversing a reaction inverts its equilibrium constant, so for the decomposition of ammonia it is $1/K$.\n(ii) Halving all the coefficients takes the square root of the constant, so for forming one mole of ammonia it is $\\sqrt{K}$."
    },
    {
      "id": "equilibrium-constant.p-pcl5-kp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "For $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, $K_c = 0.04$ mol L⁻¹ at 500 K. Find $K_p$. ($R = 0.0831$ L bar K⁻¹ mol⁻¹)",
      "modelAnswer": "The relation is $K_p = K_c(RT)^{\\Delta n}$, where Δn is the change in gas moles.\nHere one mole of gas gives two, so $\\Delta n = 2 - 1 = 1$.\nSo $K_p = 0.04 \\times 0.0831 \\times 500$, which gives $K_p \\approx 1.66$ bar."
    },
    {
      "id": "equilibrium-constant.p-case-kp",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For gas reactions, the equilibrium constant can be written with partial pressures ($K_p$) or concentrations ($K_c$). They are linked by $K_p = K_c(RT)^{\\Delta n}$, where Δn = moles of gaseous products − moles of gaseous reactants.",
      "parts": [
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-kp-1",
          "question": "For $\\ce{H2(g) + I2(g) <=> 2HI(g)}$",
          "options": [
            {
              "text": "$K_p = 0$",
              "feedback": "They're equal."
            },
            {
              "text": "$K_p > K_c$",
              "feedback": "Δn = 0 here."
            },
            {
              "text": "$K_p = K_c$",
              "correct": true,
              "feedback": "Δn = 0."
            },
            {
              "text": "$K_p < K_c$",
              "feedback": "They're equal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-kp-2",
          "question": "For $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, Δn is",
          "options": [
            {
              "text": "0",
              "feedback": "Gas moles increase."
            },
            {
              "text": "+1",
              "correct": true,
              "feedback": "2 − 1."
            },
            {
              "text": "−1",
              "feedback": "Products minus reactants."
            },
            {
              "text": "+2",
              "feedback": "2 − 1 = 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-kp-3",
          "question": "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_p = K_c \\times$",
          "options": [
            {
              "text": "RT",
              "feedback": "Δn = −2."
            },
            {
              "text": "1",
              "feedback": "Δn ≠ 0."
            },
            {
              "text": "$(RT)^{2}$",
              "feedback": "Δn is negative."
            },
            {
              "text": "$(RT)^{-2}$",
              "correct": true,
              "feedback": "Δn = −2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium-constant.p-case-kp-4",
          "question": "When using R = 0.0831, the pressures in $K_p$ are in",
          "options": [
            {
              "text": "atm",
              "feedback": "That needs 0.0821."
            },
            {
              "text": "pascal",
              "feedback": "That needs R = 8.314 with m³."
            },
            {
              "text": "bar",
              "correct": true,
              "feedback": "R in L bar K⁻¹ mol⁻¹."
            },
            {
              "text": "mm Hg",
              "feedback": "Use bar with 0.0831."
            }
          ]
        }
      ]
    },
    {
      "id": "equilibrium-constant.p-kp-derive",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Derive $K_p = K_c(RT)^{\\Delta n}$ for the general reaction $\\ce{aA + bB <=> cC + dD}$ (all gases). (b) For $\\ce{N2O4(g) <=> 2NO2(g)}$, $K_c = 4.6 \\times 10^{-3}$ mol L⁻¹ at 298 K. Find $K_p$. ($R = 0.0831$ L bar K⁻¹ mol⁻¹)",
      "modelAnswer": "(a) For an ideal gas, $p = \\dfrac{n}{V}RT = [\\text{X}]RT$, so each partial pressure equals the concentration times RT.\nSubstituting into $K_p = \\dfrac{p_C^c\\,p_D^d}{p_A^a\\,p_B^b}$ gives $K_p = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}(RT)^{(c+d)-(a+b)}$.\nSo $K_p = K_c(RT)^{\\Delta n}$, where Δn is the moles of gaseous products minus the moles of gaseous reactants.\n(b) For this reaction one mole of gas gives two, so $\\Delta n = 2 - 1 = 1$.\nSo $K_p = 4.6 \\times 10^{-3} \\times 0.0831 \\times 298$, which gives $K_p \\approx 0.114$ bar."
    },
  ],
  // practice-bank:end
};
