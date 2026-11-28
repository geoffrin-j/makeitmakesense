import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fuelCells: Topic = {
  id: "fuel-cells",
  title: "Fuel cells",
  summary: "A thermal power station burns fuel to boil water to turn a turbine, wasting most of the energy. A fuel cell turns the fuel's chemical energy straight into electricity.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A coal-fired power station turns only about 40% of the fuel's energy into electricity. A hydrogen–oxygen fuel cell manages about 70%."],
      question: {
        kind: "mcq",
        id: "fuel-cells.efficiency",
        question: "Why is the fuel cell so much more efficient?",
        options: [
          {
            text: "It converts chemical energy directly into electrical energy, skipping the heat and turbine steps",
            correct: true,
            feedback: "Yes. Every conversion through heat loses energy. A fuel cell avoids them.",
          },
          { text: "Hydrogen has more energy than coal per gram, so nothing is wasted", feedback: "Energy content and conversion efficiency are different things." },
          { text: "Fuel cells run hotter", feedback: "Efficiency comes from skipping heat engines, not from temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ordinary batteries carry a fixed store of reactants and run down. A **fuel cell** is a galvanic cell whose reactants are fed in continuously, and whose products are removed continuously, so it runs as long as fuel is supplied.",
        "The best known is the **hydrogen–oxygen fuel cell**, used in the Apollo space programme. Its product, water, was used as drinking water by the astronauts.",
      ],
    },
    {
      type: "name-it",
      term: "Hydrogen–oxygen fuel cell",
      statement:
        "Hydrogen and oxygen are bubbled through **porous carbon electrodes** (with finely divided Pt or Pd catalyst) into **concentrated aqueous NaOH or KOH**. Cathode: $\\ce{O2(g) + 2H2O(l) + 4e- -> 4OH-(aq)}$. Anode: $\\ce{2H2(g) + 4OH-(aq) -> 4H2O(l) + 4e-}$. Overall: $\\ce{2H2(g) + O2(g) -> 2H2O(l)}$. Efficiency about 70%, and the only product is water.",
    },
    {
      type: "predict",
      messages: ["In the H₂–O₂ fuel cell, hydrogen enters at one electrode and oxygen at the other."],
      question: {
        kind: "mcq",
        id: "fuel-cells.anode",
        question: "Which gas is fed to the anode?",
        options: [
          { text: "Hydrogen, which is oxidised", correct: true, feedback: "Yes. H₂ gives up electrons (oxidation) at the anode." },
          { text: "Oxygen, which is oxidised", feedback: "Oxygen gains electrons: it's reduced, at the cathode." },
          { text: "Both, mixed together", feedback: "They're fed to separate electrodes; mixing them would simply burn." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The catalyst matters: it speeds up the electrode reactions so the cell delivers a useful current. Research continues on cheaper catalysts and on cells using other fuels such as methane and methanol.",
        "Fuel cells are **pollution free** at the point of use: no smoke, no CO₂ (with hydrogen as fuel). That makes them attractive for vehicles and for clean power, if the hydrogen itself is produced cleanly.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"A fuel cell needs recharging when it runs flat, like a phone battery.\""],
      question: {
        kind: "mcq",
        id: "fuel-cells.recharge",
        question: "Is that right?",
        options: [
          {
            text: "No: it keeps working as long as fuel and oxygen are supplied; it isn't recharged",
            correct: true,
            feedback: "Yes. You refuel it rather than recharge it.",
          },
          { text: "Yes, like any battery", feedback: "Its reactants are supplied continuously from outside." },
          { text: "Yes, by reversing the gases", feedback: "There's nothing to reverse; just keep feeding fuel." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A hydrogen–oxygen fuel cell delivers a current of 10 A for 1.0 hour. What mass of hydrogen is used? (F = 96 500 C mol⁻¹, H = 1)",
      steps: [
        "$Q = It = 10 \\times 3600$ $= 36\\,000$ C; moles of electrons $= \\dfrac{36\\,000}{96\\,500}$ $= 0.373$ mol.",
        "Each H₂ gives 2 electrons ($\\ce{H2 + 2OH- -> 2H2O + 2e-}$), so moles of H₂ $= 0.373 / 2$ $= 0.187$ mol.",
        "Mass of H₂ $= 0.187 \\times 2$ $= 0.37$ g.",
      ],
      answer: "About 0.37 g of hydrogen per hour.",
    },
    {
      type: "explain-it",
      id: "fuel-cells.explain",
      prompt: "What is a fuel cell? Describe the hydrogen–oxygen fuel cell with its electrode reactions, and give two advantages.",
      modelAnswer:
        "A fuel cell is a galvanic cell that converts the energy of combustion of a fuel directly into electrical energy, with the reactants supplied continuously. In the hydrogen–oxygen fuel cell, hydrogen and oxygen are bubbled through porous carbon electrodes, containing a Pt or Pd catalyst, into concentrated aqueous NaOH or KOH. Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Overall: 2H₂ + O₂ → 2H₂O. Its advantages are high efficiency (about 70%, against about 40% for thermal power stations) and no pollution, since the only product is water.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "fuel-cells.exam-product",
          question: "Name the product of the hydrogen–oxygen fuel cell.",
          modelAnswer: "Water.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "fuel-cells.exam-ar",
          question:
            "**Assertion (A):** Fuel cells are more efficient than thermal power plants.\n**Reason (R):** Fuel cells convert the chemical energy of a fuel directly into electrical energy.",
          options: ar(0, [
            "Correct. No heat-to-work step to waste energy.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "fuel-cells.exam-reactions",
          question: "Write the electrode reactions of the hydrogen–oxygen fuel cell.",
          modelAnswer: "Cathode: O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq).\nAnode: 2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "fuel-cells.exam-role",
          question: "Platinum or palladium is added to the electrodes of a fuel cell to",
          options: [
            { text: "catalyse the electrode reactions", correct: true, feedback: "Yes. It speeds up the slow reactions of the gases." },
            { text: "act as the fuel", feedback: "Hydrogen is the fuel." },
            { text: "absorb the water produced", feedback: "The water is simply removed." },
            { text: "raise the cell potential", feedback: "A catalyst changes the rate, not the cell potential." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Fuel cell", meaning: "A galvanic cell that converts the energy of combustion of fuels (H₂, CH₄, CH₃OH) directly into electrical energy, with reactants supplied continuously." }],
      formulas: [{ tex: "\\ce{2H2 + O2 -> 2H2O}", note: "Overall reaction, H₂–O₂ cell." }],
      points: [
        "Porous carbon electrodes with Pt/Pd catalyst; concentrated NaOH or KOH electrolyte.",
        "Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻.",
        "About 70% efficient (thermal plants about 40%); pollution free; used in the Apollo programme.",
      ],
      mistakes: ["Hydrogen goes to the anode (oxidised), oxygen to the cathode (reduced).", "Fuel cells are refuelled, not recharged."],
      examTips: ["Balance the electrode equations so both have 4 electrons."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fuel-cells.p-ar-clean",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The hydrogen–oxygen fuel cell is pollution free.\n**Reason (R):** The only product of the hydrogen–oxygen fuel cell is water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Water is harmless."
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
      "id": "fuel-cells.p-fuel-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a fuel cell? Give one advantage of fuel cells.",
      "modelAnswer": "A fuel cell is a galvanic cell that converts the energy of combustion of a fuel such as hydrogen directly into electrical energy, with the reactants supplied continuously.\nIt is about 70% efficient and pollution free, since the hydrogen–oxygen cell produces only water."
    },
    {
      "id": "fuel-cells.p-case-apollo",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In the Apollo space programme, hydrogen–oxygen fuel cells supplied electricity to the spacecraft. Hydrogen and oxygen were bubbled through porous carbon electrodes into concentrated KOH solution. The water produced was used for drinking.",
      "parts": [
        {
          "kind": "mcq",
          "id": "fuel-cells.p-case-apollo-1",
          "question": "Hydrogen is fed to the",
          "options": [
            {
              "text": "cathode, where it is reduced",
              "feedback": "Oxygen is reduced at the cathode."
            },
            {
              "text": "anode, where it is oxidised",
              "correct": true,
              "feedback": "H₂ gives up electrons."
            },
            {
              "text": "salt bridge",
              "feedback": "There's no salt bridge."
            },
            {
              "text": "electrolyte directly",
              "feedback": "It's bubbled through an electrode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fuel-cells.p-case-apollo-2",
          "question": "The reaction at the cathode is",
          "options": [
            {
              "text": "$\\ce{2H2 + 4OH- -> 4H2O + 4e-}$",
              "feedback": "That's the anode."
            },
            {
              "text": "$\\ce{2H2O -> O2 + 4H+ + 4e-}$",
              "feedback": "That's oxidation of water."
            },
            {
              "text": "$\\ce{O2 + 4H+ + 4e- -> 2H2O}$",
              "feedback": "The electrolyte is alkaline (KOH), so OH⁻ appears."
            },
            {
              "text": "$\\ce{O2 + 2H2O + 4e- -> 4OH-}$",
              "correct": true,
              "feedback": "Oxygen is reduced in alkaline solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fuel-cells.p-case-apollo-3",
          "question": "Its efficiency is about",
          "options": [
            {
              "text": "40%",
              "feedback": "That's typical of thermal power stations."
            },
            {
              "text": "70%",
              "correct": true,
              "feedback": "Much higher than thermal power stations."
            },
            {
              "text": "10%",
              "feedback": "Fuel cells are much more efficient."
            },
            {
              "text": "100%",
              "feedback": "No real cell is 100% efficient."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fuel-cells.p-case-apollo-4",
          "question": "Platinum or palladium in the electrodes acts as",
          "options": [
            {
              "text": "a catalyst",
              "correct": true,
              "feedback": "It speeds up the electrode reactions."
            },
            {
              "text": "the fuel",
              "feedback": "Hydrogen is the fuel."
            },
            {
              "text": "an oxidising agent",
              "feedback": "Oxygen is the oxidising agent."
            },
            {
              "text": "the electrolyte",
              "feedback": "KOH is the electrolyte."
            }
          ]
        }
      ]
    },
    {
      "id": "fuel-cells.p-fuel-vs-battery",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "How does a fuel cell differ from an ordinary battery? Describe the hydrogen–oxygen fuel cell with its electrode reactions, and give two advantages and one challenge of fuel cells.",
      "modelAnswer": "A battery carries a fixed store of reactants and runs down, while a fuel cell is fed continuously with fuel and oxidant, and its products are removed continuously.\nIn the hydrogen–oxygen fuel cell, H₂ and O₂ are bubbled through porous carbon electrodes containing a Pt or Pd catalyst into concentrated KOH or NaOH.\nCathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻; anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; overall 2H₂ + O₂ → 2H₂O.\nIt is about 70% efficient and pollution free, since its only product is water.\nA challenge is the cost of catalysts such as platinum, and producing and storing hydrogen."
    },
  ],
  // practice-bank:end
};
