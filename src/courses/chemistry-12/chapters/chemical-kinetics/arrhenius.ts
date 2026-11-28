import type { Topic } from "../../schema";
import { ar } from "../shared";

export const arrhenius: Topic = {
  id: "arrhenius",
  title: "Temperature and rate: the Arrhenius equation",
  summary: "Milk sours in a day on the counter but lasts a week in the fridge. A 10-degree rise roughly doubles many reaction rates, and Arrhenius explains why.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Warming many reactions from 298 K to 308 K roughly doubles their rate. That's only a 3% rise in absolute temperature, and the molecules move only about 2% faster."],
      question: {
        kind: "mcq",
        id: "arrhenius.double",
        question: "How can a small temperature rise double the rate?",
        options: [
          {
            text: "It nearly doubles the fraction of molecules with enough energy to react",
            correct: true,
            feedback: "Yes. Only the energetic tail of molecules reacts, and that tail grows sharply with temperature.",
          },
          { text: "It doubles the number of collisions", feedback: "Collisions increase by only a few per cent. It's the energetic collisions that grow." },
          { text: "It doubles the concentration", feedback: "Concentration barely changes with a 10 K rise." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For a reaction to happen, colliding molecules must form an unstable, high-energy **activated complex**, which then breaks up into products. The extra energy needed to reach it is the **activation energy**, $E_a$.",
        "At any temperature, molecules have a spread of kinetic energies (the **Maxwell–Boltzmann distribution**). Only those with energy ≥ $E_a$ can react. Raising the temperature flattens and shifts the curve to higher energies, so the area beyond $E_a$, the fraction that can react, grows a lot.",
      ],
    },
    {
      type: "visual",
      visual: "maxwell-boltzmann",
      caption: "Raise the temperature and watch the shaded area beyond Ea grow, much faster than the temperature itself.",
    },
    {
      type: "name-it",
      term: "Arrhenius equation",
      statement:
        "$k = A\\,e^{-E_a/RT}$, where $A$ is the **Arrhenius factor** (frequency factor), $E_a$ the activation energy (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹ and $T$ the temperature in K. The factor $e^{-E_a/RT}$ is the fraction of molecules with kinetic energy ≥ $E_a$. Taking logs: $\\ln k = \\ln A - \\dfrac{E_a}{RT}$, so a plot of $\\ln k$ against $1/T$ is a straight line of slope $-E_a/R$.",
    },
    {
      type: "derivation",
      title: "Activation energy from rate constants at two temperatures",
      steps: [
        "At $T_1$: $\\ln k_1 = \\ln A - \\dfrac{E_a}{RT_1}$. At $T_2$: $\\ln k_2 = \\ln A - \\dfrac{E_a}{RT_2}$.",
        "Subtract: $\\ln k_2 - \\ln k_1 = \\dfrac{E_a}{RT_1} - \\dfrac{E_a}{RT_2}$, so $\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$.",
        "Convert to log₁₀ and combine the fractions.",
      ],
      result: "\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]",
    },
    {
      type: "predict",
      messages: ["Reaction X has Eₐ = 40 kJ mol⁻¹; reaction Y has Eₐ = 120 kJ mol⁻¹. Both are warmed by 10 K."],
      question: {
        kind: "mcq",
        id: "arrhenius.which",
        question: "Whose rate increases by the larger factor?",
        options: [
          { text: "Y, the one with the higher activation energy", correct: true, feedback: "Yes. log(k₂/k₁) is proportional to Ea: higher Ea, more sensitive to temperature." },
          { text: "X, the one with the lower activation energy", feedback: "X is faster overall, but Y's rate is more sensitive to temperature." },
          { text: "Both by the same factor", feedback: "The factor depends on Ea." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The rate constant of a reaction triples when the temperature rises from 300 K to 310 K. Find Eₐ. (R = 8.314 J K⁻¹ mol⁻¹, log 3 = 0.477)",
      steps: [
        "$\\log\\dfrac{k_2}{k_1} = \\log 3 = 0.477$, and this equals $\\dfrac{E_a}{2.303R} \\times \\dfrac{310 - 300}{300 \\times 310}$.",
        "$\\dfrac{10}{93\\,000} = 1.075 \\times 10^{-4}$ K⁻¹, and $2.303 \\times 8.314 = 19.15$.",
        "$E_a = \\dfrac{0.477 \\times 19.15}{1.075 \\times 10^{-4}}$ $= 8.50 \\times 10^4$ J mol⁻¹.",
      ],
      answer: "Eₐ ≈ 85 kJ mol⁻¹.",
    },
    {
      type: "trap",
      messages: ["A student puts T in °C into the Arrhenius equation: T₁ = 27, T₂ = 37."],
      question: {
        kind: "mcq",
        id: "arrhenius.kelvin",
        question: "What's wrong?",
        options: [
          {
            text: "Temperatures must be in kelvin: 300 K and 310 K",
            correct: true,
            feedback: "Yes. The difference is the same (10), but T₁T₂ is wildly wrong in °C (999 against 93 000).",
          },
          { text: "Nothing: only the difference matters", feedback: "The product T₁T₂ appears too, and it must be in kelvin." },
          { text: "They should be in °F", feedback: "Kelvin is required." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "arrhenius.explain",
      prompt: "Explain why the rate of a reaction increases with temperature, using the Maxwell–Boltzmann distribution and the Arrhenius equation.",
      modelAnswer:
        "Only molecules whose energy is at least the activation energy Ea can form the activated complex and react. The Maxwell–Boltzmann distribution shows the spread of kinetic energies of the molecules. When the temperature rises, the curve flattens and its peak moves to higher energy, so the fraction of molecules with energy greater than Ea, the area under the curve beyond Ea, increases sharply; for many reactions a 10 K rise roughly doubles it. The Arrhenius equation, k = A e^(−Ea/RT), expresses this: e^(−Ea/RT) is that fraction, and it increases as T increases, so the rate constant and the rate increase.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "arrhenius.exam-slope",
          question: "What is the slope of a plot of log k against 1/T?",
          modelAnswer: "−Ea/(2.303R).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "arrhenius.exam-ar",
          question:
            "**Assertion (A):** For many reactions, the rate constant nearly doubles for a 10 K rise in temperature.\n**Reason (R):** The total number of collisions doubles for a 10 K rise in temperature.",
          options: ar(2, [
            "R is false: collisions rise only slightly; the fraction of energetic collisions nearly doubles.",
            "R is false.",
            "Correct. A is true, but R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "arrhenius.exam-ea",
          question: "The rate constant of a reaction doubles when the temperature rises from 298 K to 308 K. Calculate Eₐ. (log 2 = 0.301)",
          modelAnswer: "log 2 = (Ea/(2.303 × 8.314)) × (10/(298 × 308)), so 0.301 = Ea × 1.0896 × 10⁻⁴ ÷ 19.15.\nEa = 0.301 × 19.15 ÷ 1.0896 × 10⁻⁴ ≈ 5.29 × 10⁴ J mol⁻¹ = 52.9 kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "arrhenius.exam-fraction",
          question: "For a reaction with Eₐ = 0, the rate constant would",
          options: [
            { text: "equal A and not depend on temperature", correct: true, feedback: "Yes. e⁰ = 1, so k = A." },
            { text: "be zero", feedback: "e^(−0) = 1, so k = A." },
            { text: "double for every 10 K", feedback: "With no energy barrier there's no exponential temperature dependence." },
            { text: "be infinite", feedback: "k = A, a finite number." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Activation energy (Ea)", meaning: "The minimum extra energy that colliding molecules must have to form the activated complex and react." },
        { term: "Activated complex", meaning: "An unstable intermediate of highest energy formed during a reaction, which breaks up into products." },
        { term: "Arrhenius factor (A)", meaning: "The pre-exponential (frequency) factor in k = A e^(−Ea/RT)." },
      ],
      formulas: [
        { tex: "k = A\\,e^{-E_a/RT}", note: "e^(−Ea/RT) = fraction with energy ≥ Ea." },
        { tex: "\\ln k = \\ln A - \\dfrac{E_a}{RT}", note: "ln k vs 1/T: slope −Ea/R." },
        { tex: "\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]", note: "R = 8.314 J K⁻¹ mol⁻¹; T in K." },
      ],
      points: [
        "A 10 K rise roughly doubles many rates (temperature coefficient ≈ 2).",
        "Higher T: Maxwell–Boltzmann curve flattens and shifts right; more molecules exceed Ea.",
        "Higher Ea: rate is slower but more sensitive to temperature.",
      ],
      mistakes: ["Use kelvin.", "Use Ea in J mol⁻¹ with R = 8.314; convert to kJ at the end."],
      examTips: ["Compute (T₂ − T₁)/(T₁T₂) separately first: fewer slips."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "arrhenius.p-ar-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The rate of most reactions increases with temperature.\n**Reason (R):** Raising the temperature increases the fraction of molecules with energy equal to or greater than the activation energy.",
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
      "id": "arrhenius.p-arr-terms",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the Arrhenius equation and explain the meaning of each term in it.",
      "modelAnswer": "The Arrhenius equation is k = A e^(−Ea/RT), where k is the rate constant at temperature T (in kelvin).\nA is the Arrhenius (frequency) factor, Ea is the activation energy, and R is the gas constant, 8.314 J K⁻¹ mol⁻¹.\nThe factor e^(−Ea/RT) is the fraction of molecules with kinetic energy equal to or greater than Ea."
    },
    {
      "id": "arrhenius.p-case-fridge",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Food spoils because of chemical and microbial reactions. Milk kept at 30 °C sours in about a day, while in a refrigerator at 5 °C it keeps for about a week. For many reactions the rate roughly doubles for every 10 K rise. The figure sketches how molecular kinetic energies are spread at a cold and a warm temperature.",
      "parts": [
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-fridge-1",
          "question": "Refrigeration slows spoilage because",
          "options": [
            {
              "text": "it changes the activation energy",
              "feedback": "Ea doesn't change with temperature."
            },
            {
              "text": "fewer molecules have energy above the activation energy",
              "correct": true,
              "feedback": "Lower T, smaller energetic fraction."
            },
            {
              "text": "it adds a catalyst",
              "feedback": "No catalyst is added."
            },
            {
              "text": "it stops all collisions",
              "feedback": "Molecules still collide, just less energetically."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-fridge-2",
          "question": "If a rate doubles every 10 K, a 20 K drop makes it about",
          "options": [
            {
              "text": "unchanged",
              "feedback": "Temperature matters a lot."
            },
            {
              "text": "2 times slower",
              "feedback": "20 K is two 10 K steps."
            },
            {
              "text": "20 times slower",
              "feedback": "It's 2 × 2."
            },
            {
              "text": "4 times slower",
              "correct": true,
              "feedback": "Two halvings."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-fridge-3",
          "question": "The equation linking rate constant and temperature is",
          "options": [
            {
              "text": "$k = 0.693/t_{1/2}$",
              "feedback": "That relates k and half-life."
            },
            {
              "text": "$\\pi = CRT$",
              "feedback": "That's osmotic pressure."
            },
            {
              "text": "$k = [\\ce{R}]_0/2t$",
              "feedback": "That's a zero-order half-life relation."
            },
            {
              "text": "$k = A\\,e^{-E_a/RT}$",
              "correct": true,
              "feedback": "The Arrhenius equation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-fridge-4",
          "question": "The temperature in it must be in",
          "options": [
            {
              "text": "any unit",
              "feedback": "Only kelvin gives correct values."
            },
            {
              "text": "kelvin",
              "correct": true,
              "feedback": "Absolute temperature."
            },
            {
              "text": "°C",
              "feedback": "Use kelvin."
            },
            {
              "text": "°F",
              "feedback": "Use kelvin."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Sketch: two curves of fraction of molecules against kinetic energy. The cold curve is tall and narrow with its peak at low energy; the warm curve is lower and flatter, with its peak further to the right and more molecules at high energy. A vertical dashed line marks the activation energy Ea on the right.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "kinetic energy",
              "max": 16
            },
            "y": {
              "label": "fraction",
              "max": 0.22
            },
            "lines": [
              {
                "points": [
                  [
                    0.01,
                    0.0285
                  ],
                  [
                    0.4,
                    0.1543
                  ],
                  [
                    0.8,
                    0.1859
                  ],
                  [
                    1.2,
                    0.194
                  ],
                  [
                    1.6,
                    0.1908
                  ],
                  [
                    2.0,
                    0.1817
                  ],
                  [
                    2.4,
                    0.1695
                  ],
                  [
                    2.8,
                    0.156
                  ],
                  [
                    3.2,
                    0.1421
                  ],
                  [
                    3.6,
                    0.1283
                  ],
                  [
                    4.0,
                    0.1152
                  ],
                  [
                    4.4,
                    0.103
                  ],
                  [
                    4.8,
                    0.0916
                  ],
                  [
                    5.2,
                    0.0812
                  ],
                  [
                    5.6,
                    0.0718
                  ],
                  [
                    6.0,
                    0.0633
                  ],
                  [
                    6.4,
                    0.0557
                  ],
                  [
                    6.8,
                    0.0489
                  ],
                  [
                    7.2,
                    0.0429
                  ],
                  [
                    7.6,
                    0.0375
                  ],
                  [
                    8.0,
                    0.0328
                  ],
                  [
                    8.4,
                    0.0286
                  ],
                  [
                    8.8,
                    0.0249
                  ],
                  [
                    9.2,
                    0.0217
                  ],
                  [
                    9.6,
                    0.0189
                  ],
                  [
                    10.0,
                    0.0164
                  ],
                  [
                    10.4,
                    0.0143
                  ],
                  [
                    10.8,
                    0.0124
                  ],
                  [
                    11.2,
                    0.0108
                  ],
                  [
                    11.6,
                    0.0093
                  ],
                  [
                    12.0,
                    0.0081
                  ],
                  [
                    12.4,
                    0.007
                  ],
                  [
                    12.8,
                    0.0061
                  ],
                  [
                    13.2,
                    0.0052
                  ],
                  [
                    13.6,
                    0.0045
                  ],
                  [
                    14.0,
                    0.0039
                  ],
                  [
                    14.4,
                    0.0034
                  ],
                  [
                    14.8,
                    0.0029
                  ],
                  [
                    15.2,
                    0.0025
                  ],
                  [
                    15.6,
                    0.0022
                  ],
                  [
                    16.0,
                    0.0019
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0.01,
                    0.0133
                  ],
                  [
                    0.4,
                    0.0765
                  ],
                  [
                    0.8,
                    0.0982
                  ],
                  [
                    1.2,
                    0.1093
                  ],
                  [
                    1.6,
                    0.1146
                  ],
                  [
                    2.0,
                    0.1164
                  ],
                  [
                    2.4,
                    0.1158
                  ],
                  [
                    2.8,
                    0.1136
                  ],
                  [
                    3.2,
                    0.1103
                  ],
                  [
                    3.6,
                    0.1063
                  ],
                  [
                    4.0,
                    0.1017
                  ],
                  [
                    4.4,
                    0.0969
                  ],
                  [
                    4.8,
                    0.0919
                  ],
                  [
                    5.2,
                    0.0869
                  ],
                  [
                    5.6,
                    0.0819
                  ],
                  [
                    6.0,
                    0.077
                  ],
                  [
                    6.4,
                    0.0722
                  ],
                  [
                    6.8,
                    0.0676
                  ],
                  [
                    7.2,
                    0.0632
                  ],
                  [
                    7.6,
                    0.059
                  ],
                  [
                    8.0,
                    0.055
                  ],
                  [
                    8.4,
                    0.0512
                  ],
                  [
                    8.8,
                    0.0476
                  ],
                  [
                    9.2,
                    0.0442
                  ],
                  [
                    9.6,
                    0.041
                  ],
                  [
                    10.0,
                    0.038
                  ],
                  [
                    10.4,
                    0.0352
                  ],
                  [
                    10.8,
                    0.0326
                  ],
                  [
                    11.2,
                    0.0301
                  ],
                  [
                    11.6,
                    0.0278
                  ],
                  [
                    12.0,
                    0.0257
                  ],
                  [
                    12.4,
                    0.0237
                  ],
                  [
                    12.8,
                    0.0219
                  ],
                  [
                    13.2,
                    0.0202
                  ],
                  [
                    13.6,
                    0.0186
                  ],
                  [
                    14.0,
                    0.0172
                  ],
                  [
                    14.4,
                    0.0158
                  ],
                  [
                    14.8,
                    0.0146
                  ],
                  [
                    15.2,
                    0.0134
                  ],
                  [
                    15.6,
                    0.0123
                  ],
                  [
                    16.0,
                    0.0113
                  ]
                ],
                "smooth": true,
                "accent": true
              },
              {
                "points": [
                  [
                    8,
                    0
                  ],
                  [
                    8,
                    0.16
                  ]
                ],
                "dashed": true
              }
            ],
            "labels": [
              {
                "at": [
                  2.3,
                  0.175
                ],
                "text": "cold"
              },
              {
                "at": [
                  4.2,
                  0.135
                ],
                "text": "warm"
              },
              {
                "at": [
                  8.3,
                  0.15
                ],
                "text": "Ea"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "arrhenius.p-arr-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is activation energy? Explain, using the Maxwell–Boltzmann distribution, why rates increase with temperature. Write the Arrhenius equation and explain how a catalyst affects the rate.",
      "modelAnswer": "Activation energy is the minimum extra energy that colliding molecules must have to form the activated complex and react.\nThe Maxwell–Boltzmann distribution shows the spread of kinetic energies; only molecules with energy ≥ Ea, in the tail of the curve, can react.\nAt a higher temperature the curve flattens and shifts to higher energies, so the fraction beyond Ea, and therefore the rate, increases sharply.\nThe Arrhenius equation is k = A e^(−Ea/RT), where e^(−Ea/RT) is the fraction of molecules with energy ≥ Ea.\nA catalyst provides an alternative pathway of lower Ea, so at the same temperature more molecules can react and the rate increases."
    },
    {
      "id": "arrhenius.p-ea-double",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The rate constant of a reaction doubles from 300 K to 310 K. Its activation energy is about",
      "options": [
        {
          "text": "5.4 kJ mol⁻¹",
          "feedback": "Check the factor (300 × 310)/10 = 9300."
        },
        {
          "text": "2.6 kJ mol⁻¹",
          "feedback": "That's roughly RT, not Ea."
        },
        {
          "text": "540 kJ mol⁻¹",
          "feedback": "Too large by 10."
        },
        {
          "text": "54 kJ mol⁻¹",
          "correct": true,
          "feedback": "log 2 × 2.303R × (300 × 310)/10."
        }
      ]
    },
    {
      "id": "arrhenius.p-slope-ea",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A plot of log k against 1/T for a reaction has a slope of −5000 K. Calculate the activation energy.",
      "modelAnswer": "Slope = −Ea/(2.303R), so Ea = 5000 × 2.303 × 8.314.\nEa = 9.57 × 10⁴ J mol⁻¹ = 95.7 kJ mol⁻¹."
    },
    {
      "id": "arrhenius.p-ea-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The rate constant of a reaction is 2.0 × 10⁻³ s⁻¹ at 300 K and 8.0 × 10⁻³ s⁻¹ at 320 K. Calculate Ea. (log 4 = 0.602)",
      "modelAnswer": "log(k₂/k₁) = (Ea/2.303R) × (T₂ − T₁)/(T₁T₂), so 0.602 = (Ea ÷ 19.15) × (20 ÷ 96 000).\n20 ÷ 96 000 = 2.083 × 10⁻⁴ K⁻¹.\nEa = 0.602 × 19.15 ÷ 2.083 × 10⁻⁴ ≈ 5.53 × 10⁴ J mol⁻¹ = 55.3 kJ mol⁻¹."
    },
    {
      "id": "arrhenius.p-case-arr-plot",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Rate constants of a reaction were measured at several temperatures and ln k was plotted against 1/T. The points lay on a straight line of slope −6000 K, and the line met the ln k axis (1/T = 0) at ln A = 25. The figure shows part of the line.",
      "parts": [
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-arr-plot-1",
          "question": "The slope equals",
          "options": [
            {
              "text": "ln A",
              "feedback": "That's the intercept."
            },
            {
              "text": "Ea/R",
              "feedback": "The slope is negative."
            },
            {
              "text": "−Ea/R",
              "correct": true,
              "feedback": "From ln k = ln A − Ea/RT."
            },
            {
              "text": "−Ea/2.303R",
              "feedback": "That's for log k, not ln k."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-arr-plot-2",
          "question": "The activation energy is about",
          "options": [
            {
              "text": "6.0 kJ mol⁻¹",
              "feedback": "Multiply by R."
            },
            {
              "text": "50 kJ mol⁻¹",
              "correct": true,
              "feedback": "6000 × 8.314 = 4.99 × 10⁴ J mol⁻¹."
            },
            {
              "text": "0.72 kJ mol⁻¹",
              "feedback": "Multiply, don't divide."
            },
            {
              "text": "115 kJ mol⁻¹",
              "feedback": "Don't multiply by 2.303 for an ln plot."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-arr-plot-3",
          "question": "The intercept gives",
          "options": [
            {
              "text": "the order",
              "feedback": "Order needs concentration data."
            },
            {
              "text": "ln A, the Arrhenius factor",
              "correct": true,
              "feedback": "At 1/T = 0, ln k = ln A."
            },
            {
              "text": "the half-life",
              "feedback": "Not from this plot."
            },
            {
              "text": "Ea",
              "feedback": "Ea comes from the slope."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-arr-plot-4",
          "question": "A steeper (more negative) slope would mean",
          "options": [
            {
              "text": "a lower Ea",
              "feedback": "Steeper means larger Ea."
            },
            {
              "text": "a catalyst is present",
              "feedback": "Catalysts lower Ea, making it less steep."
            },
            {
              "text": "a faster reaction at all temperatures",
              "feedback": "Higher Ea usually means slower."
            },
            {
              "text": "a higher Ea and greater sensitivity to temperature",
              "correct": true,
              "feedback": "Slope = −Ea/R."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of ln k (y-axis, 4 to 8) against 1/T (x-axis, 3.0 to 3.4, in units of 10⁻³ K⁻¹): a straight line falling from ln k = 7.0 at 1/T = 3.0 × 10⁻³ K⁻¹ to ln k = 4.6 at 1/T = 3.4 × 10⁻³ K⁻¹.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "1/T (10⁻³ K⁻¹)",
              "max": 3.4,
              "ticks": [
                3.0,
                3.1,
                3.2,
                3.3,
                3.4
              ],
              "min": 3.0
            },
            "y": {
              "label": "ln k",
              "max": 8,
              "ticks": [
                5,
                6,
                7
              ],
              "min": 4
            },
            "lines": [
              {
                "points": [
                  [
                    3.0,
                    7.0
                  ],
                  [
                    3.4,
                    4.6
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "arrhenius.p-ea-two-t",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Starting from the Arrhenius equation, derive an expression relating the rate constants at two temperatures. The rate constant of a reaction is 1.0 × 10⁻³ s⁻¹ at 300 K and 5.0 × 10⁻³ s⁻¹ at 320 K: calculate Ea. (log 5 = 0.699)",
      "modelAnswer": "Taking logs of k = A e^(−Ea/RT): ln k = ln A − Ea/RT.\nAt T₁ and T₂, ln k₁ = ln A − Ea/RT₁ and ln k₂ = ln A − Ea/RT₂; subtracting, ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂).\nIn base-10 logs, log(k₂/k₁) = (Ea/2.303R) × (T₂ − T₁)/(T₁T₂).\nHere 0.699 = (Ea/19.15) × (20/96 000), and 20/96 000 = 2.083 × 10⁻⁴ K⁻¹.\nEa = 0.699 × 19.15 ÷ 2.083 × 10⁻⁴ ≈ 6.42 × 10⁴ J mol⁻¹ = 64.2 kJ mol⁻¹."
    },
    {
      "id": "arrhenius.p-fraction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For a reaction with Ea = 57.4 kJ mol⁻¹, the fraction of molecules with energy ≥ Ea at 300 K is about",
      "options": [
        {
          "text": "1 × 10⁻¹⁰",
          "correct": true,
          "feedback": "e^(−57 400/(8.314 × 300)) = e^(−23.0)."
        },
        {
          "text": "1 × 10⁻⁵",
          "feedback": "Check: Ea/RT = 23.0."
        },
        {
          "text": "0.023",
          "feedback": "Far too large."
        },
        {
          "text": "1 × 10⁻²³",
          "feedback": "That's 10^(−23), but the exponent is base e: e^(−23) ≈ 10^(−10)."
        }
      ]
    },
    {
      "id": "arrhenius.p-ar-sensitive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A reaction with a higher activation energy is more sensitive to changes in temperature.\n**Reason (R):** log(k₂/k₁) for a given temperature change is proportional to Ea.",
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
      "id": "arrhenius.p-new-k",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A reaction has Ea = 50 kJ mol⁻¹ and k = 1.0 × 10⁻³ s⁻¹ at 300 K. Find k at 310 K.",
      "modelAnswer": "log(k₂/k₁) = (50 000/19.15) × (10/(300 × 310)) = 0.281, so k₂/k₁ = 10^0.281 = 1.91.\nk₂ = 1.91 × 1.0 × 10⁻³ = 1.9 × 10⁻³ s⁻¹."
    },
    {
      "id": "arrhenius.p-k-from-a",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For a first-order reaction, A = 1.0 × 10¹¹ s⁻¹ and Ea = 75 kJ mol⁻¹. Calculate k and the half-life at 300 K.",
      "modelAnswer": "Ea/RT = 75 000 ÷ (8.314 × 300) = 30.07, so e^(−Ea/RT) = 8.76 × 10⁻¹⁴.\nk = A e^(−Ea/RT) = 1.0 × 10¹¹ × 8.76 × 10⁻¹⁴ = 8.8 × 10⁻³ s⁻¹.\nt½ = 0.693 ÷ 8.8 × 10⁻³ ≈ 79 s."
    },
    {
      "id": "arrhenius.p-case-two-t",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Rate constants for a reaction: 293 K, 1.0 × 10⁻³ s⁻¹; 303 K, 2.0 × 10⁻³ s⁻¹. A chemist wants to know the rate constant at 330 K, and whether a catalyst would change Ea. Take R = 8.314 J K⁻¹ mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-two-t-1",
          "question": "The activation energy is about",
          "options": [
            {
              "text": "2.5 kJ mol⁻¹",
              "feedback": "That's RT."
            },
            {
              "text": "51 kJ mol⁻¹",
              "correct": true,
              "feedback": "0.301 × 19.15 × (293 × 303)/10."
            },
            {
              "text": "510 kJ mol⁻¹",
              "feedback": "Too large by 10."
            },
            {
              "text": "5.1 kJ mol⁻¹",
              "feedback": "Check the factor (293 × 303)/10 = 8878."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-two-t-2",
          "question": "The temperature coefficient (k at T + 10 ÷ k at T) is",
          "options": [
            {
              "text": "0.5",
              "feedback": "It increased."
            },
            {
              "text": "10",
              "feedback": "It doubled."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "2.0 × 10⁻³ ÷ 1.0 × 10⁻³."
            },
            {
              "text": "1",
              "feedback": "The rate constant doubled."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-two-t-3",
          "question": "If instead Ea were 60 kJ mol⁻¹ and k(300 K) = 1.0 × 10⁻³ s⁻¹, k at 330 K would be about",
          "options": [
            {
              "text": "8 × 10⁻³ s⁻¹ (doubling three times)",
              "feedback": "The doubling rule is only rough; the calculation gives about 9×."
            },
            {
              "text": "3 × 10⁻³ s⁻¹",
              "feedback": "A 30 K rise is much bigger than that."
            },
            {
              "text": "1 × 10⁻³ s⁻¹",
              "feedback": "Temperature changes k."
            },
            {
              "text": "9 × 10⁻³ s⁻¹",
              "correct": true,
              "feedback": "log(k₂/k₁) = (60 000/19.15)(1/300 − 1/330) = 0.95."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "arrhenius.p-case-two-t-4",
          "question": "A catalyst would",
          "options": [
            {
              "text": "leave k unchanged but raise A only",
              "feedback": "It works by lowering Ea."
            },
            {
              "text": "lower Ea, so k rises at every temperature",
              "correct": true,
              "feedback": "Alternative pathway."
            },
            {
              "text": "change ΔH",
              "feedback": "ΔH is unchanged."
            },
            {
              "text": "raise Ea",
              "feedback": "That would slow it down."
            }
          ]
        }
      ]
    },
    {
      "id": "arrhenius.p-arr-graph",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Show how a graph of log k against 1/T can be used to find Ea and A. For a reaction the graph is a straight line with slope −4000 K and intercept 12.0. Calculate Ea, A, and k at 400 K.",
      "modelAnswer": "Taking log₁₀ of k = A e^(−Ea/RT) gives log k = log A − Ea/(2.303RT).\nSo a plot of log k against 1/T is a straight line with slope −Ea/2.303R and intercept log A.\nEa = 4000 × 2.303 × 8.314 = 7.66 × 10⁴ J mol⁻¹ = 76.6 kJ mol⁻¹, and A = 10¹² s⁻¹ (taking first-order units).\nAt 400 K, log k = 12.0 − 4000/400 = 2.0.\nSo k = 1.0 × 10² s⁻¹ at 400 K."
    },
  ],
  // practice-bank:end
};
