import type { Topic } from "../../schema";
import { ar } from "../shared";

export const thermoProcesses: Topic = {
  id: "thermo-processes",
  title: "Isothermal, adiabatic, isobaric and isochoric processes",
  summary: "A bicycle pump gets hot when you pump fast. Squeeze a gas with no time for heat to escape, and its temperature has to rise.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You pump up a football quickly. The barrel of the pump gets noticeably warm."],
      question: {
        kind: "mcq",
        id: "thermo-processes.pump",
        question: "Where does that heat come from?",
        options: [
          {
            text: "The work you do compressing the air raises its internal energy, because there's no time for heat to escape",
            correct: true,
            feedback: "Yes. A fast compression is nearly adiabatic: $\\Delta Q \\approx 0$, so the work done on the gas goes into $\\Delta U$ and its temperature rises.",
          },
          { text: "Only friction between the piston and barrel", feedback: "Friction adds a little, but the main effect is the gas heating as it's compressed quickly." },
          { text: "Heat from your hands", feedback: "Your hands are cooler than the barrel gets. The compressed air is the source." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The first law, $\\Delta Q = \\Delta U + \\Delta W$, holds for every process. But four special cases come up again and again, each holding one thing fixed.",
        "Your pump is one of them. Compressed quickly, the air has no time to lose heat, so all the work you do on it goes into its internal energy, and it heats up.",
      ],
    },
    {
      type: "name-it",
      term: "Four special processes",
      statement:
        "**Isothermal** ($T$ fixed): $PV$ = constant, $\\Delta U = 0$, so $Q = W$. **Adiabatic** (no heat flow): $PV^\\gamma$ = constant, $Q = 0$, so $W = -\\Delta U$. **Isobaric** ($P$ fixed): $W = P\\Delta V$. **Isochoric** ($V$ fixed): $W = 0$, so $Q = \\Delta U$. In every case, work is the area under the PV curve.",
      formula: "W_{iso} = \\mu R T \\ln\\frac{V_2}{V_1}, \\qquad W_{adia} = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1}",
    },
    {
      type: "derivation",
      title: "Work done in an isothermal process",
      steps: [
        "Work done by a gas expanding from $V_1$ to $V_2$: $W = \\int_{V_1}^{V_2} P\\,dV$.",
        "At constant temperature $PV = \\mu RT$, so $P = \\frac{\\mu RT}{V}$.",
        "$W = \\mu RT\\int_{V_1}^{V_2}\\frac{dV}{V} = \\mu RT\\ln\\frac{V_2}{V_1}$.",
        "$T$ is constant, so $\\Delta U = 0$: the heat absorbed equals the work done.",
      ],
      result: "W = \\mu RT\\ln\\frac{V_2}{V_1}",
    },
    {
      type: "derivation",
      title: "Work done in an adiabatic process",
      steps: [
        "No heat flows, and $PV^\\gamma = K$, a constant. So $P = KV^{-\\gamma}$.",
        "$W = \\int_{V_1}^{V_2} KV^{-\\gamma}\\,dV = \\frac{K}{1 - \\gamma}\\left[V_2^{1 - \\gamma} - V_1^{1 - \\gamma}\\right]$.",
        "$KV_2^{1 - \\gamma} = P_2V_2^\\gamma V_2^{1 - \\gamma} = P_2V_2$, and the same for state 1. So $W = \\frac{P_2V_2 - P_1V_1}{1 - \\gamma}$.",
        "Using $PV = \\mu RT$: $W = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1}$. When the gas expands ($W > 0$), $T_2 < T_1$: it cools.",
      ],
      result: "W = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1}",
    },
    {
      type: "visual",
      visual: "pv-processes",
      caption: "Air (γ = 1.4) starts at 200 kPa, 10 L, 300 K. Pick a process and read off the work (shaded area), heat and change in internal energy.",
    },
    {
      type: "trap",
      messages: ["From the same starting state, a gas expands to twice its volume, once isothermally and once adiabatically."],
      question: {
        kind: "mcq",
        id: "thermo-processes.steeper",
        question: "Which does more work?",
        options: [
          {
            text: "The isothermal expansion",
            correct: true,
            feedback: "Yes. In the adiabatic one, the gas cools as it does work, so its pressure falls faster (a steeper curve), leaving less area underneath.",
          },
          { text: "The adiabatic expansion", feedback: "The adiabat drops more steeply, so the area under it is smaller." },
          { text: "Both the same: same start and end volumes", feedback: "Work depends on the path. The two curves end at different pressures." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["In a **cyclic** process the gas returns to its starting state."],
      question: {
        kind: "mcq",
        id: "thermo-processes.cycle",
        question: "Over one cycle, what is true?",
        options: [
          {
            text: "$\\Delta U = 0$, and the net heat absorbed equals the net work done (the area enclosed by the loop)",
            correct: true,
            feedback: "Yes. $U$ is a state variable, so it's back where it started. That's how engines turn heat into work, cycle after cycle.",
          },
          { text: "$\\Delta Q = 0$, since it's back where it started", feedback: "$Q$ isn't a state variable. Net heat in equals net work out." },
          { text: "No work is done, since the volume returns", feedback: "Expanding at high pressure and compressing at low pressure gives net work: the enclosed area." },
        ],
      },
    },
    {
      type: "worked",
      problem: "2.0 mol of an ideal gas expands isothermally at 300 K from 10 L to 20 L. Find the work done and the heat absorbed. ($R = 8.31$ J mol⁻¹ K⁻¹)",
      steps: [
        "$W = \\mu RT\\ln\\frac{V_2}{V_1} = 2.0 \\times 8.31 \\times 300 \\times \\ln 2$.",
        "$= 4986 \\times 0.693$ $\\approx 3460$ J.",
        "Isothermal, so $\\Delta U = 0$ and the heat absorbed equals the work done.",
      ],
      answer: "About 3.5 kJ of work, and 3.5 kJ of heat absorbed.",
    },
    {
      type: "explain-it",
      id: "thermo-processes.explain-adiabatic-cool",
      prompt: "A gas expands adiabatically. Explain, using the first law, what happens to its temperature.",
      modelAnswer:
        "In an adiabatic process no heat enters or leaves, so $\\Delta Q = 0$ and the first law gives $\\Delta U = -\\Delta W$. When the gas expands it does positive work on its surroundings, so its internal energy decreases. For an ideal gas internal energy depends only on temperature, so the temperature falls. (Compressing it adiabatically does the reverse and warms it.)",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "thermo-processes.exam-isochoric",
          question: "How much work is done in an isochoric process? Where does the heat supplied go?",
          modelAnswer: "Zero work; all the heat goes into changing the internal energy (and temperature).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "thermo-processes.exam-ar-adiabat",
          question:
            "**Assertion (A):** On a PV diagram, an adiabatic curve is steeper than an isothermal curve through the same point.\n**Reason (R):** $\\gamma > 1$ for all gases.",
          options: ar(0, [
            "Correct. $PV^\\gamma$ with $\\gamma > 1$ falls faster than $PV$ = constant.",
            "R is why the adiabat is steeper (slope $-\\gamma P/V$ vs $-P/V$), so it does explain A.",
            "R is true: $C_p > C_v$.",
            "A is true: adiabats are steeper.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "thermo-processes.exam-isothermal",
          question: "One mole of an ideal gas at 300 K expands isothermally to twice its volume. Find the work done and the heat absorbed. ($R = 8.31$ J mol⁻¹ K⁻¹, $\\ln 2 = 0.693$)",
          modelAnswer: "$W = \\mu RT\\ln(V_2/V_1)$ $= 1 \\times 8.31 \\times 300 \\times 0.693$ $\\approx 1.73 \\times 10^3$ J.\n$\\Delta U = 0$, so $Q = W \\approx 1.73$ kJ.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "thermo-processes.exam-diesel",
          question: "Air at 300 K is compressed adiabatically to half its volume ($\\gamma = 1.4$). Its new temperature is about: (use $TV^{\\gamma - 1}$ = constant; $2^{0.4} \\approx 1.32$)",
          options: [
            { text: "396 K", correct: true, feedback: "Yes. $T_2 = 300 \\times 2^{0.4} \\approx 396$ K. Diesel engines ignite fuel this way, with much bigger compression." },
            { text: "600 K", feedback: "That would be $PV$ at constant pressure. Adiabatically, $T \\propto V^{-(\\gamma - 1)}$." },
            { text: "300 K", feedback: "That's isothermal. Adiabatic compression heats the gas." },
            { text: "792 K", feedback: "Use $2^{0.4} \\approx 1.32$, not $2^{1.4}$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Isothermal process", meaning: "A process in which the temperature of the system stays constant." },
        { term: "Adiabatic process", meaning: "A process in which no heat flows between the system and its surroundings ($Q = 0$)." },
        { term: "Isobaric process", meaning: "A process at constant pressure." },
        { term: "Isochoric process", meaning: "A process at constant volume; no work is done." },
      ],
      formulas: [
        { tex: "W = \\mu RT\\ln\\frac{V_2}{V_1}", note: "Isothermal ($\\Delta U = 0$, $Q = W$).", units: "J" },
        { tex: "PV^\\gamma = \\text{const},\\quad W = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1}", note: "Adiabatic ($Q = 0$).", units: "J" },
        { tex: "W = P(V_2 - V_1) = \\mu R\\Delta T", note: "Isobaric.", units: "J" },
        { tex: "W = 0,\\quad Q = \\Delta U", note: "Isochoric.", units: "J" },
      ],
      points: [
        "Work = area under the PV curve; cyclic: area enclosed, $\\Delta U = 0$.",
        "Adiabats are steeper than isotherms ($\\gamma > 1$).",
        "Adiabatic expansion cools a gas; compression heats it (bicycle pump, diesel engine).",
      ],
      mistakes: [
        "Don't say temperature is constant in an adiabatic process.",
        "Don't say heat is zero in an isothermal process; $\\Delta U$ is zero.",
        "Don't forget work = area under the PV curve, not the area to the P-axis.",
      ],
      examTips: [
        "Use $TV^{\\gamma - 1}$ = constant for adiabatic temperature changes.",
        "Draw and label all four processes from one point.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thermo-processes.p-isothermal-du",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In an isothermal process for an ideal gas, the change in internal energy is",
      "options": [
        {
          "text": "equal to the heat supplied",
          "feedback": "The heat supplied all goes into work; $\\Delta U$ is zero."
        },
        {
          "text": "equal to the work done",
          "feedback": "Here $Q = W$, and $\\Delta U = 0$."
        },
        {
          "text": "negative",
          "feedback": "No change in temperature means no change in internal energy."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "The internal energy of an ideal gas depends only on temperature, which stays constant."
        }
      ]
    },
    {
      "id": "thermo-processes.p-adiabatic-q",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In an adiabatic process, the heat exchanged with the surroundings is",
      "options": [
        {
          "text": "equal to $\\Delta U$",
          "feedback": "That's isochoric."
        },
        {
          "text": "equal to the work done",
          "feedback": "That's isothermal."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "No heat enters or leaves."
        },
        {
          "text": "negative",
          "feedback": "No heat is exchanged."
        }
      ]
    },
    {
      "id": "thermo-processes.p-pump-warm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A bicycle pump gets warm when air is compressed quickly in it, because",
      "options": [
        {
          "text": "heat flows in from the hand",
          "feedback": "Heat flows from the warmer pump to the hand, not the other way."
        },
        {
          "text": "the air's pressure falls",
          "feedback": "The pressure rises during compression."
        },
        {
          "text": "of friction alone",
          "feedback": "Friction adds a little, but the main cause is adiabatic compression."
        },
        {
          "text": "work done on the air raises its internal energy, as there is no time for heat to escape",
          "correct": true,
          "feedback": "A fast compression is nearly adiabatic, so $\\Delta U = W_{on}$."
        }
      ]
    },
    {
      "id": "thermo-processes.p-isobaric",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A gas expands from 2 litres to 5 litres at a constant pressure of $1.0 \\times 10^5$ Pa. Find the work done by the gas.",
      "modelAnswer": "At constant pressure the work done is $W = P\\Delta V$, with $\\Delta V = 3$ L $= 3 \\times 10^{-3}$ m³.\nSo the work done by the gas is $1.0 \\times 10^5 \\times 3 \\times 10^{-3} = 300$ J."
    },
    {
      "id": "thermo-processes.p-isochoric",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "2 mol of a monatomic ideal gas is heated at constant volume from 300 K to 400 K. Find the heat supplied, the work done and the change in internal energy. ($C_v = \\tfrac32 R$, $R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "At constant volume the gas does no work, $W = 0$, so all the heat supplied goes into internal energy.\nSo the heat supplied equals the rise in internal energy: $Q = \\Delta U = \\mu C_v\\Delta T = 2 \\times 1.5 \\times 8.31 \\times 100 \\approx 2490$ J."
    },
    {
      "id": "thermo-processes.p-four",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define isothermal, adiabatic, isobaric and isochoric processes.",
      "modelAnswer": "An isothermal process takes place at constant temperature, and an adiabatic process takes place with no heat exchanged with the surroundings.\nAn isobaric process takes place at constant pressure.\nAn isochoric process takes place at constant volume, so no work is done."
    },
    {
      "id": "thermo-processes.p-isothermal-work",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "1 mol of an ideal gas at 300 K expands isothermally from 10 L to 20 L. Find the work done, the heat absorbed and the change in internal energy. ($R = 8.31$ J mol⁻¹ K⁻¹, $\\ln 2 = 0.693$)",
      "modelAnswer": "In an isothermal process the work done is $W = \\mu RT\\ln(V_2/V_1) = 1 \\times 8.31 \\times 300 \\times 0.693 \\approx 1730$ J.\nThe temperature is constant, so the internal energy does not change: $\\Delta U = 0$.\nBy the first law, the heat absorbed equals the work done, about 1730 J."
    },
    {
      "id": "thermo-processes.p-diesel",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Air ($\\gamma = 1.4$) at 300 K is compressed adiabatically to one-eighth of its volume. Find its final temperature. Why is this useful in a diesel engine? ($8^{0.4} \\approx 2.30$)",
      "modelAnswer": "For an adiabatic process $TV^{\\gamma - 1}$ stays constant, so $T_2 = T_1(V_1/V_2)^{\\gamma - 1} = 300 \\times 8^{0.4}$.\nSo the final temperature is about $300 \\times 2.30 \\approx 690$ K, about 417 °C.\nIn a diesel engine this hot compressed air ignites the fuel sprayed into it, with no spark plug needed."
    },
    {
      "id": "thermo-processes.p-pv-shapes",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the shapes of the P–V graphs for isobaric, isochoric, isothermal and adiabatic processes, and compare the isothermal and adiabatic curves.",
      "modelAnswer": "An isobaric process is a horizontal straight line on a P–V graph, since the pressure is constant.\nAn isochoric process is a vertical straight line, since the volume is constant and no work is done.\nAn isothermal process is a curve (a rectangular hyperbola) with $PV$ = constant.\nAn adiabatic process is also a curve, $PV^\\gamma$ = constant.\nThe adiabatic curve is steeper than the isothermal one through the same point, because its slope is $\\gamma$ times larger."
    },
    {
      "id": "thermo-processes.p-isothermal-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the work done by $\\mu$ moles of an ideal gas expanding isothermally at temperature $T$ from volume $V_1$ to $V_2$. Why is the heat absorbed equal to this work?",
      "modelAnswer": "The work done by a gas is $W = \\int_{V_1}^{V_2} P\\,dV$.\nFor an ideal gas at constant temperature, $P = \\mu RT/V$, so $W = \\mu RT\\int_{V_1}^{V_2}\\dfrac{dV}{V}$.\nIntegrating gives $W = \\mu RT\\ln\\dfrac{V_2}{V_1}$, which is positive for an expansion.\nThe internal energy of an ideal gas depends only on its temperature, which is constant, so $\\Delta U = 0$.\nBy the first law, the heat absorbed then equals the work done, $Q = W$."
    },
    {
      "id": "thermo-processes.p-adiabatic-derive",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) For an adiabatic process $PV^\\gamma = K$. Derive the work done when $\\mu$ moles of ideal gas go from temperature $T_1$ to $T_2$. (b) Find it for 2 mol of a diatomic gas ($\\gamma = 1.4$) cooling from 400 K to 300 K, and find $\\Delta U$. ($R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "(a) The work done is $W = \\int_{V_1}^{V_2} P\\,dV = K\\int_{V_1}^{V_2} V^{-\\gamma}dV = \\dfrac{K}{1 - \\gamma}(V_2^{1-\\gamma} - V_1^{1-\\gamma})$.\nUsing $K = P_1V_1^\\gamma = P_2V_2^\\gamma$, this becomes $W = \\dfrac{P_1V_1 - P_2V_2}{\\gamma - 1}$.\nWith $PV = \\mu RT$, the work done is $W = \\dfrac{\\mu R(T_1 - T_2)}{\\gamma - 1}$.\n(b) For the gas, $W = \\dfrac{2 \\times 8.31 \\times 100}{0.4} \\approx 4160$ J of work done by the gas as it expands and cools.\nSince $Q = 0$, the change in internal energy is $\\Delta U = -W \\approx -4160$ J."
    },
    {
      "id": "thermo-processes.p-ar-isothermal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In an isothermal expansion of an ideal gas, all the heat absorbed is converted into work.\n**Reason (R):** The internal energy of an ideal gas depends only on its temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. ΔU = 0, so Q = W."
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
      "id": "thermo-processes.p-ar-pump",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A bicycle pump gets hot when air is compressed quickly.\n**Reason (R):** Friction between the piston and the barrel produces all of the heat.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Most of the heating comes from the nearly adiabatic compression."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Most of the heating comes from the nearly adiabatic compression."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "thermo-processes.p-case-processes",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Thermodynamic processes are named by what stays constant: isothermal (temperature), adiabatic (no heat exchanged), isobaric (pressure) and isochoric (volume).",
      "parts": [
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-processes-1",
          "question": "Melting ice slowly at 0 °C is close to",
          "options": [
            {
              "text": "none",
              "feedback": "Temperature is constant."
            },
            {
              "text": "an adiabatic process",
              "feedback": "Heat flows in."
            },
            {
              "text": "an isothermal process",
              "correct": true,
              "feedback": "Temperature stays at 0 °C."
            },
            {
              "text": "an isochoric process",
              "feedback": "Volume changes slightly."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-processes-2",
          "question": "A gas heated in a sealed rigid container undergoes",
          "options": [
            {
              "text": "an adiabatic process",
              "feedback": "Heat is supplied."
            },
            {
              "text": "an isothermal process",
              "feedback": "Temperature rises."
            },
            {
              "text": "an isochoric process",
              "correct": true,
              "feedback": "Volume can't change."
            },
            {
              "text": "an isobaric process",
              "feedback": "Pressure rises."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-processes-3",
          "question": "Sound waves in air are close to",
          "options": [
            {
              "text": "isobaric",
              "feedback": "Pressure varies."
            },
            {
              "text": "adiabatic",
              "correct": true,
              "feedback": "Too fast for heat to flow."
            },
            {
              "text": "isochoric",
              "feedback": "Volume varies."
            },
            {
              "text": "isothermal",
              "feedback": "That was Newton's mistake."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-processes-4",
          "question": "In an isobaric expansion, the work done by a gas is",
          "options": [
            {
              "text": "$-\\Delta U$",
              "feedback": "That's adiabatic."
            },
            {
              "text": "zero",
              "feedback": "That's isochoric."
            },
            {
              "text": "$\\mu RT\\ln(V_2/V_1)$",
              "feedback": "That's isothermal."
            },
            {
              "text": "$P\\Delta V$",
              "correct": true,
              "feedback": "Constant pressure."
            }
          ]
        }
      ]
    },
    {
      "id": "thermo-processes.p-case-pv-isobaric",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An ideal gas is taken from state A to state B along the straight line shown on the P–V diagram.",
      "parts": [
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-pv-isobaric-1",
          "question": "The process A → B is",
          "options": [
            {
              "text": "isothermal",
              "feedback": "That would be a curve."
            },
            {
              "text": "isobaric",
              "correct": true,
              "feedback": "Pressure stays at 2 × 10⁵ Pa."
            },
            {
              "text": "adiabatic",
              "feedback": "That would be a steep curve."
            },
            {
              "text": "isochoric",
              "feedback": "The volume changes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-pv-isobaric-2",
          "question": "The work done by the gas is",
          "options": [
            {
              "text": "1200 J",
              "feedback": "Use ΔV, not V."
            },
            {
              "text": "800 J",
              "correct": true,
              "feedback": "$P\\Delta V = 2 \\times 10^5 \\times 4 \\times 10^{-3}$."
            },
            {
              "text": "400 J",
              "feedback": "ΔV = 4 L = 4 × 10⁻³ m³."
            },
            {
              "text": "0",
              "feedback": "The volume changes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-pv-isobaric-3",
          "question": "The temperature of the gas",
          "options": [
            {
              "text": "stays the same",
              "feedback": "Isobaric, not isothermal."
            },
            {
              "text": "doubles",
              "feedback": "V triples."
            },
            {
              "text": "falls",
              "feedback": "Expanding at constant pressure needs heating."
            },
            {
              "text": "rises to 3 times its starting value",
              "correct": true,
              "feedback": "$V/T$ constant: V goes from 2 L to 6 L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-pv-isobaric-4",
          "question": "Compared with the work done, the heat absorbed is",
          "options": [
            {
              "text": "smaller",
              "feedback": "ΔQ = ΔU + ΔW, with ΔU > 0."
            },
            {
              "text": "larger",
              "correct": true,
              "feedback": "It also raises the internal energy."
            },
            {
              "text": "equal",
              "feedback": "Only if ΔU = 0."
            },
            {
              "text": "zero",
              "feedback": "Heat must be supplied."
            }
          ]
        }
      ],
      "figure": {
        "alt": "P–V diagram: a horizontal line at P = 2 × 10⁵ Pa from A at 2 L to B at 6 L.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V (L)",
              "max": 7,
              "ticks": [
                2,
                4,
                6
              ]
            },
            "y": {
              "label": "P (10⁵ Pa)",
              "max": 3,
              "ticks": [
                1,
                2
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    2,
                    2
                  ],
                  [
                    6,
                    2
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  2,
                  2
                ],
                "text": "A",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  6,
                  2
                ],
                "text": "B",
                "dot": true
              }
            ],
            "guides": [
              [
                2,
                2
              ],
              [
                6,
                2
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "thermo-processes.p-case-adiabatic",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In an adiabatic process, $PV^\\gamma$ and $TV^{\\gamma - 1}$ stay constant. Air ($\\gamma = 1.4$) at 300 K and $1 \\times 10^5$ Pa is compressed quickly to one-eighth of its volume. ($8^{0.4} \\approx 2.3$, $8^{1.4} \\approx 18.4$)",
      "parts": [
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-adiabatic-1",
          "question": "Its final temperature is about",
          "options": [
            {
              "text": "300 K",
              "feedback": "Adiabatic compression heats the gas."
            },
            {
              "text": "690 K",
              "correct": true,
              "feedback": "$300 \\times 8^{0.4}$."
            },
            {
              "text": "2400 K",
              "feedback": "Use $\\gamma - 1 = 0.4$."
            },
            {
              "text": "37.5 K",
              "feedback": "Compression raises T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-adiabatic-2",
          "question": "Its final pressure is about",
          "options": [
            {
              "text": "$2.3 \\times 10^5$ Pa",
              "feedback": "Use $8^{1.4}$."
            },
            {
              "text": "$1.8 \\times 10^6$ Pa",
              "correct": true,
              "feedback": "$10^5 \\times 8^{1.4}$."
            },
            {
              "text": "$8 \\times 10^5$ Pa",
              "feedback": "That's isothermal."
            },
            {
              "text": "$10^5$ Pa",
              "feedback": "Compression raises the pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-adiabatic-3",
          "question": "Compared with an isothermal compression to the same volume, the final pressure is",
          "options": [
            {
              "text": "lower",
              "feedback": "Adiabatic gives a steeper curve."
            },
            {
              "text": "zero",
              "feedback": "It rises."
            },
            {
              "text": "the same",
              "feedback": "Temperature rises too."
            },
            {
              "text": "higher",
              "correct": true,
              "feedback": "The gas also gets hotter."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermo-processes.p-case-adiabatic-4",
          "question": "This heating is used to",
          "options": [
            {
              "text": "measure temperature",
              "feedback": "It's used in diesel engines."
            },
            {
              "text": "ignite the fuel in a diesel engine",
              "correct": true,
              "feedback": "No spark plug is needed."
            },
            {
              "text": "make ice",
              "feedback": "It heats the air."
            },
            {
              "text": "cool a refrigerator",
              "feedback": "It's compression heating."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
