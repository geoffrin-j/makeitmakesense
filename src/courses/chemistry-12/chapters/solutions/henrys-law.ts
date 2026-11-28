import type { Topic } from "../../schema";
import { ar } from "../shared";

export const henrysLaw: Topic = {
  id: "henrys-law",
  title: "Solubility of a gas: Henry's law",
  summary: "Open a cold bottle of soda and it fizzes; open a warm one and it gushes. Gas solubility rises with pressure and falls with temperature.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A soda bottle is sealed with carbon dioxide above the drink at high pressure. You twist the cap and it hisses, and bubbles stream up."],
      question: {
        kind: "mcq",
        id: "henrys-law.soda",
        question: "Why do bubbles form the moment you open it?",
        options: [
          {
            text: "The pressure of CO₂ above the drink falls, so less CO₂ can stay dissolved",
            correct: true,
            feedback: "Yes. The solubility of a gas depends on its pressure above the liquid. Lower pressure, lower solubility.",
          },
          { text: "Opening the bottle warms the drink", feedback: "The temperature hardly changes in that instant. It's the pressure that drops." },
          { text: "Air gets in and pushes the CO₂ out", feedback: "It's the loss of CO₂ pressure above the liquid, not air entering, that matters." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Picture a gas above a liquid in a closed container. Gas molecules dissolve; dissolved ones escape. When the rates match, you have equilibrium.",
        "Now squeeze the gas into a smaller volume. More molecules hit the surface each second, so more dissolve until a new equilibrium is reached. **Higher pressure, more gas dissolved.**",
        "William Henry found the relation is a simple proportion: the amount of gas dissolved is proportional to its partial pressure above the solution.",
      ],
    },
    {
      type: "name-it",
      term: "Henry's law",
      statement:
        "At a constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid. In its most common form, the partial pressure of the gas in the vapour phase is proportional to its mole fraction in the solution: $p = K_H\\,x$, where $K_H$ is **Henry's law constant**, which depends on the gas and the temperature.",
    },
    {
      type: "predict",
      messages: ["At 293 K, $K_H$ is 34.86 kbar for O₂ and 76.48 kbar for N₂ in water."],
      question: {
        kind: "mcq",
        id: "henrys-law.kh",
        question: "At the same partial pressure, which gas is more soluble?",
        options: [
          { text: "Oxygen, because its $K_H$ is smaller", correct: true, feedback: "Yes. $x = p/K_H$, so a smaller $K_H$ means a larger mole fraction dissolved." },
          { text: "Nitrogen, because its $K_H$ is larger", feedback: "It's the other way round: a larger $K_H$ needs more pressure for the same $x$, so lower solubility." },
          { text: "Equal: $K_H$ doesn't affect solubility", feedback: "$K_H$ is exactly what compares them: $x = p/K_H$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "$K_H$ also **rises with temperature**, so gases are less soluble in warm water. Dissolving a gas is exothermic, so heating pushes the equilibrium back towards free gas. That's why fish crowd into cooler, deeper water in summer: warm water holds less oxygen.",
        "Henry's law in daily life: **soft drinks** are bottled under high CO₂ pressure. **Scuba divers** breathe air at high pressure, so more nitrogen dissolves in their blood; surface too fast and it bubbles out, causing the painful, dangerous **bends**. Their tanks use air diluted with helium (about 11.7% He, 56.2% N₂ and 32.1% O₂) to reduce this.",
        "At **high altitude** the partial pressure of oxygen is low, so less dissolves in the blood. Climbers become weak and unable to think clearly: **anoxia**.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Henry's law constant measures solubility, so a gas with a larger $K_H$ is more soluble.\""],
      question: {
        kind: "mcq",
        id: "henrys-law.trap",
        question: "What's wrong?",
        options: [
          {
            text: "$K_H$ is inversely related to solubility: the larger $K_H$, the less the gas dissolves",
            correct: true,
            feedback: "Yes. From $p = K_H x$, a big $K_H$ means you need a high pressure to dissolve even a little gas.",
          },
          { text: "Nothing: larger $K_H$ means more soluble", feedback: "Rearrange: $x = p/K_H$. Larger $K_H$, smaller $x$." },
          { text: "$K_H$ is the same for every gas", feedback: "It's different for each gas and each temperature." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Air at 1 bar contains about 21% oxygen. At 293 K, $K_H$ for O₂ in water is 34.86 kbar. Find the mole fraction of O₂ dissolved in water, and estimate the mass of O₂ in 1 L of water (1 L of water ≈ 55.5 mol).",
      steps: [
        "Partial pressure of O₂: $p = 0.21 \\times 1$ bar $= 0.21$ bar.",
        "Henry's law: $x = \\dfrac{p}{K_H} = \\dfrac{0.21}{34\\,860}$ $= 6.0 \\times 10^{-6}$.",
        "In 55.5 mol of water, moles of O₂ ≈ $6.0 \\times 10^{-6} \\times 55.5$ $= 3.3 \\times 10^{-4}$ mol (the O₂ is so dilute that $x \\approx n_{O_2}/n_{\\text{water}}$).",
        "Mass $= 3.3 \\times 10^{-4} \\times 32$ $= 0.011$ g, about 11 mg per litre.",
      ],
      answer: "$x_{O_2} \\approx 6.0 \\times 10^{-6}$, roughly 11 mg of O₂ per litre: enough for fish, but only just.",
    },
    {
      type: "explain-it",
      id: "henrys-law.explain",
      prompt: "State Henry's law. Explain why scuba divers breathe air diluted with helium, and why climbers at high altitude suffer from anoxia.",
      modelAnswer:
        "Henry's law: at constant temperature, the partial pressure of a gas above a solution is proportional to its mole fraction in the solution, p = K_H x, so solubility rises with pressure. Underwater, divers breathe air at high pressure, so more nitrogen dissolves in their blood; on rising, the pressure falls and the nitrogen forms bubbles in the blood, causing the bends. Diluting the air with helium, which is much less soluble, reduces this. At high altitude the partial pressure of oxygen is low, so less oxygen dissolves in the blood, causing anoxia: weakness and an inability to think clearly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "henrys-law.exam-temp",
          question: "Why do gases become less soluble in water as the temperature rises?",
          modelAnswer: "Dissolving a gas is exothermic, so by Le Chatelier's principle raising the temperature shifts the equilibrium towards undissolved gas (K_H increases).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "henrys-law.exam-ar-kh",
          question:
            "**Assertion (A):** Aquatic animals are more comfortable in cold water than in warm water.\n**Reason (R):** Henry's law constant of oxygen increases with temperature.",
          options: ar(0, [
            "Correct. Higher $K_H$ in warm water means less dissolved oxygen.",
            "R is exactly the reason cold water holds more oxygen.",
            "R is true: $K_H$ rises with temperature.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "henrys-law.exam-calc",
          question: "$K_H$ for CO₂ in water at 298 K is 1.67 × 10⁸ Pa. Find the mole fraction of CO₂ in water under a CO₂ pressure of 2.5 × 10⁵ Pa.",
          modelAnswer: "By Henry's law, x = p/K_H.\nx = (2.5 × 10⁵) ÷ (1.67 × 10⁸) = 1.5 × 10⁻³.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "henrys-law.exam-double",
          question: "At constant temperature, the partial pressure of a gas above water is tripled. The mass of gas dissolved in a fixed amount of water",
          options: [
            { text: "triples", correct: true, feedback: "Yes. Solubility is directly proportional to partial pressure." },
            { text: "falls to a third", feedback: "Higher pressure dissolves more, not less." },
            { text: "increases nine times", feedback: "The proportion is linear, not squared." },
            { text: "doesn't change", feedback: "Gas solubility depends strongly on pressure." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Henry's law", meaning: "At constant temperature, the partial pressure of a gas over a solution is proportional to its mole fraction in the solution: the solubility of a gas is proportional to its partial pressure." },
      ],
      formulas: [{ tex: "p = K_H\\,x", note: "K_H depends on the gas and the temperature.", units: "K_H in the units of pressure (bar, kbar, Pa)" }],
      points: [
        "Larger K_H, lower solubility. K_H rises with temperature, so gases are less soluble when warm.",
        "Soda bottles: sealed under high CO₂ pressure.",
        "Scuba divers: high-pressure air dissolves more N₂ in blood; bends on surfacing; tanks use He-diluted air (11.7% He, 56.2% N₂, 32.1% O₂).",
        "High altitude: low O₂ partial pressure, low blood O₂: anoxia.",
      ],
      mistakes: ["Don't say larger K_H means more soluble: it's the opposite.", "Use the partial pressure of the gas, not the total pressure."],
      examTips: ["Rearrange first: x = p/K_H, with p and K_H in the same units."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "henrys-law.p-kh-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "As the temperature of water rises, the Henry's law constant $K_H$ of oxygen in it",
      "options": [
        {
          "text": "becomes zero",
          "feedback": "Some oxygen still dissolves in warm water."
        },
        {
          "text": "stays the same",
          "feedback": "K_H depends on temperature."
        },
        {
          "text": "increases, so oxygen becomes less soluble",
          "correct": true,
          "feedback": "Gases dissolve less in warm water."
        },
        {
          "text": "decreases, so oxygen becomes more soluble",
          "feedback": "It's the other way: K_H rises and solubility falls."
        }
      ]
    },
    {
      "id": "henrys-law.p-ar-soda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Soft drink bottles are sealed with carbon dioxide under high pressure.\n**Reason (R):** The solubility of a gas in a liquid decreases as the pressure increases.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: solubility increases with pressure."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: higher pressure dissolves more CO₂, which is why bottles are pressurised."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "henrys-law.p-state-henry",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Henry's law and give one of its applications.",
      "modelAnswer": "At constant temperature, the partial pressure of a gas above a solution is proportional to its mole fraction in the solution: p = K_H x.\nSoft drinks are bottled under high CO₂ pressure so that more carbon dioxide dissolves."
    },
    {
      "id": "henrys-law.p-case-diver",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Scuba divers breathe compressed air from tanks. Deep underwater the pressure is high, so more nitrogen dissolves in a diver's blood. If the diver rises too quickly, the pressure falls and nitrogen comes out of solution as bubbles in the blood, causing a painful condition called the bends. Diving tanks are therefore often filled with air diluted with helium.",
      "parts": [
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-diver-1",
          "question": "Which law explains why more nitrogen dissolves in the blood at depth?",
          "options": [
            {
              "text": "Le Chatelier's principle only",
              "feedback": "Henry's law describes the pressure dependence directly."
            },
            {
              "text": "Henry's law",
              "correct": true,
              "feedback": "Solubility of a gas is proportional to its partial pressure."
            },
            {
              "text": "Boyle's law",
              "feedback": "Boyle's law relates the pressure and volume of a gas, not its solubility."
            },
            {
              "text": "Raoult's law",
              "feedback": "Raoult's law is about vapour pressures of components of a solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-diver-2",
          "question": "Helium is used to dilute the air because helium is",
          "options": [
            {
              "text": "more soluble in blood than nitrogen",
              "feedback": "Then it would make the bends worse."
            },
            {
              "text": "needed for breathing",
              "feedback": "Oxygen is needed; helium only dilutes."
            },
            {
              "text": "much less soluble in blood than nitrogen",
              "correct": true,
              "feedback": "Its K_H is very large, so little dissolves."
            },
            {
              "text": "heavier than nitrogen",
              "feedback": "Helium is lighter, and mass isn't the point."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-diver-3",
          "question": "As the diver rises, the solubility of nitrogen in the blood",
          "options": [
            {
              "text": "becomes zero at once",
              "feedback": "It falls in proportion to the pressure."
            },
            {
              "text": "decreases, because its partial pressure falls",
              "correct": true,
              "feedback": "Less pressure, less dissolved gas."
            },
            {
              "text": "stays the same",
              "feedback": "It falls with pressure, which is what causes bubbles."
            },
            {
              "text": "increases, because the water is warmer near the surface",
              "feedback": "Warmer water would lower solubility anyway; the key change is pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-diver-4",
          "question": "A gas with a larger Henry's law constant at the same temperature is",
          "options": [
            {
              "text": "not affected by pressure",
              "feedback": "All gases follow Henry's law at low pressure."
            },
            {
              "text": "less soluble",
              "correct": true,
              "feedback": "x = p/K_H."
            },
            {
              "text": "more soluble",
              "feedback": "A large K_H means a smaller mole fraction dissolved."
            },
            {
              "text": "equally soluble",
              "feedback": "K_H compares solubilities."
            }
          ]
        }
      ]
    },
    {
      "id": "henrys-law.p-kh-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At 293 K, $K_H$ values (kbar) in water are He 145, N₂ 76.5, H₂ 69.2 and O₂ 34.9. Which gas is the least soluble?",
      "options": [
        {
          "text": "Nitrogen",
          "feedback": "Helium's K_H is larger still."
        },
        {
          "text": "Oxygen",
          "feedback": "Smallest K_H: oxygen is the most soluble here."
        },
        {
          "text": "Hydrogen",
          "feedback": "Helium has the largest K_H."
        },
        {
          "text": "Helium",
          "correct": true,
          "feedback": "Largest K_H, smallest mole fraction dissolved."
        }
      ]
    },
    {
      "id": "henrys-law.p-kh-n2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Air contains 78% nitrogen. Using $K_H$ = 76.48 kbar for N₂ in water at 293 K, find the mole fraction of nitrogen dissolved in water exposed to air at 1 bar.",
      "modelAnswer": "Partial pressure of N₂ = 0.78 × 1 bar = 0.78 bar.\nx = p/K_H = 0.78 ÷ 76 480 = 1.02 × 10⁻⁵."
    },
    {
      "id": "henrys-law.p-henry-apps",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Henry's law and write its mathematical form. How do the value of $K_H$ and temperature affect the solubility of a gas? Give two applications of Henry's law in daily life.",
      "modelAnswer": "Henry's law: at constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid.\nIn mathematical form, p = K_H x, where x is the mole fraction of the gas in the solution.\nThe larger K_H, the less soluble the gas at a given pressure, since x = p/K_H.\nK_H increases with temperature, so gases are less soluble in warm liquids.\nSoft drinks are bottled under high CO₂ pressure, and scuba divers use helium-diluted air to avoid the bends."
    },
    {
      "id": "henrys-law.p-ar-anoxia",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** People living at high altitudes can suffer from anoxia.\n**Reason (R):** At high altitude the partial pressure of oxygen is low, so less oxygen dissolves in the blood.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Henry's law: lower partial pressure, lower solubility."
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
      "id": "henrys-law.p-co2-mass",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "$K_H$ for CO₂ in water at 298 K is 1.67 × 10⁸ Pa. Estimate the mass of CO₂ dissolved in 1.0 L of soda water bottled under a CO₂ pressure of 3.0 × 10⁵ Pa. (Take 1.0 L of water as 55.6 mol.)",
      "modelAnswer": "x(CO₂) = p/K_H = 3.0 × 10⁵ ÷ 1.67 × 10⁸ = 1.80 × 10⁻³, and since x is small, n(CO₂) ≈ x × n(water) = 1.80 × 10⁻³ × 55.6 = 0.100 mol.\nMass of CO₂ = 0.100 × 44 ≈ 4.4 g."
    },
    {
      "id": "henrys-law.p-case-kh-table",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Henry's law constants (kbar) for some gases in water at 293 K: He 145, H₂ 69.2, N₂ 76.5, O₂ 34.9. At 303 K the value for O₂ is 46.8 kbar. A lake is in contact with air (21% O₂, 78% N₂ by volume) at 1 bar.",
      "parts": [
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-kh-table-1",
          "question": "Which gas has the greatest solubility at 293 K at the same partial pressure?",
          "options": [
            {
              "text": "N₂",
              "feedback": "O₂'s K_H is about half of N₂'s."
            },
            {
              "text": "He",
              "feedback": "Largest K_H: least soluble."
            },
            {
              "text": "O₂",
              "correct": true,
              "feedback": "Smallest K_H."
            },
            {
              "text": "H₂",
              "feedback": "O₂'s K_H is smaller."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-kh-table-2",
          "question": "The rise in $K_H$ for O₂ from 293 K to 303 K shows that",
          "options": [
            {
              "text": "oxygen is more soluble in warmer water",
              "feedback": "It's the opposite."
            },
            {
              "text": "dissolving oxygen is endothermic",
              "feedback": "Lower solubility at higher temperature means it's exothermic."
            },
            {
              "text": "oxygen is less soluble in warmer water",
              "correct": true,
              "feedback": "Larger K_H, smaller x."
            },
            {
              "text": "Henry's law fails above 293 K",
              "feedback": "K_H just changes with temperature."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-kh-table-3",
          "question": "At 293 K, the ratio of mole fractions dissolved, $x(O_2) : x(N_2)$, is about",
          "options": [
            {
              "text": "1.0",
              "feedback": "They differ in both partial pressure and K_H."
            },
            {
              "text": "0.59",
              "correct": true,
              "feedback": "(0.21/34.9) ÷ (0.78/76.5) = 0.00602 ÷ 0.0102."
            },
            {
              "text": "0.27",
              "feedback": "That's just 0.21 ÷ 0.78; the K_H values matter too."
            },
            {
              "text": "2.2",
              "feedback": "That's 76.5 ÷ 34.9, ignoring the partial pressures."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "henrys-law.p-case-kh-table-4",
          "question": "Dissolved air from water is richer in oxygen than air itself because",
          "options": [
            {
              "text": "nitrogen reacts with water",
              "feedback": "Nitrogen is unreactive here."
            },
            {
              "text": "oxygen is more soluble than nitrogen",
              "correct": true,
              "feedback": "Its smaller K_H makes up for some of its lower partial pressure."
            },
            {
              "text": "oxygen has a higher partial pressure in air",
              "feedback": "Nitrogen's partial pressure is higher."
            },
            {
              "text": "water releases oxygen",
              "feedback": "The oxygen comes from the air."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
