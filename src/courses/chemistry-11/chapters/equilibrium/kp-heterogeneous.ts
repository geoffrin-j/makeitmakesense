import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kpHeterogeneous: Topic = {
  id: "kp-heterogeneous",
  title: "Kp, Kc and heterogeneous equilibria",
  summary: "For gases, pressures are easier to measure than concentrations. And pure solids never appear in K at all.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Limestone decomposing in a closed kiln: $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$.",
        "Add more limestone, or more lime, at the same temperature.",
      ],
      question: {
        kind: "mcq",
        id: "kp-heterogeneous.kiln",
        question: "Does the pressure of CO₂ at equilibrium change?",
        options: [
          {
            text: "No: the amounts of pure solids don't affect the equilibrium",
            correct: true,
            feedback: "Yes. A pure solid's 'concentration' (its density in mol per volume) is constant, however much is there.",
          },
          { text: "Yes, more CaCO₃ gives more CO₂ pressure", feedback: "More solid doesn't change its concentration. At fixed T, p(CO₂) is fixed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For gases it's easier to measure pressure than concentration. And the two are linked: from $pV = nRT$, a gas's partial pressure $p = (n/V)RT = cRT$.",
        "So we can write the equilibrium constant with partial pressures instead. It's called $K_p$.",
      ],
    },
    {
      type: "name-it",
      term: "Kp",
      statement:
        "For gaseous equilibria, the equilibrium constant can be written with partial pressures: $K_p = \\dfrac{p_C^c\\,p_D^d}{p_A^a\\,p_B^b}$. It is related to $K_c$ by the formula below, where $\\Delta n$ = moles of gaseous products − moles of gaseous reactants, and $R = 0.0831$ bar L mol⁻¹ K⁻¹.",
      formula: "K_p = K_c\\,(RT)^{\\Delta n}",
    },
    {
      type: "derivation",
      title: "Relation between Kp and Kc",
      steps: [
        "For $\\ce{aA + bB <=> cC + dD}$ (all gases), $K_p = \\dfrac{p_C^c\\,p_D^d}{p_A^a\\,p_B^b}$.",
        "Each partial pressure is $p = [\\,\\,]RT$. Substitute: $K_p = \\dfrac{[C]^c(RT)^c\\,[D]^d(RT)^d}{[A]^a(RT)^a\\,[B]^b(RT)^b}$.",
        "Collect the $RT$ terms: $K_p = K_c\\,(RT)^{(c+d)-(a+b)}$.",
        "$(c + d) - (a + b)$ is $\\Delta n$, the change in moles of gas.",
      ],
      result: "K_p = K_c\\,(RT)^{\\Delta n}",
    },
    {
      type: "predict",
      messages: ["$\\ce{H2(g) + I2(g) <=> 2HI(g)}$."],
      question: {
        kind: "mcq",
        id: "kp-heterogeneous.dn0",
        question: "How do $K_p$ and $K_c$ compare?",
        options: [
          { text: "They're equal", correct: true, feedback: "Yes. Δn = 2 − 2 = 0, so (RT)⁰ = 1." },
          { text: "$K_p = K_c RT$", feedback: "That needs Δn = 1. Here Δn = 0." },
          { text: "$K_p$ is always larger", feedback: "It depends on Δn. Here Δn = 0, so they're equal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Homogeneous** equilibria have everything in one phase (all gases, or all in solution). **Heterogeneous** equilibria involve more than one phase.",
        "Pure solids and pure liquids are left out of K, because their concentrations are constant. For the kiln: $K_c = [\\ce{CO2}]$ and $K_p = p_{\\ce{CO2}}$.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$."],
      question: {
        kind: "mcq",
        id: "kp-heterogeneous.kc",
        question: "Which is the correct $K_c$?",
        options: [
          { text: "$\\dfrac{[\\ce{CaO}][\\ce{CO2}]}{[\\ce{CaCO3}]}$", feedback: "CaO and CaCO₃ are pure solids: leave them out." },
          { text: "$[\\ce{CO2}]$", correct: true, feedback: "Yes. Only the gas appears." },
          { text: "$\\dfrac{1}{[\\ce{CO2}]}$", feedback: "CO₂ is a product, so it goes on top." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c$ = 0.060 at 500 K. Find $K_p$. ($R$ = 0.0831 bar L K⁻¹ mol⁻¹)",
      steps: [
        "$\\Delta n$ = 2 − (1 + 3) = −2.",
        "$RT$ = 0.0831 × 500 = 41.55.",
        "$K_p = K_c(RT)^{\\Delta n}$ = 0.060 × (41.55)⁻² = 0.060 ÷ 1726 = 3.5 × 10⁻⁵.",
      ],
      answer: "$K_p$ ≈ 3.5 × 10⁻⁵ (pressures in bar). Use $R$ in bar L K⁻¹ mol⁻¹ here, not 8.314.",
    },
    {
      type: "explain-it",
      id: "kp-heterogeneous.explain-solids",
      prompt: "Why are pure solids and pure liquids not included in the equilibrium constant expression?",
      modelAnswer:
        "The molar concentration of a pure solid or liquid is fixed by its density and molar mass, so it doesn't change however much is present. Since it's constant, it is absorbed into the value of K, and only species whose concentrations can vary (gases and solutes) appear in the expression.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kp-heterogeneous.exam-relation",
          question: "Write the relation between $K_p$ and $K_c$ and define $\\Delta n$.",
          modelAnswer: "$K_p = K_c(RT)^{\\Delta n}$, where $\\Delta n$ = (moles of gaseous products) − (moles of gaseous reactants).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kp-heterogeneous.exam-ar-no",
          question:
            "**Assertion (A):** For $\\ce{N2(g) + O2(g) <=> 2NO(g)}$, $K_p = K_c$.\n**Reason (R):** $\\Delta n = 0$ for this reaction.",
          options: ar(0, ["Correct.", "R explains A.", "R is true: 2 − 2 = 0.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kp-heterogeneous.exam-calc",
          question: "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c = 6.0 \\times 10^{-2}$ at 500 K. Calculate $K_p$. ($R = 0.0831$ bar L mol⁻¹ K⁻¹)",
          modelAnswer:
            "Δn = 2 − 4 = −2. RT = 0.0831 × 500 = 41.55.\n$K_p = K_c (RT)^{-2} = 6.0 \\times 10^{-2} \\div (41.55)^2 = 6.0 \\times 10^{-2} \\div 1726 \\approx 3.5 \\times 10^{-5}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kp-heterogeneous.exam-nico",
          question: "For $\\ce{Ni(s) + 4CO(g) <=> Ni(CO)4(g)}$, $K_p$ is:",
          options: [
            { text: "$\\dfrac{p_{\\ce{Ni(CO)4}}}{p_{\\ce{CO}}^4}$", correct: true, feedback: "Yes. Ni is a pure solid, so it's left out." },
            { text: "$\\dfrac{p_{\\ce{Ni(CO)4}}}{p_{\\ce{Ni}}\\,p_{\\ce{CO}}^4}$", feedback: "Nickel is a solid: no partial pressure, and it's omitted." },
            { text: "$\\dfrac{p_{\\ce{Ni(CO)4}}}{4p_{\\ce{CO}}}$", feedback: "Coefficients become powers, not multipliers." },
            { text: "$p_{\\ce{Ni(CO)4}}\\,p_{\\ce{CO}}^4$", feedback: "Reactants go in the denominator." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Homogeneous equilibrium", meaning: "All reactants and products are in the same phase." },
        { term: "Heterogeneous equilibrium", meaning: "Reactants and products are in more than one phase." },
      ],
      formulas: [
        { tex: "K_p = K_c\\,(RT)^{\\Delta n}", note: "Δn = gaseous product moles − gaseous reactant moles; R = 0.0831 bar L mol⁻¹ K⁻¹.", units: "$R = 0.0831$ bar L mol⁻¹ K⁻¹" },
      ],
      points: [
        "Δn = 0 → Kp = Kc (H₂ + I₂ ⇌ 2HI; N₂ + O₂ ⇌ 2NO).",
        "Pure solids and liquids are omitted from K.",
        "CaCO₃(s) ⇌ CaO(s) + CO₂(g): Kp = p(CO₂).",
        "H₂O(l) ⇌ H₂O(g): Kp = p(H₂O).",
      ],
      mistakes: [
        "Don't count solids or liquids in $\\Delta n$.",
      ],
      examTips: [
        "Use R = 0.0831 bar L mol⁻¹ K⁻¹ with pressures in bar.",
        "Count only gaseous species in Δn.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kp-heterogeneous.p-ar-solid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The concentration of a pure solid is left out of the equilibrium constant expression.\n**Reason (R):** The concentration (amount per volume) of a pure solid stays constant.",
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
      "id": "kp-heterogeneous.p-hetero-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is a heterogeneous equilibrium? (b) Write $K_p$ for: (i) $\\ce{C(s) + CO2(g) <=> 2CO(g)}$, (ii) $\\ce{3Fe(s) + 4H2O(g) <=> Fe3O4(s) + 4H2(g)}$, (iii) $\\ce{H2O(l) <=> H2O(g)}$. (c) Why are pure solids and liquids left out?",
      "modelAnswer": "(a) A heterogeneous equilibrium is one in which the reactants and products are in more than one phase, such as a solid and a gas.\n(b)(i) For carbon and carbon dioxide, $K_p = \\dfrac{p_{\\ce{CO}}^2}{p_{\\ce{CO2}}}$, with carbon left out.\n(ii) For iron and steam, $K_p = \\dfrac{p_{\\ce{H2}}^4}{p_{\\ce{H2O}}^4}$, leaving out both solids.\n(iii) For water and its vapour, $K_p = p_{\\ce{H2O}}$, which is simply the vapour pressure of water.\n(c) A pure solid or liquid has a fixed concentration (its density over its molar mass), so its value is taken as 1 and folded into K."
    },
    {
      "id": "kp-heterogeneous.p-nh4hs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Solid $\\ce{NH4HS}$ decomposes: $\\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$. If the total pressure at equilibrium is p, then $K_p$ is",
      "options": [
        {
          "text": "$p^2$",
          "feedback": "Each gas is only half the total."
        },
        {
          "text": "$p/2$",
          "feedback": "Multiply the two partial pressures."
        },
        {
          "text": "$p^2/2$",
          "feedback": "(p/2)(p/2) = p²/4."
        },
        {
          "text": "$p^2/4$",
          "correct": true,
          "feedback": "Each gas has partial pressure p/2."
        }
      ]
    },
    {
      "id": "kp-heterogeneous.p-ar-c-co2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** For $\\ce{C(s) + CO2(g) <=> 2CO(g)}$, $K_p = K_c$.\n**Reason (R):** In $K_p = K_c(RT)^{\\Delta n}$, Δn counts only gaseous species.",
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
          "feedback": "A is false: Δn = 2 − 1 = 1, so Kp = Kc·RT."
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
      "id": "kp-heterogeneous.p-nh4hs-kp",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Solid $\\ce{NH4HS}$ is placed in an empty flask and decomposes: $\\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$. The total pressure at equilibrium is 0.6 bar. Find $K_p$.",
      "modelAnswer": "Equal amounts of the two gases form, so each has a partial pressure of half the total, 0.3 bar.\nThe solid is left out, so $K_p = p_{\\ce{NH3}} \\times p_{\\ce{H2S}} = 0.3 \\times 0.3 = 0.09$ bar²."
    },
  ],
  // practice-bank:end
};
