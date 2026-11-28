import type { Topic } from "../../schema";
import { ar } from "../shared";

export const osmoticPressure: Topic = {
  id: "osmotic-pressure",
  title: "Osmosis and osmotic pressure",
  summary: "Raisins swell in water and cucumbers shrivel in salt. Solvent flows through a membrane towards the more concentrated side, and the pressure that stops it measures the solute.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Soak dry raisins in water overnight and they swell up. Sprinkle salt on sliced cucumber and it goes limp, sitting in a puddle of its own water."],
      question: {
        kind: "mcq",
        id: "osmotic-pressure.raisin",
        question: "What do the two have in common?",
        options: [
          {
            text: "Water moves through cell membranes from the less concentrated side to the more concentrated side",
            correct: true,
            feedback: "Yes. Into the sugary raisin; out of the cucumber into the salty layer outside. That flow is osmosis.",
          },
          { text: "Salt and sugar move through the membrane", feedback: "The membrane lets water through far more easily than the dissolved solute. It's the water that moves." },
          { text: "Water always moves into living cells", feedback: "The cucumber loses water. The direction depends on which side is more concentrated." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **semipermeable membrane** (SPM) lets solvent molecules through but not solute molecules. Animal bladders, cell walls and parchment are natural ones; cellophane is a synthetic one.",
        "Put pure solvent on one side and solution on the other. Solvent molecules pass both ways, but more pass from the solvent side, because there the surface of the membrane is all solvent. Net flow is **into the solution**. This is **osmosis**.",
        "The flow can be stopped by pressing on the solution. The extra pressure needed to stop it exactly is the **osmotic pressure**, π.",
      ],
    },
    {
      type: "name-it",
      term: "Osmosis and osmotic pressure",
      statement:
        "**Osmosis** is the net flow of solvent molecules through a semipermeable membrane from pure solvent (or a dilute solution) into a more concentrated solution. **Osmotic pressure** (π) is the excess pressure that must be applied to the solution to prevent osmosis. For dilute solutions it is a colligative property: $\\pi = CRT$, where $C$ is the molarity, $R$ the gas constant (0.083 L bar mol⁻¹ K⁻¹) and $T$ the temperature in kelvin.",
    },
    {
      type: "derivation",
      title: "Molar mass from osmotic pressure",
      steps: [
        "Molarity: $C = \\dfrac{n_2}{V}$, where $V$ is the volume of solution in litres, so $\\pi = \\dfrac{n_2}{V}RT$, or $\\pi V = n_2 RT$.",
        "With $n_2 = w_2/M_2$: $\\pi V = \\dfrac{w_2}{M_2}RT$.",
        "Rearrange for the molar mass.",
      ],
      result: "M_2 = \\dfrac{w_2\\,R\\,T}{\\pi\\,V}",
    },
    {
      type: "visual",
      visual: "osmosis",
      caption: "Change the concentration and the extra pressure on the solution. Below π water flows in; at π the flow stops; above π it reverses.",
    },
    {
      type: "predict",
      messages: ["You want the molar mass of a protein of molar mass around 60 000 g mol⁻¹. A gram of it in 100 mL of water lowers the freezing point by only about 0.0003 K."],
      question: {
        kind: "mcq",
        id: "osmotic-pressure.protein",
        question: "Why is osmotic pressure the better method here?",
        options: [
          {
            text: "π is large enough to measure, and it's measured at room temperature, so the protein isn't damaged",
            correct: true,
            feedback: "Yes. The same solution gives π of a few millibar, easy to measure, with no heating or freezing.",
          },
          { text: "Osmotic pressure doesn't depend on molar mass", feedback: "It does: that's how we find $M_2$." },
          { text: "Proteins can't be dissolved for freezing point measurement", feedback: "They dissolve fine; the effect is just too tiny to measure, and freezing or heating can denature them." },
        ],
      },
    },
    {
      type: "worked",
      problem: "2.0 g of a protein is dissolved in water to make 250 mL of solution. At 300 K its osmotic pressure is $3.0 \\times 10^{-3}$ bar. Find the molar mass of the protein. ($R$ = 0.083 L bar mol⁻¹ K⁻¹)",
      steps: [
        "$M_2 = \\dfrac{w_2 RT}{\\pi V}$ with $V$ = 0.250 L.",
        "$M_2 = \\dfrac{2.0 \\times 0.083 \\times 300}{3.0 \\times 10^{-3} \\times 0.250}$ $= \\dfrac{49.8}{7.5 \\times 10^{-4}}$.",
        "$M_2 \\approx 6.6 \\times 10^4$ g mol⁻¹.",
      ],
      answer: "About 66 000 g mol⁻¹, typical of a protein.",
    },
    {
      type: "chat",
      messages: [
        "Two solutions with the same osmotic pressure at a given temperature are **isotonic**: no osmosis between them. Blood cells contain fluid isotonic with 0.9% (mass/volume) sodium chloride, called **normal saline**, which is why drips use it.",
        "Put a cell in a **hypertonic** solution (more than 0.9% salt) and water flows out: it shrinks. In a **hypotonic** solution (less than 0.9%) water flows in: it swells, and may burst.",
        "Osmosis explains more: wilted flowers revive in fresh water; salted meat and pickles resist bacteria, which lose water and die; people who eat too much salt retain water in tissues, causing puffiness (oedema).",
      ],
    },
    {
      type: "trap",
      messages: ["Now push on the solution side with a pressure **greater** than π."],
      question: {
        kind: "mcq",
        id: "osmotic-pressure.reverse",
        question: "What happens?",
        options: [
          {
            text: "Pure solvent is forced out of the solution through the membrane: reverse osmosis",
            correct: true,
            feedback: "Yes. This is how sea water is desalinated, using cellulose acetate membranes that pass water but not ions.",
          },
          { text: "Nothing more: osmosis has already stopped at π", feedback: "At exactly π the flow stops. Beyond π, it reverses." },
          { text: "The solute is pushed through the membrane", feedback: "The membrane still blocks the solute. Only solvent goes through." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Reverse osmosis** needs a pressure larger than the osmotic pressure of the solution. The home \"RO\" water purifier and large desalination plants both use it. Sea water has a large osmotic pressure (about 25 bar), so the pumps must work hard and the membrane must be strong.",
      ],
    },
    {
      type: "explain-it",
      id: "osmotic-pressure.explain",
      prompt: "Define osmotic pressure. Why is it preferred over other colligative properties for finding the molar masses of macromolecules such as proteins?",
      modelAnswer:
        "Osmotic pressure is the excess pressure that must be applied to a solution to prevent the passage of solvent into it through a semipermeable membrane; for dilute solutions π = CRT. It is preferred for macromolecules because it is measured at room temperature, so biomolecules that are unstable at higher temperatures are not damaged. It uses molarity rather than molality, and even for very dilute solutions of high molar mass solutes its value is large enough to measure, while the changes in boiling and freezing points would be too small.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "osmotic-pressure.exam-isotonic",
          question: "What are isotonic solutions?",
          modelAnswer: "Solutions having the same osmotic pressure at a given temperature, so that no osmosis occurs between them.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "osmotic-pressure.exam-ar-cell",
          question:
            "**Assertion (A):** Red blood cells swell and may burst when placed in 0.5% sodium chloride solution.\n**Reason (R):** 0.5% NaCl solution is hypertonic with respect to the fluid inside blood cells.",
          options: ar(2, [
            "R is false: 0.5% is below 0.9%, so it is hypotonic.",
            "R is false.",
            "Correct. A is true, but the solution is hypotonic; water flows into the cells.",
            "A is true: water enters the cells.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "osmotic-pressure.exam-calc",
          question: "Find the osmotic pressure at 300 K of a solution of 3.42 g of sucrose (M = 342 g mol⁻¹) in 500 mL of solution. ($R$ = 0.083 L bar mol⁻¹ K⁻¹)",
          modelAnswer: "C = (3.42 ÷ 342) mol ÷ 0.500 L = 0.0200 mol L⁻¹.\nπ = CRT = 0.0200 × 0.083 × 300 = 0.50 bar.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "osmotic-pressure.exam-ro",
          question: "In a desalination plant, the pressure applied to sea water must be",
          options: [
            { text: "greater than the osmotic pressure of sea water", correct: true, feedback: "Yes. Only then does water flow out of the solution: reverse osmosis." },
            { text: "equal to the osmotic pressure of sea water", feedback: "That only stops osmosis; no fresh water is produced." },
            { text: "less than the osmotic pressure of sea water", feedback: "Then fresh water would flow into the sea water." },
            { text: "zero, since the membrane does the work", feedback: "Without a pressure above π, osmosis goes the wrong way." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Semipermeable membrane", meaning: "A membrane that allows solvent molecules but not solute molecules to pass through." },
        { term: "Osmosis", meaning: "Net flow of solvent through a semipermeable membrane from pure solvent (or a dilute solution) into a more concentrated solution." },
        { term: "Osmotic pressure", meaning: "The excess pressure that must be applied to a solution to prevent osmosis." },
        { term: "Isotonic solutions", meaning: "Solutions with the same osmotic pressure at a given temperature." },
        { term: "Reverse osmosis", meaning: "Flow of solvent out of a solution through a semipermeable membrane when a pressure greater than its osmotic pressure is applied." },
      ],
      formulas: [
        { tex: "\\pi = CRT = \\dfrac{n_2 RT}{V}", note: "C = molarity; R = 0.083 L bar mol⁻¹ K⁻¹.", units: "bar" },
        { tex: "M_2 = \\dfrac{w_2 RT}{\\pi V}", note: "V in litres." },
      ],
      points: [
        "Best for macromolecules: room temperature, uses molarity, large value even for dilute solutions.",
        "Normal saline (0.9% m/v NaCl) is isotonic with blood cells. Hypertonic: cells shrink. Hypotonic: cells swell.",
        "Reverse osmosis desalinates sea water (cellulose acetate membrane); sea water π ≈ 25 bar.",
      ],
      mistakes: ["Use molarity (L of solution) in π = CRT, not molality.", "Water flows towards the more concentrated solution in osmosis."],
      examTips: ["Keep R and the units matched: 0.083 L bar mol⁻¹ K⁻¹ gives π in bar."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "osmotic-pressure.p-ar-proteins",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Osmotic pressure is the preferred colligative property for finding the molar masses of proteins.\n**Reason (R):** Osmotic pressure is measured at room temperature and is large enough to measure even for very dilute solutions.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Proteins aren't heated, and the value is measurable."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R does explain A."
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
      "id": "osmotic-pressure.p-tonic-terms",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain the terms isotonic, hypertonic and hypotonic with reference to red blood cells.",
      "modelAnswer": "An isotonic solution, such as 0.9% (m/v) NaCl, has the same osmotic pressure as the fluid inside the cells, so the cells are unchanged.\nIn a hypertonic solution (more than 0.9% NaCl), water flows out of the cells and they shrink.\nIn a hypotonic solution (less than 0.9% NaCl), water flows into the cells and they swell and may burst."
    },
    {
      "id": "osmotic-pressure.p-case-saline",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Patients who need fluids are given a drip of normal saline, 0.9% (mass/volume) sodium chloride. Its osmotic pressure matches that of the fluid inside red blood cells. A nurse accidentally prepares a 2% solution instead, and another prepares 0.2%.",
      "parts": [
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-saline-1",
          "question": "Normal saline is described as",
          "options": [
            {
              "text": "hypertonic with blood cells",
              "feedback": "Hypertonic would be above 0.9%."
            },
            {
              "text": "hypotonic with blood cells",
              "feedback": "Hypotonic would be below 0.9%."
            },
            {
              "text": "a semipermeable membrane",
              "feedback": "It's a solution; the cell membrane is the semipermeable part."
            },
            {
              "text": "isotonic with blood cells",
              "correct": true,
              "feedback": "Same osmotic pressure: no net flow."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-saline-2",
          "question": "In the 2% solution, red blood cells would",
          "options": [
            {
              "text": "stay the same",
              "feedback": "Only an isotonic solution leaves them unchanged."
            },
            {
              "text": "dissolve",
              "feedback": "They lose water, but they don't dissolve."
            },
            {
              "text": "shrink, as water flows out",
              "correct": true,
              "feedback": "It's hypertonic."
            },
            {
              "text": "swell, as water flows in",
              "feedback": "That happens in a hypotonic solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-saline-3",
          "question": "In the 0.2% solution, red blood cells would",
          "options": [
            {
              "text": "stay the same",
              "feedback": "The concentrations differ, so osmosis occurs."
            },
            {
              "text": "swell and may burst",
              "correct": true,
              "feedback": "It's hypotonic: water flows in."
            },
            {
              "text": "lose salt only",
              "feedback": "It's mainly water that crosses the membrane."
            },
            {
              "text": "shrink",
              "feedback": "Water moves towards the more concentrated inside of the cell."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-saline-4",
          "question": "During osmosis, solvent flows through a semipermeable membrane",
          "options": [
            {
              "text": "in both directions equally",
              "feedback": "There's a net flow towards the concentrated side."
            },
            {
              "text": "from the dilute side to the concentrated side",
              "correct": true,
              "feedback": "Towards the higher solute concentration."
            },
            {
              "text": "from the concentrated side to the dilute side",
              "feedback": "That's reverse osmosis, which needs applied pressure."
            },
            {
              "text": "only when heated",
              "feedback": "Osmosis happens at any temperature."
            }
          ]
        }
      ]
    },
    {
      "id": "osmotic-pressure.p-osmosis-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define osmosis and osmotic pressure. Write the expression for the osmotic pressure of a dilute solution, and explain reverse osmosis and one of its uses.",
      "modelAnswer": "Osmosis is the net flow of solvent through a semipermeable membrane from pure solvent or a dilute solution into a more concentrated solution.\nOsmotic pressure is the excess pressure that must be applied to a solution to prevent osmosis.\nFor a dilute solution, π = CRT, where C is the molarity, R the gas constant and T the temperature in kelvin.\nIf a pressure greater than the osmotic pressure is applied to the solution, pure solvent is forced out through the membrane: this is reverse osmosis.\nReverse osmosis is used to desalinate sea water, using membranes such as cellulose acetate."
    },
    {
      "id": "osmotic-pressure.p-pi-glucose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The osmotic pressure of a 0.10 M glucose solution at 300 K is about ($R$ = 0.083 L bar mol⁻¹ K⁻¹)",
      "options": [
        {
          "text": "25 bar",
          "feedback": "That would be for a 1 M solution."
        },
        {
          "text": "0.25 bar",
          "feedback": "Check the arithmetic: 0.083 × 300 = 24.9, × 0.10 = 2.49."
        },
        {
          "text": "2.5 bar",
          "correct": true,
          "feedback": "0.10 × 0.083 × 300 = 2.49 bar."
        },
        {
          "text": "0.0083 bar",
          "feedback": "Multiply by T = 300 K as well."
        }
      ]
    },
    {
      "id": "osmotic-pressure.p-ar-ro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Reverse osmosis is used to obtain fresh water from sea water.\n**Reason (R):** A pressure greater than the osmotic pressure forces solvent out of a solution through a semipermeable membrane.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Water, but not salt, is pushed through the membrane."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is how reverse osmosis works."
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
      "id": "osmotic-pressure.p-why-op",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two reasons why osmotic pressure is preferred for finding the molar masses of polymers and proteins.",
      "modelAnswer": "Osmotic pressure is measured at room temperature, so heat-sensitive biomolecules are not damaged.\nEven for very dilute solutions of high molar mass solutes, its value is large enough to measure accurately, while ΔTb and ΔTf would be tiny."
    },
    {
      "id": "osmotic-pressure.p-isotonic-urea",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A solution of urea (M = 60) containing 3.0 g per litre is isotonic with a glucose solution (M = 180) containing, per litre,",
      "options": [
        {
          "text": "1.0 g",
          "feedback": "Glucose is heavier, so you need more grams for the same moles."
        },
        {
          "text": "9.0 g",
          "correct": true,
          "feedback": "Same molarity: 0.050 M × 180 g mol⁻¹."
        },
        {
          "text": "3.0 g",
          "feedback": "Isotonic means equal molarity, not equal mass."
        },
        {
          "text": "27 g",
          "feedback": "0.050 mol × 180 = 9.0 g."
        }
      ]
    },
    {
      "id": "osmotic-pressure.p-ar-mango",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Raw mango pieces placed in concentrated salt solution shrivel.\n**Reason (R):** Osmotic pressure is a colligative property.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the mango shrivels because the salt solution is hypertonic and water flows out."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R isn't the reason."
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
      "id": "osmotic-pressure.p-mm-polymer",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "1.0 g of a polymer is dissolved in water to make 500 mL of solution. At 27 °C its osmotic pressure is 4.15 × 10⁻⁴ bar. Find its molar mass. ($R$ = 0.083 L bar mol⁻¹ K⁻¹)",
      "modelAnswer": "M₂ = w₂RT/(πV) = (1.0 × 0.083 × 300) ÷ (4.15 × 10⁻⁴ × 0.500).\nM₂ = 24.9 ÷ 2.075 × 10⁻⁴ = 1.2 × 10⁵ g mol⁻¹."
    },
    {
      "id": "osmotic-pressure.p-glucose-urea-iso",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 5.0% (m/v) glucose solution (M = 180) is isotonic with a urea solution (M = 60). Find the concentration of the urea solution in % (m/v), and explain why the two have the same osmotic pressure.",
      "modelAnswer": "5.0 g of glucose per 100 mL is 50 g per litre, which is 50 ÷ 180 = 0.278 mol L⁻¹.\nIsotonic solutions of non-electrolytes have the same molarity, since π = CRT, so urea is also 0.278 M.\nThat is 0.278 × 60 = 16.7 g per litre, or 1.67% (m/v)."
    },
    {
      "id": "osmotic-pressure.p-case-desal",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Sea water contains about 0.5 mol of NaCl per litre. A desalination plant pumps it against a cellulose acetate membrane, which lets water through but not ions. Take $R$ = 0.083 L bar mol⁻¹ K⁻¹, $T$ = 300 K and $i$ = 2 for NaCl.",
      "parts": [
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-desal-1",
          "question": "The osmotic pressure of the sea water is about",
          "options": [
            {
              "text": "2.5 bar",
              "feedback": "Check: 0.083 × 300 = 24.9; × 0.5 × 2 = 24.9."
            },
            {
              "text": "0.5 bar",
              "feedback": "0.5 is the molarity, not the pressure."
            },
            {
              "text": "25 bar",
              "correct": true,
              "feedback": "π = iCRT = 2 × 0.5 × 0.083 × 300 = 24.9 bar."
            },
            {
              "text": "12.5 bar",
              "feedback": "That ignores the two ions per NaCl (i = 2)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-desal-2",
          "question": "To get fresh water, the pump must apply a pressure",
          "options": [
            {
              "text": "equal to 25 bar",
              "feedback": "That just stops osmosis."
            },
            {
              "text": "of any value, since the membrane filters salt",
              "feedback": "Without enough pressure, osmosis goes the wrong way."
            },
            {
              "text": "greater than 25 bar",
              "correct": true,
              "feedback": "Only above π does water flow out of the sea water."
            },
            {
              "text": "less than 25 bar",
              "feedback": "Fresh water would then flow into the sea water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-desal-3",
          "question": "As fresh water is removed, the pressure needed",
          "options": [
            {
              "text": "becomes zero",
              "feedback": "The brine left behind has a higher osmotic pressure."
            },
            {
              "text": "stays exactly the same",
              "feedback": "π depends on the concentration, which rises."
            },
            {
              "text": "decreases",
              "feedback": "The remaining solution becomes more concentrated."
            },
            {
              "text": "increases, because the remaining sea water gets more concentrated",
              "correct": true,
              "feedback": "Higher C, higher π."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "osmotic-pressure.p-case-desal-4",
          "question": "This process is called",
          "options": [
            {
              "text": "fractional distillation",
              "feedback": "No boiling is involved."
            },
            {
              "text": "osmosis",
              "feedback": "In osmosis the solvent flows into the solution."
            },
            {
              "text": "dialysis",
              "feedback": "Dialysis separates small solutes through a membrane; here only water passes."
            },
            {
              "text": "reverse osmosis",
              "correct": true,
              "feedback": "Solvent flows out of the solution."
            }
          ]
        }
      ]
    },
    {
      "id": "osmotic-pressure.p-op-macro",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the expression for osmotic pressure and derive from it an expression for the molar mass of a solute. 1.5 g of a protein dissolved in water to make 100 mL of solution gives an osmotic pressure of 5.0 mbar at 300 K; find its molar mass. Give one reason why osmotic pressure suits such measurements, and one precaution.",
      "modelAnswer": "For a dilute solution π = CRT = n₂RT/V, where V is the volume of the solution in litres.\nWith n₂ = w₂/M₂, πV = w₂RT/M₂, so M₂ = w₂RT/(πV).\nM₂ = (1.5 × 0.083 × 300) ÷ (5.0 × 10⁻³ × 0.100) = 37.35 ÷ 5.0 × 10⁻⁴ ≈ 7.5 × 10⁴ g mol⁻¹.\nOsmotic pressure is measured at room temperature, so the protein is not denatured, and its value is large enough to measure.\nThe membrane must be truly semipermeable and the solution dilute, so that π = CRT applies."
    },
  ],
  // practice-bank:end
};
