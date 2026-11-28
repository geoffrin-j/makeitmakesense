import type { Topic } from "../../schema";

export const density: Topic = {
  id: "density",
  title: "Density, floating and sinking",
  summary: "A steel ship weighing thousands of tonnes floats; a small steel nail sinks. Density is the key, once you include the air inside.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Which is heavier: a kilogram of feathers or a kilogram of iron?"],
      question: {
        kind: "mcq",
        id: "density.feathers",
        question: "And which takes up more space?",
        options: [
          { text: "Same mass; the feathers take up far more space", correct: true, feedback: "Yes. Both are 1 kg, but the iron packs that mass into a tiny volume. Iron is far denser." },
          { text: "The iron is heavier", feedback: "Both are 1 kg. The difference is how much space that kilogram fills." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Density** tells you how much mass is packed into each unit of volume. Iron packs 7.9 g into every cubic centimetre; water 1.0 g; cork only about 0.24 g.",
        "So density = mass ÷ volume, written $\\rho = \\dfrac{m}{V}$ (ρ is the Greek letter rho).",
        "Units: kg/m³ or g/cm³. Water is 1.0 g/cm³ = 1000 kg/m³. To convert g/cm³ to kg/m³, multiply by 1000.",
      ],
    },
    {
      type: "name-it",
      term: "Density",
      statement: "Density is the mass per unit volume.",
      formula: "\\rho = \\frac{m}{V} \\qquad \\text{units: kg/m}^3 \\text{ or g/cm}^3",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "density.gold",
        question: "A gold-coloured block has a mass of 386 g and a volume of 20.0 cm³. Real gold has a density of 19.3 g/cm³. Is it gold?",
        options: [
          { text: "Its density matches gold, 19.3 g/cm³", correct: true, feedback: "Yes. ρ = 386 ÷ 20.0 = 19.3 g/cm³. Density is a way to identify a material." },
          { text: "No: its density is 0.052 g/cm³", feedback: "That's volume ÷ mass, upside down. Density = mass ÷ volume." },
          { text: "No: its density is 7720 g/cm³", feedback: "That multiplies mass by volume. Divide mass by volume." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Here's the floating rule: an object **floats** in a liquid if its density is **less than** the liquid's density, and **sinks** if its density is **greater**.",
        "Ice (0.92 g/cm³) floats on water (1.00 g/cm³). Steel (7.9 g/cm³) sinks. But a steel ship is mostly air inside: its **average** density (total mass ÷ total volume) is less than water's, so it floats.",
      ],
    },
    {
      type: "visual",
      visual: "density-float",
      caption: "Change the block's density and the liquid. Below the liquid's density it floats; above, it sinks.",
    },
    {
      type: "trap",
      messages: [
        "**Extended:** cooking oil (0.92 g/cm³), water (1.00 g/cm³) and syrup (1.33 g/cm³) are poured gently into a jar. They don't mix.",
      ],
      question: {
        kind: "mcq",
        id: "density.layers",
        question: "In what order do the layers settle, from the top?",
        options: [
          { text: "Oil, water, syrup", correct: true, feedback: "Yes. The least dense liquid floats on top; the densest sinks to the bottom." },
          { text: "Syrup, water, oil", feedback: "That's upside down. Denser liquids sink below less dense ones." },
          { text: "In the order they were poured", feedback: "Liquids that don't mix sort themselves by density, whatever the pouring order." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A wooden beam measures 2.0 m × 0.20 m × 0.10 m and has a mass of 28 kg. Find its density in kg/m³ and in g/cm³. Will it float in water (1000 kg/m³)?",
      steps: [
        "Volume of a block = length × width × height = 2.0 × 0.20 × 0.10 = 0.040 m³.",
        "$\\rho = \\dfrac{m}{V} = \\dfrac{28}{0.040}$ $= 700$ kg/m³.",
        "In g/cm³: 700 ÷ 1000 = 0.70 g/cm³. That's less than water's density, so it floats.",
      ],
      answer: "700 kg/m³ = 0.70 g/cm³. It floats, because it is less dense than water.",
    },
    {
      type: "explain-it",
      id: "density.teach",
      prompt: "Teach it: explain what density means, and use it to explain why a steel nail sinks but a steel ship floats.",
      modelAnswer:
        "Density is mass per unit volume, ρ = m/V. An object floats in a liquid if its density is less than the liquid's and sinks if its density is greater. A steel nail is solid steel, density about 7.9 g/cm³, which is greater than water's 1.0 g/cm³, so it sinks. A ship encloses a large volume of air, so its average density (total mass ÷ total volume) is less than that of water, so it floats.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "density.exam-float",
          question: "A liquid has a density of 1.2 g/cm³. Which object floats in it?",
          options: [
            { text: "A plastic ball of density 0.95 g/cm³", correct: true, feedback: "Yes. 0.95 is less than 1.2, so it floats." },
            { text: "An aluminium cube of density 2.7 g/cm³", feedback: "It's denser than the liquid, so it sinks." },
            { text: "A glass marble of density 2.5 g/cm³", feedback: "It's denser than the liquid, so it sinks." },
            { text: "A rubber stopper of density 1.5 g/cm³", feedback: "1.5 is greater than 1.2, so it sinks." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "density.exam-define",
          question: "Define density. [1]",
          modelAnswer: "Density is mass per unit volume.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "density.exam-tank",
          question:
            "A fish tank holds 0.060 m³ of sea water of density 1030 kg/m³. Calculate the mass of the water and its weight. ($g$ = 9.8 N/kg) [3]",
          modelAnswer: "m = ρV = 1030 × 0.060.\nm = 61.8 kg ≈ 62 kg.\nW = mg = 61.8 × 9.8 = 606 N ≈ 610 N.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Density", meaning: "Mass per unit volume." }],
      formulas: [
        { tex: "\\rho = \\frac{m}{V}", note: "Rearranged: m = ρV, V = m/ρ.", units: "kg/m³ or g/cm³" },
        { tex: "1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3", note: "Water: 1.0 g/cm³ = 1000 kg/m³." },
      ],
      points: [
        "Floats if less dense than the liquid; sinks if denser.",
        "Hollow objects (ships, balloons) float because their average density is low.",
        "Extended: liquids that don't mix form layers, densest at the bottom.",
        "Density can identify a material.",
      ],
      mistakes: [
        "Don't mix units: grams with cm³, kilograms with m³.",
        "Don't say heavy things sink: it's density, not mass, that decides.",
        "1 m³ = 1 000 000 cm³, not 100 cm³.",
      ],
      examTips: [
        "To decide floating, compare the two densities and say which is greater.",
        "For a floating question, quote both density values in your answer.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "density.p-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A metal block has a mass of 200 g and a volume of 50 cm³. What is its density?",
      "options": [
        {
          "text": "10 000 g/cm³",
          "feedback": "That multiplies mass by volume."
        },
        {
          "text": "0.25 g/cm³",
          "feedback": "That's volume ÷ mass."
        },
        {
          "text": "4.0 g/cm³",
          "correct": true,
          "feedback": "Yes. ρ = m ÷ V = 200 ÷ 50."
        },
        {
          "text": "250 g/cm³",
          "feedback": "Divide, don't add."
        }
      ]
    },
    {
      "id": "density.p-floats",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Water has a density of 1.0 g/cm³. Which object floats in water?",
      "options": [
        {
          "text": "A glass marble of density 2.5 g/cm³",
          "feedback": "It's denser than water, so it sinks."
        },
        {
          "text": "A block of wood of density 0.6 g/cm³",
          "correct": true,
          "feedback": "Yes. It's less dense than water."
        },
        {
          "text": "A steel bolt of density 7.8 g/cm³",
          "feedback": "It's denser than water, so it sinks."
        },
        {
          "text": "An aluminium nut of density 2.7 g/cm³",
          "feedback": "It's denser than water, so it sinks."
        }
      ]
    },
    {
      "id": "density.p-def-density",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define density.",
      "modelAnswer": "Density is mass per unit volume.",
      "form": "definition"
    },
    {
      "id": "density.p-short-ice",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Ice cubes float in a glass of water. Explain why, using the idea of density. (Ice: 0.92 g/cm³; water: 1.00 g/cm³)",
      "modelAnswer": "The density of ice (0.92 g/cm³) is less than the density of water (1.00 g/cm³).\nAn object floats in a liquid if it is less dense than the liquid, so the ice floats.",
      "form": "short"
    },
    {
      "id": "density.p-calc-concrete",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Concrete has a density of 2400 kg/m³. Calculate the mass of 0.50 m³ of concrete.",
      "modelAnswer": "m = ρV = 2400 × 0.50.\nSo the mass of the concrete is 1200 kg.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Mass",
            "value": 1200.0,
            "unit": "kg"
          }
        ],
        "method": [
          {
            "text": "Uses m = ρV: 2400 × 0.50",
            "eq": "density",
            "sub": "2400*0.5"
          }
        ]
      }
    },
    {
      "id": "density.p-st-pond",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A student drops four objects into a pond. Their densities are: cork 0.24 g/cm³, plastic toy 0.95 g/cm³, rubber eraser 1.3 g/cm³, copper coin 8.9 g/cm³. Water has a density of 1.0 g/cm³.",
      "parts": [
        {
          "kind": "written",
          "id": "density.p-st-pond-1",
          "question": "State which objects float.",
          "modelAnswer": "The cork and the plastic toy float.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "density.p-st-pond-2",
          "question": "Explain your answer.",
          "modelAnswer": "Objects float if their density is less than the density of water (1.0 g/cm³).\nThe cork (0.24) and the plastic toy (0.95) are less dense than water; the eraser and coin are denser and sink.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "density.p-st-pond-3",
          "question": "The coin has a volume of 0.40 cm³. Calculate its mass.",
          "modelAnswer": "m = ρV = 8.9 × 0.40.\nSo the mass of the coin is 3.6 g.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mass of the coin",
                "value": 3.56,
                "unit": "g"
              }
            ],
            "method": [
              {
                "text": "Uses m = ρV: 8.9 × 0.40",
                "eq": "density",
                "sub": "8.9*0.4"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "density.p-convert",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Aluminium has a density of 2.7 g/cm³. What is this in kg/m³?",
      "options": [
        {
          "text": "0.0027 kg/m³",
          "feedback": "That divides by 1000; multiply instead."
        },
        {
          "text": "27 kg/m³",
          "feedback": "1 g/cm³ is 1000 kg/m³, not 10."
        },
        {
          "text": "2700 kg/m³",
          "correct": true,
          "feedback": "Yes. 1 g/cm³ = 1000 kg/m³."
        },
        {
          "text": "2.7 kg/m³",
          "feedback": "The number changes when the units change."
        }
      ]
    },
    {
      "id": "density.p-oil-water",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A plastic block has a density of 0.90 g/cm³. Cooking oil is 0.80 g/cm³ and water is 1.0 g/cm³. What happens to the block?",
      "options": [
        {
          "text": "It floats in both",
          "feedback": "It is denser than the oil, so it sinks in oil."
        },
        {
          "text": "It sinks in both",
          "feedback": "It is less dense than water, so it floats in water."
        },
        {
          "text": "It floats in water but sinks in oil",
          "correct": true,
          "feedback": "Yes. 0.90 is less than 1.0 but more than 0.80."
        },
        {
          "text": "It floats in oil but sinks in water",
          "feedback": "That's the wrong way round."
        }
      ]
    },
    {
      "id": "density.p-def-meaning",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define density, and explain what is meant by the statement \"the density of aluminium is 2.7 g/cm³\".",
      "modelAnswer": "Density is the mass per unit volume of a substance.\nIt means that every 1 cm³ of aluminium has a mass of 2.7 g.",
      "form": "definition"
    },
    {
      "id": "density.p-short-balloon",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A balloon filled with helium rises, but one filled with carbon dioxide sinks to the floor. Explain this using density.",
      "modelAnswer": "The helium balloon's overall density is less than the density of the surrounding air, so it floats upwards in the air.\nCarbon dioxide is denser than air, so that balloon's overall density is greater than the air's and it sinks.",
      "form": "short"
    },
    {
      "id": "density.p-short-layers",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Cooking oil (0.92 g/cm³) is poured into a glass of water (1.00 g/cm³). The liquids do not mix. Predict and explain what you see.",
      "modelAnswer": "The oil forms a separate layer floating on top of the water.\nThis is because the oil is less dense than the water.",
      "form": "short",
      "extended": true
    },
    {
      "id": "density.p-desc-ship",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Steel has a density of about 7.8 g/cm³, yet steel ships float. Explain why, and explain why a ship that fills with water through a hole sinks.",
      "modelAnswer": "A solid piece of steel sinks because its density is greater than that of water.\nA ship is hollow and contains a large volume of air, so its average density (total mass ÷ total volume) is less than the density of water, and it floats.\nIf water floods in, it replaces the air, increasing the ship's total mass but not its volume.\nIts average density rises above that of water, so the ship sinks.",
      "form": "descriptive"
    },
    {
      "id": "density.p-st-column",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A density column is made by pouring honey (1.42 g/cm³), water (1.00 g/cm³) and lamp oil (0.80 g/cm³) into a tall jar. The liquids do not mix. A grape (1.10 g/cm³), a plastic bead (0.95 g/cm³) and a cork (0.24 g/cm³) are dropped in.",
      "parts": [
        {
          "kind": "written",
          "id": "density.p-st-column-1",
          "question": "State the order of the liquid layers from the top.",
          "modelAnswer": "Lamp oil on top, water in the middle, and honey at the bottom.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "density.p-st-column-2",
          "question": "Explain this order.",
          "modelAnswer": "A less dense liquid floats on a denser one when they don't mix.\nSo the least dense liquid (oil) is on top and the densest (honey) is at the bottom.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "density.p-st-column-3",
          "question": "State where the grape and the plastic bead come to rest, and explain why.",
          "modelAnswer": "The grape rests at the boundary between the water and the honey.\nIt is denser than water (1.10 > 1.00) but less dense than honey (1.10 < 1.42).\nThe bead rests at the oil–water boundary, because it is denser than oil (0.95 > 0.80) but less dense than water.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "density.p-st-column-4",
          "question": "Where does the cork end up?",
          "options": [
            {
              "text": "At the bottom",
              "feedback": "It is the least dense object."
            },
            {
              "text": "Floating on top of the oil",
              "correct": true,
              "feedback": "Yes. It is less dense than all three liquids."
            },
            {
              "text": "At the oil–water boundary",
              "feedback": "It is less dense than oil too."
            },
            {
              "text": "In the honey",
              "feedback": "It is far less dense than honey."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "density.p-st-concrete",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A concrete paving slab measures 0.60 m × 0.40 m × 0.050 m. Concrete has a density of 2400 kg/m³. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "density.p-st-concrete-1",
          "question": "Calculate the volume of the slab.",
          "modelAnswer": "Volume = 0.60 × 0.40 × 0.050.\nSo the volume of the slab is 0.012 m³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Volume",
                "value": 0.012,
                "unit": "m³"
              }
            ],
            "method": [
              {
                "text": "Length × width × height: 0.60 × 0.40 × 0.050",
                "sub": [
                  "0.6*0.4*0.05",
                  "0.6*0.05*0.4",
                  "0.4*0.6*0.05",
                  "0.4*0.05*0.6",
                  "0.05*0.6*0.4",
                  "0.05*0.4*0.6"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "density.p-st-concrete-2",
          "question": "Calculate the mass of the slab.",
          "modelAnswer": "m = ρV = 2400 × 0.012.\nSo the mass of the slab is 28.8 kg (about 29 kg).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mass",
                "value": 28.8,
                "unit": "kg",
                "ecf": "2400 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses m = ρV: 2400 × 0.012",
                "eq": "density",
                "sub": "2400*0.012"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "density.p-st-concrete-3",
          "question": "Calculate the weight of the slab.",
          "modelAnswer": "W = mg = 28.8 × 9.8.\nSo the weight of the slab is 282 N (about 280 N).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 282.24,
                "unit": "N",
                "ecf": "p2 * 9.8"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 28.8 × 9.8",
                "eq": "weight",
                "sub": "28.8*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "density.p-st-concrete-4",
          "question": "Explain whether the slab floats in water (1000 kg/m³).",
          "modelAnswer": "No: its density (2400 kg/m³) is greater than that of water, so it sinks.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "density.p-volume",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 2.0 kg block of brass has a density of 8000 kg/m³. What is its volume?",
      "options": [
        {
          "text": "4000 m³",
          "feedback": "That's ρ ÷ m."
        },
        {
          "text": "16 000 m³",
          "feedback": "That multiplies m by ρ."
        },
        {
          "text": "2.5 × 10⁻³ m³",
          "feedback": "Check the power of ten: 2.0 ÷ 8000 = 0.00025."
        },
        {
          "text": "2.5 × 10⁻⁴ m³",
          "correct": true,
          "feedback": "Yes. V = m ÷ ρ = 2.0 ÷ 8000."
        }
      ]
    },
    {
      "id": "density.p-mixture",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "100 cm³ of water (1.00 g/cm³) is mixed with 100 cm³ of alcohol (0.80 g/cm³). Assuming the volumes simply add, what is the density of the mixture?",
      "options": [
        {
          "text": "0.90 g/cm³",
          "correct": true,
          "feedback": "Yes. Mass = 100 + 80 = 180 g; volume = 200 cm³; 180 ÷ 200 = 0.90."
        },
        {
          "text": "1.00 g/cm³",
          "feedback": "The alcohol lowers the density below water's."
        },
        {
          "text": "1.80 g/cm³",
          "feedback": "That adds the densities."
        },
        {
          "text": "0.80 g/cm³",
          "feedback": "The water raises the density above alcohol's."
        }
      ]
    },
    {
      "id": "density.p-def-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define density, and explain why density can be used to identify a material while mass alone cannot.",
      "modelAnswer": "Density is the mass per unit volume of a material.\nThe mass of an object depends on how big it is, so a large piece and a small piece of the same material have different masses.\nThe density of a pure material is the same whatever the size of the sample, so it is a property of the material that can identify it.",
      "form": "definition"
    },
    {
      "id": "density.p-def-liquids",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define density, and use it to state the condition for one liquid to float on another when the liquids do not mix.",
      "modelAnswer": "Density is mass per unit volume.\nA liquid floats on another liquid if its density is less than the density of the other liquid.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "density.p-short-hot-air",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A hot-air balloon rises when the burner heats the air inside the envelope. Explain why, using the idea of density.",
      "modelAnswer": "Heating the air inside makes it expand, so some air leaves the envelope and the remaining air has a lower density.\nThe average density of the balloon (envelope, basket and hot air) becomes less than the density of the cooler air around it.\nAn object less dense than the fluid around it floats upwards, so the balloon rises.",
      "form": "short"
    },
    {
      "id": "density.p-calc-buoy",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A hollow steel navigation buoy has a total mass of 600 kg and a total volume of 0.80 m³. Calculate its average density and state whether it floats in sea water (1030 kg/m³).",
      "modelAnswer": "Average density = total mass ÷ total volume = 600 ÷ 0.80.\nSo the average density of the buoy is 750 kg/m³.\nThis is less than the density of sea water, 1030 kg/m³.\nSo the buoy floats, even though steel itself is much denser than sea water.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average density",
            "value": 750.0,
            "unit": "kg/m³"
          },
          {
            "label": "Does it float in sea water?",
            "choices": [
              "It floats",
              "It sinks"
            ],
            "correct": 0,
            "ecf": "a1 < 1030 ? 0 : 1"
          }
        ],
        "method": [
          {
            "text": "Uses density = mass ÷ volume",
            "eq": "density"
          },
          {
            "text": "Substitutes: 600 ÷ 0.80",
            "sub": "600/0.8"
          }
        ]
      }
    },
    {
      "id": "density.p-calc-room-air",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A classroom measures 5.0 m × 4.0 m × 2.5 m. Air has a density of 1.2 kg/m³. Calculate the mass and the weight of the air in the room. ($g$ = 9.8 N/kg)",
      "modelAnswer": "Volume of the room = 5.0 × 4.0 × 2.5 = 50 m³.\nMass of air = ρV = 1.2 × 50 = 60 kg.\nWeight of air = mg = 60 × 9.8.\nSo the air in the room weighs 588 N (about 590 N).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Mass of air",
            "value": 60.0,
            "unit": "kg"
          },
          {
            "label": "Weight of air",
            "value": 588.0,
            "unit": "N",
            "ecf": "a1 * 9.8"
          }
        ],
        "method": [
          {
            "text": "Volume of the room: 5.0 × 4.0 × 2.5 = 50 m³",
            "sub": [
              "5*4*2.5",
              "5*2.5*4",
              "4*5*2.5",
              "4*2.5*5",
              "2.5*5*4",
              "2.5*4*5"
            ],
            "value": 50.0
          },
          {
            "text": "Uses m = ρV: 1.2 × 50",
            "eq": "density",
            "sub": "1.2*50"
          }
        ]
      }
    },
    {
      "id": "density.p-desc-submarine",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A submarine can float on the surface or sink. It has ballast tanks that can be filled with sea water or emptied using compressed air. Explain how this allows it to sink and to rise, using density.",
      "modelAnswer": "The submarine floats when its average density is less than the density of sea water.\nFilling the ballast tanks with sea water increases its total mass without changing its volume.\nIts average density then becomes greater than that of sea water, so it sinks.\nBlowing the water out with compressed air reduces its mass and average density below that of sea water, so it rises.",
      "form": "descriptive"
    },
    {
      "id": "density.p-st-iceberg",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "An iceberg is floating in the sea. Ice has a density of 920 kg/m³ and sea water 1030 kg/m³. A ship's crew estimate the iceberg's total volume as 5000 m³. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "density.p-st-iceberg-1",
          "question": "Explain why the iceberg floats.",
          "modelAnswer": "The density of ice (920 kg/m³) is less than the density of sea water (1030 kg/m³).\nAn object less dense than the liquid it is in floats.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "density.p-st-iceberg-2",
          "question": "Calculate the mass of the iceberg.",
          "modelAnswer": "m = ρV = 920 × 5000.\nSo the mass of the iceberg is 4.6 × 10⁶ kg.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mass",
                "value": 4600000.0,
                "unit": "kg"
              }
            ],
            "method": [
              {
                "text": "Uses m = ρV: 920 × 5000",
                "eq": "density",
                "sub": "920*5000"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "density.p-st-iceberg-3",
          "question": "Calculate the weight of the iceberg.",
          "modelAnswer": "W = mg = 4.6 × 10⁶ × 9.8.\nSo the weight of the iceberg is 4.5 × 10⁷ N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 45080000.0,
                "unit": "N",
                "ecf": "p2 * 9.8"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg",
                "eq": "weight",
                "sub": [
                  "4.6e6*9.8",
                  "4600000*9.8"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "density.p-st-iceberg-4",
          "question": "The iceberg drifts into a fresh-water estuary (1000 kg/m³). State whether it still floats, with a reason.",
          "modelAnswer": "Yes: 920 kg/m³ is still less than 1000 kg/m³, so it still floats (slightly lower in the water).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "density.p-m-rho3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A stone has a mass of 600 g and a volume of 200 cm³. What is its density?",
      "options": [
        {
          "text": "400 g/cm³",
          "feedback": "Divide, don't subtract."
        },
        {
          "text": "120 000 g/cm³",
          "feedback": "That multiplies m and V."
        },
        {
          "text": "0.33 g/cm³",
          "feedback": "That's V ÷ m."
        },
        {
          "text": "3.0 g/cm³",
          "correct": true,
          "feedback": "Yes. 600 ÷ 200."
        }
      ]
    },
    {
      "id": "density.p-m-floats",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When does an object float in water?",
      "options": [
        {
          "text": "When its volume is large",
          "feedback": "Volume alone doesn't decide; density does."
        },
        {
          "text": "When its density is greater than the density of water",
          "feedback": "Then it sinks."
        },
        {
          "text": "When its density is less than the density of water",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "When its mass is small",
          "feedback": "A huge ship floats; a tiny pebble sinks. Density decides."
        }
      ]
    },
    {
      "id": "density.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a unit of density?",
      "options": [
        {
          "text": "kg/m³",
          "correct": true,
          "feedback": "Yes. Mass per unit volume."
        },
        {
          "text": "N/m²",
          "feedback": "That's a unit of pressure."
        },
        {
          "text": "kg m³",
          "feedback": "Density is mass divided by volume."
        },
        {
          "text": "m³/kg",
          "feedback": "That's upside down."
        }
      ]
    },
    {
      "id": "density.p-m-mass-al",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Aluminium has a density of 2700 kg/m³. What is the mass of 0.20 m³ of aluminium?",
      "options": [
        {
          "text": "13 500 kg",
          "feedback": "That's 2700 ÷ 0.20."
        },
        {
          "text": "540 kg",
          "correct": true,
          "feedback": "Yes. m = ρV = 2700 × 0.20."
        },
        {
          "text": "0.000074 kg",
          "feedback": "That's V ÷ ρ."
        },
        {
          "text": "2700 kg",
          "feedback": "That's the mass of 1 m³."
        }
      ]
    },
    {
      "id": "density.p-m-layers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Oil (0.90 g/cm³) and water (1.0 g/cm³) are poured into a jar and do not mix. What happens?",
      "options": [
        {
          "text": "The oil sinks to the bottom",
          "feedback": "Oil is less dense than water."
        },
        {
          "text": "They form a single mixed layer",
          "feedback": "They don't mix, so they separate."
        },
        {
          "text": "The oil floats on top of the water",
          "correct": true,
          "feedback": "Yes. The less dense liquid floats on the denser one."
        },
        {
          "text": "The water floats on top of the oil",
          "feedback": "Water is denser, so it sinks below the oil."
        }
      ],
      "extended": true
    },
    {
      "id": "density.p-m-volume-al",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An aluminium block (density 2700 kg/m³) has a mass of 1.35 kg. What is its volume?",
      "options": [
        {
          "text": "5.0 × 10⁻³ m³",
          "feedback": "Check the power of ten: 1.35 ÷ 2700 = 0.0005."
        },
        {
          "text": "2000 m³",
          "feedback": "That's ρ ÷ m."
        },
        {
          "text": "5.0 × 10⁻⁴ m³",
          "correct": true,
          "feedback": "Yes. V = m ÷ ρ = 1.35 ÷ 2700."
        },
        {
          "text": "3645 m³",
          "feedback": "That multiplies m and ρ."
        }
      ]
    },
    {
      "id": "density.p-m-cube",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A metal cube has sides of 2.0 cm and a mass of 64 g. What is its density?",
      "options": [
        {
          "text": "8.0 g/cm³",
          "correct": true,
          "feedback": "Yes. Volume = 2.0³ = 8.0 cm³; 64 ÷ 8.0 = 8.0 g/cm³."
        },
        {
          "text": "16 g/cm³",
          "feedback": "That uses the area of one face, 4.0 cm², instead of the volume."
        },
        {
          "text": "0.125 g/cm³",
          "feedback": "That's V ÷ m."
        },
        {
          "text": "32 g/cm³",
          "feedback": "That divides by 2.0 cm instead of the volume, 8.0 cm³."
        }
      ]
    },
    {
      "id": "density.p-m-egg",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An egg has a density of 1.05 g/cm³. Fresh water is 1.00 g/cm³ and salty water 1.10 g/cm³. What happens?",
      "options": [
        {
          "text": "It sinks in both",
          "feedback": "It's less dense than the salty water."
        },
        {
          "text": "It floats in fresh water and sinks in salty water",
          "feedback": "That's the wrong way round."
        },
        {
          "text": "It floats in both",
          "feedback": "It's denser than fresh water."
        },
        {
          "text": "It sinks in fresh water and floats in the salty water",
          "correct": true,
          "feedback": "Yes. 1.05 is above 1.00 but below 1.10."
        }
      ]
    },
    {
      "id": "density.p-x-density",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "The stone in a displacement experiment has a mass of 31.2 g and a volume of 12 cm³. Calculate its density.",
      "answer": 2.6,
      "tolerance": 0.02,
      "explanation": "Density = mass ÷ volume = 31.2 ÷ 12 = 2.6 g/cm³. The volume has 2 significant figures, so give 2.",
      "form": "practical",
      "unit": "g/cm³",
      "units": [
        "gcm⁻³"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "density.p-x-m-v",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the mass and volume of several pieces of the same metal. Plot mass against volume, draw the line of best fit and find its gradient.",
      "points": [
        [
          10,
          27
        ],
        [
          20,
          54
        ],
        [
          30,
          80
        ],
        [
          40,
          109
        ],
        [
          50,
          135
        ]
      ],
      "x": {
        "label": "volume / cm³",
        "max": 60,
        "step": 10
      },
      "y": {
        "label": "mass / g",
        "max": 150,
        "step": 30
      },
      "gradientMeaning": "the density of the metal",
      "explanation": "Mass is proportional to volume, and the gradient (mass ÷ volume) is the density: about 2.71 g/cm³, which matches aluminium (2.7 g/cm³).",
      "form": "practical",
      "table": [
        [
          "10",
          "27"
        ],
        [
          "20",
          "54"
        ],
        [
          "30",
          "80"
        ],
        [
          "40",
          "109"
        ],
        [
          "50",
          "135"
        ]
      ],
      "gradientUnit": "g/cm³"
    },
    {
      "id": "density.p-d-ab",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows mass against volume for two materials, A and B. Which is correct?",
      "options": [
        {
          "text": "B is denser than A",
          "feedback": "B's line is less steep, so its density is smaller."
        },
        {
          "text": "A is denser than B",
          "correct": true,
          "feedback": "Yes. The gradient (mass ÷ volume) is the density, and A's line is steeper."
        },
        {
          "text": "Density can't be found from this graph",
          "feedback": "The gradient is the density."
        },
        {
          "text": "A and B have the same density",
          "feedback": "Their gradients differ."
        }
      ],
      "figure": {
        "alt": "Graph of mass against volume for two materials, A and B. Both lines go through the origin; A's line is steeper.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "volume / cm³",
              "max": 50,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
              ]
            },
            "y": {
              "label": "mass / g",
              "max": 150,
              "ticks": [
                0,
                50,
                100,
                150
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    40,
                    140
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
                    50,
                    60
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  35,
                  122
                ],
                "text": "A",
                "anchor": "end"
              },
              {
                "at": [
                  45,
                  55
                ],
                "text": "B"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "density.p-d-read-mass",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Use the graph to find the mass of 20 cm³ of the metal.",
      "answer": 54,
      "tolerance": 2,
      "explanation": "Go up from 20 cm³ to the line and across: 54 g (density 2.7 g/cm³ × 20 cm³).",
      "form": "diagram",
      "unit": "g",
      "figure": {
        "alt": "Graph of mass against volume for a metal: a straight line from (0, 0) to (50 cm³, 135 g).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "volume / cm³",
              "max": 55,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
              ]
            },
            "y": {
              "label": "mass / g",
              "max": 150,
              "ticks": [
                0,
                30,
                60,
                90,
                120,
                150
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    50,
                    135
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "density.p-d-mv-scale",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the mass of different volumes of a liquid. Choose suitable scales, plot mass against volume, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          16.0
        ],
        [
          40,
          31.8
        ],
        [
          60,
          48.3
        ],
        [
          80,
          64.0
        ],
        [
          100,
          79.7
        ]
      ],
      "x": {
        "label": "volume / cm³",
        "max": 120,
        "step": 20
      },
      "y": {
        "label": "mass / g",
        "max": 100,
        "step": 20
      },
      "gradientMeaning": "the density of the liquid",
      "explanation": "Suitable scales are 20 cm³ and 20 g per large square. The gradient, mass ÷ volume, is the density: about 0.798 g/cm³.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          10,
          20,
          50
        ],
        "y": [
          5,
          10,
          20
        ],
        "squares": [
          6,
          5
        ]
      },
      "table": [
        [
          "20",
          "16.0"
        ],
        [
          "40",
          "31.8"
        ],
        [
          "60",
          "48.3"
        ],
        [
          "80",
          "64.0"
        ],
        [
          "100",
          "79.7"
        ]
      ],
      "gradientUnit": "g/cm³"
    },
    {
      "id": "density.p-d-column",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows three liquids that don't mix in a jar, and a bead. What can you say about the bead's density?",
      "options": [
        {
          "text": "It is greater than the syrup's",
          "feedback": "Then it would sink to the bottom."
        },
        {
          "text": "It is less than the oil's",
          "feedback": "Then it would float on the oil."
        },
        {
          "text": "It is greater than water's and less than syrup's",
          "correct": true,
          "feedback": "Yes. It sinks through the water but floats on the syrup."
        },
        {
          "text": "It is equal to the oil's",
          "feedback": "It has sunk through the oil and the water."
        }
      ],
      "figure": {
        "alt": "A tall jar with three liquid layers that don't mix: oil on top, water in the middle, syrup at the bottom. A bead rests at the boundary between the water and the syrup.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 200,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    60,
                    190
                  ],
                  [
                    160,
                    190
                  ],
                  [
                    160,
                    10
                  ]
                ]
              },
              {
                "poly": [
                  [
                    60,
                    70
                  ],
                  [
                    160,
                    70
                  ],
                  [
                    160,
                    130
                  ],
                  [
                    60,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    60,
                    130
                  ],
                  [
                    160,
                    130
                  ],
                  [
                    160,
                    190
                  ],
                  [
                    60,
                    190
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  60,
                  40,
                  160,
                  40
                ],
                "thin": true
              },
              {
                "circle": [
                  110,
                  124,
                  6
                ],
                "fill": "solid"
              },
              {
                "text": "oil",
                "at": [
                  168,
                  58
                ]
              },
              {
                "text": "water",
                "at": [
                  168,
                  104
                ]
              },
              {
                "text": "syrup",
                "at": [
                  168,
                  164
                ]
              },
              {
                "text": "bead",
                "at": [
                  52,
                  124
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
