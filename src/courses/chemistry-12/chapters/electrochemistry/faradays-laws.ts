import type { Topic } from "../../schema";
import { ar } from "../shared";

export const faradaysLaws: Topic = {
  id: "faradays-laws",
  title: "Electrolysis and Faraday's laws",
  summary: "Silver-plating a spoon, making aluminium, refining copper: electrolysis drives reactions with electricity, and Faraday's laws tell you exactly how much you'll get.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A jeweller silver-plates a brass ring by making it the cathode in a silver nitrate solution. Running the current twice as long gives twice the silver."],
      question: {
        kind: "mcq",
        id: "faradays-laws.double",
        question: "Why does the mass of silver depend on the charge passed?",
        options: [
          {
            text: "Each Ag⁺ needs exactly one electron to become an Ag atom, so silver deposited is proportional to electrons supplied",
            correct: true,
            feedback: "Yes. Counting electrons is counting atoms deposited. That's Faraday's first law.",
          },
          { text: "A longer time heats the solution, speeding things up", feedback: "Heating isn't the reason: the charge, which counts electrons, is." },
          { text: "Silver ions are attracted more strongly over time", feedback: "The attraction doesn't grow. More electrons simply reduce more ions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In an **electrolytic cell**, an external source of electricity drives a non-spontaneous reaction. The **cathode** is connected to the negative terminal and supplies electrons: reduction. The **anode** is positive and takes electrons: oxidation.",
        "Copper refining is a simple example. Impure copper is the anode and pure copper is the cathode, in copper sulphate. Copper dissolves from the anode and deposits on the cathode. Sodium and magnesium are made by electrolysing their molten chlorides, and aluminium from alumina dissolved in cryolite.",
      ],
    },
    {
      type: "name-it",
      term: "Faraday's laws of electrolysis",
      statement:
        "**First law**: the amount of chemical reaction at an electrode is proportional to the quantity of electricity passed. **Second law**: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights (atomic mass ÷ number of electrons needed to reduce the cation).",
    },
    {
      type: "chat",
      messages: [
        "Quantity of electricity: $Q = It$ (coulombs = amperes × seconds). The charge on one mole of electrons is $N_A \\times 1.602 \\times 10^{-19}$ C = 96 487 C mol⁻¹, called one **Faraday** ($F$), about 96 500 C mol⁻¹.",
        "Then the stoichiometry does the rest: $\\ce{Ag+ + e- -> Ag}$ needs 1 F per mole; $\\ce{Mg^2+ + 2e- -> Mg}$ needs 2 F; $\\ce{Al^3+ + 3e- -> Al}$ needs 3 F.",
      ],
    },
    {
      type: "derivation",
      title: "Mass deposited by a current",
      steps: [
        "Charge passed: $Q = It$, so moles of electrons $= \\dfrac{It}{F}$.",
        "For $\\ce{M^{n+} + ne- -> M}$, each mole of M needs $n$ moles of electrons: moles of M $= \\dfrac{It}{nF}$.",
        "Multiply by the molar mass $M$.",
      ],
      result: "m = \\dfrac{M\\,I\\,t}{n\\,F}",
    },
    {
      type: "predict",
      messages: ["The same charge is passed through cells of AgNO₃, CuSO₄ and AlCl₃ (molten) in series."],
      question: {
        kind: "mcq",
        id: "faradays-laws.series",
        question: "Which deposits the greatest number of moles of metal?",
        options: [
          { text: "Silver: it needs only 1 electron per atom", correct: true, feedback: "Yes. Ag : Cu : Al moles = 1 : 1/2 : 1/3 for the same charge." },
          { text: "Aluminium: it has the highest charge", feedback: "A higher charge means more electrons per atom, so fewer atoms per faraday." },
          { text: "All the same", feedback: "Same charge, but different electrons per atom." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A current of 5.0 A is passed through molten Al₂O₃ (in cryolite) for 1.0 hour. What mass of aluminium is deposited? (Al = 27 g mol⁻¹, F = 96 500 C mol⁻¹)",
      steps: [
        "$Q = It = 5.0 \\times 3600$ $= 18\\,000$ C.",
        "Moles of electrons $= \\dfrac{18\\,000}{96\\,500}$ $= 0.187$ mol.",
        "$\\ce{Al^3+ + 3e- -> Al}$: moles of Al $= 0.187 / 3$ $= 0.0622$ mol.",
        "Mass $= 0.0622 \\times 27$ $= 1.68$ g.",
      ],
      answer: "About 1.68 g of aluminium.",
    },
    {
      type: "trap",
      messages: ["A student says: \"2 F deposits 2 mol of copper from CuSO₄, because 1 F deposits 1 mol of any metal.\""],
      question: {
        kind: "mcq",
        id: "faradays-laws.copper",
        question: "How much copper does 2 F actually deposit?",
        options: [
          { text: "1 mol, since Cu²⁺ needs 2 electrons per atom", correct: true, feedback: "Yes. 1 F deposits 1 mol of a metal only if its ion has charge +1." },
          { text: "2 mol", feedback: "That's true only for M⁺ ions like Ag⁺." },
          { text: "4 mol", feedback: "More electrons per atom means fewer atoms per faraday, not more." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "faradays-laws.explain",
      prompt: "State Faraday's two laws of electrolysis and explain what one faraday is.",
      modelAnswer:
        "Faraday's first law: the amount of chemical reaction occurring at an electrode during electrolysis is proportional to the quantity of electricity passed through the electrolyte. Faraday's second law: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights, the atomic mass divided by the number of electrons needed to reduce the cation. One faraday is the charge on one mole of electrons, NA × 1.602 × 10⁻¹⁹ C ≈ 96 487 C mol⁻¹; it deposits one mole of a metal whose ion has charge +1.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "faradays-laws.exam-al",
          question: "How many faradays are needed to produce 1 mol of Al from Al³⁺?",
          modelAnswer: "3 F, since Al³⁺ + 3e⁻ → Al.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "faradays-laws.exam-ar",
          question:
            "**Assertion (A):** The same quantity of electricity deposits more moles of silver than of copper.\n**Reason (R):** Ag⁺ needs one electron per atom, but Cu²⁺ needs two.",
          options: ar(0, [
            "Correct. One faraday gives 1 mol Ag but only ½ mol Cu.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "faradays-laws.exam-time",
          question: "How long must a current of 2.0 A flow to deposit 0.635 g of copper from CuSO₄ solution? (Cu = 63.5 g mol⁻¹, F = 96 500 C mol⁻¹)",
          modelAnswer: "Moles of Cu = 0.635 ÷ 63.5 = 0.010 mol, needing 0.020 mol of electrons = 0.020 × 96 500 = 1930 C.\nt = Q/I = 1930 ÷ 2.0 = 965 s (about 16 minutes).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "faradays-laws.exam-coul",
          question: "The charge on one mole of electrons is about",
          options: [
            { text: "96 500 C", correct: true, feedback: "Yes. 6.022 × 10²³ × 1.602 × 10⁻¹⁹ C." },
            { text: "1.602 × 10⁻¹⁹ C", feedback: "That's one electron." },
            { text: "6.022 × 10²³ C", feedback: "That's the number of electrons, not their charge." },
            { text: "9650 C", feedback: "Out by a factor of 10." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electrolysis", meaning: "Using electrical energy from an external source to bring about a non-spontaneous chemical reaction." },
        { term: "Faraday's first law", meaning: "The amount of reaction at an electrode is proportional to the quantity of electricity passed." },
        { term: "Faraday's second law", meaning: "Amounts of different substances liberated by the same charge are proportional to their chemical equivalent weights." },
        { term: "Faraday (F)", meaning: "Charge on one mole of electrons: 96 487 C mol⁻¹ (≈ 96 500)." },
      ],
      formulas: [
        { tex: "Q = It", note: "C = A × s." },
        { tex: "m = \\dfrac{M\\,I\\,t}{n\\,F}", note: "n = electrons per ion." },
      ],
      points: [
        "Electrolytic cell: cathode (−) reduction, anode (+) oxidation.",
        "1 F deposits 1 mol Ag, ½ mol Cu, ⅓ mol Al.",
        "Uses: refining copper, electroplating, making Na and Mg (molten chlorides) and Al (alumina in cryolite).",
      ],
      mistakes: ["Convert time to seconds.", "Divide moles of electrons by n, the charge on the ion."],
      examTips: ["Chain: I, t → Q → mol e⁻ → mol metal → mass."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "faradays-laws.p-faraday-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "One faraday is the",
      "options": [
        {
          "text": "charge on one electron",
          "feedback": "That's 1.602 × 10⁻¹⁹ C."
        },
        {
          "text": "charge on one mole of electrons",
          "correct": true,
          "feedback": "About 96 500 C."
        },
        {
          "text": "mass deposited by 1 C",
          "feedback": "That's the electrochemical equivalent."
        },
        {
          "text": "current needed to deposit 1 g of metal",
          "feedback": "A faraday is a quantity of charge, not a current."
        }
      ]
    },
    {
      "id": "faradays-laws.p-ag-mass",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What mass of silver is deposited when 1930 C of charge is passed through silver nitrate solution? (Ag = 108 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "modelAnswer": "Moles of electrons = 1930 ÷ 96 500 = 0.020 mol, and Ag⁺ + e⁻ → Ag, so 0.020 mol of silver is deposited.\nMass of silver = 0.020 × 108 = 2.16 g."
    },
    {
      "id": "faradays-laws.p-case-plating",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A workshop electroplates spoons with silver. Each spoon is made the cathode in silver nitrate solution, with a pure silver anode. A steady current of 0.50 A is used. (Ag = 108 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "parts": [
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-plating-1",
          "question": "The reaction at the spoon is",
          "options": [
            {
              "text": "$\\ce{Ag -> Ag+ + e-}$",
              "feedback": "That's at the silver anode."
            },
            {
              "text": "$\\ce{NO3- -> NO2}$",
              "feedback": "Nitrate isn't involved."
            },
            {
              "text": "$\\ce{2H2O -> O2 + 4H+ + 4e-}$",
              "feedback": "A silver anode dissolves instead of releasing oxygen."
            },
            {
              "text": "$\\ce{Ag+ + e- -> Ag}$",
              "correct": true,
              "feedback": "Silver ions are reduced onto it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-plating-2",
          "question": "Charge passed in 1930 s:",
          "options": [
            {
              "text": "1930 C",
              "feedback": "Multiply by the current, 0.50 A."
            },
            {
              "text": "3860 C",
              "feedback": "Multiply, don't divide by 0.5."
            },
            {
              "text": "96 500 C",
              "feedback": "That's one faraday."
            },
            {
              "text": "965 C",
              "correct": true,
              "feedback": "Q = It = 0.50 × 1930."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-plating-3",
          "question": "Mass of silver deposited in that time:",
          "options": [
            {
              "text": "0.54 g",
              "feedback": "Ag⁺ needs only one electron."
            },
            {
              "text": "10.8 g",
              "feedback": "0.010 mol, not 0.10 mol."
            },
            {
              "text": "108 g",
              "feedback": "That would need 1 F."
            },
            {
              "text": "1.08 g",
              "correct": true,
              "feedback": "965/96 500 = 0.010 mol × 108."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-plating-4",
          "question": "The concentration of Ag⁺ in the bath during plating",
          "options": [
            {
              "text": "falls steadily",
              "feedback": "The silver anode dissolves to replace it."
            },
            {
              "text": "becomes zero",
              "feedback": "The anode keeps supplying Ag⁺."
            },
            {
              "text": "rises steadily",
              "feedback": "Deposition balances dissolution."
            },
            {
              "text": "stays about the same",
              "correct": true,
              "feedback": "The anode replaces what the cathode removes."
            }
          ]
        }
      ]
    },
    {
      "id": "faradays-laws.p-faraday-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State Faraday's first and second laws of electrolysis. What is one faraday? Calculate the mass of copper deposited when a current of 3.0 A is passed through copper sulphate solution for 32 minutes 10 seconds. (Cu = 63.5 g mol⁻¹)",
      "modelAnswer": "First law: the amount of chemical reaction at an electrode is proportional to the quantity of electricity passed through the electrolyte.\nSecond law: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights.\nOne faraday is the charge on one mole of electrons, about 96 500 C mol⁻¹.\nQ = It = 3.0 × 1930 s = 5790 C, which is 5790 ÷ 96 500 = 0.060 mol of electrons.\nCu²⁺ + 2e⁻ → Cu, so 0.030 mol of copper is deposited, a mass of 0.030 × 63.5 = 1.905 g."
    },
    {
      "id": "faradays-laws.p-dichromate-f",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The number of faradays needed to reduce 1 mol of $\\ce{Cr2O7^2-}$ to $\\ce{Cr^3+}$ is",
      "options": [
        {
          "text": "12",
          "feedback": "Each Cr changes by 3, not 6."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "Two Cr atoms each go from +6 to +3."
        },
        {
          "text": "2",
          "feedback": "Count the change in oxidation state: 2 × 3."
        },
        {
          "text": "3",
          "feedback": "There are two chromium atoms."
        }
      ]
    },
    {
      "id": "faradays-laws.p-zn-time",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How long will a current of 2.0 A take to deposit 1.30 g of zinc from ZnSO₄ solution? (Zn = 65 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "modelAnswer": "Moles of Zn = 1.30 ÷ 65 = 0.020 mol, needing 0.040 mol of electrons = 0.040 × 96 500 = 3860 C.\nTime = Q/I = 3860 ÷ 2.0 = 1930 s, about 32 minutes."
    },
    {
      "id": "faradays-laws.p-series-cells",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Three cells containing AgNO₃, CuSO₄ and ZnSO₄ solutions are connected in series. A current deposits 1.08 g of silver. What masses of copper and zinc are deposited? (Ag = 108, Cu = 63.5, Zn = 65.4)",
      "modelAnswer": "Moles of Ag = 1.08 ÷ 108 = 0.010 mol, so 0.010 mol of electrons passed through every cell.\nCu²⁺ + 2e⁻ → Cu: 0.0050 mol of copper, mass 0.0050 × 63.5 = 0.318 g.\nZn²⁺ + 2e⁻ → Zn: 0.0050 mol of zinc, mass 0.0050 × 65.4 = 0.327 g."
    },
    {
      "id": "faradays-laws.p-al-industry",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Aluminium is made by electrolysing alumina dissolved in molten cryolite. (a) Write the cathode reaction. (b) State Faraday's first law. (c) A cell runs at 100 A for 24 hours; find the mass of aluminium produced (Al = 27, F = 96 500 C mol⁻¹). (d) How many faradays are needed per mole of Al?",
      "modelAnswer": "(a) At the cathode aluminium ions are reduced: Al³⁺ + 3e⁻ → Al.\n(b) The amount of chemical reaction at an electrode is proportional to the quantity of electricity passed.\n(c) Q = It = 100 × 24 × 3600 = 8.64 × 10⁶ C, which is 8.64 × 10⁶ ÷ 96 500 = 89.5 mol of electrons.\nSo moles of Al = 89.5 ÷ 3 = 29.8 mol, a mass of 29.8 × 27 ≈ 806 g.\n(d) 3 F are needed per mole of aluminium, because each Al³⁺ needs three electrons."
    },
    {
      "id": "faradays-laws.p-o2-2f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When 2 F of charge pass through acidified water, the amount of oxygen released at the anode is",
      "options": [
        {
          "text": "2 mol",
          "feedback": "Each O₂ needs four electrons."
        },
        {
          "text": "0.5 mol",
          "correct": true,
          "feedback": "2H₂O → O₂ + 4H⁺ + 4e⁻: 4 F per mole of O₂."
        },
        {
          "text": "1 mol",
          "feedback": "That would need 4 F."
        },
        {
          "text": "0.25 mol",
          "feedback": "2 F ÷ 4 = 0.5 mol."
        }
      ]
    },
    {
      "id": "faradays-laws.p-water-gases",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A current of 0.50 A is passed through acidified water for 1.0 hour. How many moles of hydrogen and of oxygen are produced? (F = 96 500 C mol⁻¹)",
      "modelAnswer": "Q = 0.50 × 3600 = 1800 C, which is 1800 ÷ 96 500 = 0.0187 mol of electrons.\nHydrogen needs 2 e⁻ per molecule: 0.00933 mol H₂; oxygen needs 4 e⁻ per molecule: 0.00466 mol O₂."
    },
    {
      "id": "faradays-laws.p-dichromate-charge",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How much charge is needed to reduce 0.10 mol of $\\ce{Cr2O7^2-}$ to $\\ce{Cr^3+}$ in acid solution? How long would this take with a current of 5.0 A? (F = 96 500 C mol⁻¹)",
      "modelAnswer": "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, so each mole needs 6 F.\nFor 0.10 mol, charge = 0.60 × 96 500 = 57 900 C.\nTime = Q/I = 57 900 ÷ 5.0 = 11 580 s, about 3.2 hours."
    },
    {
      "id": "faradays-laws.p-case-aluminium",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A modern aluminium plant runs each cell at 1.0 × 10⁵ A. Alumina is dissolved in molten cryolite; aluminium forms at the carbon cathode, and oxygen at the carbon anodes reacts with them to form CO₂. (Al = 27 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "parts": [
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-aluminium-1",
          "question": "Charge passed by one cell in one hour:",
          "options": [
            {
              "text": "1.0 × 10⁵ C",
              "feedback": "Multiply by 3600 s."
            },
            {
              "text": "6.0 × 10⁶ C",
              "feedback": "One hour is 3600 s, not 60."
            },
            {
              "text": "3.6 × 10⁸ C",
              "correct": true,
              "feedback": "1.0 × 10⁵ × 3600."
            },
            {
              "text": "3.6 × 10⁵ C",
              "feedback": "The current is 10⁵ A."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-aluminium-2",
          "question": "Mass of aluminium made per hour is about",
          "options": [
            {
              "text": "101 kg",
              "feedback": "Divide by 3 for Al³⁺."
            },
            {
              "text": "11 kg",
              "feedback": "Multiply by 27 g mol⁻¹ after dividing by 3."
            },
            {
              "text": "3.4 kg",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "34 kg",
              "correct": true,
              "feedback": "3.6 × 10⁸/96 500 = 3731 mol e⁻; ÷ 3 × 27 g."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-aluminium-3",
          "question": "The carbon anodes must be replaced because",
          "options": [
            {
              "text": "aluminium deposits on them",
              "feedback": "Al forms at the cathode."
            },
            {
              "text": "they melt",
              "feedback": "Carbon doesn't melt here."
            },
            {
              "text": "cryolite dissolves them",
              "feedback": "Oxygen attacks them."
            },
            {
              "text": "they are burnt away by the oxygen produced",
              "correct": true,
              "feedback": "C + O₂ → CO₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faradays-laws.p-case-aluminium-4",
          "question": "Cryolite is used because it",
          "options": [
            {
              "text": "acts as the cathode",
              "feedback": "Carbon lining is the cathode."
            },
            {
              "text": "absorbs the oxygen",
              "feedback": "The anodes react with oxygen."
            },
            {
              "text": "is the source of aluminium",
              "feedback": "Alumina is the source."
            },
            {
              "text": "lowers the melting point and improves conductivity",
              "correct": true,
              "feedback": "Alumina alone melts above 2000 °C."
            }
          ]
        }
      ]
    },
    {
      "id": "faradays-laws.p-electrolysis-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Distinguish between a galvanic cell and an electrolytic cell. State Faraday's second law. When a current is passed through acidified water for some time, 0.020 mol of H₂ is produced; how much charge was passed, and how many moles of O₂ are formed?",
      "modelAnswer": "A galvanic cell converts the chemical energy of a spontaneous reaction into electrical energy, and its anode is negative.\nAn electrolytic cell uses electrical energy to drive a non-spontaneous reaction, and its anode is positive.\nSecond law: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights.\n2H⁺ + 2e⁻ → H₂, so 0.020 mol H₂ needs 0.040 mol of electrons = 0.040 × 96 500 = 3860 C.\n2H₂O → O₂ + 4H⁺ + 4e⁻, so the same 0.040 mol of electrons gives 0.010 mol of O₂."
    },
  ],
  // practice-bank:end
};
