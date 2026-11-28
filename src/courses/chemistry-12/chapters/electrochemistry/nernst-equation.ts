import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nernstEquation: Topic = {
  id: "nernst-equation",
  title: "The Nernst equation",
  summary: "A torch cell slowly dies as its reactants are used up. The Nernst equation says exactly how a cell's voltage depends on concentration.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["A Daniell cell starts at 1.10 V. As it runs, Cu²⁺ is used up and Zn²⁺ builds up."],
      question: {
        kind: "mcq",
        id: "nernst-equation.dies",
        question: "What happens to its voltage?",
        options: [
          {
            text: "It slowly falls, because the reaction is being pushed less and less towards products",
            correct: true,
            feedback: "Yes. Less reactant and more product means less driving force, so a lower cell potential.",
          },
          { text: "It stays at 1.10 V until the last moment", feedback: "1.10 V is only for 1 M solutions. The voltage changes as concentrations change." },
          { text: "It rises as the cell warms up", feedback: "Concentration is the main effect, and it lowers the voltage." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Standard potentials are for 1 M concentrations. In a real cell, concentrations differ, and the electrode potential shifts. Nernst worked out the relation from thermodynamics.",
        "For a single electrode $\\ce{M^{n+}(aq) + ne- -> M(s)}$, more M^{n+} means reduction is more favoured, so the potential is higher. The solid metal has unit concentration (activity 1).",
      ],
    },
    {
      type: "name-it",
      term: "Nernst equation",
      statement:
        "For $\\ce{M^{n+}(aq) + ne- -> M(s)}$: $E = E^\\circ - \\dfrac{RT}{nF}\\ln\\dfrac{1}{[\\ce{M^{n+}}]}$. $F$ is the Faraday constant (96 487 C mol⁻¹). At 298 K, converting to log₁₀: $E = E^\\circ - \\dfrac{0.059}{n}\\log\\dfrac{1}{[\\ce{M^{n+}}]}$. For a cell reaction, $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log Q$, where $Q$ is the reaction quotient.",
    },
    {
      type: "derivation",
      title: "Nernst equation for the Daniell cell",
      steps: [
        "Cathode: $E_{\\ce{Cu}} = E^\\circ_{\\ce{Cu}} - \\dfrac{RT}{2F}\\ln\\dfrac{1}{[\\ce{Cu^2+}]}$. Anode written as reduction: $E_{\\ce{Zn}} = E^\\circ_{\\ce{Zn}} - \\dfrac{RT}{2F}\\ln\\dfrac{1}{[\\ce{Zn^2+}]}$.",
        "Subtract: $E_{\\text{cell}} = E_{\\ce{Cu}} - E_{\\ce{Zn}}$. The $E^\\circ$ terms give $E^\\circ_{\\text{cell}}$, and the two log terms combine into one.",
        "So $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{RT}{2F}\\ln\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}$.",
        "At 298 K, $\\dfrac{2.303RT}{F} = \\dfrac{2.303 \\times 8.314 \\times 298}{96\\,487} = 0.059$ V, giving the result.",
      ],
      result: "E_{\\text{cell}} = 1.10 - \\dfrac{0.059}{2}\\log\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}",
    },
    {
      type: "predict",
      messages: ["In a Daniell cell, $[\\ce{Cu^2+}]$ is raised while $[\\ce{Zn^2+}]$ is kept at 1 M."],
      question: {
        kind: "mcq",
        id: "nernst-equation.raise-cu",
        question: "The cell potential",
        options: [
          { text: "rises above 1.10 V", correct: true, feedback: "Yes. The log term becomes negative, so E increases: more reactant, more push." },
          { text: "falls below 1.10 V", feedback: "That would happen if [Zn²⁺] were raised, or [Cu²⁺] lowered." },
          { text: "stays at 1.10 V", feedback: "1.10 V holds only when both are 1 M (or their ratio is 1)." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the emf at 298 K of $\\ce{Mg(s) | Mg^2+(0.010 M)}$ ‖ $\\ce{Cu^2+(0.10 M) | Cu(s)}$. ($E^\\circ_{\\ce{Mg^2+/Mg}} = -2.36$ V, $E^\\circ_{\\ce{Cu^2+/Cu}} = +0.34$ V)",
      steps: [
        "Cell reaction: $\\ce{Mg + Cu^2+ -> Mg^2+ + Cu}$, n = 2. $E^\\circ_{\\text{cell}} = 0.34 - (-2.36)$ $= 2.70$ V.",
        "$E = 2.70 - \\dfrac{0.059}{2}\\log\\dfrac{[\\ce{Mg^2+}]}{[\\ce{Cu^2+}]}$ $= 2.70 - 0.0295 \\log\\dfrac{0.010}{0.10}$.",
        "$\\log 0.10 = -1$, so $E = 2.70 + 0.0295$ $= 2.73$ V: more reactant Cu²⁺ than product Mg²⁺ pushes E above E°.",
      ],
      answer: "About 2.73 V.",
    },
    {
      type: "visual",
      visual: "galvanic-cell",
      caption: "Change the concentrations and watch E move away from E°. Pick the same metal on both sides to make a concentration cell.",
    },
    {
      type: "chat",
      messages: [
        "Nernst also lets you find the potential of a hydrogen electrode at any pH. For $\\ce{2H+ + 2e- -> H2}$ at 1 bar: $E = 0 - \\dfrac{0.059}{2}\\log\\dfrac{1}{[\\ce{H+}]^2}$ $= -0.059\\,\\text{pH}$.",
        "So in a solution of pH 10, the hydrogen electrode sits at −0.59 V. That's the idea behind pH meters.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes $Q$ for $\\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}$ as $\\dfrac{[\\ce{Zn^2+}][\\ce{Cu}]}{[\\ce{Zn}][\\ce{Cu^2+}]}$ and plugs in the masses of the metals."],
      question: {
        kind: "mcq",
        id: "nernst-equation.solids",
        question: "What's the mistake?",
        options: [
          {
            text: "Pure solids have unit activity, so they're left out: Q = [Zn²⁺]/[Cu²⁺]",
            correct: true,
            feedback: "Yes. The amount of metal doesn't change the potential, only the ion concentrations.",
          },
          { text: "None: all species go into Q", feedback: "Solids and pure liquids are taken as 1 in Q." },
          { text: "The metals should be in the numerator only", feedback: "They don't appear at all." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "nernst-equation.explain",
      prompt: "Write the Nernst equation for the Daniell cell and explain how its emf changes as the cell is used.",
      modelAnswer:
        "For Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), the cell reaction is Zn + Cu²⁺ → Zn²⁺ + Cu with n = 2. The Nernst equation at 298 K is E = E°cell − (0.059/2) log([Zn²⁺]/[Cu²⁺]), with E°cell = 1.10 V. As the cell is used, Cu²⁺ is consumed and Zn²⁺ forms, so the ratio [Zn²⁺]/[Cu²⁺] rises, the log term grows, and the emf falls below 1.10 V, until at equilibrium it reaches zero.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nernst-equation.exam-ph",
          question: "What is the potential of a hydrogen electrode in contact with a solution of pH 4, at 298 K and 1 bar H₂?",
          modelAnswer: "E = −0.059 × pH = −0.059 × 4 = −0.236 V.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nernst-equation.exam-ar-dilute",
          question:
            "**Assertion (A):** The electrode potential of Cu²⁺/Cu decreases when the copper sulphate solution is diluted.\n**Reason (R):** By the Nernst equation, $E = E^\\circ - \\dfrac{0.059}{2}\\log\\dfrac{1}{[\\ce{Cu^2+}]}$.",
          options: ar(0, [
            "Correct. Lower [Cu²⁺] makes the log term larger, so E falls.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "nernst-equation.exam-calc",
          question: "Find the electrode potential of Zn²⁺/Zn at 298 K when [Zn²⁺] = 0.01 M. ($E^\\circ$ = −0.76 V)",
          modelAnswer: "E = E° − (0.059/2) log(1/[Zn²⁺]) = −0.76 − 0.0295 × log 100.\nE = −0.76 − 0.059 = −0.819 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nernst-equation.exam-conc-cell",
          question: "Two copper electrodes dip into 1.0 M and 0.010 M CuSO₄, joined by a salt bridge. At 298 K the cell's emf is about",
          options: [
            { text: "0.059 V", correct: true, feedback: "Yes. E° = 0; E = −(0.059/2) log(0.010/1.0) = 0.059 V." },
            { text: "0 V", feedback: "E° is zero, but the concentrations differ, so E isn't." },
            { text: "0.118 V", feedback: "n = 2 for copper: divide 0.059 by 2, then × log 100 = 2." },
            { text: "0.34 V", feedback: "That's E° of Cu²⁺/Cu against SHE." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Nernst equation", meaning: "The relation between the electrode or cell potential and the concentrations of the species involved." }],
      formulas: [
        { tex: "E = E^\\circ - \\dfrac{RT}{nF}\\ln\\dfrac{1}{[\\ce{M^{n+}}]}", note: "Electrode Mⁿ⁺/M." },
        { tex: "E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log Q", note: "At 298 K; Q = [products]/[reactants], solids omitted." },
        { tex: "E_{\\ce{H+/H2}} = -0.059\\,\\text{pH}", note: "Hydrogen electrode, 1 bar, 298 K." },
      ],
      points: [
        "F = 96 487 C mol⁻¹ (≈ 96 500); 2.303RT/F = 0.059 V at 298 K.",
        "Daniell: E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺]).",
        "More reactant ions: higher E; more product ions: lower E.",
      ],
      mistakes: ["Leave pure solids out of Q.", "Use the n from the balanced cell reaction (electrons transferred)."],
      examTips: ["Write the cell reaction and n first, then Q, then substitute."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nernst-equation.p-ni-electrode",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the Nernst equation for the Ni²⁺/Ni electrode and find its potential at 298 K when [Ni²⁺] = 0.010 M ($E^\\circ$ = −0.25 V).",
      "modelAnswer": "E = E° − (0.059/2) log(1/[Ni²⁺]).\nE = −0.25 − 0.0295 × log 100 = −0.25 − 0.059 = −0.309 V."
    },
    {
      "id": "nernst-equation.p-daniell-dilute",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The figure shows how the emf of a Daniell cell (E°cell = 1.10 V) at 298 K changes with log Q, where Q = [Zn²⁺]/[Cu²⁺]. For [Zn²⁺] = 0.10 M and [Cu²⁺] = 1.0 M, the emf is about",
      "options": [
        {
          "text": "1.13 V",
          "correct": true,
          "feedback": "1.10 − 0.0295 log 0.10 = 1.10 + 0.0295."
        },
        {
          "text": "1.16 V",
          "feedback": "n = 2: the change is 0.0295 V, not 0.059 V."
        },
        {
          "text": "1.10 V",
          "feedback": "Only when both are 1 M."
        },
        {
          "text": "1.07 V",
          "feedback": "Q = 0.10, log Q is negative, so E rises."
        }
      ],
      "figure": {
        "alt": "Cell potential E (y-axis, 1.00 to 1.20 V) against log Q (x-axis, −2 to +2) for a cell at 298 K: a straight line falling from 1.159 V at log Q = −2 through 1.100 V at log Q = 0 to 1.041 V at log Q = +2.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "log Q",
              "max": 2,
              "ticks": [
                -2,
                -1,
                0,
                1,
                2
              ],
              "min": -2
            },
            "y": {
              "label": "E (V)",
              "max": 1.2,
              "ticks": [
                1.04,
                1.1,
                1.16
              ],
              "min": 1.0
            },
            "lines": [
              {
                "points": [
                  [
                    -2,
                    1.159
                  ],
                  [
                    2,
                    1.041
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "nernst-equation.p-ar-ph7",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The potential of a hydrogen electrode (1 bar) in a solution of pH 7 at 298 K is about −0.41 V.\n**Reason (R):** The standard hydrogen electrode has a potential of zero at all temperatures.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: A follows from E = −0.059 pH."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but A comes from the Nernst equation, not from the SHE convention."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true: −0.059 × 7 = −0.41 V."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nernst-equation.p-conc-cell",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Calculate the emf at 298 K of the concentration cell $\\ce{Ag | Ag+(0.0010 M)}$ ‖ $\\ce{Ag+(0.10 M) | Ag}$.",
      "modelAnswer": "E° = 0, and the reaction is Ag⁺(0.10 M) → Ag⁺(0.0010 M) with n = 1.\nE = −0.059 log(0.0010/0.10) = 0.059 × 2 = 0.118 V."
    },
    {
      "id": "nernst-equation.p-mg-ag",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Calculate the emf at 298 K of $\\ce{Mg | Mg^2+(0.010 M)}$ ‖ $\\ce{Ag+(0.0010 M) | Ag}$. ($E^\\circ_{\\ce{Mg^2+/Mg}}$ = −2.36 V, $E^\\circ_{\\ce{Ag+/Ag}}$ = +0.80 V)",
      "modelAnswer": "Cell reaction: Mg + 2Ag⁺ → Mg²⁺ + 2Ag, n = 2, and E°cell = 0.80 − (−2.36) = 3.16 V.\nQ = [Mg²⁺]/[Ag⁺]² = 0.010 ÷ (0.0010)² = 1.0 × 10⁴.\nE = 3.16 − (0.059/2) log 10⁴ = 3.16 − 0.118 = 3.04 V."
    },
    {
      "id": "nernst-equation.p-case-nernst-daniell",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A Daniell cell is set up with different concentrations: cell P has [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M; cell Q has [Zn²⁺] = 1.0 M and [Cu²⁺] = 0.010 M. E°cell = 1.10 V at 298 K.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-nernst-daniell-1",
          "question": "The Nernst equation for this cell is",
          "options": [
            {
              "text": "$E = 1.10 - 0.059\\log\\dfrac{[\\ce{Cu^2+}]}{[\\ce{Zn^2+}]}$",
              "feedback": "n = 2, and Q puts Zn²⁺ (product) on top."
            },
            {
              "text": "$E = 1.10 + 0.0295\\log\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}$",
              "feedback": "The sign is minus."
            },
            {
              "text": "$E = 1.10$ always",
              "feedback": "E depends on concentrations."
            },
            {
              "text": "$E = 1.10 - 0.0295\\log\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}$",
              "correct": true,
              "feedback": "n = 2, products over reactants."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-nernst-daniell-2",
          "question": "The emf of cell P is about",
          "options": [
            {
              "text": "1.16 V",
              "correct": true,
              "feedback": "1.10 − 0.0295 log 0.010 = 1.10 + 0.059."
            },
            {
              "text": "1.04 V",
              "feedback": "That's cell Q."
            },
            {
              "text": "1.22 V",
              "feedback": "n = 2 halves the change."
            },
            {
              "text": "1.10 V",
              "feedback": "The concentrations aren't equal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-nernst-daniell-3",
          "question": "The emf of cell Q is about",
          "options": [
            {
              "text": "1.10 V",
              "feedback": "Q ≠ 1."
            },
            {
              "text": "1.04 V",
              "correct": true,
              "feedback": "1.10 − 0.0295 log 100."
            },
            {
              "text": "1.16 V",
              "feedback": "That's cell P."
            },
            {
              "text": "0.98 V",
              "feedback": "The change is 0.059 V, not 0.12 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-nernst-daniell-4",
          "question": "As any Daniell cell is used, its emf",
          "options": [
            {
              "text": "reverses at once",
              "feedback": "It falls gradually."
            },
            {
              "text": "stays at 1.10 V",
              "feedback": "Only the mercury cell keeps a constant voltage."
            },
            {
              "text": "rises",
              "feedback": "The ratio [Zn²⁺]/[Cu²⁺] grows, lowering E."
            },
            {
              "text": "falls, until it reaches zero at equilibrium",
              "correct": true,
              "feedback": "Cu²⁺ is used and Zn²⁺ forms."
            }
          ]
        }
      ]
    },
    {
      "id": "nernst-equation.p-nernst-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the Nernst equation for the Daniell cell from the Nernst equations of its two electrodes. Use it to calculate the emf at 298 K when [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M, and when the concentrations are swapped. (E°cell = 1.10 V)",
      "modelAnswer": "For the cathode, E(Cu) = E°(Cu) − (RT/2F) ln(1/[Cu²⁺]); for the anode written as a reduction, E(Zn) = E°(Zn) − (RT/2F) ln(1/[Zn²⁺]).\nE_cell = E(Cu) − E(Zn) = E°cell − (RT/2F) ln([Zn²⁺]/[Cu²⁺]), which at 298 K becomes E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺]).\nWith [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M: E = 1.10 − 0.0295 log 0.010 = 1.10 + 0.059 = 1.159 V.\nWith the concentrations swapped: E = 1.10 − 0.0295 log 100 = 1.10 − 0.059 = 1.041 V.\nSo a higher concentration of reactant ions raises the emf, and a higher concentration of product ions lowers it."
    },
    {
      "id": "nernst-equation.p-ph-from-e",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A hydrogen electrode (1 bar H₂) dipped in a solution has a potential of −0.354 V at 298 K. The pH of the solution is",
      "options": [
        {
          "text": "3",
          "feedback": "Divide by 0.059, not by 0.118."
        },
        {
          "text": "8",
          "feedback": "0.354 / 0.059 = 6."
        },
        {
          "text": "0.354",
          "feedback": "That's −E, not the pH."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "E = −0.059 pH, so pH = 0.354 / 0.059."
        }
      ]
    },
    {
      "id": "nernst-equation.p-ar-conc-cell",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The emf of a concentration cell is not zero, even though its E°cell is zero.\n**Reason (R):** The emf depends on the ratio of the concentrations at the two electrodes through the Nernst equation.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Different concentrations give a non-zero log term."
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
      "id": "nernst-equation.p-ph-calc",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A hydrogen electrode (1 bar H₂) in an acid solution, coupled with a standard hydrogen electrode, gives a cell emf of 0.177 V at 298 K. Find the pH of the acid.",
      "modelAnswer": "The test electrode has E = −0.059 pH, and it is the anode, so E_cell = 0 − (−0.059 pH) = 0.059 pH.\npH = 0.177 ÷ 0.059 = 3.0."
    },
    {
      "id": "nernst-equation.p-find-conc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The cell $\\ce{Zn | Zn^2+(x M)}$ ‖ $\\ce{Cu^2+(1.0 M) | Cu}$ has an emf of 1.16 V at 298 K. Find x. (E°cell = 1.10 V)",
      "modelAnswer": "E = E°cell − (0.059/2) log([Zn²⁺]/[Cu²⁺]), so 1.16 = 1.10 − 0.0295 log(x/1.0).\nlog x = −0.06 ÷ 0.0295 = −2.03.\nx = 10⁻²·⁰³ ≈ 9.2 × 10⁻³ M."
    },
    {
      "id": "nernst-equation.p-case-ph-meter",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A simple pH probe uses a hydrogen electrode (Pt, H₂ at 1 bar) in the test solution, connected to a standard hydrogen electrode. At 298 K the potential of the test electrode is E = −0.059 pH.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-ph-meter-1",
          "question": "In a solution of pH 2, the test electrode's potential is",
          "options": [
            {
              "text": "0 V",
              "feedback": "Only at pH 0."
            },
            {
              "text": "−0.059 V",
              "feedback": "Multiply by the pH, 2."
            },
            {
              "text": "−0.118 V",
              "correct": true,
              "feedback": "−0.059 × 2."
            },
            {
              "text": "+0.118 V",
              "feedback": "The sign is negative for pH > 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-ph-meter-2",
          "question": "This equation comes from the Nernst equation for",
          "options": [
            {
              "text": "$\\ce{Zn -> Zn^2+ + 2e-}$",
              "feedback": "No zinc is involved."
            },
            {
              "text": "$\\ce{O2 + 4H+ + 4e- -> 2H2O}$",
              "feedback": "This electrode uses hydrogen gas."
            },
            {
              "text": "$\\ce{2H+ + 2e- -> H2}$",
              "correct": true,
              "feedback": "E = 0 − (0.059/2) log(1/[H⁺]²)."
            },
            {
              "text": "$\\ce{Cu^2+ + 2e- -> Cu}$",
              "feedback": "That's a copper electrode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-ph-meter-3",
          "question": "In a solution where the potential is −0.472 V, the pH is",
          "options": [
            {
              "text": "0.472",
              "feedback": "That's −E."
            },
            {
              "text": "6",
              "feedback": "Check the division."
            },
            {
              "text": "8",
              "correct": true,
              "feedback": "0.472 ÷ 0.059."
            },
            {
              "text": "4",
              "feedback": "0.472 ÷ 0.059 = 8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nernst-equation.p-case-ph-meter-4",
          "question": "Raising the H₂ pressure above 1 bar would make the potential",
          "options": [
            {
              "text": "unchanged",
              "feedback": "The pressure of H₂ enters the Nernst equation."
            },
            {
              "text": "zero",
              "feedback": "It changes, but not to zero."
            },
            {
              "text": "more positive",
              "feedback": "H₂ appears on the product side, so higher pressure lowers E."
            },
            {
              "text": "more negative",
              "correct": true,
              "feedback": "H₂ is the product of the reduction; more product lowers E."
            }
          ]
        }
      ]
    },
    {
      "id": "nernst-equation.p-full-calc",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "For the cell $\\ce{Ni(s) | Ni^2+(0.010 M)}$ ‖ $\\ce{H+(0.10 M) | H2(1 bar) | Pt}$ at 298 K, E°(Ni²⁺/Ni) = −0.25 V. (a) Write the cell reaction. (b) Calculate E°cell and E_cell. (c) Calculate ΔrG and K. (d) Comment on your answer to (b).",
      "modelAnswer": "(a) Ni(s) + 2H⁺(aq) → Ni²⁺(aq) + H₂(g), with n = 2.\n(b) E°cell = 0 − (−0.25) = 0.25 V, and Q = [Ni²⁺]/[H⁺]² = 0.010 ÷ (0.10)² = 1, so E_cell = 0.25 − 0.0295 log 1 = 0.25 V.\n(c) ΔrG = −2 × 96 500 × 0.25 = −48.3 kJ mol⁻¹, and log K = 2 × 0.25 ÷ 0.059 = 8.47, so K ≈ 3.0 × 10⁸.\n(d) E_cell equals E°cell here, even though no concentration is 1 M, because Q works out to exactly 1.\nIt is the reaction quotient, not each concentration separately, that decides the shift from E°."
    },
  ],
  // practice-bank:end
};
