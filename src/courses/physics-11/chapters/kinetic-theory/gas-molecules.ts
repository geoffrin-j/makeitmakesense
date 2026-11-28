import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gasMolecules: Topic = {
  id: "gas-molecules",
  title: "Gases as molecules: Avogadro, Boltzmann and Dalton",
  summary: "A litre of hydrogen and a litre of oxygen at the same temperature and pressure hold exactly the same number of molecules.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two identical balloons at the same temperature and pressure: one filled with hydrogen, one with oxygen. Oxygen molecules are 16 times heavier."],
      question: {
        kind: "mcq",
        id: "gas-molecules.balloons",
        question: "Which balloon holds more molecules?",
        options: [
          {
            text: "Neither: they hold the same number",
            correct: true,
            feedback: "Yes. Equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. That's Avogadro's hypothesis.",
          },
          { text: "The hydrogen balloon: its molecules are smaller", feedback: "Molecular size hardly matters in a gas: molecules are far apart. The numbers are equal." },
          { text: "The oxygen balloon: it's heavier", feedback: "It's heavier because each molecule is heavier, not because there are more of them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a gas, molecules are far apart (about 10 times their own size, around 2 Å) and barely interact except when they collide.",
        "For a gas of $N$ molecules, experiments give $PV/T$ proportional to $N$, with the same constant for every gas. That constant, per molecule, is **Boltzmann's constant** $k_B$.",
      ],
    },
    {
      type: "name-it",
      term: "Ideal gas law, molecule by molecule",
      statement:
        "$n = N/V$ is the number density and $k_B = 1.38 \\times 10^{-23}$ J K⁻¹. Per mole, $R = N_A k_B$ with $N_A = 6.02 \\times 10^{23}$ mol⁻¹. Equal $P$ and $T$ means equal $n$ for every gas: Avogadro's hypothesis.",
      formula: "PV = N k_B T \\quad\\Longleftrightarrow\\quad P = n k_B T",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gas-molecules.density",
        question: "Roughly how many gas molecules are in each cubic metre of air at 0 °C and 1 atm ($P = 1.01 \\times 10^5$ Pa)?",
        options: [
          { text: "About $2.7 \\times 10^{25}$", correct: true, feedback: "Yes. $n = P/(k_BT) = 1.01 \\times 10^5/(1.38 \\times 10^{-23} \\times 273)$. Same for any gas at STP." },
          { text: "About $6.0 \\times 10^{23}$", feedback: "That's one mole, which fills 22.4 L at STP, not a whole cubic metre." },
          { text: "About $2.7 \\times 10^{19}$", feedback: "That's per cm³. A cubic metre is $10^6$ cm³." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A 10 L flask holds 1 mol of oxygen and 2 mol of nitrogen, mixed, at 300 K."],
      question: {
        kind: "mcq",
        id: "gas-molecules.dalton",
        question: "What fraction of the total pressure does the oxygen provide?",
        options: [
          { text: "One third", correct: true, feedback: "Yes. Each gas pushes as if it were alone: partial pressure $\\propto$ moles. Total $P = P_1 + P_2$ (Dalton's law)." },
          { text: "About half, since O₂ molecules are heavier", feedback: "In an ideal gas, pressure depends on the number of molecules, not their mass, at a given temperature." },
          { text: "None: the nitrogen pushes the oxygen aside", feedback: "Ideal gases don't interact. Each contributes its own partial pressure." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How many gas molecules are in a 1.0 L flask at 27 °C and 2.0 atm? ($1$ atm $= 1.01 \\times 10^5$ Pa, $k_B = 1.38 \\times 10^{-23}$ J K⁻¹)",
      steps: [
        "Convert: $P = 2.02 \\times 10^5$ Pa, $V = 1.0 \\times 10^{-3}$ m³, $T = 300$ K.",
        "$N = \\frac{PV}{k_BT} = \\frac{2.02 \\times 10^5 \\times 1.0 \\times 10^{-3}}{1.38 \\times 10^{-23} \\times 300}$ $= \\frac{202}{4.14 \\times 10^{-21}}$.",
      ],
      answer: "About $4.9 \\times 10^{22}$ molecules, whatever the gas.",
    },
    {
      type: "explain-it",
      id: "gas-molecules.explain-ideal",
      prompt: "Why do real gases behave most like an ideal gas at low pressure and high temperature?",
      modelAnswer:
        "The ideal gas model ignores the size of molecules and the forces between them. At low pressure, molecules are far apart, so their own volume is a tiny fraction of the gas volume and they rarely come close enough to attract one another. At high temperature they move so fast that the brief attractions during encounters hardly affect them. Both make real gases approach the ideal model.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gas-molecules.exam-dalton",
          question: "State Dalton's law of partial pressures.",
          modelAnswer: "The total pressure of a mixture of non-reacting ideal gases is the sum of the partial pressures each would exert alone in the same volume at the same temperature.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gas-molecules.exam-ar-avogadro",
          question:
            "**Assertion (A):** Equal volumes of all gases at the same temperature and pressure contain the same number of molecules.\n**Reason (R):** $P = nk_BT$ with the same $k_B$ for every gas.",
          options: ar(0, [
            "Correct. Same $P$ and $T$ force the same $n$.",
            "R is why the numbers match, so it does explain A.",
            "R is true: $k_B$ is universal.",
            "A is true: Avogadro's hypothesis.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gas-molecules.exam-water-size",
          question: "Estimate the radius of a water molecule, taking liquid water's density as 1000 kg m⁻³ and molar mass 18 g mol⁻¹.",
          modelAnswer:
            "Mass of one molecule $= 0.018/(6 \\times 10^{23})$ $= 3 \\times 10^{-26}$ kg.\nVolume $\\approx 3 \\times 10^{-26}/1000$ $= 3 \\times 10^{-29}$ m³ $= \\frac{4}{3}\\pi r^3$.\n$r \\approx 2 \\times 10^{-10}$ m, about 2 Å.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gas-molecules.exam-rho",
          question: "Using $P = \\rho RT/M_0$, the density of nitrogen ($M_0 = 0.028$ kg mol⁻¹) at 273 K and $1.01 \\times 10^5$ Pa is about:",
          options: [
            { text: "1.25 kg m⁻³", correct: true, feedback: "Yes. $\\rho = PM_0/RT = 1.01 \\times 10^5 \\times 0.028/(8.31 \\times 273)$." },
            { text: "28 kg m⁻³", feedback: "Molar mass must be in kg mol⁻¹: 0.028." },
            { text: "0.80 kg m⁻³", feedback: "That's $RT/(PM_0)$, upside down." },
            { text: "12.5 kg m⁻³", feedback: "Check the powers of ten: about 1.25 kg m⁻³." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ideal gas", meaning: "A gas whose molecules have negligible size and exert no forces on each other except during collisions; it obeys $PV = \\mu RT$ at all pressures and temperatures." },
        { term: "Avogadro's hypothesis", meaning: "Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules." },
        { term: "Dalton's law of partial pressures", meaning: "The total pressure of a mixture of non-reacting ideal gases is the sum of the pressures each gas would exert if it alone filled the container." },
      ],
      formulas: [
        { tex: "PV = Nk_BT,\\quad P = nk_BT", note: "$k_B = 1.38 \\times 10^{-23}$ J K⁻¹; $R = N_Ak_B$.", units: "$k_B$: J K⁻¹" },
        { tex: "P = P_1 + P_2 + \\cdots", note: "Dalton's law of partial pressures.", units: "Pa" },
        { tex: "P = \\frac{\\rho RT}{M_0}", note: "Density form.", units: "$M_0$ in kg mol⁻¹" },
      ],
      points: [
        "Avogadro: equal volumes at the same $P$ and $T$ hold equal numbers of molecules.",
        "22.4 L at STP holds $6.02 \\times 10^{23}$ molecules.",
        "Real gases behave ideally at low pressure and high temperature.",
        "Molecule size ~2 Å; gas molecules ~10 diameters apart.",
      ],
      mistakes: [
        "Don't think heavier molecules mean more molecules in the same volume.",
        "Don't use $M_0$ in g mol⁻¹ in SI formulas.",
      ],
      examTips: [
        "Number density $n = P/(k_BT)$.",
        "Partial pressure ∝ number of moles.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gas-molecules.p-avogadro",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The number of molecules in one mole of any gas is about",
      "options": [
        {
          "text": "$22.4 \\times 10^{3}$",
          "feedback": "22.4 L is the molar volume at STP, not a number of molecules."
        },
        {
          "text": "$8.31$",
          "feedback": "That is the gas constant $R$ in J mol⁻¹ K⁻¹."
        },
        {
          "text": "$6.02 \\times 10^{23}$",
          "correct": true,
          "feedback": "That is Avogadro's number."
        },
        {
          "text": "$1.38 \\times 10^{-23}$",
          "feedback": "That is the Boltzmann constant in J K⁻¹."
        }
      ]
    },
    {
      "id": "gas-molecules.p-ideal",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is an ideal gas? Under what conditions do real gases behave like an ideal gas?",
      "modelAnswer": "An ideal gas is one whose molecules have negligible size and exert no forces on each other except in collisions, so it obeys $PV = \\mu RT$ exactly.\nReal gases behave nearly ideally at low pressure and high temperature, when the molecules are far apart."
    },
    {
      "id": "gas-molecules.p-per-m3",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How many molecules are there in 1 m³ of an ideal gas at STP ($1.01 \\times 10^5$ Pa, 273 K)? Take $k_B = 1.38 \\times 10^{-23}$ J K⁻¹.",
      "modelAnswer": "From $P = nk_BT$, the number of molecules per unit volume is $n = P/(k_BT)$.\nSo $n = \\dfrac{1.01 \\times 10^5}{1.38 \\times 10^{-23} \\times 273} \\approx 2.7 \\times 10^{25}$ molecules in each cubic metre."
    },
    {
      "id": "gas-molecules.p-avogadro-dalton",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Avogadro's hypothesis and Dalton's law of partial pressures. Show how Dalton's law follows from $PV = \\mu RT$.",
      "modelAnswer": "Avogadro's hypothesis: equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules.\nDalton's law: the total pressure of a mixture of non-reacting ideal gases is the sum of their partial pressures.\nFor a mixture in volume $V$, $PV = (\\mu_1 + \\mu_2 + \\cdots)RT$, so $P = \\mu_1RT/V + \\mu_2RT/V + \\cdots = P_1 + P_2 + \\cdots$."
    },
    {
      "id": "gas-molecules.p-mixture",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 0.01 m³ vessel contains 0.1 mol of oxygen and 0.2 mol of nitrogen at 300 K. Find the partial pressure of each gas and the total pressure. ($R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "The partial pressure of each gas is the pressure it would exert alone: $P = \\mu RT/V$, so for oxygen $P_{O_2} = 0.1 \\times 8.31 \\times 300/0.01 \\approx 2.49 \\times 10^4$ Pa.\nNitrogen has twice as many moles, so $P_{N_2} \\approx 4.99 \\times 10^4$ Pa.\nBy Dalton's law, the total pressure is about $7.5 \\times 10^4$ Pa."
    },
    {
      "id": "gas-molecules.p-gas-eq-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Write the ideal gas equation in terms of moles and in terms of molecules. (b) Explain each symbol and how $R$, $N_A$ and $k_B$ are related. (c) How do real gases differ from an ideal gas?",
      "modelAnswer": "(a) For $\\mu$ moles of gas, $PV = \\mu RT$, and for $N$ molecules, $PV = Nk_BT$.\n(b) $P$ is the pressure, $V$ the volume and $T$ the absolute temperature; $R = 8.31$ J mol⁻¹ K⁻¹ is the gas constant.\n$N_A = 6.02 \\times 10^{23}$ mol⁻¹ is Avogadro's number, so $N = \\mu N_A$.\nThe Boltzmann constant is $k_B = R/N_A = 1.38 \\times 10^{-23}$ J K⁻¹, the gas constant for one molecule.\n(c) Real gas molecules have a finite size and attract each other, so real gases deviate from $PV = \\mu RT$ at high pressures and low temperatures."
    },
    {
      "id": "gas-molecules.p-cylinder",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 50 L cylinder holds nitrogen at $2.0 \\times 10^6$ Pa and 27 °C. After some gas is used, the pressure is $1.2 \\times 10^6$ Pa at the same temperature. Find (a) the moles of gas at the start, (b) the mass at the start, (c) the number of molecules at the start, (d) the mass of gas used. ($R = 8.31$ J mol⁻¹ K⁻¹, $M = 0.028$ kg mol⁻¹)",
      "modelAnswer": "(a) The number of moles is $\\mu = \\dfrac{PV}{RT} = \\dfrac{2.0 \\times 10^6 \\times 0.05}{8.31 \\times 300} \\approx 40.1$ mol.\n(b) The mass of nitrogen at the start is $40.1 \\times 0.028 \\approx 1.12$ kg.\n(c) The number of molecules is $40.1 \\times 6.02 \\times 10^{23} \\approx 2.4 \\times 10^{25}$.\n(d) At the end the cylinder holds $\\dfrac{1.2 \\times 10^6 \\times 0.05}{8.31 \\times 300} \\approx 24.1$ mol.\nSo $40.1 - 24.1 = 16.0$ mol was used, which is about $16.0 \\times 0.028 \\approx 0.45$ kg of nitrogen."
    },
    {
      "id": "gas-molecules.p-ar-ideal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Real gases behave most like an ideal gas at low pressure and high temperature.\n**Reason (R):** At low pressure, gas molecules attract each other more strongly.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. At low pressure the molecules are far apart, so attractions matter less."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. At low pressure the molecules are far apart, so attractions matter less."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "gas-molecules.p-case-gas-eq",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An ideal gas obeys $PV = \\mu RT = Nk_BT$, where $\\mu$ is the number of moles, $N$ the number of molecules, $R = 8.3$ J mol⁻¹ K⁻¹ and $k_B = R/N_A$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-gas-eq-1",
          "question": "In $PV = \\mu RT$, $T$ must be in",
          "options": [
            {
              "text": "any unit",
              "feedback": "It must be absolute."
            },
            {
              "text": "degrees Celsius",
              "feedback": "Use kelvin."
            },
            {
              "text": "degrees Fahrenheit",
              "feedback": "Use kelvin."
            },
            {
              "text": "kelvin",
              "correct": true,
              "feedback": "Absolute temperature."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-gas-eq-2",
          "question": "At constant temperature, halving the volume of a gas",
          "options": [
            {
              "text": "halves its pressure",
              "feedback": "PV is constant."
            },
            {
              "text": "doesn't change its pressure",
              "feedback": "Pressure rises."
            },
            {
              "text": "doubles its pressure",
              "correct": true,
              "feedback": "Boyle's law."
            },
            {
              "text": "quadruples its pressure",
              "feedback": "It doubles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-gas-eq-3",
          "question": "Equal volumes of two gases at the same temperature and pressure contain",
          "options": [
            {
              "text": "different numbers of molecules",
              "feedback": "They're equal."
            },
            {
              "text": "equal numbers of molecules",
              "correct": true,
              "feedback": "Avogadro's hypothesis."
            },
            {
              "text": "equal densities",
              "feedback": "Densities differ."
            },
            {
              "text": "equal masses",
              "feedback": "Masses differ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-gas-eq-4",
          "question": "In a mixture of gases, the total pressure is",
          "options": [
            {
              "text": "the average of the partial pressures",
              "feedback": "They add."
            },
            {
              "text": "the sum of the partial pressures",
              "correct": true,
              "feedback": "Dalton's law."
            },
            {
              "text": "independent of the gases present",
              "feedback": "It's their sum."
            },
            {
              "text": "the largest partial pressure",
              "feedback": "They add."
            }
          ]
        }
      ]
    },
    {
      "id": "gas-molecules.p-case-pv-p",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For a fixed mass of gas at constant temperature, $PV$ is plotted against $P$ for three gases A, B and C, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-pv-p-1",
          "question": "Which gas behaves as an ideal gas?",
          "options": [
            {
              "text": "B",
              "feedback": "Its PV changes with P."
            },
            {
              "text": "A",
              "correct": true,
              "feedback": "PV stays constant: Boyle's law."
            },
            {
              "text": "C",
              "feedback": "Its PV changes with P."
            },
            {
              "text": "none of them",
              "feedback": "A's horizontal line is ideal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-pv-p-2",
          "question": "For an ideal gas at constant temperature, $PV$ is",
          "options": [
            {
              "text": "zero",
              "feedback": "It equals μRT."
            },
            {
              "text": "constant",
              "correct": true,
              "feedback": "Boyle's law."
            },
            {
              "text": "proportional to $1/P$",
              "feedback": "V is, not PV."
            },
            {
              "text": "proportional to $P$",
              "feedback": "It doesn't change with P."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-pv-p-3",
          "question": "Real gases behave most like A at",
          "options": [
            {
              "text": "very high pressure",
              "feedback": "That's where deviations are largest."
            },
            {
              "text": "very low temperature",
              "feedback": "That increases deviations."
            },
            {
              "text": "any pressure",
              "feedback": "Only at low pressure."
            },
            {
              "text": "low pressure",
              "correct": true,
              "feedback": "Molecules are far apart."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-pv-p-4",
          "question": "Raising the temperature of gas A would move its line",
          "options": [
            {
              "text": "downwards",
              "feedback": "Higher T means larger PV."
            },
            {
              "text": "nowhere",
              "feedback": "PV depends on T."
            },
            {
              "text": "to a sloping line",
              "feedback": "It stays horizontal for an ideal gas."
            },
            {
              "text": "upwards",
              "correct": true,
              "feedback": "PV = μRT increases with T."
            }
          ]
        }
      ],
      "figure": {
        "alt": "PV against P for three gases: A is a horizontal straight line; B dips below A in the middle; C rises above A in the middle.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "P",
              "max": 10
            },
            "y": {
              "label": "PV",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0.5,
                    6
                  ],
                  [
                    9,
                    6
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.5,
                    5.6
                  ],
                  [
                    3,
                    4.4
                  ],
                  [
                    5,
                    4.1
                  ],
                  [
                    7,
                    4.4
                  ],
                  [
                    9,
                    5.2
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0.5,
                    7.4
                  ],
                  [
                    3,
                    8.3
                  ],
                  [
                    5,
                    8.6
                  ],
                  [
                    7,
                    8.3
                  ],
                  [
                    9,
                    7.6
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  9,
                  6
                ],
                "text": "A"
              },
              {
                "at": [
                  9,
                  5.2
                ],
                "text": "B"
              },
              {
                "at": [
                  9,
                  7.6
                ],
                "text": "C"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gas-molecules.p-case-vt",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Volume–temperature graphs are drawn for the same mass of an ideal gas at two different constant pressures, $P_1$ and $P_2$, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-vt-1",
          "question": "Each graph is a straight line through the origin because",
          "options": [
            {
              "text": "$V \\propto 1/T$",
              "feedback": "V rises with T."
            },
            {
              "text": "$PV$ = constant",
              "feedback": "That's at constant T."
            },
            {
              "text": "$V \\propto T$ at constant pressure",
              "correct": true,
              "feedback": "Charles' law."
            },
            {
              "text": "the gas is compressed",
              "feedback": "It's Charles' law."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-vt-2",
          "question": "The steeper line is for",
          "options": [
            {
              "text": "neither",
              "feedback": "Slope depends on P."
            },
            {
              "text": "both equally",
              "feedback": "The slopes differ."
            },
            {
              "text": "the lower pressure",
              "correct": true,
              "feedback": "Slope $V/T = \\mu R/P$."
            },
            {
              "text": "the higher pressure",
              "feedback": "Higher P gives a smaller slope."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-vt-3",
          "question": "So the relation between the pressures is",
          "options": [
            {
              "text": "$P_1 = P_2$",
              "feedback": "The slopes differ."
            },
            {
              "text": "it can't be told",
              "feedback": "The slopes tell you."
            },
            {
              "text": "$P_1 < P_2$",
              "feedback": "The less steep line has the higher pressure."
            },
            {
              "text": "$P_1 > P_2$",
              "correct": true,
              "feedback": "Line 1 is less steep."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gas-molecules.p-case-vt-4",
          "question": "Extending both lines backwards, they meet the T-axis at",
          "options": [
            {
              "text": "different temperatures",
              "feedback": "Both pass through 0 K."
            },
            {
              "text": "0 °C",
              "feedback": "That's 273 K."
            },
            {
              "text": "100 K",
              "feedback": "At 0 K."
            },
            {
              "text": "0 K (absolute zero)",
              "correct": true,
              "feedback": "Where V would be zero."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Volume against absolute temperature for the same gas at two pressures: both straight lines from the origin; the line labelled P₂ is steeper than the line labelled P₁.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "T (K)",
              "max": 500,
              "ticks": [
                100,
                200,
                300,
                400
              ]
            },
            "y": {
              "label": "V",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    450,
                    8.8
                  ]
                ]
              },
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    450,
                    3.6
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  450,
                  8.8
                ],
                "text": "P₂"
              },
              {
                "at": [
                  450,
                  3.6
                ],
                "text": "P₁"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
