import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricPower: Topic = {
  id: "electric-power",
  title: "Electrical energy and power",
  summary: "Every resistor turns electrical energy into heat at a rate of I²R. That's useful in a kettle, wasteful in a transmission line, and the reason power lines run at very high voltage.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A power station sends electricity hundreds of kilometres to a city. The lines are at 400 000 V, not 230 V."],
      question: {
        kind: "mcq",
        id: "electric-power.why",
        question: "Why such a high voltage?",
        options: [
          {
            text: "For the same power, high voltage means low current, and the heat lost in the wires (I²R) is much smaller",
            correct: true,
            feedback: "Yes. Ten times the voltage cuts the loss a hundredfold.",
          },
          { text: "Electricity travels faster at high voltage", feedback: "The speed isn't the reason." },
          { text: "High voltage needs thinner wires because the current is higher", feedback: "High voltage means lower current." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Power dissipated in a resistor",
      steps: [
        "A charge ΔQ moves through a conductor from end A (potential V(A)) to end B (V(B) < V(A)): its potential energy falls by $\\Delta Q\\,V$, where V = V(A) − V(B).",
        "With ΔQ = IΔt, the energy given up in time Δt is $\\Delta W = IV\\Delta t$.",
        "In a conductor carrying a steady current, the charges don't speed up: this energy goes into the ions as heat (through collisions).",
        "So the power dissipated is $P = \\frac{\\Delta W}{\\Delta t} = VI$. Using V = IR: $P = I^2R = \\frac{V^2}{R}$.",
      ],
      result: "P = VI = I^2R = \\frac{V^2}{R}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-power.series",
        question: "Bulbs of 60 W and 100 W (both rated for 230 V) are connected in series to 230 V. Which glows brighter?",
        options: [
          {
            text: "The 60 W bulb: it has the larger resistance, and in series the same current flows, so I²R is larger for it",
            correct: true,
            feedback: "Yes. R = V²/P is larger for the lower-power bulb.",
          },
          { text: "The 100 W bulb, as it's more powerful", feedback: "That's when each has 230 V across it (in parallel)." },
          { text: "Both equally", feedback: "Their resistances differ." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Power loss in transmission",
      steps: [
        "A station sends power P to a consumer through cables of total resistance $R_c$, at voltage V. The current is $I = \\frac{P}{V}$.",
        "The power wasted in the cables is $P_c = I^2R_c = \\frac{P^2R_c}{V^2}$.",
        "So for given P and $R_c$, the loss falls as $\\frac{1}{V^2}$: power is transmitted at high voltage and stepped down near the consumer.",
      ],
      result: "P_c = \\frac{P^2R_c}{V^2}",
    },
    {
      type: "trap",
      messages: ["A heater is rated 1000 W at 220 V. Someone connects it to 110 V."],
      question: {
        kind: "mcq",
        id: "electric-power.half",
        question: "What power does it give now (assume R constant)?",
        options: [
          { text: "250 W", correct: true, feedback: "Yes. P = V²/R: halving V quarters P." },
          { text: "500 W", feedback: "P depends on V², not V." },
          { text: "1000 W", feedback: "The rating assumes 220 V." },
        ],
      },
    },
    {
      type: "worked",
      problem: "100 kW is sent through cables of total resistance 5 Ω. Find the power lost in the cables if it's sent at (a) 10 kV, (b) 1 kV.",
      steps: [
        "(a) $I = \\frac{10^5}{10^4} = 10$ A; loss $= I^2R_c = 100 \\times 5$ $= 500$ W.",
        "(b) $I = \\frac{10^5}{10^3} = 100$ A; loss $= 10^4 \\times 5$ $= 5 \\times 10^4$ W.",
        "At 1 kV, half the power is wasted; at 10 kV, only 0.5%.",
      ],
      answer: "500 W at 10 kV; 50 kW at 1 kV.",
    },
    {
      type: "explain-it",
      id: "electric-power.explain",
      prompt: "Derive an expression for the power dissipated in a resistor, and explain why electrical power is transmitted at high voltage.",
      modelAnswer:
        "When a charge ΔQ moves through a resistor across which the potential difference is V, it loses potential energy ΔQ V. With ΔQ = IΔt, the energy given up in time Δt is VIΔt, and since the charges move at steady drift speed, it is all transferred to the ions as heat. So the power is P = VI = I²R = V²/R. If power P is sent through cables of resistance Rc at voltage V, the current is P/V, so the power lost in the cables is P²Rc/V². Transmitting at high voltage makes the current, and hence this loss, very small.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-power.exam-r",
          question: "Find the resistance of a 1000 W, 220 V heater.",
          modelAnswer: "R = V²/P = 220²/1000 = 48.4 Ω.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-power.exam-ar-high",
          question:
            "**Assertion (A):** Electric power is transmitted over long distances at high voltage.\n**Reason (R):** For a given power, a higher voltage means a smaller current and so a smaller I²R loss in the lines.",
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
          id: "electric-power.exam-units",
          question: "A 2 kW geyser runs for 30 minutes a day. Find the energy used in 30 days in kilowatt hours, and its cost at ₹8 per unit.",
          modelAnswer: "Energy = 2 kW × 0.5 h × 30 = 30 kWh (30 units).\nCost = 30 × ₹8 = ₹240.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-power.exam-cut",
          question: "A heating wire is cut into two equal halves, and both are connected in parallel to the same supply. The power, compared with the whole wire, becomes:",
          options: [
            { text: "4 times as much", correct: true, feedback: "Yes. Each half is R/2; in parallel, R/4. P = V²/R rises 4 times." },
            { text: "2 times as much", feedback: "The combined resistance is R/4." },
            { text: "the same", feedback: "The resistance changes." },
            { text: "half as much", feedback: "Lower R at fixed V means more power." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "P = VI = I^2R = \\frac{V^2}{R}", note: "Power in a resistor." },
        { tex: "P_c = \\frac{P^2R_c}{V^2}", note: "Transmission loss." },
        { tex: "1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}", note: "One unit of electrical energy." },
      ],
      points: [
        "Series: same I, so bigger R heats more (I²R).",
        "Parallel: same V, so smaller R heats more (V²/R).",
        "High-voltage transmission cuts losses.",
      ],
      mistakes: ["Don't assume power is fixed when the voltage changes: R is fixed."],
      examTips: ["Pick the form of P with the quantity that's the same."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-power.p-power",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A current of 2 A flows through a 10 Ω resistor. The power dissipated is",
      "options": [
        {
          "text": "200 W",
          "feedback": "I² = 4, not 20."
        },
        {
          "text": "20 W",
          "feedback": "Square the current."
        },
        {
          "text": "40 W",
          "correct": true,
          "feedback": "P = I²R = 4 × 10."
        },
        {
          "text": "5 W",
          "feedback": "P = I²R."
        }
      ]
    },
    {
      "id": "electric-power.p-bulb-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A bulb is rated 60 W, 230 V. Find the current it draws, its resistance when lit, and the energy it uses in 5 hours in kWh.",
      "modelAnswer": "The current is I = P/V = 60/230 ≈ 0.26 A.\nIts resistance is R = V²/P = 230²/60 ≈ 880 Ω.\nThe energy in 5 hours is 0.060 kW × 5 h = 0.3 kWh."
    },
    {
      "id": "electric-power.p-charger-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A phone charger supplies a steady current of 2 A at 5 V. The phone's battery is labelled 4000 mAh, which means it can store 4 A × 1 h, or 14 400 C, of charge.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-power.p-charger-e-1",
          "question": "The power delivered by the charger is",
          "options": [
            {
              "text": "7 W",
              "feedback": "Multiply, don't add."
            },
            {
              "text": "10 W",
              "correct": true,
              "feedback": "P = VI = 5 × 2."
            },
            {
              "text": "2.5 W",
              "feedback": "Multiply V by I."
            },
            {
              "text": "20 W",
              "feedback": "5 × 2 = 10."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-charger-e-2",
          "question": "The charge it delivers in one hour is",
          "options": [
            {
              "text": "120 C",
              "feedback": "One hour is 3600 s."
            },
            {
              "text": "7200 C",
              "correct": true,
              "feedback": "Q = It = 2 × 3600."
            },
            {
              "text": "14 400 C",
              "feedback": "That's the battery's full capacity."
            },
            {
              "text": "2 C",
              "feedback": "Convert 1 hour to seconds."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-charger-e-3",
          "question": "The time to supply the full 14 400 C at 2 A is",
          "options": [
            {
              "text": "1 hour",
              "feedback": "1 hour gives 7200 C."
            },
            {
              "text": "30 minutes",
              "feedback": "t = Q/I."
            },
            {
              "text": "2 hours",
              "correct": true,
              "feedback": "t = Q/I = 7200 s."
            },
            {
              "text": "4 hours",
              "feedback": "t = 14 400/2 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-charger-e-4",
          "question": "The number of electrons passing through the cable each second is about",
          "options": [
            {
              "text": "3.2 × 10⁻¹⁹",
              "feedback": "Divide I by e."
            },
            {
              "text": "2",
              "feedback": "Each electron carries only 1.6 × 10⁻¹⁹ C."
            },
            {
              "text": "6.25 × 10¹⁸",
              "feedback": "That's for 1 A."
            },
            {
              "text": "1.25 × 10¹⁹",
              "correct": true,
              "feedback": "n = I/e = 2/1.6 × 10⁻¹⁹."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-power.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive an expression for the power dissipated in a resistor in three forms. Show why power is transmitted at high voltage.",
      "modelAnswer": "When a charge ΔQ moves through a resistor with a potential difference V across it, its potential energy falls by ΔQ V = IVΔt.\nThis energy is transferred to the ions of the conductor as heat, so the power dissipated is P = VI.\nUsing V = IR, this can also be written P = I²R = V²/R.\nIf a power P is sent through cables of resistance Rc at voltage V, the current is P/V, so the loss in the cables is Pc = P²Rc/V².\nSince the loss falls as 1/V², power is sent at very high voltage and stepped down near the consumer."
    },
    {
      "id": "electric-power.p-ar-series",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** When a 60 W and a 100 W bulb (both rated for 230 V) are connected in series to 230 V, the 60 W bulb glows brighter.\n**Reason (R):** In series, both carry the same current, and the 60 W bulb has the higher resistance.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. P = I²R is larger for it."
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
      "id": "electric-power.p-cut-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A heater coil is cut to half its length, and the half is used on the same supply. How does the power change? Explain.",
      "modelAnswer": "Halving the length halves the resistance, since R ∝ l.\nAt the same voltage, P = V²/R, so the power doubles."
    },
    {
      "id": "electric-power.p-grid-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A town needs 200 kW of power from a station some distance away. The transmission cables have a total resistance of 4 Ω. Engineers compare sending the power at 20 kV and at 2 kV.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-power.p-grid-m-1",
          "question": "At 20 kV, the current in the cables is",
          "options": [
            {
              "text": "5000 A",
              "feedback": "Divide P by V, not V by R."
            },
            {
              "text": "0.1 A",
              "feedback": "I = P/V."
            },
            {
              "text": "10 A",
              "correct": true,
              "feedback": "I = P/V = 2 × 10⁵/2 × 10⁴."
            },
            {
              "text": "100 A",
              "feedback": "That's at 2 kV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-grid-m-2",
          "question": "At 20 kV, the power lost in the cables is",
          "options": [
            {
              "text": "40 kW",
              "feedback": "That's at 2 kV."
            },
            {
              "text": "40 W",
              "feedback": "Square the current."
            },
            {
              "text": "400 W",
              "correct": true,
              "feedback": "I²R = 100 × 4."
            },
            {
              "text": "4 kW",
              "feedback": "I²R = 10² × 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-grid-m-3",
          "question": "At 2 kV, the power lost is",
          "options": [
            {
              "text": "4 kW",
              "feedback": "The current is 100 A."
            },
            {
              "text": "40 kW, a fifth of the power",
              "correct": true,
              "feedback": "100² × 4."
            },
            {
              "text": "400 kW",
              "feedback": "100² × 4 = 40 000 W."
            },
            {
              "text": "400 W",
              "feedback": "That's at 20 kV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-power.p-grid-m-4",
          "question": "Raising the transmission voltage 10 times reduces the loss by a factor of",
          "options": [
            {
              "text": "10",
              "feedback": "It's 1/V²."
            },
            {
              "text": "1000",
              "feedback": "Square, not cube."
            },
            {
              "text": "100",
              "correct": true,
              "feedback": "Loss ∝ 1/V²."
            },
            {
              "text": "it doesn't change",
              "feedback": "It drops sharply."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-power.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Three identical resistors in series take 10 W from a supply. Connected in parallel to the same supply, they take",
      "options": [
        {
          "text": "10 W",
          "feedback": "The resistance changes."
        },
        {
          "text": "30 W",
          "feedback": "R falls by a factor of 9."
        },
        {
          "text": "3.3 W",
          "feedback": "Lower R at the same V means more power."
        },
        {
          "text": "90 W",
          "correct": true,
          "feedback": "Resistance falls from 3R to R/3, 9 times smaller."
        }
      ]
    },
    {
      "id": "electric-power.p-low-mains-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A heater rated 1000 W at 220 V is used on a 200 V supply. Find the power it gives, assuming its resistance is unchanged.",
      "modelAnswer": "Its resistance is R = V²/P = 220²/1000 = 48.4 Ω.\nAt 200 V, P = 200²/48.4 ≈ 826 W."
    },
    {
      "id": "electric-power.p-kettle-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A kettle has two coils. On the same supply, one alone boils the water in 10 min and the other in 15 min. How long will it take with the coils (a) in series, (b) in parallel?",
      "modelAnswer": "At fixed V, P = V²/R, and the heat needed is the same, so the time is proportional to R.\nIn series, the resistances add, so t = 10 + 15 = 25 min.\nIn parallel, 1/t = 1/10 + 1/15, so t = 10 × 15/25 = 6 min."
    },
    {
      "id": "electric-power.p-transmission-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the power lost in transmission cables in terms of the power sent and the transmission voltage. A station sends 1 MW through lines of total resistance 10 Ω. Compare the loss at 11 kV and at 110 kV.",
      "modelAnswer": "If power P is delivered at voltage V, the current in the cables is I = P/V.\nThe power lost in cables of resistance Rc is Pc = I²Rc = P²Rc/V².\nAt 11 kV, I = 10⁶/(1.1 × 10⁴) ≈ 91 A, so the loss is 91² × 10 ≈ 83 kW, about 8 % of the power.\nAt 110 kV, I ≈ 9.1 A, so the loss is about 830 W, under 0.1 %.\nRaising the voltage ten times cuts the loss a hundredfold, which is why power is transmitted at high voltage and stepped down near users."
    },
  ],
  // practice-bank:end
};
