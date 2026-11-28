import type { Topic } from "../../schema";
import { ar } from "../shared";

export const raoultsLaw: Topic = {
  id: "raoults-law",
  title: "Vapour pressure and Raoult's law",
  summary: "Mix two volatile liquids and each one's vapour pressure drops in proportion to how much of it is left on the surface.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["Pure benzene in a closed flask builds up a certain vapour pressure. Now you mix it half-and-half (by moles) with toluene, which is less volatile."],
      question: {
        kind: "mcq",
        id: "raoults-law.half",
        question: "What happens to the partial pressure of benzene vapour above the mixture?",
        options: [
          {
            text: "It falls to about half of pure benzene's vapour pressure",
            correct: true,
            feedback: "Yes. Only half the molecules at the surface are benzene, so benzene escapes about half as often.",
          },
          { text: "It stays the same as pure benzene", feedback: "Toluene molecules now take up part of the surface, so fewer benzene molecules can escape each second." },
          { text: "It rises, because toluene pushes benzene out", feedback: "Toluene doesn't push benzene out. It only dilutes it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Vapour pressure** is the pressure of the vapour in equilibrium with its liquid at a given temperature. It measures how readily molecules escape from the surface.",
        "In a mixture of two volatile liquids, each liquid contributes a **partial vapour pressure**. If the molecules attract each other about as strongly as they attract their own kind, each one's escaping rate just scales with its share of the molecules: its mole fraction.",
      ],
    },
    {
      type: "name-it",
      term: "Raoult's law",
      statement:
        "For a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution: $p_1 = p_1^\\circ x_1$ and $p_2 = p_2^\\circ x_2$, where $p^\\circ$ is the vapour pressure of the pure component at the same temperature. By Dalton's law of partial pressures, the total vapour pressure is $p_{\\text{total}} = p_1 + p_2$.",
    },
    {
      type: "derivation",
      title: "Total vapour pressure and vapour composition",
      steps: [
        "Dalton's law: $p_{\\text{total}} = p_1 + p_2 = p_1^\\circ x_1 + p_2^\\circ x_2$.",
        "Substitute $x_1 = 1 - x_2$: $p_{\\text{total}} = p_1^\\circ (1 - x_2) + p_2^\\circ x_2$.",
        "So $p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)\\,x_2$: a straight line from $p_1^\\circ$ (at $x_2 = 0$) to $p_2^\\circ$ (at $x_2 = 1$).",
        "In the vapour, the mole fraction of each component is its share of the pressure: $y_1 = \\dfrac{p_1}{p_{\\text{total}}}$, $y_2 = \\dfrac{p_2}{p_{\\text{total}}}$.",
      ],
      result: "p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)\\,x_2, \\quad y_i = p_i / p_{\\text{total}}",
    },
    {
      type: "visual",
      visual: "vapour-pressure",
      caption: "Slide the mole fraction of B. In an ideal solution each partial pressure is a straight line, and so is the total. Switch to the non-ideal kinds to see the total bulge above or sag below Raoult's line.",
    },
    {
      type: "predict",
      messages: ["Liquid A has $p^\\circ = 120$ mm Hg and liquid B has $p^\\circ = 40$ mm Hg. They form a solution obeying Raoult's law."],
      question: {
        kind: "mcq",
        id: "raoults-law.vapour-richer",
        question: "Compared with the liquid, the vapour above the solution is",
        options: [
          { text: "richer in A, the more volatile liquid", correct: true, feedback: "Yes. A escapes more readily, so its share of the vapour is bigger than its share of the liquid. This is why fractional distillation works." },
          { text: "the same composition as the liquid", feedback: "Only if both pure liquids had equal vapour pressures." },
          { text: "richer in B, the less volatile liquid", feedback: "The less volatile liquid escapes less, so the vapour has less of it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Liquids A ($p^\\circ = 120$ mm Hg) and B ($p^\\circ = 40$ mm Hg) form an ideal solution with $x_A = 0.40$. Find the total vapour pressure and the mole fraction of A in the vapour.",
      steps: [
        "$p_A = 120 \\times 0.40 = 48$ mm Hg; $p_B = 40 \\times 0.60 = 24$ mm Hg.",
        "$p_{\\text{total}} = 48 + 24 = 72$ mm Hg.",
        "$y_A = \\dfrac{48}{72}$ $= 0.67$, compared with 0.40 in the liquid.",
      ],
      answer: "72 mm Hg; the vapour is 67% A by moles, richer in the more volatile liquid.",
    },
    {
      type: "chat",
      messages: [
        "Raoult's law also covers a **non-volatile solute** (like glucose or salt) in a solvent. Only the solvent escapes, so the vapour pressure of the solution is just $p_1 = p_1^\\circ x_1$. Since $x_1 < 1$, the solution's vapour pressure is **lower** than the pure solvent's: solute particles occupy part of the surface.",
        "Compare Henry's law, $p = K_H x$. Raoult's law, $p = p^\\circ x$, has the same form: it's a **special case of Henry's law** in which $K_H = p_1^\\circ$.",
      ],
    },
    {
      type: "trap",
      messages: ["A solution of glucose in water obeys Raoult's law."],
      question: {
        kind: "mcq",
        id: "raoults-law.glucose",
        question: "Its vapour pressure is",
        options: [
          { text: "lower than that of pure water, equal to $p^\\circ_{\\text{water}} x_{\\text{water}}$", correct: true, feedback: "Yes. Glucose doesn't evaporate, and it reduces water's share of the surface." },
          { text: "higher, since glucose adds its own vapour pressure", feedback: "Glucose is non-volatile: it contributes no vapour." },
          { text: "the same as pure water, since glucose doesn't evaporate", feedback: "Even a non-volatile solute lowers the solvent's vapour pressure by diluting it." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "raoults-law.explain",
      prompt: "State Raoult's law for a solution of two volatile liquids and show that it is a special case of Henry's law.",
      modelAnswer:
        "Raoult's law: for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution, p₁ = p₁° x₁, where p₁° is the vapour pressure of the pure component; the total pressure is p₁ + p₂. Henry's law states that the partial pressure of a component over a solution is proportional to its mole fraction, p = K_H x. Both say vapour pressure is proportional to mole fraction; they differ only in the constant. So Raoult's law is a special case of Henry's law in which K_H equals p₁°.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "raoults-law.exam-state",
          question: "State Raoult's law for a solution containing a non-volatile solute.",
          modelAnswer: "The vapour pressure of the solution equals the vapour pressure of the pure solvent multiplied by the mole fraction of the solvent: p₁ = p₁° x₁.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "raoults-law.exam-ar-vapour",
          question:
            "**Assertion (A):** The vapour above an ideal solution of two volatile liquids is richer in the more volatile component.\n**Reason (R):** The more volatile component has a higher vapour pressure in the pure state.",
          options: ar(0, [
            "Correct. Higher $p^\\circ$ gives it a larger share of the total pressure, so a larger mole fraction in the vapour.",
            "R does explain A: $y = p^\\circ x / p_{\\text{total}}$.",
            "R is true: that's what \"more volatile\" means.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "raoults-law.exam-calc",
          question: "At 350 K, pure liquid P has a vapour pressure of 90 kPa and pure Q has 30 kPa. Find the total vapour pressure of an ideal solution with $x_P = 0.25$.",
          modelAnswer: "p(P) = 90 × 0.25 = 22.5 kPa and p(Q) = 30 × 0.75 = 22.5 kPa.\nTotal vapour pressure = 22.5 + 22.5 = 45 kPa.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "raoults-law.exam-y",
          question: "In the solution of the previous question ($x_P = 0.25$, $p^\\circ_P = 90$ kPa, $p^\\circ_Q = 30$ kPa), the mole fraction of P in the vapour is",
          options: [
            { text: "0.50", correct: true, feedback: "Yes. $p_P = 22.5$ kPa of a total 45 kPa." },
            { text: "0.25", feedback: "That's the liquid. The vapour is richer in the more volatile P." },
            { text: "0.75", feedback: "That's Q's mole fraction in the liquid." },
            { text: "0.90", feedback: "Divide P's partial pressure (22.5 kPa) by the total (45 kPa)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Vapour pressure", meaning: "The pressure exerted by the vapour in equilibrium with its liquid at a given temperature." },
        { term: "Raoult's law", meaning: "For a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution." },
      ],
      formulas: [
        { tex: "p_1 = p_1^\\circ x_1", note: "Raoult's law (each volatile component)." },
        { tex: "p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)\\,x_2", note: "Linear in x₂." },
        { tex: "y_1 = p_1 / p_{\\text{total}}", note: "Mole fraction in the vapour (Dalton)." },
      ],
      points: [
        "Vapour is richer in the more volatile component.",
        "Non-volatile solute: p = p₁° x₁, so the solution's vapour pressure is lower than the pure solvent's.",
        "Raoult's law is a special case of Henry's law with K_H = p₁°.",
      ],
      mistakes: ["Don't use liquid mole fractions for the vapour: y ≠ x.", "A non-volatile solute adds no vapour pressure of its own."],
      examTips: ["Work out each partial pressure first, then add them, then divide for the vapour composition."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "raoults-law.p-raoult-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Raoult's law for a solution of two volatile liquids and write the expression for its total vapour pressure.",
      "modelAnswer": "The partial vapour pressure of each component is directly proportional to its mole fraction in the solution: p₁ = p₁° x₁ and p₂ = p₂° x₂.\nThe total vapour pressure is p = p₁° x₁ + p₂° x₂ = p₁° + (p₂° − p₁°) x₂."
    },
    {
      "id": "raoults-law.p-case-benzene",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "At 300 K the vapour pressure of pure benzene is 100 mm Hg and that of pure toluene is 30 mm Hg. Benzene and toluene form a nearly ideal solution. A mixture is made with equal numbers of moles of each.",
      "parts": [
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-benzene-1",
          "question": "The partial vapour pressure of benzene above the mixture is",
          "options": [
            {
              "text": "15 mm Hg",
              "feedback": "That's toluene's: 30 × 0.5."
            },
            {
              "text": "100 mm Hg",
              "feedback": "That's pure benzene."
            },
            {
              "text": "65 mm Hg",
              "feedback": "That's the average of the two pure values, not benzene's partial pressure."
            },
            {
              "text": "50 mm Hg",
              "correct": true,
              "feedback": "100 × 0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-benzene-2",
          "question": "The total vapour pressure is",
          "options": [
            {
              "text": "130 mm Hg",
              "feedback": "Each pure value must be multiplied by 0.5 first."
            },
            {
              "text": "35 mm Hg",
              "feedback": "Add, don't subtract."
            },
            {
              "text": "50 mm Hg",
              "feedback": "Add toluene's 15 mm Hg."
            },
            {
              "text": "65 mm Hg",
              "correct": true,
              "feedback": "50 + 15."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-benzene-3",
          "question": "The mole fraction of benzene in the vapour is about",
          "options": [
            {
              "text": "0.50",
              "feedback": "The vapour is richer in the more volatile benzene."
            },
            {
              "text": "1.00",
              "feedback": "Some toluene is in the vapour too."
            },
            {
              "text": "0.23",
              "feedback": "That's toluene's share of the vapour."
            },
            {
              "text": "0.77",
              "correct": true,
              "feedback": "50 ÷ 65."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-benzene-4",
          "question": "For this solution, ΔmixH is",
          "options": [
            {
              "text": "equal to the enthalpy of vaporisation",
              "feedback": "Mixing, not evaporating."
            },
            {
              "text": "large and negative",
              "feedback": "That's a negative deviation."
            },
            {
              "text": "large and positive",
              "feedback": "That's a positive deviation."
            },
            {
              "text": "about zero",
              "correct": true,
              "feedback": "It is nearly ideal."
            }
          ]
        }
      ]
    },
    {
      "id": "raoults-law.p-raoult-henry",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State Raoult's law for (a) a solution of two volatile liquids and (b) a solution of a non-volatile solute. Show that Raoult's law is a special case of Henry's law, and explain why the vapour pressure of a solution of a non-volatile solute is lower than that of the pure solvent.",
      "modelAnswer": "(a) For volatile liquids, the partial vapour pressure of each component is proportional to its mole fraction: p₁ = p₁° x₁ and p₂ = p₂° x₂.\n(b) For a non-volatile solute, the vapour pressure of the solution is p₁ = p₁° x₁, where x₁ is the mole fraction of the solvent.\nHenry's law says the partial pressure of a component is proportional to its mole fraction, p = K_H x.\nRaoult's law has the same form with K_H = p₁°, so it is a special case of Henry's law.\nThe non-volatile solute occupies part of the surface, so fewer solvent molecules escape and the vapour pressure is lower."
    },
    {
      "id": "raoults-law.p-total-p",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Liquids A ($p^\\circ$ = 80 kPa) and B ($p^\\circ$ = 120 kPa) form an ideal solution. The figure shows its total vapour pressure against the mole fraction of B. When $x_A$ = 0.25, the total vapour pressure is",
      "options": [
        {
          "text": "100 kPa",
          "feedback": "That's the average of the pure values; use the mole fractions."
        },
        {
          "text": "110 kPa",
          "correct": true,
          "feedback": "80 × 0.25 + 120 × 0.75 = 20 + 90."
        },
        {
          "text": "90 kPa",
          "feedback": "Add A's 20 kPa as well."
        },
        {
          "text": "200 kPa",
          "feedback": "Multiply each pure value by its mole fraction first."
        }
      ],
      "figure": {
        "alt": "Total vapour pressure of an ideal solution of A and B against mole fraction of B: a straight line from 80 kPa at x(B) = 0 to 120 kPa at x(B) = 1.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "mole fraction of B",
              "max": 1,
              "ticks": [
                0,
                0.25,
                0.5,
                0.75,
                1
              ]
            },
            "y": {
              "label": "p total (kPa)",
              "max": 130,
              "ticks": [
                80,
                90,
                100,
                110,
                120
              ],
              "min": 70
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    1,
                    120
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "raoults-law.p-vapour-comp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "At a certain temperature, pure liquid P has a vapour pressure of 60 kPa and pure Q has 20 kPa. Find the total vapour pressure of an ideal solution with $x_P$ = 0.30, and the mole fraction of P in the vapour.",
      "modelAnswer": "p(P) = 60 × 0.30 = 18 kPa and p(Q) = 20 × 0.70 = 14 kPa.\nTotal vapour pressure = 18 + 14 = 32 kPa.\nMole fraction of P in the vapour = 18 ÷ 32 = 0.56, higher than in the liquid."
    },
    {
      "id": "raoults-law.p-y-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Liquids A ($p^\\circ$ = 100 kPa) and B ($p^\\circ$ = 50 kPa) form an ideal solution. For the vapour to contain equal moles of A and B, the mole fraction of A in the liquid must be",
      "options": [
        {
          "text": "0.33",
          "correct": true,
          "feedback": "100 x_A = 50(1 − x_A) gives x_A = 1/3."
        },
        {
          "text": "0.50",
          "feedback": "Equal liquid amounts give a vapour richer in A."
        },
        {
          "text": "0.25",
          "feedback": "Check: 100 × 0.25 = 25 and 50 × 0.75 = 37.5, not equal."
        },
        {
          "text": "0.67",
          "feedback": "That would make A's partial pressure four times B's."
        }
      ]
    },
    {
      "id": "raoults-law.p-ar-less-volatile",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The vapour above an ideal solution of two volatile liquids is richer in the less volatile component.\n**Reason (R):** The partial vapour pressure of each component is proportional to its mole fraction in the solution.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: the vapour is richer in the more volatile component."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false and R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false; R (Raoult's law) is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "raoults-law.p-case-fractional",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "At 350 K, pure liquid A has a vapour pressure of 90 kPa and pure B has 30 kPa. They form an ideal solution. A liquid mixture with $x_A$ = 0.40 is boiled, and its vapour is collected and condensed. The condensed liquid is then boiled again.",
      "parts": [
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-fractional-1",
          "question": "The total vapour pressure above the first liquid is",
          "options": [
            {
              "text": "60 kPa",
              "feedback": "That's the simple average; weight by mole fractions."
            },
            {
              "text": "120 kPa",
              "feedback": "Multiply each pure value by its mole fraction first."
            },
            {
              "text": "54 kPa",
              "correct": true,
              "feedback": "90 × 0.4 + 30 × 0.6 = 36 + 18."
            },
            {
              "text": "36 kPa",
              "feedback": "Add B's 18 kPa."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-fractional-2",
          "question": "The mole fraction of A in the first vapour is",
          "options": [
            {
              "text": "0.40",
              "feedback": "The vapour is richer in A, the more volatile liquid."
            },
            {
              "text": "0.67",
              "correct": true,
              "feedback": "36 ÷ 54."
            },
            {
              "text": "0.90",
              "feedback": "Divide A's partial pressure by the total."
            },
            {
              "text": "0.33",
              "feedback": "That's B's share."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-fractional-3",
          "question": "When the condensed liquid (now $x_A$ = 0.67) is boiled, its vapour has $x_A$ of about",
          "options": [
            {
              "text": "1.00",
              "feedback": "There is still some B in the vapour."
            },
            {
              "text": "0.40",
              "feedback": "That's the original liquid."
            },
            {
              "text": "0.86",
              "correct": true,
              "feedback": "p(A) = 60, p(B) = 10; 60 ÷ 70."
            },
            {
              "text": "0.67",
              "feedback": "Each vaporisation enriches the vapour further."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "raoults-law.p-case-fractional-4",
          "question": "Repeating these steps is the basis of",
          "options": [
            {
              "text": "forming an azeotrope",
              "feedback": "Ideal solutions don't form azeotropes."
            },
            {
              "text": "fractional distillation",
              "correct": true,
              "feedback": "Each step enriches the more volatile component."
            },
            {
              "text": "reverse osmosis",
              "feedback": "That uses a membrane and pressure."
            },
            {
              "text": "crystallisation",
              "feedback": "Crystallisation separates a solid from solution."
            }
          ]
        }
      ]
    },
    {
      "id": "raoults-law.p-two-stage",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Liquids A ($p^\\circ$ = 90 kPa) and B ($p^\\circ$ = 30 kPa) form an ideal solution with $x_A$ = 0.40. (a) Find the total vapour pressure. (b) Find the mole fraction of A in the vapour. (c) The vapour is condensed and allowed to come to equilibrium again; find the mole fraction of A in the new vapour. (d) Explain what this shows.",
      "modelAnswer": "(a) p(A) = 90 × 0.40 = 36 kPa and p(B) = 30 × 0.60 = 18 kPa, so the total is 54 kPa.\n(b) y(A) = 36 ÷ 54 = 0.67.\n(c) The condensate has x(A) = 0.67, so p(A) = 90 × 0.67 = 60 kPa and p(B) = 30 × 0.33 = 10 kPa.\nSo the new vapour has y(A) = 60 ÷ 70 = 0.86.\n(d) Each evaporation and condensation enriches the more volatile component, which is the principle of fractional distillation."
    },
  ],
  // practice-bank:end
};
