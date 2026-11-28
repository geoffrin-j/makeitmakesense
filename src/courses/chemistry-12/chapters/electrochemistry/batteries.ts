import type { Topic } from "../../schema";
import { ar } from "../shared";

export const batteries: Topic = {
  id: "batteries",
  title: "Batteries",
  summary: "The torch cell you throw away and the car battery you recharge are both galvanic cells. The difference is whether their reaction can be run backwards.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A TV remote uses a dry cell. A car uses a lead storage battery. When each runs down, one goes in the bin and the other is recharged by the car's alternator."],
      question: {
        kind: "mcq",
        id: "batteries.recharge",
        question: "What makes a battery rechargeable?",
        options: [
          {
            text: "Its cell reaction can be reversed by passing current through it the other way",
            correct: true,
            feedback: "Yes. Recharging is electrolysis that restores the original reactants.",
          },
          { text: "It's bigger and holds more chemicals", feedback: "Size doesn't matter. Reversibility of the reaction does." },
          { text: "It contains a liquid instead of a paste", feedback: "Some rechargeables use pastes. The key is a reversible reaction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Any battery is one or more galvanic cells. A useful battery needs a reaction that is reasonably fast and whose voltage doesn't drop much as it's used.",
        "**Primary batteries** are used once: their reaction can't be reversed. **Secondary batteries** can be recharged by passing current in the opposite direction, many times over.",
      ],
    },
    {
      type: "name-it",
      term: "Dry cell (Leclanché cell)",
      statement:
        "A **primary** cell with a **zinc container** as the anode and a **carbon (graphite) rod** surrounded by powdered MnO₂ and carbon as the cathode, in a moist paste of NH₄Cl and ZnCl₂. Anode: $\\ce{Zn -> Zn^2+ + 2e-}$. Cathode: $\\ce{MnO2 + NH4+ + e- -> MnO(OH) + NH3}$. NH₃ forms a complex with Zn²⁺, $\\ce{[Zn(NH3)4]^2+}$. Potential about 1.5 V.",
    },
    {
      type: "chat",
      messages: [
        "The **mercury cell**, used in hearing aids and watches, gives a steady **1.35 V** for its whole life, because the overall reaction has **no ions** in solution whose concentration changes.",
        "Anode: zinc–mercury amalgam, $\\ce{Zn(Hg) + 2OH- -> ZnO + H2O + 2e-}$. Cathode: HgO and carbon paste, $\\ce{HgO + H2O + 2e- -> Hg + 2OH-}$. Overall: $\\ce{Zn(Hg) + HgO -> ZnO + Hg}$. The electrolyte is a paste of KOH and ZnO.",
      ],
    },
    {
      type: "predict",
      messages: ["The overall reaction in a mercury cell is $\\ce{Zn(Hg) + HgO(s) -> ZnO(s) + Hg(l)}$."],
      question: {
        kind: "mcq",
        id: "batteries.mercury",
        question: "Why does its voltage stay constant while it's used?",
        options: [
          { text: "No dissolved ion appears in the overall reaction, so Q never changes", correct: true, feedback: "Yes. Every species is a solid or a pure liquid, so the Nernst equation gives a constant E." },
          { text: "Mercury is a liquid metal", feedback: "That alone isn't the reason; the absence of changing ion concentrations is." },
          { text: "It's a secondary cell", feedback: "It's a primary cell. The steady voltage comes from its overall reaction." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Lead storage battery",
      statement:
        "A **secondary** battery used in cars and inverters. Anode: lead; cathode: a grid of lead packed with PbO₂; electrolyte: about 38% H₂SO₄. Discharge: anode $\\ce{Pb + SO4^2- -> PbSO4 + 2e-}$; cathode $\\ce{PbO2 + SO4^2- + 4H+ + 2e- -> PbSO4 + 2H2O}$. Overall $\\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$. Charging reverses it.",
    },
    {
      type: "chat",
      messages: [
        "As the lead battery discharges, sulphuric acid is used up and water forms, so the acid's density falls. Mechanics check a battery's charge with a hydrometer.",
        "Another rechargeable is the **nickel–cadmium** cell, longer-lived than the lead battery but more expensive: $\\ce{Cd + 2Ni(OH)3 -> CdO + 2Ni(OH)2 + H2O}$.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"While a lead battery is being charged, it works as a galvanic cell.\""],
      question: {
        kind: "mcq",
        id: "batteries.charging",
        question: "Is that right?",
        options: [
          {
            text: "No: while charging it is an electrolytic cell, using electricity to reverse the discharge reaction",
            correct: true,
            feedback: "Yes. Discharge: galvanic. Charge: electrolytic, PbSO₄ is turned back into Pb and PbO₂.",
          },
          { text: "Yes, it's always a galvanic cell", feedback: "During charging, energy goes in: that's electrolysis." },
          { text: "It's neither: nothing reacts while charging", feedback: "PbSO₄ is converted back to Pb and PbO₂." },
        ],
      },
    },
    {
      type: "worked",
      problem: "While starting a car, a lead battery delivers 2.0 × 10⁴ C. How many moles of H₂SO₄ are used up?",
      steps: [
        "Moles of electrons $= \\dfrac{2.0 \\times 10^4}{96\\,500}$ $= 0.207$ mol.",
        "Overall reaction: 2 mol H₂SO₄ are used for every 2 mol of electrons (n = 2), so 1 mol H₂SO₄ per mole of electrons.",
        "Moles of H₂SO₄ used = 0.207 mol.",
      ],
      answer: "About 0.21 mol of H₂SO₄ (about 20 g).",
    },
    {
      type: "explain-it",
      id: "batteries.explain",
      prompt: "Distinguish between primary and secondary batteries. Write the reactions at the anode and cathode of a lead storage battery during discharge.",
      modelAnswer:
        "In a primary battery the reaction occurs only once and the battery cannot be recharged after use, for example the dry cell and the mercury cell. In a secondary battery the reaction can be reversed by passing current through it in the opposite direction, so it can be recharged and reused, for example the lead storage battery and the nickel–cadmium cell. In the lead storage battery during discharge: at the anode, Pb + SO₄²⁻ → PbSO₄ + 2e⁻; at the cathode, PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "batteries.exam-dry-anode",
          question: "What serves as the anode in a dry cell?",
          modelAnswer: "The zinc container.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "batteries.exam-ar-mercury",
          question:
            "**Assertion (A):** A mercury cell gives a constant potential of about 1.35 V throughout its life.\n**Reason (R):** The overall reaction of the mercury cell does not involve any ion in solution whose concentration changes.",
          options: ar(0, [
            "Correct. No changing ion concentrations, so a constant E.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "batteries.exam-density",
          question: "Why does the density of the electrolyte in a lead storage battery fall as it discharges?",
          modelAnswer: "During discharge sulphuric acid is used up (forming PbSO₄) and water is produced.\nSo the acid becomes more dilute, and its density falls.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "batteries.exam-nicd",
          question: "Which is a secondary cell?",
          options: [
            { text: "Nickel–cadmium cell", correct: true, feedback: "Yes. It is rechargeable." },
            { text: "Leclanché cell", feedback: "The dry cell is primary." },
            { text: "Mercury cell", feedback: "Primary: used once." },
            { text: "Daniell cell", feedback: "A laboratory galvanic cell, not a rechargeable battery." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Primary battery", meaning: "A battery whose reaction occurs only once; it can't be recharged (dry cell, mercury cell)." },
        { term: "Secondary battery", meaning: "A battery that can be recharged by passing current through it in the opposite direction (lead storage, Ni–Cd)." },
      ],
      points: [
        "Dry cell: Zn container anode, graphite cathode with MnO₂; NH₄Cl + ZnCl₂ paste; MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃; ~1.5 V.",
        "Mercury cell: Zn(Hg) anode, HgO + carbon cathode, KOH + ZnO paste; Zn(Hg) + HgO → ZnO + Hg; steady 1.35 V.",
        "Lead storage: Pb anode, PbO₂ cathode, 38% H₂SO₄; Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O.",
        "Ni–Cd: Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O; longer life, costlier.",
      ],
      mistakes: ["Charging a battery is electrolysis, not a galvanic process.", "In the lead battery, PbSO₄ forms at both electrodes on discharge."],
      examTips: ["Learn the half-reactions of the dry cell, mercury cell and lead battery: they are often asked."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "batteries.p-lead-electrolyte",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The electrolyte in a lead storage battery is",
      "options": [
        {
          "text": "molten NaCl",
          "feedback": "Molten NaCl is electrolysed to make sodium."
        },
        {
          "text": "a paste of NH₄Cl and ZnCl₂",
          "feedback": "That's the dry cell."
        },
        {
          "text": "about 38% sulphuric acid",
          "correct": true,
          "feedback": "H₂SO₄ takes part in the reaction."
        },
        {
          "text": "concentrated KOH",
          "feedback": "That's used in the mercury cell and fuel cells."
        }
      ]
    },
    {
      "id": "batteries.p-ar-dry",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The dry cell is a primary cell.\n**Reason (R):** The dry cell can be recharged by passing current through it in the opposite direction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: a dry cell can't be recharged."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false, which is exactly why it's primary."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "batteries.p-dry-cell",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the dry cell (Leclanché cell) with its electrode reactions.",
      "modelAnswer": "The anode is the zinc container, and the cathode is a carbon rod surrounded by powdered MnO₂ and carbon, in a moist paste of NH₄Cl and ZnCl₂.\nAnode: Zn(s) → Zn²⁺ + 2e⁻; cathode: MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃.\nThe ammonia forms the complex [Zn(NH₃)₄]²⁺ with zinc ions, and the cell gives about 1.5 V."
    },
    {
      "id": "batteries.p-case-lead",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Inverters in many Indian homes use lead storage batteries. The battery has lead anodes and lead grids packed with PbO₂ as cathodes, in about 38% sulphuric acid. During a power cut it supplies the house; when power returns, it is recharged.",
      "parts": [
        {
          "kind": "mcq",
          "id": "batteries.p-case-lead-1",
          "question": "During a power cut, the battery works as",
          "options": [
            {
              "text": "a concentration cell",
              "feedback": "Its electrodes are different metals."
            },
            {
              "text": "an electrolytic cell",
              "feedback": "That's during recharging."
            },
            {
              "text": "a galvanic cell",
              "correct": true,
              "feedback": "It releases chemical energy as electricity."
            },
            {
              "text": "a fuel cell",
              "feedback": "Its reactants are stored inside."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-lead-2",
          "question": "The substance formed at both electrodes during discharge is",
          "options": [
            {
              "text": "Pb",
              "feedback": "Lead is used up at the anode."
            },
            {
              "text": "PbO₂",
              "feedback": "PbO₂ is used up at the cathode."
            },
            {
              "text": "PbSO₄",
              "correct": true,
              "feedback": "Lead sulphate forms at anode and cathode."
            },
            {
              "text": "H₂",
              "feedback": "No hydrogen is formed normally."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-lead-3",
          "question": "As it discharges, the density of the acid",
          "options": [
            {
              "text": "becomes zero",
              "feedback": "It falls, but doesn't vanish."
            },
            {
              "text": "decreases",
              "correct": true,
              "feedback": "H₂SO₄ is used up and water forms."
            },
            {
              "text": "stays the same",
              "feedback": "The acid takes part in the reaction."
            },
            {
              "text": "increases",
              "feedback": "The acid is being consumed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-lead-4",
          "question": "The lead storage battery is a",
          "options": [
            {
              "text": "primary battery",
              "feedback": "Primary batteries can't be recharged."
            },
            {
              "text": "secondary battery",
              "correct": true,
              "feedback": "It can be recharged."
            },
            {
              "text": "dry cell",
              "feedback": "It contains liquid acid."
            },
            {
              "text": "fuel cell",
              "feedback": "Fuel cells are fed continuously with reactants."
            }
          ]
        }
      ]
    },
    {
      "id": "batteries.p-primary-secondary",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Distinguish between primary and secondary batteries with one example of each. Describe the mercury cell and explain why its potential stays constant.",
      "modelAnswer": "A primary battery's reaction occurs only once and it cannot be recharged, for example the dry cell.\nA secondary battery can be recharged by passing current through it in the opposite direction, for example the lead storage battery.\nIn the mercury cell the anode is a zinc–mercury amalgam and the cathode a paste of HgO and carbon, with a paste of KOH and ZnO as electrolyte.\nAnode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻; overall Zn(Hg) + HgO → ZnO + Hg.\nIts potential stays at about 1.35 V because the overall reaction involves no ion in solution whose concentration changes."
    },
    {
      "id": "batteries.p-ar-charging",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** While being charged, a lead storage battery acts as a galvanic cell.\n**Reason (R):** Charging reverses the discharge reaction of the battery.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: it acts as an electrolytic cell."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false; R is true: charging is electrolysis."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "batteries.p-case-mercury",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Hearing aids and watches use mercury cells. The anode is a zinc–mercury amalgam and the cathode a paste of HgO and carbon; the electrolyte is a paste of KOH and ZnO. The cell gives about 1.35 V throughout its life.",
      "parts": [
        {
          "kind": "mcq",
          "id": "batteries.p-case-mercury-1",
          "question": "The anode reaction is",
          "options": [
            {
              "text": "$\\ce{Hg -> Hg^2+ + 2e-}$",
              "feedback": "Mercury is formed, not oxidised."
            },
            {
              "text": "$\\ce{HgO + H2O + 2e- -> Hg + 2OH-}$",
              "feedback": "That's the cathode."
            },
            {
              "text": "$\\ce{Zn^2+ + 2e- -> Zn}$",
              "feedback": "Zinc is oxidised in the cell."
            },
            {
              "text": "$\\ce{Zn(Hg) + 2OH- -> ZnO(s) + H2O + 2e-}$",
              "correct": true,
              "feedback": "Zinc is oxidised."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-mercury-2",
          "question": "The overall reaction is",
          "options": [
            {
              "text": "$\\ce{Pb + PbO2 -> 2PbO}$",
              "feedback": "That's not this cell."
            },
            {
              "text": "$\\ce{Zn(Hg) + HgO -> ZnO + Hg}$",
              "correct": true,
              "feedback": "OH⁻ and H₂O cancel."
            },
            {
              "text": "$\\ce{Zn + 2H+ -> Zn^2+ + H2}$",
              "feedback": "There's no acid in the cell."
            },
            {
              "text": "$\\ce{2H2 + O2 -> 2H2O}$",
              "feedback": "That's a fuel cell."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-mercury-3",
          "question": "Its voltage stays constant because",
          "options": [
            {
              "text": "the overall reaction has no ion whose concentration changes",
              "correct": true,
              "feedback": "Q stays constant."
            },
            {
              "text": "zinc never runs out",
              "feedback": "Zinc is used up eventually."
            },
            {
              "text": "mercury is a liquid",
              "feedback": "That isn't the reason."
            },
            {
              "text": "it's rechargeable",
              "feedback": "It's a primary cell."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "batteries.p-case-mercury-4",
          "question": "The mercury cell is",
          "options": [
            {
              "text": "a secondary cell",
              "feedback": "It isn't recharged."
            },
            {
              "text": "a fuel cell",
              "feedback": "Its reactants are sealed inside."
            },
            {
              "text": "an electrolytic cell",
              "feedback": "It produces electricity."
            },
            {
              "text": "a primary cell suited to low-current devices",
              "correct": true,
              "feedback": "Used once, steady small current."
            }
          ]
        }
      ]
    },
    {
      "id": "batteries.p-ar-density",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The density of the acid in a lead storage battery falls as the battery discharges.\n**Reason (R):** The lead storage battery is a secondary battery.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the density falls because H₂SO₄ is used up and water forms."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; being rechargeable doesn't explain the density change."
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
      "id": "batteries.p-lead-calc",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A lead storage battery delivers a current of 2.0 A for 1.0 hour. Find the moles of electrons supplied, the moles of PbSO₄ formed, and the moles of H₂SO₄ used. (F = 96 500 C mol⁻¹)",
      "modelAnswer": "Q = 2.0 × 3600 = 7200 C, which is 7200 ÷ 96 500 = 0.0746 mol of electrons.\nOverall Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O transfers 2 electrons, so 2 mol PbSO₄ form per 2 mol electrons: 0.0746 mol PbSO₄.\nH₂SO₄ is used in the same ratio, so 0.0746 mol of sulphuric acid is consumed."
    },
    {
      "id": "batteries.p-lead-charge-discharge",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the reactions at each electrode of a lead storage battery during discharge and during charging. Explain the change in the density of the electrolyte, and calculate the mass of H₂SO₄ used when the battery delivers 9650 C. (H₂SO₄ = 98 g mol⁻¹)",
      "modelAnswer": "Discharge, anode: Pb + SO₄²⁻ → PbSO₄ + 2e⁻; cathode: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O.\nCharging reverses these: at one electrode PbSO₄ + 2e⁻ → Pb + SO₄²⁻, and at the other PbSO₄ + 2H₂O → PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻.\nOn discharge H₂SO₄ is used up and water formed, so the density falls; charging restores it.\n9650 C is 0.10 mol of electrons, and the overall reaction uses 2 mol H₂SO₄ per 2 mol of electrons.\nSo 0.10 mol of H₂SO₄, a mass of 9.8 g, is used."
    },
  ],
  // practice-bank:end
};
