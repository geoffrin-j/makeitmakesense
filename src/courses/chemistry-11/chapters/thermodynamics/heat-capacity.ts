import type { Topic } from "../../schema";
import { ar } from "../shared";

export const heatCapacity: Topic = {
  id: "heat-capacity",
  title: "Heat capacity and calorimetry",
  summary: "Why beach sand burns your feet while the sea stays cool, and how heat is actually measured.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "A May afternoon at the beach. The sand burns your feet, but the sea is pleasantly cool.",
        "The same sun has been shining on both all day.",
      ],
      question: {
        kind: "mcq",
        id: "heat-capacity.beach",
        question: "Which needs more heat to warm 1 g of it by 1 °C?",
        options: [
          { text: "Sand", feedback: "If sand needed more heat, it would warm up more slowly than the sea, not faster." },
          {
            text: "Water",
            correct: true,
            feedback: "Yes. Water soaks up a lot of heat for a small temperature rise.",
          },
          { text: "Both the same", feedback: "Then they'd warm up at the same rate. They clearly don't." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The heat needed for a temperature change is $q = C\\Delta T$. $C$ is the **heat capacity**.",
        "Per gram, it's the **specific heat capacity** $c$, so $q = mc\\Delta T$. Per mole, it's the **molar heat capacity** $C_m$.",
        "Water's specific heat is high: 4.18 J g⁻¹ K⁻¹. That's why the sea stays cool, and why a pot of water takes so long to boil.",
      ],
    },
    {
      type: "predict",
      messages: ["You heat 1 kg of water from 25 °C to 75 °C."],
      question: {
        kind: "mcq",
        id: "heat-capacity.kettle",
        question: "Roughly how much heat does it take?",
        options: [
          { text: "209 J", feedback: "Use grams with this $c$: 1 kg = 1000 g." },
          { text: "209 kJ", correct: true, feedback: "Yes. $q = 1000 \\times 4.18 \\times 50 = 209\\,000$ J = 209 kJ." },
          { text: "313 kJ", feedback: "$\\Delta T$ is the change, 75 − 25 = 50 K, not the final temperature." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "For gases, it matters whether the gas can expand while you heat it.",
      term: "Cp and Cv",
      statement:
        "$C_V$ is the heat capacity at constant volume and $C_p$ at constant pressure. At constant pressure some heat goes into expansion work, so more heat is needed for the same temperature rise. For one mole of an ideal gas:",
      formula: "C_p - C_V = R",
    },
    {
      type: "derivation",
      title: "Cp − Cv = R for an ideal gas",
      steps: [
        "At constant volume, heat goes only into internal energy: $q_V = C_V\\Delta T = \\Delta U$.",
        "At constant pressure: $q_p = C_p\\Delta T = \\Delta H$.",
        "For one mole of ideal gas, $\\Delta H = \\Delta U + \\Delta(pV) = \\Delta U + R\\Delta T$.",
        "Substitute: $C_p\\Delta T = C_V\\Delta T + R\\Delta T$. Divide by $\\Delta T$.",
      ],
      result: "C_p - C_V = R",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "heat-capacity.cp-bigger",
        question: "For the same gas, which is larger: $C_p$ or $C_V$?",
        options: [
          { text: "$C_p$", correct: true, feedback: "Yes. At constant pressure some heat goes into expansion work, so more heat is needed per degree." },
          { text: "$C_V$", feedback: "At constant volume no work is done, so all heat raises the temperature. That needs less heat: $C_V$ is smaller." },
          { text: "They're always equal", feedback: "For solids and liquids they're nearly equal. For gases $C_p$ exceeds $C_V$ by $R$ per mole." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To measure heat, chemists use a **calorimeter**: a container of known heat capacity. Measure $\\Delta T$, then $q = C\\Delta T$.",
        "A **bomb calorimeter** is a sealed steel vessel, the \"bomb\", sitting in water. The sample burns in oxygen inside it at constant volume.",
        "For reactions in solution at constant (atmospheric) pressure, a simple insulated cup is used instead.",
      ],
    },
    {
      type: "trap",
      messages: ["The bomb calorimeter is used to find enthalpies of combustion of foods and fuels."],
      question: {
        kind: "mcq",
        id: "heat-capacity.bomb",
        question: "But what does it measure directly?",
        options: [
          {
            text: "$\\Delta H$",
            feedback: "$\\Delta H$ is heat at constant **pressure**. The bomb is sealed, so the volume is constant.",
          },
          {
            text: "$\\Delta U$",
            correct: true,
            feedback: "Yes. Constant volume means no expansion work, so the heat measured is $q_V = \\Delta U$. $\\Delta H$ is then found using $\\Delta n_g RT$.",
          },
          { text: "Both at once", feedback: "One measurement gives one quantity: here, heat at constant volume." },
        ],
      },
    },
    {
      type: "worked",
      problem: "0.32 g of methane is burnt in a bomb calorimeter whose heat capacity is 8.0 kJ K⁻¹. The temperature rises by 2.22 K. Find the molar internal energy of combustion, then $\\Delta_c H$. ($\\ce{CH4 + 2O2 -> CO2 + 2H2O(l)}$, $R$ = 8.314 J K⁻¹ mol⁻¹, T = 298 K)",
      steps: [
        "Heat released = $C\\Delta T$ = 8.0 × 2.22 = 17.8 kJ. Released, so $q_V$ = −17.8 kJ, and in a sealed bomb $q_V = \\Delta U$.",
        "Moles of $\\ce{CH4}$ = 0.32 ÷ 16 = 0.020 mol. So $\\Delta_c U$ = −17.8 ÷ 0.020 = −888 kJ mol⁻¹.",
        "Gases: 1 mol $\\ce{CO2}$ formed from 1 + 2 = 3 mol of gas (water is liquid), so $\\Delta n_g$ = −2.",
        "$\\Delta_c H = \\Delta_c U + \\Delta n_g RT$ = −888 + (−2 × 8.314 × 298 ÷ 1000) = −888 − 4.96 = −893 kJ mol⁻¹.",
      ],
      answer: "$\\Delta_c U$ ≈ −888 kJ mol⁻¹; $\\Delta_c H$ ≈ −893 kJ mol⁻¹.",
    },
    {
      type: "explain-it",
      id: "heat-capacity.explain-cp",
      prompt: "Explain why Cp is greater than Cv for a gas.",
      modelAnswer:
        "At constant volume, all the heat supplied raises the internal energy, and hence the temperature. At constant pressure, the gas expands as it warms, so part of the heat is used to do work against the outside pressure. More heat is needed for the same temperature rise, so Cp > Cv. For an ideal gas, Cp − Cv = R.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "heat-capacity.exam-bomb",
          question: "Which quantity, ΔU or ΔH, is measured in a bomb calorimeter? Why?",
          modelAnswer: "$\\Delta U$, because the reaction takes place at constant volume, so the heat measured is $q_V = \\Delta U$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "heat-capacity.exam-ar-cp",
          question:
            "**Assertion (A):** $C_p$ is greater than $C_V$ for an ideal gas.\n**Reason (R):** At constant pressure, part of the heat supplied is used to do expansion work.",
          options: ar(0, [
            "Correct. The extra heat for expansion work is why $C_p > C_V$.",
            "R is the explanation for A.",
            "R is true: at constant pressure the gas expands and does work.",
            "A is true: $C_p - C_V = R > 0$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "heat-capacity.exam-calorimeter",
          question:
            "0.50 g of a fuel is burnt in a bomb calorimeter of heat capacity 10.0 kJ K⁻¹. The temperature rises by 2.0 K. Find $\\Delta U$ of combustion per gram of fuel.",
          modelAnswer:
            "Heat absorbed by the calorimeter $= C\\Delta T = 10.0 \\times 2.0 = 20.0$ kJ.\nThe fuel released this heat, so $\\Delta U = -20.0$ kJ for 0.50 g, i.e. $-40$ kJ g⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "heat-capacity.exam-al",
          question:
            "How much heat is needed to raise the temperature of 54 g of aluminium by 20 K? (Molar heat capacity of Al = 24 J mol⁻¹ K⁻¹, molar mass = 27 g mol⁻¹)",
          options: [
            { text: "0.96 kJ", correct: true, feedback: "Yes. $n = 54/27 = 2$ mol. $q = 2 \\times 24 \\times 20 = 960$ J." },
            { text: "25.9 kJ", feedback: "That uses grams with a **molar** heat capacity. Convert to moles first." },
            { text: "0.48 kJ", feedback: "54 g of aluminium is 2 mol, not 1." },
            { text: "1.92 kJ", feedback: "Check the moles: $54 \\div 27 = 2$, and $2 \\times 24 \\times 20 = 960$ J." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Heat capacity ($C$)", meaning: "Heat needed to raise the temperature of a substance by 1 K (or 1 °C)." },
        { term: "Specific heat capacity ($c$)", meaning: "Heat needed to raise the temperature of 1 g of a substance by 1 K." },
        { term: "Molar heat capacity ($C_m$)", meaning: "Heat needed to raise the temperature of 1 mol of a substance by 1 K." },
        { term: "Calorimetry", meaning: "Measuring heat changes using a container (calorimeter) of known heat capacity." },
      ],
      formulas: [
        { tex: "q = C\\,\\Delta T = m\\,c\\,\\Delta T = n\\,C_m\\,\\Delta T", note: "Heat for a temperature change.", units: "J" },
        { tex: "C_p - C_V = R", note: "One mole of an ideal gas." },
      ],
      points: [
        "Water: $c = 4.18$ J g⁻¹ K⁻¹ (very high).",
        "Bomb calorimeter: constant volume, measures $\\Delta U$.",
        "Open/coffee-cup calorimeter: constant pressure, measures $\\Delta H$.",
        "$C_p > C_V$ because heat at constant pressure also pays for expansion work.",
      ],
      mistakes: [
        "Don't think a 10 °C change differs from a 10 K change.",
      ],
      examTips: [
        "Match units: grams with specific heat, moles with molar heat capacity.",
        "A temperature **change** in K equals the same change in °C.",
        "Heat gained by the calorimeter = heat lost by the reaction: give $\\Delta U$ a negative sign for combustion.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "heat-capacity.p-ar-bottle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Water is used in hot-water bottles.\n**Reason (R):** Water is a liquid at room temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the reason is water's high specific heat capacity."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "heat-capacity.p-water",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How much heat is needed to warm 200 g of water from 25 °C to 75 °C? (Specific heat of water = 4.18 J g⁻¹ K⁻¹)",
      "modelAnswer": "The heat needed is $q = mc\\Delta T$, with a temperature rise of 50 K.\nSo $q = 200 \\times 4.18 \\times 50 = 41\\,800$ J, i.e. about 41.8 kJ."
    },
    {
      "id": "heat-capacity.p-cp-cv",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define heat capacity, specific heat capacity and molar heat capacity. (b) Show that $C_p - C_v = R$ for one mole of an ideal gas.",
      "modelAnswer": "(a) Heat capacity is the heat needed to raise the temperature of a body by 1 K; specific heat capacity is that for 1 g (or 1 kg), and molar heat capacity is that for 1 mol.\n(b) At constant volume the heat absorbed equals the change in internal energy, so $q_V = C_v\\Delta T = \\Delta U$.\nAt constant pressure it equals the change in enthalpy, so $q_p = C_p\\Delta T = \\Delta H$.\nFor 1 mol of an ideal gas, $\\Delta H = \\Delta U + \\Delta(pV) = \\Delta U + R\\Delta T$.\nSo $C_p\\Delta T = C_v\\Delta T + R\\Delta T$, which gives $C_p - C_v = R$."
    },
    {
      "id": "heat-capacity.p-bomb",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "0.5 g of a fuel is burnt in a bomb calorimeter of heat capacity 2.5 kJ K⁻¹, and the temperature rises by 3.0 K. Find the heat released per gram. Does this give ΔU or ΔH?",
      "modelAnswer": "The heat released is $C\\Delta T = 2.5 \\times 3.0 = 7.5$ kJ for 0.5 g, which is 15 kJ per gram.\nA bomb calorimeter works at constant volume, so this heat gives ΔU (about −15 kJ g⁻¹), not ΔH."
    },
    {
      "id": "heat-capacity.p-ar-qv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The heat absorbed by a system at constant volume equals its change in internal energy.\n**Reason (R):** At constant volume, no expansion work is done.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct: ΔU = q + 0."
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
      "id": "heat-capacity.p-case-calorimetry",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Heat changes are measured by calorimetry. In a bomb calorimeter (constant volume) the heat measured is ΔU; in a coffee-cup calorimeter (constant pressure) it is ΔH. The molar heat capacity of liquid water is 75.3 J K⁻¹ mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "heat-capacity.p-case-calorimetry-1",
          "question": "The heat needed to warm 2 mol of water by 10 K is",
          "options": [
            {
              "text": "1506 J",
              "correct": true,
              "feedback": "2 × 75.3 × 10."
            },
            {
              "text": "150.6 J",
              "feedback": "Multiply by 10 K."
            },
            {
              "text": "15 060 J",
              "feedback": "2 × 75.3 × 10 = 1506."
            },
            {
              "text": "753 J",
              "feedback": "Multiply by 2 mol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-capacity.p-case-calorimetry-2",
          "question": "A bomb calorimeter measures",
          "options": [
            {
              "text": "$\\Delta G$",
              "feedback": "It measures heat at constant volume."
            },
            {
              "text": "$\\Delta H$",
              "feedback": "That's constant pressure."
            },
            {
              "text": "$\\Delta U$",
              "correct": true,
              "feedback": "Constant volume."
            },
            {
              "text": "$\\Delta S$",
              "feedback": "It measures heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-capacity.p-case-calorimetry-3",
          "question": "For a gas, $C_p$ compared with $C_v$ is",
          "options": [
            {
              "text": "half",
              "feedback": "It's larger by R."
            },
            {
              "text": "smaller",
              "feedback": "It's larger."
            },
            {
              "text": "larger, by R per mole",
              "correct": true,
              "feedback": "Extra heat for expansion work."
            },
            {
              "text": "equal",
              "feedback": "They differ by R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "heat-capacity.p-case-calorimetry-4",
          "question": "Combustion of a solid fuel giving $\\ce{CO2}$ and liquid water may have ΔH ≠ ΔU because",
          "options": [
            {
              "text": "they are always equal",
              "feedback": "Not when Δn_g ≠ 0."
            },
            {
              "text": "heat is lost",
              "feedback": "It's due to Δn_g."
            },
            {
              "text": "the fuel is solid",
              "feedback": "It's the gas moles that matter."
            },
            {
              "text": "the number of moles of gas changes",
              "correct": true,
              "feedback": "ΔH − ΔU = Δn_g RT."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
