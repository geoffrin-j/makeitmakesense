import type { Topic } from "../../schema";
import { ar } from "../shared";

export const temperatureResistivity: Topic = {
  id: "temperature-resistivity",
  title: "Temperature dependence of resistivity",
  summary: "Heat a metal and its resistance rises. Heat a semiconductor and its resistance falls. The drift model explains both.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A bulb filament has a resistance of about 40 Ω when cold, but nearly 500 Ω when glowing."],
      question: {
        kind: "mcq",
        id: "temperature-resistivity.filament",
        question: "Why does its resistance rise so much?",
        options: [
          {
            text: "At high temperature the ions vibrate more, electrons collide more often, and τ falls",
            correct: true,
            feedback: "Yes. ρ = m/(ne²τ): a smaller τ means a larger ρ.",
          },
          { text: "The filament gets thinner when hot", feedback: "It expands slightly; that's not the main effect." },
          { text: "It loses free electrons", feedback: "In a metal, n hardly changes with temperature." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Temperature coefficient of resistivity",
      statement:
        "Over a limited range, the resistivity of a metal rises linearly with temperature. α is the **temperature coefficient of resistivity**: the fractional change in resistivity per kelvin (unit K⁻¹ or °C⁻¹).",
      formula: "\\rho_T = \\rho_0\\left[1 + \\alpha(T - T_0)\\right]",
    },
    {
      type: "chat",
      messages: [
        "Look back at ρ = m/(ne²τ). In a **metal**, n is fixed, but τ falls as the ions vibrate more strongly, so ρ rises: α is positive.",
        "In a **semiconductor**, raising the temperature frees many more charge carriers. n increases so much that it outweighs the fall in τ, so ρ falls: α is negative.",
        "Alloys such as nichrome have a very small α, so their resistance barely changes when they warm up.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "temperature-resistivity.semi",
        question: "On cooling a piece of pure silicon, its resistance:",
        options: [
          { text: "increases", correct: true, feedback: "Yes. Fewer carriers are freed at low temperature." },
          { text: "decreases, like a metal's", feedback: "Semiconductors behave the other way." },
          { text: "stays the same", feedback: "Semiconductors are very temperature-sensitive." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student uses R = R₀(1 + αΔT) to find a metal's resistance at 1500 °C from its value at 20 °C."],
      question: {
        kind: "mcq",
        id: "temperature-resistivity.range",
        question: "What's the problem?",
        options: [
          { text: "The linear formula only holds over a limited temperature range", correct: true, feedback: "Yes. Over large ranges the dependence isn't linear." },
          { text: "Nothing: it holds at all temperatures", feedback: "It's an approximation for limited ranges." },
          { text: "α is negative for metals", feedback: "α is positive for metals." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A copper coil has a resistance of 20 Ω at 20 °C. α for copper is 4.0 × 10⁻³ °C⁻¹. Find its resistance at 70 °C, and the temperature at which it is 26 Ω.",
      steps: [
        "$R_{70} = 20[1 + 4.0 \\times 10^{-3} \\times 50]$ $= 20 \\times 1.2 = 24$ Ω.",
        "For 26 Ω: $1 + \\alpha\\Delta T = \\frac{26}{20} = 1.3$, so $\\Delta T = \\frac{0.3}{4.0 \\times 10^{-3}}$ $= 75$ °C.",
        "So $T = 20 + 75$ $= 95$ °C.",
      ],
      answer: "24 Ω at 70 °C; 26 Ω at 95 °C.",
    },
    {
      type: "explain-it",
      id: "temperature-resistivity.explain",
      prompt: "Explain, using ρ = m/(ne²τ), why the resistivity of a metal increases with temperature while that of a semiconductor decreases.",
      modelAnswer:
        "In a metal, the number density n of free electrons is practically independent of temperature. As temperature rises, the ions vibrate with larger amplitude, so the electrons collide with them more often and the relaxation time τ decreases. Since ρ = m/(ne²τ), the resistivity increases. In a semiconductor, a rise in temperature frees many more electrons, so n increases sharply; this increase outweighs the decrease in τ, so the resistivity falls with temperature.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "temperature-resistivity.exam-sign",
          question: "Is the temperature coefficient of resistivity of a semiconductor positive or negative?",
          modelAnswer: "Negative: its resistivity falls as temperature rises.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "temperature-resistivity.exam-ar-n",
          question:
            "**Assertion (A):** The resistivity of a semiconductor decreases with rise in temperature.\n**Reason (R):** The number density of charge carriers in a semiconductor increases with temperature.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "temperature-resistivity.exam-alpha",
          question: "A wire's resistance is 5.0 Ω at 0 °C and 5.6 Ω at 100 °C. Find its temperature coefficient of resistance.",
          modelAnswer: "α = (R − R₀)/(R₀ΔT) = (5.6 − 5.0)/(5.0 × 100).\nα = 1.2 × 10⁻³ °C⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "temperature-resistivity.exam-graph",
          question: "Which describes the graph of resistivity against temperature for a metal, over a moderate range?",
          options: [
            { text: "A straight line with positive slope that doesn't pass through zero resistivity at 0 °C", correct: true, feedback: "Yes. ρ = ρ₀[1 + α(T − T₀)]." },
            { text: "A straight line through the origin", feedback: "ρ isn't zero at 0 °C." },
            { text: "A falling curve", feedback: "That's a semiconductor." },
            { text: "A horizontal line", feedback: "That's an ideal zero-α alloy." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Temperature coefficient α", meaning: "Fractional change in resistivity per degree rise in temperature." }],
      formulas: [
        { tex: "\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]", note: "Also R_T = R₀[1 + αΔT]." },
        { tex: "\\alpha = \\frac{R_T - R_0}{R_0(T - T_0)}", note: "From two readings." },
      ],
      points: [
        "Metals: α > 0 (τ falls). Semiconductors: α < 0 (n rises).",
        "Nichrome, manganin, constantan: very small α.",
        "Linear only over a limited range.",
      ],
      mistakes: ["Use R₀ at the reference temperature in the denominator."],
      examTips: ["Explain with ρ = m/(ne²τ): say which of n or τ changes."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "temperature-resistivity.p-ar-copper",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The resistance of a copper wire increases when it is heated.\n**Reason (R):** The number of free electrons in copper increases sharply with temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: in a metal n hardly changes; τ falls."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false (that's a semiconductor)."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "temperature-resistivity.p-explain-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How does the resistivity of (a) a metal, (b) a semiconductor change with temperature? Explain each briefly.",
      "modelAnswer": "In a metal, the resistivity increases with temperature.\nThis is because the ions vibrate more, so electrons collide more often and the relaxation time falls, while the number of free electrons stays the same.\nIn a semiconductor, the resistivity decreases with temperature, because many more charge carriers are freed, which outweighs the fall in relaxation time."
    },
    {
      "id": "temperature-resistivity.p-alpha",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The figure shows how a wire's resistance changes with temperature. Its temperature coefficient of resistance is",
      "options": [
        {
          "text": "1.67 × 10⁻³ °C⁻¹",
          "feedback": "Use R₀ = 10 Ω in the denominator."
        },
        {
          "text": "0.2 °C⁻¹",
          "feedback": "α = ΔR/(R₀ΔT)."
        },
        {
          "text": "2 × 10⁻² °C⁻¹",
          "feedback": "Divide by 100 °C as well."
        },
        {
          "text": "2 × 10⁻³ °C⁻¹",
          "correct": true,
          "feedback": "α = 2/(10 × 100)."
        }
      ],
      "figure": {
        "alt": "Graph of resistance (Ω) against temperature (°C): a straight line from 10 Ω at 0 °C to 12 Ω at 100 °C.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "T (°C)",
              "max": 100,
              "ticks": [
                0,
                25,
                50,
                75,
                100
              ]
            },
            "y": {
              "label": "R (Ω)",
              "max": 12.5,
              "ticks": [
                10,
                11,
                12
              ],
              "min": 9
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    10
                  ],
                  [
                    100,
                    12
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "temperature-resistivity.p-element-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A heating element has a resistance of 50 Ω at 27 °C. When it is hot, its resistance is 52 Ω. If α = 2.0 × 10⁻⁴ °C⁻¹, find its temperature.",
      "modelAnswer": "Using R = R₀[1 + α(T − T₀)], the fractional change is 52/50 − 1 = 0.04.\nSo T − T₀ = 0.04/(2.0 × 10⁻⁴) = 200 °C.\nThe temperature of the element is 27 + 200 = 227 °C."
    },
    {
      "id": "temperature-resistivity.p-thermometer-e",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A platinum resistance thermometer has a resistance of 100 Ω at 0 °C. Platinum's temperature coefficient of resistance is 3.9 × 10⁻³ °C⁻¹, and is nearly constant over a wide range.",
      "parts": [
        {
          "kind": "mcq",
          "id": "temperature-resistivity.p-thermometer-e-1",
          "question": "Its resistance at 100 °C is",
          "options": [
            {
              "text": "100.39 Ω",
              "feedback": "αΔT = 0.39, so multiply 100 by 1.39."
            },
            {
              "text": "390 Ω",
              "feedback": "R = R₀(1 + αΔT)."
            },
            {
              "text": "61 Ω",
              "feedback": "Metals' resistance rises with temperature."
            },
            {
              "text": "139 Ω",
              "correct": true,
              "feedback": "100(1 + 0.39)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-resistivity.p-thermometer-e-2",
          "question": "When it reads 119.5 Ω, the temperature is",
          "options": [
            {
              "text": "5 °C",
              "feedback": "0.195/0.0039 = 50."
            },
            {
              "text": "50 °C",
              "correct": true,
              "feedback": "ΔT = 0.195/3.9 × 10⁻³."
            },
            {
              "text": "19.5 °C",
              "feedback": "Divide the fractional change by α."
            },
            {
              "text": "195 °C",
              "feedback": "Use the fractional change 0.195."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-resistivity.p-thermometer-e-3",
          "question": "Platinum is suitable because",
          "options": [
            {
              "text": "its resistance changes steadily and nearly linearly with temperature over a wide range",
              "correct": true,
              "feedback": "That gives a reliable scale."
            },
            {
              "text": "it has a negative α",
              "feedback": "Its α is positive."
            },
            {
              "text": "its resistance doesn't change with temperature",
              "feedback": "Then it couldn't measure temperature."
            },
            {
              "text": "it's a semiconductor",
              "feedback": "It's a metal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-resistivity.p-thermometer-e-4",
          "question": "A thermistor made from a semiconductor would, on heating, show",
          "options": [
            {
              "text": "an increase in resistance",
              "feedback": "That's a metal."
            },
            {
              "text": "no change",
              "feedback": "Semiconductors are very temperature-sensitive."
            },
            {
              "text": "a resistance that doubles every degree",
              "feedback": "It falls with temperature."
            },
            {
              "text": "a decrease in resistance",
              "correct": true,
              "feedback": "More carriers are freed."
            }
          ]
        }
      ]
    },
    {
      "id": "temperature-resistivity.p-ar-manganin",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Manganin is used for making standard resistors.\n**Reason (R):** The resistivity of manganin changes very little with temperature.",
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "temperature-resistivity.p-compensate-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A resistor is made by joining in series a wire of resistance R₁ with α₁ = 4 × 10⁻³ °C⁻¹ and a carbon rod of resistance R₂ with α₂ = −5 × 10⁻⁴ °C⁻¹. Find R₂/R₁ for the total resistance not to change with temperature.",
      "modelAnswer": "The total resistance is R₁(1 + α₁ΔT) + R₂(1 + α₂ΔT) = (R₁ + R₂) + (R₁α₁ + R₂α₂)ΔT.\nIt doesn't depend on temperature if R₁α₁ + R₂α₂ = 0.\nSo R₂/R₁ = −α₁/α₂ = 4 × 10⁻³/5 × 10⁻⁴ = 8."
    },
    {
      "id": "temperature-resistivity.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the relation for the variation of resistance with temperature and define α. A wire has a resistance of 10 Ω at 20 °C, with α = 4 × 10⁻³ °C⁻¹. Find its resistance at 120 °C and the current at each temperature with 7 V across it. Why does a semiconductor behave differently?",
      "modelAnswer": "Over a limited range, R_T = R₀[1 + α(T − T₀)], where α is the fractional change in resistance per degree rise in temperature.\nAt 120 °C, R = 10[1 + 4 × 10⁻³ × 100] = 14 Ω.\nWith 7 V across it, the current is 7/10 = 0.7 A at 20 °C and 7/14 = 0.5 A at 120 °C.\nIn a metal, the rise in R comes from a fall in the relaxation time, as ions vibrate more and collisions become more frequent.\nIn a semiconductor, the number of charge carriers rises steeply with temperature, so its resistance falls and α is negative."
    },
  ],
  // practice-bank:end
};
