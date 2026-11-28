import type { Topic } from "../../schema";
import { ar } from "../shared";

export const concentration: Topic = {
  id: "concentration",
  title: "Expressing concentration",
  summary: "Mass %, ppm, mole fraction, molarity, molality: seven ways to say how much solute is in a solution, and when each one is the right choice.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A bottle of hand sanitiser says \"70% alcohol (v/v)\". A water report says \"fluoride 0.8 ppm\". A lab bottle says \"0.1 M HCl\"."],
      question: {
        kind: "mcq",
        id: "concentration.why-many",
        question: "Why do chemists use so many different ways of stating concentration?",
        options: [
          {
            text: "Each suits a different job: tiny traces, liquid mixtures, titrations, or measurements that change with temperature",
            correct: true,
            feedback: "Yes. They all say \"how much solute in how much solution\", but in units that suit the job.",
          },
          { text: "They're just different names for the same number", feedback: "They give different numbers for the same solution: 0.1 M is not 0.1 m or 0.1%." },
          { text: "Each country uses its own unit", feedback: "These are all used worldwide. The choice depends on what you measure and why." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Start with the **mass-based** ones. **Mass percentage** = mass of a component ÷ total mass of solution × 100. A \"10% glucose in water by mass\" solution has 10 g glucose in every 100 g of solution.",
        "**Volume percentage** = volume of a component ÷ total volume × 100, handy for liquid mixtures: 35% ethylene glycol (v/v) antifreeze. **Mass by volume percentage** = grams of solute per 100 mL of solution, common in medicine.",
        "For very small traces, use **parts per million**: number of parts of the component per 10⁶ parts of solution, by mass or by volume. Pollutants in air and water are given in ppm.",
      ],
    },
    {
      type: "predict",
      messages: ["A 2.5 kg sample of well water contains 1.5 mg of arsenic."],
      question: {
        kind: "mcq",
        id: "concentration.ppm",
        question: "What is the arsenic content in ppm (by mass)?",
        options: [
          { text: "0.6 ppm", correct: true, feedback: "Yes. (1.5 × 10⁻³ g ÷ 2500 g) × 10⁶ = 0.6 ppm." },
          { text: "1.5 ppm", feedback: "1.5 mg isn't per kilogram: divide by the 2500 g of sample, then multiply by 10⁶." },
          { text: "600 ppm", feedback: "Convert mg to g first: 1.5 mg = 1.5 × 10⁻³ g." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Now the **mole-based** ones, which chemistry needs because reactions and colligative properties count particles. **Mole fraction** of component $i$: $x_i = \\dfrac{n_i}{\\sum n}$. In a binary solution $x_1 + x_2 = 1$.",
        "**Molarity** (M) = moles of solute per litre of **solution**. **Molality** (m) = moles of solute per kilogram of **solvent**.",
        "Here's the catch: volume changes when you warm a liquid, mass doesn't. So molarity changes with temperature, while mass %, ppm (by mass), mole fraction and molality don't.",
      ],
    },
    {
      type: "name-it",
      term: "Concentration terms",
      statement:
        "**Mass %** = (mass of component ÷ total mass of solution) × 100. **ppm** = (parts of component ÷ total parts of solution) × 10⁶. **Mole fraction** $x_i = n_i / \\sum n$. **Molarity** $M = \\dfrac{\\text{moles of solute}}{\\text{volume of solution in L}}$ (mol L⁻¹). **Molality** $m = \\dfrac{\\text{moles of solute}}{\\text{mass of solvent in kg}}$ (mol kg⁻¹). Molarity depends on temperature; mass %, ppm, mole fraction and molality do not.",
    },
    {
      type: "trap",
      messages: ["A student makes \"1 molal\" NaOH by dissolving 40 g of NaOH (1 mol) in water and making the solution up to 1 litre."],
      question: {
        kind: "mcq",
        id: "concentration.molal-trap",
        question: "What has the student actually made?",
        options: [
          {
            text: "A 1 molar solution; a 1 molal one needs 1 mol in 1 kg of water",
            correct: true,
            feedback: "Yes. \"Made up to 1 L\" fixes the volume of solution: that's molarity. Molality uses the mass of solvent.",
          },
          { text: "A 1 molal solution, because 1 L of water weighs 1 kg", feedback: "The litre is of solution, which includes the NaOH. The water in it is not exactly 1 kg." },
          { text: "Both 1 M and 1 m, which are always equal", feedback: "They're only nearly equal for very dilute aqueous solutions." },
        ],
      },
    },
    {
      type: "worked",
      problem: "15 g of urea ($\\ce{NH2CONH2}$, M = 60 g mol⁻¹) is dissolved in 250 g of water. Find the mass percentage of urea, its molality, and its mole fraction.",
      steps: [
        "Mass of solution = 15 + 250 = 265 g, so mass % = $\\dfrac{15}{265} \\times 100$ $= 5.66\\%$.",
        "Moles of urea = 15 ÷ 60 = 0.250 mol. Molality = $\\dfrac{0.250 \\text{ mol}}{0.250 \\text{ kg}}$ $= 1.00$ mol kg⁻¹.",
        "Moles of water = 250 ÷ 18 = 13.89 mol. Mole fraction of urea = $\\dfrac{0.250}{0.250 + 13.89}$ $= 0.0177$.",
      ],
      answer: "5.66% urea by mass, 1.00 m, and $x_{\\text{urea}} = 0.0177$ (so $x_{\\text{water}} = 0.982$).",
    },
    {
      type: "predict",
      messages: ["You need a concentration for an experiment run at 25 °C and then at 60 °C, and you want the same number at both temperatures."],
      question: {
        kind: "mcq",
        id: "concentration.temp",
        question: "Which unit should you use?",
        options: [
          { text: "Molality", correct: true, feedback: "Yes. It depends only on masses, which don't change on heating." },
          { text: "Molarity", feedback: "The solution expands on warming, so moles per litre falls." },
          { text: "Mass by volume percentage", feedback: "That has a volume in it too, so it changes with temperature." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "concentration.explain",
      prompt: "Distinguish between molarity and molality. Which of the two depends on temperature, and why?",
      modelAnswer:
        "Molarity is the number of moles of solute dissolved in one litre of solution (mol L⁻¹). Molality is the number of moles of solute per kilogram of solvent (mol kg⁻¹). Molarity depends on temperature because the volume of a solution changes as it expands or contracts with temperature, so the moles per litre change. Molality depends only on masses, which don't change with temperature, so it is independent of temperature.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "concentration.exam-sum",
          question: "In a binary solution the mole fraction of the solute is 0.12. What is the mole fraction of the solvent?",
          modelAnswer: "x(solvent) = 1 − 0.12 = 0.88, since the mole fractions of all components add to 1.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "concentration.exam-ar-molality",
          question:
            "**Assertion (A):** Molality of a solution does not change with temperature.\n**Reason (R):** Molality is expressed in moles of solute per litre of solution.",
          options: ar(2, [
            "R is false: that describes molarity.",
            "R is false.",
            "Correct. A is true, but R is false: molality uses kilograms of solvent, which is why it doesn't change.",
            "A is true: masses don't change with temperature.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "concentration.exam-molarity",
          question: "Calculate the molarity of a solution made by dissolving 4.0 g of NaOH (M = 40 g mol⁻¹) in water to make 250 mL of solution.",
          modelAnswer: "Moles of NaOH = 4.0 ÷ 40 = 0.10 mol.\nMolarity = 0.10 mol ÷ 0.250 L = 0.40 M.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "concentration.exam-x",
          question: "The mole fraction of glucose in an aqueous solution is 0.018. Its molality is closest to",
          options: [
            { text: "1.0 mol kg⁻¹", correct: true, feedback: "Yes. In 1 mol of mixture, 0.018 mol glucose and 0.982 mol water (17.7 g): 0.018 ÷ 0.0177 kg ≈ 1.0 m." },
            { text: "0.018 mol kg⁻¹", feedback: "Mole fraction and molality aren't the same number. Convert the water's moles to kilograms." },
            { text: "18 mol kg⁻¹", feedback: "That would need far more glucose than water." },
            { text: "0.10 mol kg⁻¹", feedback: "Work it through: 0.982 mol of water is 17.7 g, not 180 g." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass percentage", meaning: "Mass of a component ÷ total mass of the solution × 100." },
        { term: "Parts per million (ppm)", meaning: "Parts of a component per 10⁶ parts of the solution (by mass or volume); used for traces." },
        { term: "Mole fraction", meaning: "Moles of a component ÷ total moles of all components." },
        { term: "Molarity", meaning: "Moles of solute in one litre of solution (mol L⁻¹)." },
        { term: "Molality", meaning: "Moles of solute per kilogram of solvent (mol kg⁻¹)." },
      ],
      formulas: [
        { tex: "x_1 + x_2 = 1", note: "Binary solution." },
        { tex: "M = \\dfrac{n_2}{V_{\\text{solution}}\\,(\\text{L})}", note: "Molarity.", units: "mol L⁻¹" },
        { tex: "m = \\dfrac{n_2}{w_1\\,(\\text{kg})}", note: "Molality.", units: "mol kg⁻¹" },
      ],
      points: [
        "Volume % (v/v) suits liquid mixtures; mass by volume % is used in medicine and pharmacy.",
        "Temperature-independent: mass %, ppm (by mass), mole fraction, molality. Temperature-dependent: molarity, volume %, mass by volume %.",
      ],
      mistakes: ["Molarity divides by litres of solution, not of solvent.", "Molality divides by kilograms of solvent, not of solution.", "Convert mg to g before working out ppm."],
      examTips: ["Write the moles of each component first; every mole-based unit follows from them."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "concentration.p-molality-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Molality of a solution is the number of moles of solute present in",
      "options": [
        {
          "text": "1 L of solution",
          "feedback": "That's molarity."
        },
        {
          "text": "1 kg of solution",
          "feedback": "Molality divides by the solvent, not the whole solution."
        },
        {
          "text": "1 kg of solvent",
          "correct": true,
          "feedback": "Molality uses the mass of the solvent."
        },
        {
          "text": "1 L of solvent",
          "feedback": "Molality uses a mass, not a volume, which is why it doesn't change with temperature."
        }
      ]
    },
    {
      "id": "concentration.p-molarity-molality",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define molarity and molality. Which of them changes with temperature?",
      "modelAnswer": "Molarity is the number of moles of solute in one litre of solution; molality is the number of moles of solute per kilogram of solvent.\nMolarity changes with temperature, because the volume of the solution changes, while molality depends only on masses."
    },
    {
      "id": "concentration.p-case-fluoride",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A town's water report states: fluoride 1.0 ppm, nitrate 4.5 ppm (both by mass). Fluoride at about 1 ppm protects teeth from decay, but at 1.5 ppm it starts to mottle them. The water board also uses a 0.10 M solution of silver nitrate to test for chloride.",
      "parts": [
        {
          "kind": "mcq",
          "id": "concentration.p-case-fluoride-1",
          "question": "1.0 ppm of fluoride means",
          "options": [
            {
              "text": "1.0 g of fluoride in 10⁶ g of water",
              "correct": true,
              "feedback": "Parts per million by mass."
            },
            {
              "text": "1.0% fluoride",
              "feedback": "1% is 10 000 ppm."
            },
            {
              "text": "1.0 mol of fluoride in 10⁶ mol of water",
              "feedback": "These ppm are by mass, not by moles."
            },
            {
              "text": "1.0 g of fluoride in 1 L of water",
              "feedback": "That would be 1000 ppm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-fluoride-2",
          "question": "The mass of nitrate in 2.0 kg of this water is",
          "options": [
            {
              "text": "4.5 mg",
              "feedback": "That's for 1 kg."
            },
            {
              "text": "2.25 mg",
              "feedback": "Multiply 4.5 mg per kg by 2 kg, not divide."
            },
            {
              "text": "9.0 mg",
              "correct": true,
              "feedback": "4.5 g per 10⁶ g × 2000 g = 9.0 × 10⁻³ g."
            },
            {
              "text": "9.0 g",
              "feedback": "ppm is per million: divide by 10⁶."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-fluoride-3",
          "question": "ppm is used for these concentrations because",
          "options": [
            {
              "text": "ppm changes with temperature",
              "feedback": "By mass, ppm doesn't change with temperature; that isn't the reason anyway."
            },
            {
              "text": "water has no molar mass",
              "feedback": "Water has a molar mass of 18 g mol⁻¹."
            },
            {
              "text": "fluoride is a gas",
              "feedback": "Fluoride ions are dissolved in water."
            },
            {
              "text": "the amounts are very small",
              "correct": true,
              "feedback": "ppm suits traces."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-fluoride-4",
          "question": "Moles of AgNO₃ in 250 mL of the 0.10 M solution:",
          "options": [
            {
              "text": "0.40 mol",
              "feedback": "Multiply, don't divide: 0.10 × 0.250."
            },
            {
              "text": "0.25 mol",
              "feedback": "Convert 250 mL to 0.250 L."
            },
            {
              "text": "25 mol",
              "feedback": "Molarity × volume in litres."
            },
            {
              "text": "0.025 mol",
              "correct": true,
              "feedback": "0.10 mol L⁻¹ × 0.250 L."
            }
          ]
        }
      ]
    },
    {
      "id": "concentration.p-five-units",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define (a) mass percentage, (b) parts per million, (c) mole fraction, (d) molarity and (e) molality.",
      "modelAnswer": "(a) Mass percentage is the mass of a component divided by the total mass of the solution, multiplied by 100.\n(b) Parts per million is the number of parts of a component per million parts of the solution, by mass or by volume.\n(c) Mole fraction of a component is its number of moles divided by the total number of moles of all components.\n(d) Molarity is the number of moles of solute dissolved in one litre of solution (mol L⁻¹).\n(e) Molality is the number of moles of solute per kilogram of solvent (mol kg⁻¹)."
    },
    {
      "id": "concentration.p-x-from-m",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The mole fraction of the solute in a 1.00 molal aqueous solution is about",
      "options": [
        {
          "text": "0.0555",
          "feedback": "55.5 is the moles of water; take 1/(1 + 55.5)."
        },
        {
          "text": "0.0180",
          "feedback": "Include the solute in the total: 1/(1 + 55.5)."
        },
        {
          "text": "0.0177",
          "correct": true,
          "feedback": "1 mol solute with 1000/18 = 55.5 mol water: 1/56.5."
        },
        {
          "text": "1.00",
          "feedback": "Molality and mole fraction aren't equal."
        }
      ]
    },
    {
      "id": "concentration.p-ar-molarity-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The molarity of a solution does not change with temperature.\n**Reason (R):** The volume of a solution changes with temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: molarity changes because the volume does."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false and R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, R is true, and R is exactly why molarity changes."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "concentration.p-methanol-x",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A solution is 25% methanol ($\\ce{CH3OH}$) by mass in water. Find the mole fraction of methanol and the molality of the solution.",
      "modelAnswer": "In 100 g of solution there are 25 g of methanol (25 ÷ 32 = 0.781 mol) and 75 g of water (75 ÷ 18 = 4.17 mol).\nMole fraction of methanol = 0.781 ÷ (0.781 + 4.17) = 0.158.\nMolality = 0.781 mol ÷ 0.075 kg = 10.4 mol kg⁻¹."
    },
    {
      "id": "concentration.p-case-sanitiser",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A hand sanitiser is 70% ethanol by volume (v/v). A pharmacist also makes a 5% (mass/volume) glucose drip and a 0.50 M NaCl stock solution. The density of ethanol is 0.79 g mL⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "concentration.p-case-sanitiser-1",
          "question": "In 200 mL of the sanitiser, the volume of ethanol is",
          "options": [
            {
              "text": "110.6 mL",
              "feedback": "That multiplies by density; volume % needs no density."
            },
            {
              "text": "70 mL",
              "feedback": "70 mL is for 100 mL of sanitiser."
            },
            {
              "text": "140 mL",
              "correct": true,
              "feedback": "70% of 200 mL."
            },
            {
              "text": "60 mL",
              "feedback": "That's the rest, not the ethanol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-sanitiser-2",
          "question": "The mass of that ethanol is about",
          "options": [
            {
              "text": "70 g",
              "feedback": "First find the volume: 140 mL."
            },
            {
              "text": "111 g",
              "correct": true,
              "feedback": "140 mL × 0.79 g mL⁻¹."
            },
            {
              "text": "140 g",
              "feedback": "Ethanol is less dense than water: multiply by 0.79."
            },
            {
              "text": "177 g",
              "feedback": "Multiply by the density, don't divide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-sanitiser-3",
          "question": "The 5% (m/v) glucose drip contains",
          "options": [
            {
              "text": "5 mol of glucose per litre",
              "feedback": "That's molarity."
            },
            {
              "text": "5 g of glucose in 100 g of solution",
              "feedback": "That's mass percentage."
            },
            {
              "text": "5 mL of glucose per 100 mL",
              "feedback": "Glucose is a solid: mass by volume."
            },
            {
              "text": "5 g of glucose in every 100 mL of solution",
              "correct": true,
              "feedback": "Mass by volume percentage."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-sanitiser-4",
          "question": "The mass of NaCl needed for 500 mL of the 0.50 M stock is about (M = 58.5 g mol⁻¹)",
          "options": [
            {
              "text": "58.5 g",
              "feedback": "That's 1 mol."
            },
            {
              "text": "29.3 g",
              "feedback": "That's for 1 L."
            },
            {
              "text": "14.6 g",
              "correct": true,
              "feedback": "0.25 mol × 58.5."
            },
            {
              "text": "0.25 g",
              "feedback": "0.25 is the moles; multiply by 58.5."
            }
          ]
        }
      ]
    },
    {
      "id": "concentration.p-h2so4",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Concentrated sulphuric acid is 98% $\\ce{H2SO4}$ by mass with a density of 1.84 g mL⁻¹. Its molarity is about",
      "options": [
        {
          "text": "1.84 M",
          "feedback": "1840 g × 0.98 ÷ 98 = 18.4 mol per litre."
        },
        {
          "text": "18.4 M",
          "correct": true,
          "feedback": "1 L weighs 1840 g; 98% is 1803 g = 18.4 mol."
        },
        {
          "text": "10 M",
          "feedback": "Use the density: 1 L is 1840 g, not 1000 g."
        },
        {
          "text": "500 M",
          "feedback": "That would be molality-like confusion; per litre it's 18.4 mol."
        }
      ]
    },
  ],
  // practice-bank:end
};
