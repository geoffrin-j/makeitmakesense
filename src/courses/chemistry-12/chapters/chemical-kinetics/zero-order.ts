import type { Topic } from "../../schema";
import { ar } from "../shared";

export const zeroOrder: Topic = {
  id: "zero-order",
  title: "Zero-order reactions",
  summary: "Ammonia decomposing on hot platinum goes at the same speed whether there's a lot of it or a little. When the catalyst surface is full, concentration stops mattering.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A toll plaza has 4 booths, each clearing one car every 20 seconds. Whether 50 cars are queued or 500, cars leave at the same rate."],
      question: {
        kind: "mcq",
        id: "zero-order.toll",
        question: "Which kind of reaction does this resemble?",
        options: [
          {
            text: "One whose rate doesn't depend on the reactant concentration, because a limited \"site\" is always busy",
            correct: true,
            feedback: "Yes. That's a zero-order reaction: rate = k, as long as the queue (reactant) lasts.",
          },
          { text: "One whose rate doubles when the reactant doubles", feedback: "More cars waiting doesn't speed the booths up. That's the point." },
          { text: "One that can't happen at all", feedback: "Cars do get through, at a steady rate." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For $\\ce{R -> P}$, zero order means Rate $= -\\dfrac{d[\\ce{R}]}{dt} = k[\\ce{R}]^0 = k$. The concentration falls by the same amount every second.",
        "Zero-order reactions are uncommon, and they usually happen on surfaces. $\\ce{2NH3(g) -> N2(g) + 3H2(g)}$ on hot platinum at high pressure: the Pt surface is completely covered with NH₃, so adding more gas can't speed it up. HI decomposing on a gold surface is another example.",
      ],
    },
    {
      type: "derivation",
      title: "Integrated rate equation for a zero-order reaction",
      steps: [
        "Start from $-\\dfrac{d[\\ce{R}]}{dt} = k$, so $d[\\ce{R}] = -k\\,dt$.",
        "Integrate: $[\\ce{R}] = -kt + I$, where $I$ is a constant.",
        "At $t = 0$, $[\\ce{R}] = [\\ce{R}]_0$, so $I = [\\ce{R}]_0$.",
        "Hence $[\\ce{R}] = [\\ce{R}]_0 - kt$, a straight line of slope $-k$; rearranged, $k = \\dfrac{[\\ce{R}]_0 - [\\ce{R}]}{t}$.",
      ],
      result: "[\\ce{R}] = [\\ce{R}]_0 - kt",
    },
    {
      type: "name-it",
      term: "Zero-order reaction",
      statement:
        "A **zero-order** reaction has a rate independent of the reactant concentration: Rate $= k$. Its integrated rate equation is $[\\ce{R}] = [\\ce{R}]_0 - kt$, so a graph of [R] against t is a straight line with slope $-k$ and intercept $[\\ce{R}]_0$. Units of k: mol L⁻¹ s⁻¹.",
    },
    {
      type: "visual",
      visual: "conc-time",
      caption: "Choose zero order and change k. [R] falls in a straight line until the reactant runs out.",
    },
    {
      type: "predict",
      messages: ["A zero-order reaction starts at [R]₀ = 0.10 M with k = 2.5 × 10⁻⁴ mol L⁻¹ s⁻¹."],
      question: {
        kind: "mcq",
        id: "zero-order.finish",
        question: "How long until all the reactant is gone?",
        options: [
          { text: "400 s", correct: true, feedback: "Yes. 0 = 0.10 − 2.5 × 10⁻⁴ t gives t = 400 s." },
          { text: "It never runs out completely", feedback: "That's first order. Zero order falls in a straight line to zero." },
          { text: "4 s", feedback: "Check the division: 0.10 ÷ 2.5 × 10⁻⁴ = 400." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For a zero-order decomposition, k = 2.5 × 10⁻⁴ mol L⁻¹ s⁻¹ and [R]₀ = 0.10 mol L⁻¹. Find [R] after 120 s, and the time taken for [R] to fall to 0.040 mol L⁻¹.",
      steps: [
        "$[\\ce{R}] = 0.10 - 2.5 \\times 10^{-4} \\times 120$ $= 0.10 - 0.030$ $= 0.070$ mol L⁻¹.",
        "For [R] = 0.040: $t = \\dfrac{[\\ce{R}]_0 - [\\ce{R}]}{k} = \\dfrac{0.10 - 0.040}{2.5 \\times 10^{-4}}$ $= 240$ s.",
      ],
      answer: "0.070 mol L⁻¹ after 120 s; 240 s to reach 0.040 mol L⁻¹.",
    },
    {
      type: "trap",
      messages: ["A student says: \"At low pressure, NH₃ on platinum is still zero order.\""],
      question: {
        kind: "mcq",
        id: "zero-order.low-p",
        question: "Is that right?",
        options: [
          {
            text: "No: at low pressure the surface isn't full, so more NH₃ does speed it up (it becomes first order)",
            correct: true,
            feedback: "Yes. Zero order only holds while the catalyst surface is saturated.",
          },
          { text: "Yes: surface reactions are always zero order", feedback: "Only when the surface is saturated." },
          { text: "No: it becomes second order", feedback: "At low pressure the rate is proportional to the pressure: first order." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "zero-order.explain",
      prompt: "Derive the integrated rate equation for a zero-order reaction, and explain why the decomposition of ammonia on hot platinum at high pressure is zero order.",
      modelAnswer:
        "For a zero-order reaction R → P, rate = −d[R]/dt = k. Rearranging, d[R] = −k dt, and integrating gives [R] = −kt + I. At t = 0, [R] = [R]₀, so I = [R]₀ and [R] = [R]₀ − kt; a plot of [R] against t is a straight line of slope −k. In the decomposition 2NH₃ → N₂ + 3H₂ on hot platinum at high pressure, the metal surface is completely covered with ammonia molecules. Adding more ammonia cannot increase the number of molecules reacting on the surface, so the rate is independent of concentration: the reaction is zero order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "zero-order.exam-example",
          question: "Give one example of a zero-order reaction.",
          modelAnswer: "Decomposition of ammonia on a hot platinum surface at high pressure (or of HI on a gold surface).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "zero-order.exam-ar",
          question:
            "**Assertion (A):** For a zero-order reaction, a plot of [R] against time is a straight line.\n**Reason (R):** The rate of a zero-order reaction does not depend on the concentration of the reactant.",
          options: ar(0, [
            "Correct. Constant rate means [R] falls by equal amounts in equal times.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "zero-order.exam-k",
          question: "In a zero-order reaction, [R] falls from 0.80 to 0.50 mol L⁻¹ in 25 minutes. Find k.",
          modelAnswer: "k = ([R]₀ − [R])/t = (0.80 − 0.50) ÷ 25.\nk = 0.012 mol L⁻¹ min⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "zero-order.exam-slope",
          question: "On a plot of [R] against t for a zero-order reaction, the slope is",
          options: [
            { text: "−k", correct: true, feedback: "Yes. [R] = [R]₀ − kt." },
            { text: "k", feedback: "[R] falls, so the slope is negative." },
            { text: "−k/2.303", feedback: "That's the slope of log[R] against t for first order." },
            { text: "[R]₀", feedback: "That's the intercept." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Zero-order reaction", meaning: "A reaction whose rate is independent of the concentration of the reactant: rate = k." }],
      formulas: [
        { tex: "[\\ce{R}] = [\\ce{R}]_0 - kt", note: "Integrated rate equation." },
        { tex: "k = \\dfrac{[\\ce{R}]_0 - [\\ce{R}]}{t}", note: "", units: "mol L⁻¹ s⁻¹" },
      ],
      points: [
        "[R] vs t: straight line, slope −k, intercept [R]₀.",
        "Examples: 2NH₃ → N₂ + 3H₂ on hot Pt (high pressure); 2HI → H₂ + I₂ on gold.",
        "Usually surface-catalysed reactions with a saturated surface.",
      ],
      mistakes: ["Zero-order reactions do reach completion, at t = [R]₀/k."],
      examTips: ["Identify order from the graph: straight [R]–t line means zero order."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "zero-order.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which reaction is zero order?",
      "options": [
        {
          "text": "Decomposition of NH₃ on a hot platinum surface at high pressure",
          "correct": true,
          "feedback": "The surface is saturated."
        },
        {
          "text": "Inversion of cane sugar",
          "feedback": "Pseudo first order."
        },
        {
          "text": "Radioactive decay",
          "feedback": "That's first order."
        },
        {
          "text": "Decomposition of N₂O₅",
          "feedback": "First order."
        }
      ]
    },
    {
      "id": "zero-order.p-zero-calc",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A zero-order reaction has k = 0.020 mol L⁻¹ min⁻¹ and [R]₀ = 0.50 mol L⁻¹. Find (a) [R] after 10 minutes, (b) the half-life, and (c) the time for the reaction to finish.",
      "modelAnswer": "(a) [R] = [R]₀ − kt = 0.50 − 0.020 × 10 = 0.30 mol L⁻¹.\n(b) t½ = [R]₀/2k = 0.50 ÷ 0.040 = 12.5 minutes.\n(c) The reaction finishes when [R] = 0, at t = [R]₀/k = 0.50 ÷ 0.020 = 25 minutes."
    },
    {
      "id": "zero-order.p-zo-derive",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the integrated rate equation for a zero-order reaction. Derive its half-life, describe its concentration–time graph, and give one example.",
      "modelAnswer": "For a zero-order reaction R → P, rate = −d[R]/dt = k, so d[R] = −k dt.\nIntegrating, [R] = −kt + I; at t = 0, I = [R]₀, so [R] = [R]₀ − kt.\nAt the half-life [R] = [R]₀/2, so [R]₀/2 = [R]₀ − kt½, giving t½ = [R]₀/2k.\nA plot of [R] against t is a straight line with slope −k and intercept [R]₀.\nAn example is the decomposition of ammonia on a hot platinum surface at high pressure."
    },
    {
      "id": "zero-order.p-ar-zero-half",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The half-life of a zero-order reaction is proportional to its initial concentration.\n**Reason (R):** The rate of a zero-order reaction is proportional to the concentration of the reactant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the rate doesn't depend on concentration."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (t½ = [R]₀/2k); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "zero-order.p-zero-half",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A zero-order reaction has a half-life of 25 s when [R]₀ = 0.50 mol L⁻¹. Find k and the half-life when [R]₀ = 0.20 mol L⁻¹.",
      "modelAnswer": "t½ = [R]₀/2k, so k = 0.50 ÷ (2 × 25) = 0.010 mol L⁻¹ s⁻¹.\nFor [R]₀ = 0.20 mol L⁻¹, t½ = 0.20 ÷ (2 × 0.010) = 10 s."
    },
    {
      "id": "zero-order.p-case-surface",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "On a hot tungsten surface, ammonia decomposes: $\\ce{2NH3 -> N2 + 3H2}$. At high pressure the rate stays at 2.5 × 10⁻⁴ mol L⁻¹ s⁻¹ whatever the ammonia concentration. Start: [NH₃] = 0.050 mol L⁻¹. The figure shows four kinds of rate graph.",
      "parts": [
        {
          "kind": "mcq",
          "id": "zero-order.p-case-surface-1",
          "question": "The reaction is zero order. Which graph in the figure shows how [NH₃] changes with time here?",
          "options": [
            {
              "text": "(a)",
              "correct": true,
              "feedback": "Zero order: [R] falls by the same amount each second, a straight line."
            },
            {
              "text": "(d)",
              "feedback": "Rate rising with [R] is first order; here the rate stays constant."
            },
            {
              "text": "(b)",
              "feedback": "A curve that levels off is first order: the rate falls as [R] falls."
            },
            {
              "text": "(c)",
              "feedback": "A straight ln[R]–t line is the test for first order."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-surface-2",
          "question": "After 100 s, [NH₃] is",
          "options": [
            {
              "text": "0 mol L⁻¹",
              "feedback": "It runs out at 200 s."
            },
            {
              "text": "0.0125 mol L⁻¹",
              "feedback": "Subtract k × t = 0.025."
            },
            {
              "text": "0.050 mol L⁻¹",
              "feedback": "It does fall."
            },
            {
              "text": "0.025 mol L⁻¹",
              "correct": true,
              "feedback": "0.050 − 2.5 × 10⁻⁴ × 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-surface-3",
          "question": "The reaction is zero order because",
          "options": [
            {
              "text": "tungsten reacts with NH₃",
              "feedback": "Tungsten is a catalyst."
            },
            {
              "text": "NH₃ is a solid",
              "feedback": "It's a gas."
            },
            {
              "text": "the temperature is high",
              "feedback": "Saturation of the surface is the reason."
            },
            {
              "text": "the surface is fully covered, so extra NH₃ can't react faster",
              "correct": true,
              "feedback": "The surface is saturated."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-surface-4",
          "question": "At very low pressure the reaction would become",
          "options": [
            {
              "text": "zero order",
              "feedback": "Only while the surface is saturated."
            },
            {
              "text": "second order",
              "feedback": "Rate ∝ pressure: first order."
            },
            {
              "text": "first order",
              "correct": true,
              "feedback": "The surface is no longer full."
            },
            {
              "text": "impossible",
              "feedback": "It still happens."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Four graphs. (a) Concentration [R] against time: a straight line falling from 0.9 to 0.1. (b) [R] against time: a curve that falls steeply and then levels off. (c) ln[R] against time: a straight line falling. (d) Rate against [R]: a straight line rising from the origin.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "[R]",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0.9
                  ],
                  [
                    9,
                    0.1
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "[R]",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0.9
                  ],
                  [
                    1,
                    0.701
                  ],
                  [
                    2,
                    0.546
                  ],
                  [
                    3,
                    0.425
                  ],
                  [
                    4,
                    0.331
                  ],
                  [
                    5,
                    0.258
                  ],
                  [
                    6,
                    0.201
                  ],
                  [
                    7,
                    0.156
                  ],
                  [
                    8,
                    0.122
                  ],
                  [
                    9,
                    0.095
                  ],
                  [
                    10,
                    0.074
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "t",
              "max": 10
            },
            "y": {
              "label": "ln[R]",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0.85
                  ],
                  [
                    10,
                    0.15
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "[R]",
              "max": 1
            },
            "y": {
              "label": "rate",
              "max": 1
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    1,
                    0.9
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "zero-order.p-halve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If the initial concentration of a zero-order reaction is halved, its half-life",
      "options": [
        {
          "text": "is doubled",
          "feedback": "That's second order."
        },
        {
          "text": "is halved",
          "correct": true,
          "feedback": "t½ = [R]₀/2k."
        },
        {
          "text": "is quartered",
          "feedback": "t½ is proportional to [R]₀, not its square."
        },
        {
          "text": "stays the same",
          "feedback": "That's first order."
        }
      ]
    },
    {
      "id": "zero-order.p-ar-pt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Decomposition of ammonia on platinum at high pressure is a zero-order reaction.\n**Reason (R):** Platinum is a transition metal.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the reason is that the surface is saturated with NH₃."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R isn't the reason."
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
      "id": "zero-order.p-case-alcohol",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The liver removes alcohol from blood using an enzyme that is fully saturated at normal drinking levels, so the concentration falls at a steady rate of about 0.15 g L⁻¹ per hour. A person's blood alcohol is 0.60 g L⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "zero-order.p-case-alcohol-1",
          "question": "The order of this removal is",
          "options": [
            {
              "text": "pseudo first",
              "feedback": "The rate doesn't depend on concentration."
            },
            {
              "text": "first",
              "feedback": "The rate would fall as the concentration falls."
            },
            {
              "text": "second",
              "feedback": "The rate is constant."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Steady rate, independent of concentration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-alcohol-2",
          "question": "Time to clear all the alcohol:",
          "options": [
            {
              "text": "2 hours",
              "feedback": "That's the half-life."
            },
            {
              "text": "never, it decays exponentially",
              "feedback": "Zero-order reactions do finish."
            },
            {
              "text": "4 hours",
              "correct": true,
              "feedback": "0.60 ÷ 0.15."
            },
            {
              "text": "8 hours",
              "feedback": "0.60/0.15 = 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-alcohol-3",
          "question": "The half-life at this starting concentration is",
          "options": [
            {
              "text": "1 hour",
              "feedback": "t½ = 0.60/(2 × 0.15)."
            },
            {
              "text": "0.693/0.15 hours",
              "feedback": "That's the first-order formula."
            },
            {
              "text": "2 hours",
              "correct": true,
              "feedback": "[R]₀/2k = 0.60/0.30."
            },
            {
              "text": "4 hours",
              "feedback": "That's the time to clear it all."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "zero-order.p-case-alcohol-4",
          "question": "Zero order here is because",
          "options": [
            {
              "text": "the liver is warm",
              "feedback": "Saturation is the reason."
            },
            {
              "text": "alcohol is a gas",
              "feedback": "It's dissolved in blood."
            },
            {
              "text": "alcohol doesn't react",
              "feedback": "It's being removed steadily."
            },
            {
              "text": "the enzyme is saturated, like a catalyst surface fully covered",
              "correct": true,
              "feedback": "Same idea as NH₃ on platinum."
            }
          ]
        }
      ]
    },
    {
      "id": "zero-order.p-zero-vs-first",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare zero-order and first-order reactions under these headings: rate law, integrated rate equation, straight-line graph, half-life and units of k. For each, give one example.",
      "modelAnswer": "Rate law: zero order, rate = k; first order, rate = k[R].\nIntegrated equation: zero order, [R] = [R]₀ − kt; first order, ln[R] = ln[R]₀ − kt.\nStraight-line graph: [R] against t for zero order; ln[R] (or log[R]) against t for first order.\nHalf-life: zero order, t½ = [R]₀/2k (depends on [R]₀); first order, t½ = 0.693/k (independent). Units of k: mol L⁻¹ s⁻¹ and s⁻¹.\nExamples: NH₃ decomposing on hot platinum at high pressure (zero order); N₂O₅ decomposition or radioactive decay (first order)."
    },
  ],
  // practice-bank:end
};
