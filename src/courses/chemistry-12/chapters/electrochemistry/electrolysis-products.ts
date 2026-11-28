import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electrolysisProducts: Topic = {
  id: "electrolysis-products",
  title: "Products of electrolysis",
  summary: "Electrolyse molten salt and you get sodium. Electrolyse salt water and you get hydrogen instead. Water competes, and the winner depends on electrode potentials and overpotential.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Molten NaCl gives sodium metal at the cathode. An aqueous solution of NaCl, electrolysed with the same inert electrodes, gives hydrogen gas at the cathode."],
      question: {
        kind: "mcq",
        id: "electrolysis-products.water",
        question: "Why no sodium from the solution?",
        options: [
          {
            text: "Water is reduced to hydrogen more easily than Na⁺ is reduced to sodium",
            correct: true,
            feedback: "Yes. In water there are two possible reductions, and the easier one wins.",
          },
          { text: "Sodium forms but floats away", feedback: "Any sodium formed would react with water, but in fact the electrons go to water first." },
          { text: "Na⁺ ions can't reach the cathode in water", feedback: "They can move there; they just lose the competition to water." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In an aqueous electrolyte, water can be reduced at the cathode or oxidised at the anode, as well as the ions of the salt. Compare reduction potentials:",
        "$\\ce{Na+ + e- -> Na}$, $E^\\circ = -2.71$ V. $\\ce{H+ + e- -> 1/2 H2}$, $E^\\circ = 0.00$ V (in water, $\\ce{2H2O + 2e- -> H2 + 2OH-}$). The reduction with the **higher** E° happens, so hydrogen forms and the solution near the cathode becomes alkaline (NaOH).",
      ],
    },
    {
      type: "predict",
      messages: ["At the anode in aqueous NaCl: $\\ce{Cl- -> 1/2 Cl2 + e-}$ ($E^\\circ_{\\text{red}}$ = 1.36 V) competes with $\\ce{2H2O -> O2 + 4H+ + 4e-}$ ($E^\\circ_{\\text{red}}$ = 1.23 V)."],
      question: {
        kind: "mcq",
        id: "electrolysis-products.anode",
        question: "Judging only by E°, which should be oxidised more easily?",
        options: [
          { text: "Water, giving oxygen", correct: true, feedback: "Yes, by E° alone. But in practice chlorine forms. Why? Overpotential." },
          { text: "Chloride, giving chlorine", feedback: "The lower reduction potential (water, 1.23 V) means the easier oxidation. Yet chlorine does form in practice, for another reason." },
          { text: "Neither", feedback: "One of them must be oxidised for current to flow." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Overpotential",
      statement:
        "Some electrode reactions are kinetically slow and need a voltage **greater** than the theoretical value to proceed at a useful rate. This extra voltage is the **overpotential**. Oxygen evolution has a high overpotential, so in the electrolysis of aqueous NaCl, **chlorine** is produced at the anode, not oxygen. The products therefore depend on E° values, overpotentials, concentrations and the nature of the electrodes.",
    },
    {
      type: "chat",
      messages: [
        "So aqueous NaCl gives: cathode $\\ce{H2O + e- -> 1/2 H2 + OH-}$, anode $\\ce{Cl- -> 1/2 Cl2 + e-}$. Overall: $\\ce{NaCl + H2O -> Na+ + OH- + 1/2 H2 + 1/2 Cl2}$. This is how NaOH, chlorine and hydrogen are made industrially.",
        "**Electrodes matter**. Electrolyse CuSO₄ with inert platinum electrodes: copper at the cathode, oxygen at the anode. With **copper** electrodes, the anode itself is oxidised, $\\ce{Cu -> Cu^2+ + 2e-}$, so copper moves from anode to cathode: that's refining.",
        "**Concentration matters**. Dilute H₂SO₄ gives oxygen at the anode. Concentrated H₂SO₄ gives peroxodisulphate instead: $\\ce{2SO4^2- -> S2O8^2- + 2e-}$ ($E^\\circ$ = 1.96 V).",
      ],
    },
    {
      type: "trap",
      messages: ["Silver nitrate solution is electrolysed with silver electrodes."],
      question: {
        kind: "mcq",
        id: "electrolysis-products.ag-anode",
        question: "What happens at the anode?",
        options: [
          { text: "The silver anode dissolves: Ag → Ag⁺ + e⁻", correct: true, feedback: "Yes. A reactive (non-inert) anode is oxidised in preference to water or nitrate." },
          { text: "Oxygen is evolved", feedback: "That's with inert electrodes. Silver is oxidised more easily." },
          { text: "Nitrate ions are oxidised to NO₂", feedback: "Nitrate isn't oxidised here; the silver anode is." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Aqueous CuSO₄ is electrolysed with platinum electrodes until 0.10 mol of copper is deposited. How many moles of O₂ are released at the anode?",
      steps: [
        "Cathode: $\\ce{Cu^2+ + 2e- -> Cu}$. 0.10 mol Cu needs 0.20 mol of electrons.",
        "Anode: $\\ce{2H2O -> O2 + 4H+ + 4e-}$. The same 0.20 mol of electrons pass here.",
        "Moles of O₂ $= 0.20 / 4$ $= 0.050$ mol.",
      ],
      answer: "0.050 mol of O₂ (and the solution becomes acidic as H⁺ forms).",
    },
    {
      type: "explain-it",
      id: "electrolysis-products.explain",
      prompt: "Predict the products of electrolysis of aqueous NaCl with inert electrodes, and explain why chlorine rather than oxygen forms at the anode.",
      modelAnswer:
        "At the cathode, water is reduced to hydrogen because its reduction potential is much higher than that of Na⁺ (−2.71 V): H₂O + e⁻ → ½H₂ + OH⁻, so hydroxide ions build up and NaOH forms. At the anode, by E° values water (1.23 V) should be oxidised in preference to Cl⁻ (1.36 V). However, oxygen evolution has a high overpotential: it needs a much larger voltage than theory predicts. So Cl⁻ is oxidised instead: Cl⁻ → ½Cl₂ + e⁻. The products are hydrogen, chlorine and sodium hydroxide.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electrolysis-products.exam-molten",
          question: "What is formed at the cathode when molten NaCl is electrolysed?",
          modelAnswer: "Sodium metal: Na⁺ + e⁻ → Na.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electrolysis-products.exam-ar",
          question:
            "**Assertion (A):** Electrolysis of aqueous NaCl gives chlorine at the anode.\n**Reason (R):** The standard reduction potential of Cl₂/Cl⁻ is lower than that of O₂/H₂O.",
          options: ar(2, [
            "R is false: 1.36 V for chlorine is higher than 1.23 V for oxygen.",
            "R is false.",
            "Correct. A is true (because of the overpotential for oxygen), but R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electrolysis-products.exam-dilute",
          question: "Write the reactions at the anode in the electrolysis of (a) dilute and (b) concentrated sulphuric acid with platinum electrodes.",
          modelAnswer: "(a) Dilute H₂SO₄: water is oxidised, 2H₂O → O₂ + 4H⁺ + 4e⁻.\n(b) Concentrated H₂SO₄: sulphate is oxidised, 2SO₄²⁻ → S₂O₈²⁻ + 2e⁻.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electrolysis-products.exam-cu",
          question: "Aqueous CuSO₄ is electrolysed with copper electrodes. Over time the concentration of Cu²⁺ in the solution",
          options: [
            { text: "stays about the same", correct: true, feedback: "Yes. The anode adds as much Cu²⁺ as the cathode removes." },
            { text: "falls steadily", feedback: "That happens with inert electrodes." },
            { text: "rises steadily", feedback: "Deposition at the cathode balances dissolution at the anode." },
            { text: "falls to zero at once", feedback: "The copper anode keeps supplying Cu²⁺." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Overpotential", meaning: "The extra voltage, beyond the theoretical value, needed to make a slow electrode reaction happen at a useful rate." }],
      points: [
        "Molten NaCl: Na at cathode, Cl₂ at anode.",
        "Aqueous NaCl: H₂ at cathode (water reduced, NaOH forms), Cl₂ at anode (O₂ has a high overpotential).",
        "Aqueous CuSO₄, Pt electrodes: Cu at cathode, O₂ at anode. Cu electrodes: anode dissolves (refining).",
        "Dilute H₂SO₄: O₂ at anode. Concentrated: S₂O₈²⁻ (E° 1.96 V).",
        "Products depend on E°, overpotential, concentration and electrode material.",
      ],
      mistakes: ["Don't predict Na from aqueous NaCl.", "A non-inert anode (Cu, Ag) dissolves instead of releasing gas."],
      examTips: ["List every possible reduction and oxidation, then pick using E° and overpotential."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electrolysis-products.p-nacl-aq",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the reactions at the cathode and anode, and the overall reaction, when aqueous NaCl is electrolysed with inert electrodes.",
      "modelAnswer": "Cathode: water is reduced, H₂O(l) + e⁻ → ½H₂(g) + OH⁻(aq).\nAnode: chloride is oxidised, Cl⁻(aq) → ½Cl₂(g) + e⁻ (oxygen has a high overpotential).\nOverall: NaCl(aq) + H₂O(l) → Na⁺(aq) + OH⁻(aq) + ½H₂(g) + ½Cl₂(g)."
    },
    {
      "id": "electrolysis-products.p-cuso4-pt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When aqueous CuSO₄ is electrolysed with platinum electrodes, the product at the anode is",
      "options": [
        {
          "text": "copper",
          "feedback": "Copper is deposited at the cathode."
        },
        {
          "text": "hydrogen",
          "feedback": "Cu²⁺ is reduced at the cathode in preference to water, and nothing is reduced at the anode."
        },
        {
          "text": "sulphur dioxide",
          "feedback": "Sulphate isn't reduced at the anode."
        },
        {
          "text": "oxygen",
          "correct": true,
          "feedback": "Water is oxidised; sulphate isn't (dilute)."
        }
      ]
    },
    {
      "id": "electrolysis-products.p-ar-na-e",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Electrolysis of aqueous NaCl gives hydrogen gas at the cathode.\n**Reason (R):** The standard reduction potential of Na⁺/Na is higher than that of water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: Na⁺/Na (−2.71 V) is much lower."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because water's reduction potential is higher than sodium's."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electrolysis-products.p-cuso4-electrodes",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Compare the products when aqueous CuSO₄ is electrolysed (a) with platinum electrodes and (b) with copper electrodes.",
      "modelAnswer": "(a) With platinum electrodes copper is deposited at the cathode, Cu²⁺ + 2e⁻ → Cu, and oxygen is released at the anode, 2H₂O → O₂ + 4H⁺ + 4e⁻, so the solution becomes acidic and loses its blue colour.\n(b) With copper electrodes copper is still deposited at the cathode, but the copper anode dissolves, Cu → Cu²⁺ + 2e⁻.\nSo in (b) copper moves from anode to cathode and the concentration of CuSO₄ stays nearly constant; this is used to refine copper."
    },
    {
      "id": "electrolysis-products.p-case-chloralkali",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In the chlor-alkali industry, brine (concentrated aqueous NaCl) is electrolysed. Hydrogen comes off at the cathode and chlorine at the anode, and sodium hydroxide is left in solution. By E° values alone, oxygen would be expected at the anode.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electrolysis-products.p-case-chloralkali-1",
          "question": "Sodium is not formed at the cathode because",
          "options": [
            {
              "text": "sodium is too heavy",
              "feedback": "Mass isn't relevant."
            },
            {
              "text": "water is reduced more easily than Na⁺",
              "correct": true,
              "feedback": "E°(Na⁺/Na) = −2.71 V is far lower."
            },
            {
              "text": "no current reaches the cathode",
              "feedback": "Current flows; water takes the electrons."
            },
            {
              "text": "Na⁺ ions are oxidised",
              "feedback": "Cations are reduced at the cathode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrolysis-products.p-case-chloralkali-2",
          "question": "Chlorine forms instead of oxygen because",
          "options": [
            {
              "text": "water can't be oxidised",
              "feedback": "It can, just slowly."
            },
            {
              "text": "oxygen evolution has a high overpotential",
              "correct": true,
              "feedback": "It needs extra voltage to proceed at a useful rate."
            },
            {
              "text": "chlorine's E° is lower",
              "feedback": "Cl₂/Cl⁻ (1.36 V) is higher than O₂/H₂O (1.23 V)."
            },
            {
              "text": "the brine is cold",
              "feedback": "Temperature isn't the reason."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrolysis-products.p-case-chloralkali-3",
          "question": "The solution around the cathode becomes",
          "options": [
            {
              "text": "salty only",
              "feedback": "NaOH forms."
            },
            {
              "text": "acidic",
              "feedback": "OH⁻, not H⁺, is produced at the cathode."
            },
            {
              "text": "neutral",
              "feedback": "Hydroxide ions build up."
            },
            {
              "text": "alkaline, because OH⁻ forms",
              "correct": true,
              "feedback": "H₂O + e⁻ → ½H₂ + OH⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electrolysis-products.p-case-chloralkali-4",
          "question": "If molten NaCl were electrolysed instead, the cathode product would be",
          "options": [
            {
              "text": "chlorine",
              "feedback": "That's the anode product."
            },
            {
              "text": "hydrogen",
              "feedback": "There's no water in molten NaCl."
            },
            {
              "text": "oxygen",
              "feedback": "There's no water to oxidise."
            },
            {
              "text": "sodium",
              "correct": true,
              "feedback": "No water to compete."
            }
          ]
        }
      ]
    },
    {
      "id": "electrolysis-products.p-products-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What factors decide the products of electrolysis? Illustrate with (a) molten and aqueous NaCl, (b) dilute and concentrated H₂SO₄, and (c) CuSO₄ with inert and copper electrodes.",
      "modelAnswer": "The products depend on the nature of the electrolyte, the electrodes, the standard electrode potentials, the concentrations and the overpotentials of competing reactions.\n(a) Molten NaCl gives sodium at the cathode, but aqueous NaCl gives hydrogen, because water is reduced more easily than Na⁺; both give chlorine at the anode because oxygen has a high overpotential.\n(b) Dilute H₂SO₄ gives oxygen at the anode, but concentrated H₂SO₄ gives peroxodisulphate, 2SO₄²⁻ → S₂O₈²⁻ + 2e⁻.\n(c) CuSO₄ with platinum electrodes gives copper at the cathode and oxygen at the anode.\nWith copper electrodes the copper anode dissolves instead, so copper moves from anode to cathode."
    },
    {
      "id": "electrolysis-products.p-ar-persulphate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Electrolysis of concentrated sulphuric acid gives peroxodisulphate ions at the anode.\n**Reason (R):** At high concentration, oxidation of sulphate ions is preferred to the oxidation of water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Concentration changes which oxidation wins."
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
      "id": "electrolysis-products.p-agno3",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Predict the products at each electrode when aqueous AgNO₃ is electrolysed (a) with platinum electrodes and (b) with silver electrodes.",
      "modelAnswer": "(a) With platinum electrodes, silver is deposited at the cathode (Ag⁺ + e⁻ → Ag), because Ag⁺ is reduced more easily than water.\nAt the platinum anode, water is oxidised to oxygen (2H₂O → O₂ + 4H⁺ + 4e⁻), since nitrate ions are not oxidised.\n(b) With silver electrodes, silver is again deposited at the cathode, but the silver anode dissolves (Ag → Ag⁺ + e⁻) instead of oxygen being released."
    },
  ],
  // practice-bank:end
};
