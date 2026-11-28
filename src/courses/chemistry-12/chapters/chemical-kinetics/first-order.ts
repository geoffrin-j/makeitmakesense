import type { Topic } from "../../schema";
import { ar } from "../shared";

export const firstOrder: Topic = {
  id: "first-order",
  title: "First-order reactions",
  summary: "Radioactive decay, N₂O₅ breaking down, cooling-like curves: in a first-order reaction the same fraction reacts in every equal stretch of time.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["In a first-order reaction, the rate is proportional to [R]. When [R] is halved, the rate is halved too."],
      question: {
        kind: "mcq",
        id: "first-order.shape",
        question: "What does a graph of [R] against time look like?",
        options: [
          {
            text: "A curve that falls steeply at first, then more and more slowly, never quite reaching zero",
            correct: true,
            feedback: "Yes. An exponential decay: as [R] shrinks, so does the speed at which it shrinks.",
          },
          { text: "A straight line down to zero", feedback: "That's zero order, where the rate is constant." },
          { text: "A curve that falls faster and faster", feedback: "The rate falls as [R] falls, so the curve flattens." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Integrated rate equation for a first-order reaction",
      steps: [
        "Rate $= -\\dfrac{d[\\ce{R}]}{dt} = k[\\ce{R}]$, so $\\dfrac{d[\\ce{R}]}{[\\ce{R}]} = -k\\,dt$.",
        "Integrate: $\\ln[\\ce{R}] = -kt + I$. At $t = 0$, $I = \\ln[\\ce{R}]_0$.",
        "So $\\ln[\\ce{R}] = \\ln[\\ce{R}]_0 - kt$, or $\\ln\\dfrac{[\\ce{R}]_0}{[\\ce{R}]} = kt$.",
        "In exponential form, $[\\ce{R}] = [\\ce{R}]_0\\,e^{-kt}$. In base-10 logs: $k = \\dfrac{2.303}{t}\\log\\dfrac{[\\ce{R}]_0}{[\\ce{R}]}$.",
      ],
      result: "k = \\dfrac{2.303}{t}\\log\\dfrac{[\\ce{R}]_0}{[\\ce{R}]}",
    },
    {
      type: "name-it",
      term: "First-order reaction",
      statement:
        "A **first-order** reaction has a rate proportional to the concentration of one reactant: Rate $= k[\\ce{R}]$. Integrated: $\\ln[\\ce{R}] = \\ln[\\ce{R}]_0 - kt$, so a plot of $\\ln[\\ce{R}]$ against $t$ is a straight line of slope $-k$ (or $\\log[\\ce{R}]$ against $t$ with slope $-k/2.303$). Units of k: s⁻¹. Examples: hydrogenation of ethene, decomposition of N₂O₅ and N₂O, and all radioactive decay.",
    },
    {
      type: "visual",
      visual: "conc-time",
      caption: "Choose first order. [R] decays as a curve, but ln[R] against time is a straight line. Compare the time taken for each halving.",
    },
    {
      type: "predict",
      messages: ["In a first-order reaction, 50% of the reactant is used up in 10 minutes."],
      question: {
        kind: "mcq",
        id: "first-order.75",
        question: "How long until 75% is used up?",
        options: [
          { text: "20 minutes", correct: true, feedback: "Yes. Another 10 minutes halves what's left: 50% → 25% remaining." },
          { text: "15 minutes", feedback: "The rate slows as [R] falls, so the next 25% takes as long as the first 50%." },
          { text: "30 minutes", feedback: "75% used = two halvings = 2 × 10 min." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In the first-order decomposition of N₂O₅, its concentration falls from 1.60 to 0.40 mol L⁻¹ in 30 minutes. Find k, and the concentration after a further 15 minutes.",
      steps: [
        "$k = \\dfrac{2.303}{t}\\log\\dfrac{[\\ce{R}]_0}{[\\ce{R}]} = \\dfrac{2.303}{30}\\log\\dfrac{1.60}{0.40}$ $= \\dfrac{2.303 \\times 0.602}{30}$.",
        "$k = 0.0462$ min⁻¹.",
        "After 15 more minutes: $\\log\\dfrac{0.40}{[\\ce{R}]} = \\dfrac{kt}{2.303} = \\dfrac{0.0462 \\times 15}{2.303}$ $= 0.301$, so $\\dfrac{0.40}{[\\ce{R}]} = 2$.",
        "$[\\ce{R}] = 0.20$ mol L⁻¹.",
      ],
      answer: "k = 0.0462 min⁻¹; 0.20 mol L⁻¹ after 45 minutes in all (15 minutes is one half-life).",
    },
    {
      type: "chat",
      messages: [
        "For a **gas-phase** first-order reaction $\\ce{A(g) -> B(g) + C(g)}$, it's easier to measure the **total pressure** than [A]. Start with A at $p_i$. When $x$ atm of A has reacted, $p_A = p_i - x$, $p_B = p_C = x$, so $p_t = p_i + x$.",
        "Then $p_A = p_i - x = 2p_i - p_t$, and $k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}$.",
      ],
    },
    {
      type: "trap",
      messages: ["For A(g) → B(g) + C(g), a student uses $k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{p_t}$ with the total pressure $p_t$."],
      question: {
        kind: "mcq",
        id: "first-order.pressure",
        question: "What's wrong?",
        options: [
          {
            text: "The equation needs the pressure of A, which is 2pᵢ − pₜ, not the total pressure",
            correct: true,
            feedback: "Yes. The total pressure rises as A breaks into two molecules; A's own pressure falls.",
          },
          { text: "Nothing: total pressure works directly", feedback: "pₜ grows over time, so pᵢ/pₜ would be less than 1 and give a negative k." },
          { text: "It should be pₜ/pᵢ", feedback: "Still the total pressure; you need A's partial pressure." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "first-order.explain",
      prompt: "Derive the integrated rate equation for a first-order reaction and state how you would show graphically that a reaction is first order.",
      modelAnswer:
        "For R → P, rate = −d[R]/dt = k[R]. Separating the variables, d[R]/[R] = −k dt, and integrating gives ln[R] = −kt + I. At t = 0, [R] = [R]₀, so I = ln[R]₀ and ln[R] = ln[R]₀ − kt, or k = (2.303/t) log([R]₀/[R]). Equivalently [R] = [R]₀e^(−kt). To show a reaction is first order, plot ln[R] (or log[R]) against time: a straight line with slope −k (or −k/2.303) confirms first order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "first-order.exam-plot",
          question: "What is the slope of a plot of log[R] against t for a first-order reaction?",
          modelAnswer: "−k/2.303.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "first-order.exam-ar",
          question:
            "**Assertion (A):** All radioactive decays follow first-order kinetics.\n**Reason (R):** The rate of radioactive decay is proportional to the number of unstable nuclei present.",
          options: ar(0, [
            "Correct. Rate ∝ N is the first-order rate law.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "first-order.exam-k",
          question: "A first-order reaction has k = 1.15 × 10⁻³ s⁻¹. How long will it take for 4.0 g of reactant to fall to 1.0 g?",
          modelAnswer: "t = (2.303/k) log([R]₀/[R]) = (2.303/1.15 × 10⁻³) log 4.\nt = 2003 × 0.602 ≈ 1206 s (about 20 minutes).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "first-order.exam-gas",
          question: "For A(g) → B(g) + C(g), first order, pᵢ = 0.50 atm. After 100 s, the total pressure is 0.75 atm. The pressure of A is then",
          options: [
            { text: "0.25 atm", correct: true, feedback: "Yes. p_A = 2pᵢ − pₜ = 1.00 − 0.75." },
            { text: "0.75 atm", feedback: "That's the total pressure." },
            { text: "0.50 atm", feedback: "That's the initial pressure." },
            { text: "0.125 atm", feedback: "Use 2pᵢ − pₜ." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "First-order reaction", meaning: "A reaction whose rate is proportional to the first power of the concentration of one reactant: rate = k[R]." }],
      formulas: [
        { tex: "k = \\dfrac{2.303}{t}\\log\\dfrac{[\\ce{R}]_0}{[\\ce{R}]}", note: "Units of k: s⁻¹." },
        { tex: "[\\ce{R}] = [\\ce{R}]_0\\,e^{-kt}", note: "Exponential form." },
        { tex: "k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}", note: "A(g) → B(g) + C(g), total pressure pₜ." },
      ],
      points: [
        "ln[R] vs t: straight line, slope −k; log[R] vs t: slope −k/2.303.",
        "Examples: C₂H₄ + H₂ → C₂H₆; N₂O₅ and N₂O decomposition; radioactive decay.",
        "Equal fractions react in equal times.",
      ],
      mistakes: ["Use the reactant's partial pressure (2pᵢ − pₜ), not the total pressure.", "Don't forget the 2.303 when using log₁₀."],
      examTips: ["Any ratio of concentrations (or masses, or pressures of R) works in the log term."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "first-order.p-ar-log",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** For a first-order reaction, a plot of log[R] against time is a straight line.\n**Reason (R):** For a first-order reaction, ln[R] = ln[R]₀ − kt.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. A linear equation in t gives a straight line."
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
      "id": "first-order.p-fo-calc",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A first-order reaction has k = 0.0693 min⁻¹. Find (a) its half-life, (b) the fraction of reactant left after 30 minutes, and (c) the time taken for 75% of it to react.",
      "modelAnswer": "(a) t½ = 0.693/k = 0.693 ÷ 0.0693 = 10 minutes.\n(b) 30 minutes is three half-lives, so (½)³ = 1/8 of the reactant is left.\n(c) 75% reacted means a quarter left, which is two half-lives: 20 minutes."
    },
    {
      "id": "first-order.p-fo-derive",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the integrated rate equation for a first-order reaction. Show that its half-life is independent of the initial concentration, and describe the graph used to confirm first-order kinetics.",
      "modelAnswer": "For R → P, rate = −d[R]/dt = k[R], so d[R]/[R] = −k dt.\nIntegrating, ln[R] = −kt + I; at t = 0, [R] = [R]₀, so I = ln[R]₀ and ln[R] = ln[R]₀ − kt.\nRearranged, k = (2.303/t) log([R]₀/[R]), or [R] = [R]₀e^(−kt).\nAt the half-life [R] = [R]₀/2, so t½ = (2.303/k) log 2 = 0.693/k, which contains no concentration term.\nA plot of ln[R] (or log[R]) against t gives a straight line of slope −k (or −k/2.303), confirming first order."
    },
    {
      "id": "first-order.p-gas-k",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "For the first-order gas reaction A(g) → B(g) + C(g), the initial pressure of A is 0.40 atm, and after 50 s the total pressure is 0.60 atm. Find k.",
      "modelAnswer": "p(A) = 2pᵢ − pₜ = 0.80 − 0.60 = 0.20 atm, half of its initial value.\nk = (2.303/50) log(0.40/0.20) = 0.693 ÷ 50 = 1.39 × 10⁻² s⁻¹."
    },
    {
      "id": "first-order.p-fo-99",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A first-order reaction has k = 2.0 × 10⁻³ s⁻¹. Calculate the time for 99% of the reactant to react, its half-life, and how many half-lives the 99% takes.",
      "modelAnswer": "t(99%) = (2.303/k) log(100/1) = (2.303 ÷ 2.0 × 10⁻³) × 2 = 2303 s.\nt½ = 0.693 ÷ 2.0 × 10⁻³ = 346.5 s.\nSo 99% reaction takes 2303 ÷ 346.5 ≈ 6.6 half-lives."
    },
    {
      "id": "first-order.p-case-n2o5-first",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Gaseous N₂O₅ decomposes by first-order kinetics. At a certain temperature, [N₂O₅] falls from 0.80 mol L⁻¹ to 0.10 mol L⁻¹ in 30 minutes.",
      "parts": [
        {
          "kind": "mcq",
          "id": "first-order.p-case-n2o5-first-1",
          "question": "The rate constant is about",
          "options": [
            {
              "text": "0.0231 min⁻¹",
              "feedback": "0.80 → 0.10 is a factor of 8."
            },
            {
              "text": "0.70 min⁻¹",
              "feedback": "Divide by 30."
            },
            {
              "text": "0.0233 min⁻¹",
              "feedback": "Use log 8 = 0.903, not log 2."
            },
            {
              "text": "0.0693 min⁻¹",
              "correct": true,
              "feedback": "(2.303/30) log 8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-n2o5-first-2",
          "question": "The half-life is",
          "options": [
            {
              "text": "5 minutes",
              "feedback": "0.693 ÷ 0.0693 = 10."
            },
            {
              "text": "30 minutes",
              "feedback": "That's three half-lives."
            },
            {
              "text": "15 minutes",
              "feedback": "Count the halvings: three."
            },
            {
              "text": "10 minutes",
              "correct": true,
              "feedback": "Three halvings (0.80 → 0.40 → 0.20 → 0.10) in 30 min."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-n2o5-first-3",
          "question": "A plot of ln[N₂O₅] against time is",
          "options": [
            {
              "text": "a curve",
              "feedback": "ln[R] against t is linear for first order."
            },
            {
              "text": "a straight line of slope +k",
              "feedback": "[N₂O₅] falls, so the slope is negative."
            },
            {
              "text": "a straight line of slope −k",
              "correct": true,
              "feedback": "First order."
            },
            {
              "text": "horizontal",
              "feedback": "[N₂O₅] changes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-n2o5-first-4",
          "question": "Starting from 1.6 mol L⁻¹ instead, the half-life would be",
          "options": [
            {
              "text": "10 minutes",
              "correct": true,
              "feedback": "Independent of [R]₀."
            },
            {
              "text": "30 minutes",
              "feedback": "It's still 10 minutes."
            },
            {
              "text": "20 minutes",
              "feedback": "That's zero-order thinking."
            },
            {
              "text": "5 minutes",
              "feedback": "It doesn't change."
            }
          ]
        }
      ]
    },
    {
      "id": "first-order.p-gas-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "For the first-order gas-phase reaction A(g) → B(g) + C(g), derive an expression for k in terms of the initial pressure pᵢ and the total pressure pₜ at time t. Use it with pᵢ = 0.60 atm and pₜ = 0.84 atm after 120 s, and find the half-life.",
      "modelAnswer": "Initially only A is present at pᵢ; if x atm of A has reacted at time t, then p(A) = pᵢ − x and p(B) = p(C) = x.\nSo pₜ = pᵢ + x, giving x = pₜ − pᵢ and p(A) = 2pᵢ − pₜ.\nSince pressure is proportional to concentration, k = (2.303/t) log(pᵢ/(2pᵢ − pₜ)).\nHere p(A) = 1.20 − 0.84 = 0.36 atm, so k = (2.303/120) log(0.60/0.36) = 4.26 × 10⁻³ s⁻¹.\nt½ = 0.693 ÷ 4.26 × 10⁻³ ≈ 163 s."
    },
    {
      "id": "first-order.p-twenty",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A first-order reaction is 20% complete in 10 minutes. Its half-life is about",
      "options": [
        {
          "text": "25 minutes",
          "feedback": "That's the linear (zero-order) guess: 50/20 × 10."
        },
        {
          "text": "50 minutes",
          "feedback": "The rate slows as [R] falls, but not that much."
        },
        {
          "text": "31 minutes",
          "correct": true,
          "feedback": "k = (2.303/10) log(1/0.8) = 0.0223; t½ = 0.693/0.0223."
        },
        {
          "text": "20 minutes",
          "feedback": "Work out k from the 20% data first."
        }
      ]
    },
    {
      "id": "first-order.p-ar-never",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A first-order reaction never strictly reaches 100% completion.\n**Reason (R):** For a first-order reaction, [R] decreases linearly with time.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: [R] decays exponentially."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because [R] = [R]₀e^(−kt) never reaches zero; R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "first-order.p-three-quarter",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that for a first-order reaction the time for 75% completion is twice the half-life.",
      "modelAnswer": "For 75% completion [R]₀/[R] = 4, so t(75%) = (2.303/k) log 4 = (2.303/k) × 2 log 2.\nSince t½ = (2.303/k) log 2, t(75%) = 2t½."
    },
    {
      "id": "first-order.p-gas-other",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For the first-order gas reaction A(g) → B(g) + C(g) at constant volume, the initial pressure of A is 0.60 atm and the total pressure after 120 s is 0.84 atm. Calculate k and the half-life, and the total pressure when the reaction is complete.",
      "modelAnswer": "p(A) = 2pᵢ − pₜ = 1.20 − 0.84 = 0.36 atm, so k = (2.303/120) log(0.60/0.36) = 4.26 × 10⁻³ s⁻¹.\nt½ = 0.693 ÷ 4.26 × 10⁻³ ≈ 163 s.\nWhen all A has reacted, p(B) = p(C) = 0.60 atm, so the total pressure is 1.20 atm."
    },
    {
      "id": "first-order.p-case-sucrose-pseudo",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The inversion of cane sugar in dilute acid was followed with a polarimeter. The sugar concentration fell from 20.0 g L⁻¹ to 10.0 g L⁻¹ in 30 minutes, and to 5.0 g L⁻¹ after 60 minutes.",
      "parts": [
        {
          "kind": "mcq",
          "id": "first-order.p-case-sucrose-pseudo-1",
          "question": "The reaction is",
          "options": [
            {
              "text": "second order",
              "feedback": "Half-life is constant: first-order behaviour."
            },
            {
              "text": "zero order",
              "feedback": "Zero order would finish at 60 min."
            },
            {
              "text": "unimolecular",
              "feedback": "Water takes part."
            },
            {
              "text": "pseudo first order",
              "correct": true,
              "feedback": "Constant half-life with water in excess."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-sucrose-pseudo-2",
          "question": "The rate constant is about",
          "options": [
            {
              "text": "30 min⁻¹",
              "feedback": "k = 0.693/t½."
            },
            {
              "text": "0.33 g L⁻¹ min⁻¹",
              "feedback": "That's a zero-order rate."
            },
            {
              "text": "0.0462 min⁻¹",
              "feedback": "t½ is 30 minutes."
            },
            {
              "text": "0.0231 min⁻¹",
              "correct": true,
              "feedback": "0.693 ÷ 30."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-sucrose-pseudo-3",
          "question": "After 90 minutes the concentration will be",
          "options": [
            {
              "text": "2.5 g L⁻¹",
              "correct": true,
              "feedback": "Three half-lives."
            },
            {
              "text": "1.25 g L⁻¹",
              "feedback": "That's after 120 min."
            },
            {
              "text": "0 g L⁻¹",
              "feedback": "It halves again."
            },
            {
              "text": "3.3 g L⁻¹",
              "feedback": "It halves each 30 min."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-order.p-case-sucrose-pseudo-4",
          "question": "The products are",
          "options": [
            {
              "text": "two glucose molecules",
              "feedback": "That's maltose hydrolysis."
            },
            {
              "text": "ethanol and CO₂",
              "feedback": "That's fermentation."
            },
            {
              "text": "glucose and fructose",
              "correct": true,
              "feedback": "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆."
            },
            {
              "text": "starch",
              "feedback": "Hydrolysis breaks the sugar down."
            }
          ]
        }
      ]
    },
    {
      "id": "first-order.p-fo-full-data",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "In the decomposition of a substance X, its concentration was: 0 min, 0.80 M; 10 min, 0.60 M; 20 min, 0.45 M; 30 min, 0.34 M. (a) Show that the reaction is first order. (b) Find k and t½. (c) Predict [X] at 60 min.",
      "modelAnswer": "(a) In each 10-minute interval the concentration falls by the same fraction (0.60/0.80 = 0.75, 0.45/0.60 = 0.75, 0.34/0.45 ≈ 0.75), which is characteristic of first order.\nEquivalently, k = (2.303/t) log([X]₀/[X]) gives the same value for every interval.\n(b) k = (2.303/10) log(0.80/0.60) = 0.2303 × 0.125 = 0.0288 min⁻¹, and t½ = 0.693 ÷ 0.0288 ≈ 24 min.\n(c) After 60 min, [X] = 0.80 × (0.75)⁶ = 0.80 × 0.178.\nSo [X] ≈ 0.14 M at 60 minutes."
    },
  ],
  // practice-bank:end
};
