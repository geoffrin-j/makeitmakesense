import type { Topic } from "../../schema";
import { ar } from "../shared";

export const solubilityProduct: Topic = {
  id: "solubility-product",
  title: "Solubility product",
  summary: "Barium sulphate is so insoluble that patients can drink it safely for X-rays. Ksp measures just how insoluble.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Barium ions are poisonous, yet patients drink a 'barium meal' of $\\ce{BaSO4}$ before stomach X-rays.",
      ],
      question: {
        kind: "mcq",
        id: "solubility-product.barium",
        question: "Why is this safe?",
        options: [
          {
            text: "So little BaSO₄ dissolves that very few Ba²⁺ ions are released",
            correct: true,
            feedback: "Yes. Only about 10⁻⁵ mol per litre dissolves.",
          },
          { text: "BaSO₄ contains no barium ions", feedback: "It's an ionic solid of Ba²⁺ and SO₄²⁻. It just barely dissolves." },
          { text: "The stomach destroys barium", feedback: "Barium isn't destroyed. The point is that almost none dissolves." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "\"Insoluble\" salts dissolve a tiny bit. In a saturated solution, solid keeps dissolving and ions keep crystallising back out, at equal rates.",
        "Since that's an equilibrium, it has an equilibrium constant. The solid is left out, so only the ion concentrations remain.",
      ],
    },
    {
      type: "name-it",
      term: "Solubility product, Ksp",
      statement:
        "For a sparingly soluble salt in equilibrium with its saturated solution, $\\ce{M_xX_y(s) <=> xM^{p+}(aq) + yX^{q-}(aq)}$, the product of the ion concentrations (each raised to its coefficient) is constant at a given temperature. If the molar solubility is S:",
      formula: "K_{sp} = [\\ce{M^{p+}}]^x[\\ce{X^{q-}}]^y = (xS)^x(yS)^y",
    },
    {
      type: "predict",
      messages: ["$\\ce{BaSO4}$: $K_{sp} = 1.1 \\times 10^{-10}$. Here $K_{sp} = S \\times S = S^2$."],
      question: {
        kind: "mcq",
        id: "solubility-product.baso4",
        question: "What is its molar solubility?",
        options: [
          { text: "1.05 × 10⁻⁵ mol L⁻¹", correct: true, feedback: "Yes. S = √(1.1 × 10⁻¹⁰)." },
          { text: "1.1 × 10⁻¹⁰ mol L⁻¹", feedback: "That's Ksp. Solubility is its square root here." },
          { text: "5.5 × 10⁻¹¹ mol L⁻¹", feedback: "Don't halve it: S² = Ksp, so take the square root." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Precipitation rule:** calculate the ionic product $Q_{sp}$ with the actual concentrations. If $Q_{sp} > K_{sp}$, a precipitate forms; if less, everything stays dissolved.",
        "**Common ion effect:** adding $\\ce{Na2SO4}$ to a $\\ce{BaSO4}$ solution raises $[\\ce{SO4^2-}]$, so less $\\ce{BaSO4}$ can dissolve. Bubbling HCl gas through saturated brine precipitates pure NaCl the same way.",
      ],
    },
    {
      type: "trap",
      messages: [
        "AgCl: $K_{sp} = 1.8 \\times 10^{-10}$. $\\ce{Ag2CrO4}$: $K_{sp} = 1.1 \\times 10^{-12}$.",
      ],
      question: {
        kind: "mcq",
        id: "solubility-product.compare",
        question: "Which has the higher molar solubility?",
        options: [
          { text: "AgCl, because its Ksp is larger", feedback: "Comparing Ksp only works for salts with the same formula type. Calculate S for each." },
          {
            text: "Ag₂CrO₄",
            correct: true,
            feedback: "Yes. AgCl: S = √Ksp = 1.3 × 10⁻⁵ M. Ag₂CrO₄: Ksp = 4S³, so S = 6.5 × 10⁻⁵ M.",
          },
        ],
      },
    },
    {
      type: "worked",
      problem: "The molar solubility of calcium fluoride, $\\ce{CaF2}$, is 2.0 × 10⁻⁴ M at 298 K. Find its $K_{sp}$.",
      steps: [
        "$\\ce{CaF2(s) <=> Ca^2+(aq) + 2F-(aq)}$. If $S$ dissolves: $[\\ce{Ca^2+}] = S$, $[\\ce{F-}] = 2S$.",
        "$K_{sp} = [\\ce{Ca^2+}][\\ce{F-}]^2 = S(2S)^2 = 4S^3$.",
        "= 4 × (2.0 × 10⁻⁴)³ = 4 × 8.0 × 10⁻¹² = 3.2 × 10⁻¹¹.",
      ],
      answer: "$K_{sp}$ = 3.2 × 10⁻¹¹. Don't forget to double [F⁻] and then square it.",
    },
    {
      type: "worked",
      problem: "What is the molar solubility of $\\ce{BaSO4}$ ($K_{sp}$ = 1.1 × 10⁻¹⁰) (a) in pure water and (b) in 0.010 M $\\ce{Na2SO4}$?",
      steps: [
        "(a) $K_{sp} = S^2$, so $S$ = √(1.1 × 10⁻¹⁰) = 1.05 × 10⁻⁵ M.",
        "(b) Now $[\\ce{SO4^2-}]$ ≈ 0.010 M from the sodium sulphate (the bit from BaSO₄ is negligible). $K_{sp} = S \\times 0.010$.",
        "$S$ = 1.1 × 10⁻¹⁰ ÷ 0.010 = 1.1 × 10⁻⁸ M.",
      ],
      answer: "(a) 1.05 × 10⁻⁵ M; (b) 1.1 × 10⁻⁸ M, about 1000 times less. That's the common ion effect.",
    },
    {
      type: "explain-it",
      id: "solubility-product.explain-common",
      prompt: "Why is AgCl less soluble in a NaCl solution than in pure water?",
      modelAnswer:
        "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq); Ksp = [Ag⁺][Cl⁻] is fixed at a given temperature. NaCl adds Cl⁻ (a common ion). To keep the product equal to Ksp, [Ag⁺] must be lower, so the equilibrium shifts left and less AgCl dissolves (common ion effect).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "solubility-product.exam-ca3po4",
          question: "Write the $K_{sp}$ expression for $\\ce{Ca3(PO4)2}$ in terms of its molar solubility S.",
          modelAnswer: "$K_{sp} = [\\ce{Ca^2+}]^3[\\ce{PO4^3-}]^2 = (3S)^3(2S)^2 = 108\\,S^5$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "solubility-product.exam-ar-common",
          question:
            "**Assertion (A):** The solubility of AgCl decreases in the presence of NaCl.\n**Reason (R):** The common ion ($\\ce{Cl-}$) shifts the solubility equilibrium towards the solid.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "solubility-product.exam-caf2",
          // REVIEW: Ksp of CaF2 taken as 5.3 × 10⁻⁹ (standard data table value).
          question: "$K_{sp}$ of $\\ce{CaF2}$ is $5.3 \\times 10^{-9}$. Calculate its molar solubility.",
          modelAnswer: "CaF₂ ⇌ Ca²⁺ + 2F⁻: Ksp = S(2S)² = 4S³.\nS = (5.3 × 10⁻⁹ ÷ 4)^(1/3) = (1.33 × 10⁻⁹)^(1/3) ≈ 1.1 × 10⁻³ mol L⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "solubility-product.exam-precip",
          question:
            "Equal volumes of $2.0 \\times 10^{-5}$ M $\\ce{BaCl2}$ and $2.0 \\times 10^{-5}$ M $\\ce{Na2SO4}$ are mixed. ($K_{sp}$ of BaSO₄ = $1.1 \\times 10^{-10}$.) Does $\\ce{BaSO4}$ precipitate?",
          options: [
            { text: "No", correct: true, feedback: "Yes. After mixing, each ion is 1.0 × 10⁻⁵ M; Q = 1.0 × 10⁻¹⁰ < Ksp." },
            { text: "Yes", feedback: "Remember that mixing equal volumes halves each concentration: Q = (10⁻⁵)² = 10⁻¹⁰, just below Ksp." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Solubility product (Ksp)", meaning: "Product of the molar concentrations of ions in a saturated solution of a sparingly soluble salt, each raised to its coefficient." },
        { term: "Molar solubility (S)", meaning: "Moles of the salt that dissolve per litre of saturated solution." },
      ],
      formulas: [
        { tex: "K_{sp} = (xS)^x(yS)^y", note: "For MₓXᵧ.", units: "depend on the salt (mol³ L⁻³ for AB₂)" },
        { tex: "Q_{sp} > K_{sp} \\Rightarrow \\text{precipitate}", note: "Ionic product compared with Ksp." },
      ],
      points: [
        "AB type (AgCl, BaSO₄): Ksp = S². AB₂/A₂B type: Ksp = 4S³. A₃B₂: 108S⁵.",
        "BaSO₄: Ksp = 1.1 × 10⁻¹⁰, S = 1.05 × 10⁻⁵ M.",
        "Compare Ksp directly only for salts of the same formula type.",
        "Common ion lowers solubility (AgCl in NaCl; NaCl purified by HCl gas).",
      ],
      mistakes: [
        "Don't forget to raise $xS$ to the power $x$.",
        "Don't forget the common ion lowers solubility.",
      ],
      examTips: [
        "Remember to halve concentrations when equal volumes are mixed.",
        "Show the dissociation equation before writing Ksp.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "solubility-product.p-caf2",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define solubility product. Write the $K_{sp}$ expression for $\\ce{CaF2}$ and relate it to the molar solubility s.",
      "modelAnswer": "Solubility product is the product of the molar concentrations of the ions in a saturated solution of a sparingly soluble salt, each raised to the power of its coefficient.\nFor $\\ce{CaF2(s) <=> Ca^2+(aq) + 2F-(aq)}$, the expression is $K_{sp} = [\\ce{Ca^2+}][\\ce{F-}]^2$.\nIf the molar solubility is s, then $[\\ce{Ca^2+}] = s$ and $[\\ce{F-}] = 2s$, so $K_{sp} = s(2s)^2 = 4s^3$."
    },
    {
      "id": "solubility-product.p-agcl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The solubility of AgCl in water at 298 K is $1.3 \\times 10^{-5}$ mol L⁻¹. Find its solubility product.",
      "modelAnswer": "AgCl dissolves as $\\ce{AgCl <=> Ag+ + Cl-}$, so both ions have concentration s and $K_{sp} = s^2$.\nSo the solubility product is $K_{sp} = (1.3 \\times 10^{-5})^2 = 1.69 \\times 10^{-10}$."
    },
    {
      "id": "solubility-product.p-case-precipitate",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Whether a precipitate forms depends on the ionic product Q. If Q > Ksp, the solution is supersaturated and a precipitate forms; if Q < Ksp, no precipitate forms. For $\\ce{PbI2}$, $K_{sp} = 7.1 \\times 10^{-9}$ at 298 K.",
      "parts": [
        {
          "kind": "mcq",
          "id": "solubility-product.p-case-precipitate-1",
          "question": "For $\\ce{PbI2}$, the ionic product is",
          "options": [
            {
              "text": "$[\\ce{Pb^2+}]^2[\\ce{I-}]$",
              "feedback": "It's I⁻ that's squared."
            },
            {
              "text": "$[\\ce{Pb^2+}][\\ce{I-}]^2$",
              "correct": true,
              "feedback": "Each ion to the power of its coefficient."
            },
            {
              "text": "$[\\ce{Pb^2+}][\\ce{I-}]$",
              "feedback": "Iodide has coefficient 2."
            },
            {
              "text": "$[\\ce{PbI2}]$",
              "feedback": "The solid isn't included."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solubility-product.p-case-precipitate-2",
          "question": "In a solution with $[\\ce{Pb^2+}] = 10^{-3}$ M and $[\\ce{I-}] = 10^{-2}$ M, Q is",
          "options": [
            {
              "text": "$10^{-9}$",
              "feedback": "10⁻³ × 10⁻⁴ = 10⁻⁷."
            },
            {
              "text": "$10^{-5}$",
              "feedback": "Square the iodide concentration."
            },
            {
              "text": "$10^{-7}$",
              "correct": true,
              "feedback": "10⁻³ × (10⁻²)²."
            },
            {
              "text": "$10^{-3}$",
              "feedback": "Multiply in the iodide term."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solubility-product.p-case-precipitate-3",
          "question": "In that solution",
          "options": [
            {
              "text": "no precipitate forms",
              "feedback": "Q is larger than Ksp."
            },
            {
              "text": "Ksp increases",
              "feedback": "Ksp is fixed at a given T."
            },
            {
              "text": "the solution is unsaturated",
              "feedback": "It's supersaturated."
            },
            {
              "text": "a precipitate forms",
              "correct": true,
              "feedback": "Q (10⁻⁷) > Ksp (7.1 × 10⁻⁹)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "solubility-product.p-case-precipitate-4",
          "question": "Ksp of a salt changes only with",
          "options": [
            {
              "text": "temperature",
              "correct": true,
              "feedback": "Like any equilibrium constant."
            },
            {
              "text": "stirring",
              "feedback": "That only speeds dissolving."
            },
            {
              "text": "the amount of solid added",
              "feedback": "Extra solid just stays undissolved."
            },
            {
              "text": "the volume of water",
              "feedback": "It depends only on temperature."
            }
          ]
        }
      ]
    },
    {
      "id": "solubility-product.p-ksp-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define solubility product. (b) Write the relation between $K_{sp}$ and solubility s for salts of the type AB, AB₂ and A₂B₃. (c) Find the solubility of $\\ce{BaSO4}$ ($K_{sp} = 1.1 \\times 10^{-10}$). (d) When will a precipitate form?",
      "modelAnswer": "(a) Solubility product is the product of the concentrations of the ions in a saturated solution of a sparingly soluble salt, each raised to the power of its coefficient.\n(b) For an AB salt $K_{sp} = s^2$, and for an AB₂ salt $K_{sp} = s(2s)^2 = 4s^3$.\nFor an A₂B₃ salt, $K_{sp} = (2s)^2(3s)^3 = 108s^5$.\n(c) For barium sulfate, $s = \\sqrt{1.1 \\times 10^{-10}}$, which is about $1.05 \\times 10^{-5}$ mol L⁻¹.\n(d) A precipitate forms when the ionic product of the ions in solution is greater than the solubility product."
    },
    {
      "id": "solubility-product.p-a2b3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A salt $\\ce{M2X3}$ has molar solubility s. Its $K_{sp}$ is",
      "options": [
        {
          "text": "$36s^5$",
          "feedback": "4 × 27 = 108."
        },
        {
          "text": "$108s^5$",
          "correct": true,
          "feedback": "(2s)²(3s)³ = 4s² × 27s³."
        },
        {
          "text": "$6s^5$",
          "feedback": "Raise the coefficients to their powers too."
        },
        {
          "text": "$s^5$",
          "feedback": "Include 2² × 3³."
        }
      ]
    },
    {
      "id": "solubility-product.p-ar-q",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A precipitate forms when the ionic product exceeds the solubility product.\n**Reason (R):** The solubility product of a salt increases as more of the salt is added.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: Ksp depends only on temperature."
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
      "id": "solubility-product.p-will-ppt",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Equal volumes of $2 \\times 10^{-4}$ M $\\ce{BaCl2}$ and $2 \\times 10^{-4}$ M $\\ce{Na2SO4}$ are mixed. Will $\\ce{BaSO4}$ ($K_{sp} = 1.1 \\times 10^{-10}$) precipitate?",
      "modelAnswer": "Mixing equal volumes halves each concentration, so $[\\ce{Ba^2+}] = [\\ce{SO4^2-}] = 1 \\times 10^{-4}$ M and the ionic product is $1 \\times 10^{-8}$.\nThis ionic product is larger than the solubility product ($1.1 \\times 10^{-10}$), so barium sulfate precipitates."
    },
    {
      "id": "solubility-product.p-agcl-ag2cro4",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "$K_{sp}$ of AgCl is $1.8 \\times 10^{-10}$ and $K_{sp}$ of $\\ce{Ag2CrO4}$ is $1.1 \\times 10^{-12}$. (a) Find the molar solubility of each. (b) Which is more soluble? (c) Why can't we compare solubilities just by comparing Ksp values here?",
      "modelAnswer": "(a) For silver chloride, $K_{sp} = s^2$, so its solubility is $s = \\sqrt{1.8 \\times 10^{-10}} \\approx 1.3 \\times 10^{-5}$ mol L⁻¹.\nFor silver chromate, $\\ce{Ag2CrO4 <=> 2Ag+ + CrO4^2-}$, so $K_{sp} = (2s)^2 s = 4s^3$.\nSo its solubility is $s = (1.1 \\times 10^{-12}/4)^{1/3} = (2.75 \\times 10^{-13})^{1/3}$, which is about $6.5 \\times 10^{-5}$ mol L⁻¹.\n(b) Silver chromate is about five times more soluble than silver chloride, even though its Ksp is smaller.\n(c) The two salts give different numbers of ions, so Ksp depends on s in different ways ($s^2$ against $4s^3$); Ksp values can be compared directly only for salts of the same type."
    },
  ],
  // practice-bank:end
};
