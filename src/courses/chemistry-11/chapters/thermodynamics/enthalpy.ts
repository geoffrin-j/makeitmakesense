import type { Topic } from "../../schema";
import { ar } from "../shared";

export const enthalpy: Topic = {
  id: "enthalpy",
  title: "Enthalpy",
  summary: "Reactions in open beakers pay an energy tax to push back the air. Enthalpy keeps track of it.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Drop a piece of zinc into dilute acid in an open beaker. Hydrogen gas bubbles out.",
        "That new gas has to make room for itself in the air above the beaker.",
      ],
      question: {
        kind: "mcq",
        id: "enthalpy.beaker",
        question: "Where does the reaction's energy change go?",
        options: [
          {
            text: "All of it into heat",
            feedback: "Some of it goes elsewhere. The gas has to push the atmosphere back to make room, and that's work.",
          },
          {
            text: "Into heat, and into work pushing back the atmosphere",
            correct: true,
            feedback: "Yes. At constant pressure, some energy always goes into this expansion work.",
          },
          { text: "Nowhere; the energy stays in the beaker", feedback: "The beaker gets warm and gas pushes outward. Energy is leaving as both heat and work." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Most reactions happen at constant pressure: open beakers, test tubes, your kitchen. So the heat we measure isn't quite $\\Delta U$.",
        "From the first law, the heat at constant pressure is $q_p = \\Delta U + p\\Delta V$. It includes the work done pushing the air back.",
        "That combination is so useful it gets its own name.",
      ],
    },
    {
      type: "name-it",
      term: "Enthalpy",
      statement:
        "Enthalpy, $H = U + pV$, is a state function. At constant pressure, the change in enthalpy equals the heat absorbed: $\\Delta H = q_p$. $\\Delta H < 0$ for an exothermic reaction, and $\\Delta H > 0$ for an endothermic one.",
      formula: "\\Delta H = \\Delta U + p\\Delta V",
    },
    {
      type: "derivation",
      title: "Relation between ΔH and ΔU for gases",
      steps: [
        "At constant pressure, $\\Delta H = \\Delta U + p\\Delta V$.",
        "Let gaseous reactants occupy $V_A$ ($n_A$ mol) and gaseous products $V_B$ ($n_B$ mol), at the same $p$ and $T$. Ideal gas: $pV_A = n_ART$, $pV_B = n_BRT$.",
        "Subtract: $p(V_B - V_A) = (n_B - n_A)RT$, that is $p\\Delta V = \\Delta n_g RT$.",
        "Substitute into the first line.",
      ],
      result: "\\Delta H = \\Delta U + \\Delta n_g RT",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "enthalpy.qp",
        question: "A reaction in an open flask absorbs 50 kJ of heat from the surroundings. What is $\\Delta H$?",
        options: [
          { text: "+50 kJ", correct: true, feedback: "Yes. At constant pressure ΔH = q_p, and heat absorbed is positive: endothermic." },
          { text: "−50 kJ", feedback: "Heat absorbed by the system is positive. ΔH = q_p = +50 kJ." },
          { text: "It can't be known without $\\Delta V$", feedback: "At constant pressure the heat measured is ΔH directly; the volume change is already included." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For solids and liquids, $\\Delta V$ is tiny, so $\\Delta H \\approx \\Delta U$.",
        "For gases, $p\\Delta V = \\Delta n_g RT$, where $\\Delta n_g$ = moles of gaseous products − moles of gaseous reactants.",
        "So $\\Delta H = \\Delta U + \\Delta n_g RT$. Count only the gases.",
      ],
    },
    {
      type: "predict",
      messages: ["Try it on $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$."],
      question: {
        kind: "mcq",
        id: "enthalpy.ammonia-dng",
        question: "What is $\\Delta n_g$?",
        options: [
          { text: "−2", correct: true, feedback: "Yes. 2 mol of gas formed from 4 mol of gas: $2 - 4 = -2$." },
          { text: "+2", feedback: "Products minus reactants: $2 - (1 + 3) = -2$." },
          { text: "−1", feedback: "Count all the gaseous reactants: 1 mol $\\ce{N2}$ and 3 mol $\\ce{H2}$ make 4." },
        ],
      },
      after: ["So for this reaction $\\Delta H$ is less than $\\Delta U$: the surroundings do work on the system as the gas volume shrinks."],
    },
    {
      type: "trap",
      messages: ["Now $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$."],
      question: {
        kind: "mcq",
        id: "enthalpy.hcl-trap",
        question: "How do $\\Delta H$ and $\\Delta U$ compare?",
        options: [
          {
            text: "$\\Delta H > \\Delta U$, since gases are involved",
            feedback: "Having gases isn't enough. What matters is whether the number of moles of gas changes.",
          },
          {
            text: "$\\Delta H < \\Delta U$",
            feedback: "That needs $\\Delta n_g < 0$. Here 2 mol of gas give 2 mol of gas.",
          },
          {
            text: "$\\Delta H = \\Delta U$",
            correct: true,
            feedback: "Yes. $\\Delta n_g = 2 - 2 = 0$, so the $\\Delta n_g RT$ term vanishes.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One more classification that exams love. Pour your chai into two cups.",
        "Each cup has the same temperature as before, but half the volume and half the enthalpy.",
        "Properties that depend on the amount (volume, mass, $U$, $H$, heat capacity) are **extensive**. Those that don't (temperature, pressure, density) are **intensive**.",
      ],
    },
    {
      type: "worked",
      problem: "For $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, $\\Delta H$ = −92.4 kJ mol⁻¹ at 298 K. Find $\\Delta U$. ($R$ = 8.314 J K⁻¹ mol⁻¹)",
      steps: [
        "$\\Delta n_g$ = moles of gaseous products − reactants = 2 − (1 + 3) = −2.",
        "$\\Delta n_g RT$ = −2 × 8.314 × 298 = −4955 J = −4.96 kJ.",
        "$\\Delta U = \\Delta H - \\Delta n_g RT$ = −92.4 − (−4.96) = −87.4 kJ mol⁻¹.",
      ],
      answer: "$\\Delta U$ = −87.4 kJ mol⁻¹. Less heat comes out at constant volume, because at constant pressure the surroundings also do work squeezing the gas.",
    },
    {
      type: "explain-it",
      id: "enthalpy.explain-dh-du",
      prompt: "In your own words, what is the difference between ΔU and ΔH, and when are they equal?",
      modelAnswer:
        "ΔU is the total energy change of the system, which equals the heat at constant volume. ΔH is the heat at constant pressure: it also includes the work done when the system's volume changes against the outside pressure. ΔH = ΔU + Δn_g RT, so they're equal when no gas is involved or when the number of moles of gas doesn't change.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "enthalpy.exam-classify",
          question: "Classify as extensive or intensive: temperature, volume, density, enthalpy.",
          modelAnswer: "Extensive: volume, enthalpy. Intensive: temperature, density.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "enthalpy.exam-ar-ammonia",
          question:
            "**Assertion (A):** For $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, $\\Delta H$ is less than $\\Delta U$.\n**Reason (R):** $\\Delta n_g$ for this reaction is negative.",
          options: ar(0, [
            "Correct. $\\Delta H = \\Delta U + \\Delta n_g RT$ with $\\Delta n_g = -2$.",
            "R is the explanation: a negative $\\Delta n_g$ makes $\\Delta H$ smaller.",
            "R is true: $\\Delta n_g = 2 - 4 = -2$.",
            "A is true. With a negative $\\Delta n_g RT$ term, $\\Delta H < \\Delta U$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "enthalpy.exam-vap",
          question:
            "For $\\ce{H2O(l) -> H2O(g)}$ at 373 K and 1 bar, $\\Delta_{vap}H = 40.79$ kJ mol⁻¹. Find $\\Delta_{vap}U$. ($R = 8.314$ J K⁻¹ mol⁻¹)",
          modelAnswer:
            "$\\Delta n_g = 1 - 0 = 1$.\n$\\Delta U = \\Delta H - \\Delta n_g RT = 40.79 - (1)(8.314 \\times 10^{-3})(373)$\n$= 40.79 - 3.10 = 37.69$ kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "enthalpy.exam-methane",
          question:
            "For $\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$, $\\Delta H = -890.3$ kJ mol⁻¹ at 298 K. $\\Delta U$ is closest to:",
          options: [
            {
              text: "−885.3 kJ mol⁻¹",
              correct: true,
              feedback: "Yes. Water is liquid, so $\\Delta n_g = 1 - 3 = -2$. $\\Delta U = -890.3 + 2(8.314 \\times 10^{-3})(298) = -885.3$ kJ mol⁻¹.",
            },
            { text: "−895.3 kJ mol⁻¹", feedback: "Check the sign: $\\Delta U = \\Delta H - \\Delta n_g RT$, and $\\Delta n_g$ is negative." },
            { text: "−890.3 kJ mol⁻¹", feedback: "That would need $\\Delta n_g = 0$. Count the gases: 1 on the right, 3 on the left." },
            { text: "−887.8 kJ mol⁻¹", feedback: "That uses $\\Delta n_g = -1$. Water here is liquid, so only $\\ce{CO2}$ counts on the right: $\\Delta n_g = 1 - 3 = -2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Enthalpy ($H$)", meaning: "$H = U + pV$. A state function; its change at constant pressure equals the heat absorbed." },
        { term: "Exothermic / endothermic", meaning: "Heat released ($\\Delta H < 0$) / heat absorbed ($\\Delta H > 0$)." },
        { term: "Extensive property", meaning: "Depends on the amount of matter: mass, volume, $U$, $H$, heat capacity." },
        { term: "Intensive property", meaning: "Independent of the amount: temperature, pressure, density, molar quantities." },
      ],
      formulas: [
        { tex: "\\Delta H = q_p,\\quad \\Delta U = q_V", note: "Heat at constant pressure and at constant volume.", units: "kJ mol⁻¹" },
        { tex: "\\Delta H = \\Delta U + \\Delta n_g RT", note: "$\\Delta n_g$ = moles of gaseous products − moles of gaseous reactants.", units: "kJ mol⁻¹" },
      ],
      points: [
        "For solids and liquids, $\\Delta H \\approx \\Delta U$.",
        "$\\Delta n_g = 0$ gives $\\Delta H = \\Delta U$ (e.g. $\\ce{H2 + Cl2 -> 2HCl}$).",
        "A molar property (extensive ÷ moles) is intensive, e.g. molar volume.",
      ],
      mistakes: [
        "Don't count liquids or solids in $\\Delta n_g$.",
        "Don't use R = 8.314 with kJ without converting.",
      ],
      examTips: [
        "Count only gaseous species for $\\Delta n_g$. Liquid water doesn't count.",
        "Use $R = 8.314 \\times 10^{-3}$ kJ K⁻¹ mol⁻¹ when $\\Delta H$ is in kJ.",
        "\"Temperature is intensive, volume is extensive\": a favourite 1-mark question.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "enthalpy.p-ar-extensive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Enthalpy is an extensive property.\n**Reason (R):** Enthalpy is a path function.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: enthalpy is a state function."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (it depends on the amount), but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "enthalpy.p-case-exo-endo",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "At constant pressure, the heat exchanged equals the enthalpy change, $q_p = \\Delta H$. Reactions that release heat are exothermic ($\\Delta H < 0$); those that absorb heat are endothermic ($\\Delta H > 0$).",
      "parts": [
        {
          "kind": "mcq",
          "id": "enthalpy.p-case-exo-endo-1",
          "question": "The combustion of methane is",
          "options": [
            {
              "text": "endothermic, ΔH > 0",
              "feedback": "Burning releases heat."
            },
            {
              "text": "exothermic, ΔH < 0",
              "correct": true,
              "feedback": "It releases heat."
            },
            {
              "text": "impossible at room temperature",
              "feedback": "It needs a spark, but releases heat."
            },
            {
              "text": "thermoneutral",
              "feedback": "It releases a lot of heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enthalpy.p-case-exo-endo-2",
          "question": "Melting ice is",
          "options": [
            {
              "text": "neither",
              "feedback": "It absorbs heat."
            },
            {
              "text": "adiabatic",
              "feedback": "Heat is absorbed."
            },
            {
              "text": "exothermic",
              "feedback": "Ice absorbs heat to melt."
            },
            {
              "text": "endothermic",
              "correct": true,
              "feedback": "Heat is absorbed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enthalpy.p-case-exo-endo-3",
          "question": "At constant pressure, the heat absorbed equals",
          "options": [
            {
              "text": "$\\Delta G$",
              "feedback": "Gibbs energy isn't heat."
            },
            {
              "text": "$\\Delta H$",
              "correct": true,
              "feedback": "That's why enthalpy is useful."
            },
            {
              "text": "$\\Delta U$",
              "feedback": "That's at constant volume."
            },
            {
              "text": "$\\Delta S$",
              "feedback": "Entropy isn't heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enthalpy.p-case-exo-endo-4",
          "question": "Reaction enthalpies are usually given in",
          "options": [
            {
              "text": "K",
              "feedback": "That's temperature."
            },
            {
              "text": "kJ mol⁻¹",
              "correct": true,
              "feedback": "Per mole of reaction as written."
            },
            {
              "text": "Pa",
              "feedback": "That's pressure."
            },
            {
              "text": "J K⁻¹",
              "feedback": "That's entropy."
            }
          ]
        }
      ]
    },
    {
      "id": "enthalpy.p-dng",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, the value of $\\Delta n_g$ is",
      "options": [
        {
          "text": "+2",
          "feedback": "Products minus reactants: 2 − 4."
        },
        {
          "text": "0",
          "feedback": "Gas moles change."
        },
        {
          "text": "−4",
          "feedback": "Count the product moles too."
        },
        {
          "text": "−2",
          "correct": true,
          "feedback": "2 − 4."
        }
      ]
    },
    {
      "id": "enthalpy.p-du-to-dh",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "For $\\ce{2H2(g) + O2(g) -> 2H2O(l)}$, $\\Delta U = -560$ kJ at 298 K. Find $\\Delta H$. ($R = 8.314$ J K⁻¹ mol⁻¹)",
      "modelAnswer": "Gas moles change from 3 to 0, so $\\Delta n_g = -3$ (liquid water is not counted).\nSo $\\Delta H = \\Delta U + \\Delta n_gRT = -560 + (-3)(8.314 \\times 10^{-3})(298)$, which gives an enthalpy change of about −567.4 kJ."
    },
    {
      "id": "enthalpy.p-dng-three",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Write the relation between ΔH and ΔU for a reaction involving gases. (b) Find $\\Delta H - \\Delta U$ at 300 K for: (i) $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, (ii) $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$, (iii) $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$. (c) What does a zero value mean? ($R = 8.314$ J K⁻¹ mol⁻¹)",
      "modelAnswer": "(a) $\\Delta H = \\Delta U + \\Delta n_gRT$, where $\\Delta n_g$ is moles of gaseous products minus moles of gaseous reactants.\n(b)(i) For ammonia, $\\Delta n_g = 2 - 4 = -2$, so $\\Delta H - \\Delta U = -2 \\times 8.314 \\times 300 \\approx -4.99$ kJ.\n(ii) For hydrogen chloride, $\\Delta n_g = 2 - 2 = 0$, so $\\Delta H - \\Delta U = 0$.\n(iii) For calcium carbonate, $\\Delta n_g = 1 - 0 = 1$, so $\\Delta H - \\Delta U = 8.314 \\times 300 \\approx +2.49$ kJ.\n(c) A zero value means no change in the number of gas moles, so no expansion work is done and ΔH equals ΔU."
    },
    {
      "id": "enthalpy.p-dh-equals-du",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For which reaction is ΔH equal to ΔU?",
      "options": [
        {
          "text": "$\\ce{PCl5(g) -> PCl3(g) + Cl2(g)}$",
          "feedback": "Δn_g = +1."
        },
        {
          "text": "$\\ce{H2(g) + I2(g) -> 2HI(g)}$",
          "correct": true,
          "feedback": "Δn_g = 0."
        },
        {
          "text": "$\\ce{2SO2(g) + O2(g) -> 2SO3(g)}$",
          "feedback": "Δn_g = −1."
        },
        {
          "text": "$\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$",
          "feedback": "Δn_g = −2."
        }
      ]
    },
  ],
  // practice-bank:end
};
