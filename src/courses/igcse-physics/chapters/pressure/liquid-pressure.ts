import type { Topic } from "../../schema";

export const liquidPressure: Topic = {
  id: "liquid-pressure",
  title: "Pressure in liquids",
  summary: "Dams are much thicker at the bottom than at the top, and divers' ears hurt deeper down. Pressure grows with depth.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A tall plastic bottle full of water has three small holes, one above the other."],
      question: {
        kind: "mcq",
        id: "liquid-pressure.bottle",
        question: "Which hole squirts water out the furthest?",
        options: [
          { text: "The bottom hole", correct: true, feedback: "Yes. It has the most water above it, so the pressure there is greatest and the water is pushed out hardest." },
          { text: "The top hole", feedback: "The top hole has the least water above it, so the lowest pressure: its jet is the weakest." },
          { text: "All three equally", feedback: "Pressure in a liquid increases with depth, so the jets differ." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At any point in a liquid, the pressure comes from the weight of the liquid above it. Go deeper and there's more liquid on top, so the pressure **increases with depth**.",
        "A **denser** liquid weighs more per cubic metre, so at the same depth its pressure is **greater**. At 1 m down in sea water the pressure is a little more than in fresh water.",
        "Liquid pressure acts in **all directions**, which is why water squirts sideways out of the holes and pushes upwards on the bottom of a boat.",
      ],
    },
    {
      type: "visual",
      visual: "pressure-depth",
      caption: "Change the depth and the liquid. The pressure from the liquid (ρgh) rises with depth and with density.",
    },
    {
      type: "name-it",
      term: "Pressure change in a liquid",
      intro: "Extended",
      statement:
        "The change in pressure beneath the surface of a liquid equals the density of the liquid × the gravitational field strength × the change in depth.",
      formula: "\\Delta p = \\rho g \\Delta h",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "liquid-pressure.diver",
        question: "A diver goes from the surface to 20 m deep in sea water (ρ = 1030 kg/m³, $g$ = 9.8 N/kg). By how much does the pressure on her increase?",
        options: [
          { text: "About 200 000 Pa", correct: true, feedback: "Yes. Δp = 1030 × 9.8 × 20 ≈ 202 000 Pa, about twice atmospheric pressure (≈ 100 000 Pa) extra." },
          { text: "About 20 600 Pa", feedback: "That leaves out g. Δp = ρ × g × Δh." },
          { text: "About 515 Pa", feedback: "Multiply ρ, g and Δh: 1030 × 9.8 × 20." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Notice the shape and width of the container don't matter: only the depth and the density. A narrow tube and a wide lake have the same pressure at the same depth.",
        "This explains dams (thicker at the base, where water pressure is greatest), water towers (raised high, so water at taps far below is at high pressure), and why submarines need thick hulls.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "liquid-pressure.tanks",
        question: "Two tanks are both filled with water to a depth of 2 m. Tank A is narrow; tank B is ten times wider. How does the pressure at the bottom compare?",
        options: [
          { text: "It's the same", correct: true, feedback: "Yes. Pressure depends on depth and density, not on how wide the container is." },
          { text: "It's ten times greater in tank B", feedback: "B holds more water, but it's spread over a bigger base. The pressure (force per area) depends only on depth and density." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Extended. The surface of a reservoir is 45 m above a valve at the base of its dam. Find the extra pressure on the valve due to the water, and the force on the valve's 0.20 m² face. (ρ = 1000 kg/m³, $g$ = 9.8 N/kg)",
      steps: [
        "$\\Delta p = \\rho g \\Delta h = 1000 \\times 9.8 \\times 45$ $= 441\\,000$ Pa.",
        "Force from pressure: $F = pA = 441\\,000 \\times 0.20$.",
        "$F \\approx 88\\,000$ N, about the weight of 9 tonnes.",
      ],
      answer: "Δp ≈ 4.4 × 10⁵ Pa; force on the valve ≈ 8.8 × 10⁴ N.",
    },
    {
      type: "explain-it",
      id: "liquid-pressure.teach",
      prompt: "Teach it: explain how the pressure in a liquid depends on depth and density, and use it to explain why a dam is built thicker at the bottom.",
      modelAnswer:
        "Pressure in a liquid is caused by the weight of liquid above. Deeper down there is more liquid above, so the pressure increases with depth; a denser liquid gives a greater pressure at the same depth. The pressure change is Δp = ρgΔh and acts in all directions. A dam is thicker at the bottom because the water pressure, and so the force on each square metre of the dam, is greatest at the greatest depth.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "liquid-pressure.exam-depends",
          question: "The pressure at a point in a liquid depends on which two quantities?",
          options: [
            { text: "The depth and the density of the liquid", correct: true, feedback: "Yes (with g): Δp = ρgΔh." },
            { text: "The depth and the width of the container", feedback: "Width doesn't matter." },
            { text: "The volume and the mass of the liquid", feedback: "It's depth and density, not total volume or mass." },
            { text: "The shape of the container and the temperature", feedback: "Shape doesn't matter; density and depth do." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "liquid-pressure.exam-describe",
          question: "Describe how the pressure beneath the surface of a liquid changes with (a) depth, (b) the density of the liquid. [2]",
          modelAnswer: "(a) The pressure increases as the depth increases.\n(b) At the same depth, the pressure is greater in a denser liquid.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "liquid-pressure.exam-oil",
          question:
            "Extended. Calculate the increase in pressure 3.5 m below the surface of an oil of density 850 kg/m³. ($g$ = 9.8 N/kg) [2]",
          modelAnswer: "Δp = ρgΔh = 850 × 9.8 × 3.5.\nΔp = 29 155 Pa ≈ 2.9 × 10⁴ Pa.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pressure in a liquid", meaning: "Pressure caused by the weight of liquid above a point; it acts in all directions and increases with depth and density." },
      ],
      formulas: [{ tex: "\\Delta p = \\rho g \\Delta h", note: "Change in pressure with depth (Extended).", units: "Pa" }],
      points: [
        "Deeper: higher pressure. Denser liquid: higher pressure at the same depth.",
        "Container shape and width don't affect pressure at a given depth.",
        "Applications: dams thicker at the base, water towers, submarine hulls, divers.",
      ],
      mistakes: [
        "Don't use the total volume of liquid: only the depth matters.",
        "Don't forget g in ρgΔh.",
        "Don't use density in g/cm³ with this equation: use kg/m³.",
      ],
      examTips: [
        "Core: describe the effect of depth and density in words. Extended: calculate with Δp = ρgΔh.",
        "To find a force from a liquid pressure, use F = pA afterwards.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "liquid-pressure.p-dam",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the water pressure on a dam greatest?",
      "options": [
        {
          "text": "At the bottom of the dam",
          "correct": true,
          "feedback": "Yes. Pressure increases with depth."
        },
        {
          "text": "Halfway down",
          "feedback": "It keeps increasing all the way down."
        },
        {
          "text": "It is the same everywhere",
          "feedback": "Liquid pressure increases with depth."
        },
        {
          "text": "At the surface of the water",
          "feedback": "That's where it is least."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-short-dam",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a dam is built much thicker at the bottom than at the top.",
      "modelAnswer": "The pressure of the water increases with depth.\nSo the force on each square metre of the dam is largest at the bottom, where it must be strongest.",
      "form": "short"
    },
    {
      "id": "liquid-pressure.p-desc-bottle",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A tall plastic bottle full of water has three holes, one above the other. Describe what you would see and explain it.",
      "modelAnswer": "Water squirts out of all three holes, sideways.\nThe jet from the lowest hole goes furthest and the jet from the top hole is the weakest.\nThis is because the pressure in the water increases with depth, and liquid pressure acts in all directions.",
      "form": "descriptive"
    },
    {
      "id": "liquid-pressure.p-prac-depth",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a pressure sensor could be used to show that the pressure in water increases with depth.",
      "modelAnswer": "Lower the pressure sensor into a tall tank of water, measuring the depth below the surface with a metre rule.\nRecord the pressure reading at several different depths.\nThe readings increase as the depth increases.",
      "form": "practical"
    },
    {
      "id": "liquid-pressure.p-st-diver",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A diver swims down from the surface of a lake to a depth of 10 m.",
      "parts": [
        {
          "kind": "mcq",
          "id": "liquid-pressure.p-st-diver-1",
          "question": "What happens to the water pressure on the diver as she swims deeper?",
          "options": [
            {
              "text": "It becomes zero",
              "feedback": "It increases."
            },
            {
              "text": "It increases",
              "correct": true,
              "feedback": "Yes. There is more water above her."
            },
            {
              "text": "It stays the same",
              "feedback": "It depends on depth."
            },
            {
              "text": "It decreases",
              "feedback": "Pressure in a liquid increases with depth."
            }
          ]
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-diver-2",
          "question": "Explain why the pressure changes.",
          "modelAnswer": "Deeper down, there is more water above the diver.\nThe weight of this water causes a greater pressure.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-diver-3",
          "question": "She later dives to 10 m in the sea, which is denser than lake water. State and explain how the pressure compares.",
          "modelAnswer": "The pressure at 10 m in the sea is greater.\nAt the same depth, a denser liquid exerts a greater pressure.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "liquid-pressure.p-rho-g-h",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the extra pressure 2.0 m below the surface of water (density 1000 kg/m³, $g$ = 9.8 N/kg)?",
      "options": [
        {
          "text": "19.6 Pa",
          "feedback": "Check the density: 1000 kg/m³."
        },
        {
          "text": "2000 Pa",
          "feedback": "That leaves out g."
        },
        {
          "text": "4900 Pa",
          "feedback": "Multiply all three: ρ, g and Δh."
        },
        {
          "text": "19 600 Pa",
          "correct": true,
          "feedback": "Yes. Δp = ρgΔh = 1000 × 9.8 × 2.0."
        }
      ],
      "extended": true
    },
    {
      "id": "liquid-pressure.p-def-depends",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe how the pressure beneath the surface of a liquid depends on (a) depth, (b) the density of the liquid.",
      "modelAnswer": "(a) The pressure increases as the depth increases.\n(b) At the same depth, the pressure is greater in a liquid of greater density.",
      "form": "definition"
    },
    {
      "id": "liquid-pressure.p-short-tower",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Water for a town is stored in a water tower on a hill. Explain why the tank is placed high above the houses.",
      "modelAnswer": "The pressure in the water increases with the depth below the water surface in the tank.\nWith the tank high above the houses, water reaches the taps at a large depth below the surface, so it comes out at high pressure.",
      "form": "short"
    },
    {
      "id": "liquid-pressure.p-calc-submarine",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A submarine dives to a depth of 150 m in sea water of density 1030 kg/m³. Calculate the increase in pressure on its hull compared with the surface. ($g$ = 9.8 N/kg)",
      "modelAnswer": "The pressure increase is found with Δp = ρgΔh.\nSubstituting, Δp = 1030 × 9.8 × 150.\nSo the pressure increases by 1.51 × 10⁶ Pa (about 1.5 MPa).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Increase in pressure",
            "value": 1514100.0,
            "unit": "Pa"
          }
        ],
        "method": [
          {
            "text": "Uses Δp = ρgΔh",
            "eq": "liquid"
          },
          {
            "text": "Substitutes: 1030 × 9.8 × 150",
            "sub": [
              "1030*9.8*150",
              "1030*150*9.8",
              "9.8*1030*150",
              "9.8*150*1030",
              "150*1030*9.8",
              "150*9.8*1030"
            ]
          }
        ]
      }
    },
    {
      "id": "liquid-pressure.p-desc-depth-density",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how the pressure on a diver changes as she descends in a swimming pool and in the sea, and explain the differences.",
      "modelAnswer": "In both, the pressure increases steadily as she goes deeper, because there is more water above her.\nLiquid pressure acts in all directions, so she feels it on all sides, for example on her ears.\nAt the same depth, the pressure in the sea is slightly greater than in the pool.\nThis is because sea water is denser than fresh water, so Δp = ρgΔh is larger.",
      "form": "descriptive"
    },
    {
      "id": "liquid-pressure.p-prac-sensor",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to compare how pressure varies with depth in fresh water and in salt water, using a pressure sensor.",
      "modelAnswer": "Fill two tall containers, one with fresh water and one with salt water, and measure each liquid's density.\nLower the pressure sensor to measured depths (for example every 10 cm) using a metre rule, and record the pressure reading at each depth.\nKeep the temperature and the sensor the same; repeat readings and average.\nPlot pressure against depth for both liquids: the salt water line should be steeper because it is denser.",
      "form": "practical"
    },
    {
      "id": "liquid-pressure.p-st-reservoir",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A reservoir is held back by a dam. The water is 25 m deep at the dam. Water has a density of 1000 kg/m³. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-reservoir-1",
          "question": "Calculate the pressure due to the water at the bottom of the dam.",
          "modelAnswer": "Δp = ρgΔh = 1000 × 9.8 × 25.\nSo the pressure at the bottom of the dam is 245 000 Pa.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Pressure at the bottom",
                "value": 245000.0,
                "unit": "Pa"
              }
            ],
            "method": [
              {
                "text": "Uses Δp = ρgΔh: 1000 × 9.8 × 25",
                "eq": "liquid",
                "sub": [
                  "1000*9.8*25",
                  "1000*25*9.8",
                  "9.8*1000*25",
                  "9.8*25*1000",
                  "25*1000*9.8",
                  "25*9.8*1000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-reservoir-2",
          "question": "Calculate the force of the water on a 2.0 m² inspection hatch at the bottom of the dam.",
          "modelAnswer": "F = pA = 245 000 × 2.0.\nSo the force on the hatch is 490 000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Force on the hatch",
                "value": 490000.0,
                "unit": "N",
                "ecf": "p1 * 2"
              }
            ],
            "method": [
              {
                "text": "Uses F = pA: 245 000 × 2.0",
                "eq": "pressure",
                "sub": "245000*2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-reservoir-3",
          "question": "Explain why the reservoir's length behind the dam does not affect this pressure.",
          "modelAnswer": "The pressure in a liquid depends only on the depth and the density of the liquid (and g).\nIt does not depend on how much water there is or how far it stretches back.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-shapes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Three containers are filled with the same liquid to the same depth. Container A is narrow, B is wide, and C widens towards the top. How do the pressures at their bases compare?",
      "options": [
        {
          "text": "C is greatest because it widens at the top",
          "feedback": "Shape doesn't matter; only depth and density."
        },
        {
          "text": "A is greatest because it is narrowest",
          "feedback": "Width doesn't affect pressure at a given depth."
        },
        {
          "text": "B is greatest because it holds most liquid",
          "feedback": "More liquid, but spread over a larger base: the pressure is the same."
        },
        {
          "text": "They are all equal",
          "correct": true,
          "feedback": "Yes. Pressure depends only on depth and density, not on shape or width."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-height",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What depth of oil (density 800 kg/m³) produces an extra pressure of 50 000 Pa? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "6.4 m",
          "correct": true,
          "feedback": "Yes. Δh = Δp ÷ (ρg) = 50 000 ÷ (800 × 9.8)."
        },
        {
          "text": "0.16 m",
          "feedback": "That's ρg ÷ Δp, upside down."
        },
        {
          "text": "62.5 m",
          "feedback": "That leaves out g."
        },
        {
          "text": "3.9 × 10⁸ m",
          "feedback": "Divide Δp by ρg; don't multiply."
        }
      ],
      "extended": true
    },
    {
      "id": "liquid-pressure.p-def-equation",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Write the equation for the change in pressure beneath the surface of a liquid, and name each quantity with its unit.",
      "modelAnswer": "The equation is Δp = ρgΔh.\nΔp is the change in pressure (Pa), ρ is the density of the liquid (kg/m³), g is the gravitational field strength (N/kg) and Δh is the change in depth (m).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-short-length",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Engineers say that a dam holding back a lake 30 m deep and 50 km long needs to be no stronger than one holding back a lake 30 m deep and 1 km long. Explain why.",
      "modelAnswer": "The pressure of the water on the dam depends only on its depth and the density of the water.\nBoth lakes are 30 m deep at the dam, so the pressure at each depth on the dam is the same.\nThe length of the lake behind the dam does not change the pressure, so the force on each square metre of the dam is the same.",
      "form": "short"
    },
    {
      "id": "liquid-pressure.p-short-blood",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Doctors measure blood pressure on the upper arm, level with the heart. Suggest why a reading taken at the ankle of a standing person would be much higher.",
      "modelAnswer": "Blood is a liquid, so its pressure increases with depth below the heart, by Δp = ρgΔh.\nThe ankle of a standing person is more than a metre below the heart.\nSo the extra depth of blood above the ankle adds a large extra pressure to the reading.",
      "form": "short",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-calc-hatch",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A submarine's escape hatch has an area of 0.50 m². Calculate the force on it from the sea water (density 1030 kg/m³) when the submarine is 200 m deep, ignoring atmospheric pressure. ($g$ = 9.8 N/kg)",
      "modelAnswer": "Pressure due to the water: Δp = ρgΔh.\nSubstituting, Δp = 1030 × 9.8 × 200 = 2.02 × 10⁶ Pa.\nForce on the hatch: F = pA = 2.02 × 10⁶ × 0.50.\nSo the force on the hatch is about 1.0 × 10⁶ N.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Force on the hatch",
            "value": 1009400.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Uses Δp = ρgΔh",
            "eq": "liquid"
          },
          {
            "text": "Pressure = 1030 × 9.8 × 200 = 2.02 × 10⁶ Pa",
            "value": 2018800.0
          },
          {
            "text": "Uses F = pA",
            "eq": "pressure"
          }
        ]
      }
    },
    {
      "id": "liquid-pressure.p-desc-vase",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A tall narrow vase and a wide bowl both contain water 20 cm deep. Explain why the pressure at the bottom of each is the same, even though the bowl holds much more water, and why the bowl's base still feels a larger total force.",
      "modelAnswer": "The pressure at a point in a liquid depends only on the depth and the density: Δp = ρgΔh.\nBoth have the same depth (20 cm) of the same liquid, so the pressure at the bottom is the same.\nThe bowl's base has a much larger area.\nSince force = pressure × area, the same pressure on a larger area gives a larger total force on the bowl's base.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-prac-density-plan",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to find the density of a liquid by measuring the pressure at different depths with a pressure sensor.",
      "modelAnswer": "Fill a tall cylinder with the liquid and fix a metre rule vertically alongside it.\nLower the pressure sensor to a range of measured depths (for example every 5 cm), recording the pressure at each depth.\nRepeat each reading and take the average, keeping the temperature constant.\nPlot pressure against depth: it should be a straight line whose gradient equals ρg.\nCalculate the density from ρ = gradient ÷ g (using g = 9.8 N/kg).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-st-sensor-graph",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A student lowers a pressure sensor into a tall tank of liquid and plots the extra pressure against depth. The graph is shown. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-sensor-graph-1",
          "question": "Describe the relationship shown by the graph.",
          "modelAnswer": "The extra pressure is directly proportional to the depth.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-sensor-graph-2",
          "question": "Calculate the gradient of the graph in Pa/m.",
          "modelAnswer": "Gradient = 40 000 Pa ÷ 5.0 m.\nSo the gradient of the graph is 8000 Pa/m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Gradient",
                "value": 8000.0,
                "unit": "Pa/m",
                "unitGiven": true,
                "tol": 200
              }
            ],
            "method": [
              {
                "text": "Rise ÷ run from the line: 40 000 ÷ 5.0",
                "sub": "40000/5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-sensor-graph-3",
          "question": "Use the gradient to calculate the density of the liquid.",
          "modelAnswer": "The gradient equals ρg, so ρ = 8000 ÷ 9.8.\nSo the density of the liquid is about 816 kg/m³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Density of the liquid",
                "value": 816.327,
                "unit": "kg/m³",
                "ecf": "p2 / 9.8"
              }
            ],
            "method": [
              {
                "text": "Gradient = ρg, so ρ = 8000 ÷ 9.8",
                "eq": "liquid",
                "sub": "8000/9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "liquid-pressure.p-st-sensor-graph-4",
          "question": "Suggest what liquid this might be, and how the line would differ for water.",
          "modelAnswer": "It could be an oil (or alcohol), with a density of about 800 kg/m³.\nWater is denser (1000 kg/m³), so its line would be steeper.",
          "marks": 2
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Graph of the extra pressure in a liquid against depth: a straight line through the origin to (5.0 m, 40 000 Pa).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "depth / m",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
              ]
            },
            "y": {
              "label": "pressure / kPa",
              "max": 45,
              "ticks": [
                0,
                10,
                20,
                30,
                40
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
                    5,
                    40
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "liquid-pressure.p-m-depth",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How does the pressure in a lake change as you go deeper?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "It depends on depth."
        },
        {
          "text": "It becomes zero at the bottom",
          "feedback": "It's greatest at the bottom."
        },
        {
          "text": "It decreases",
          "feedback": "Deeper means more pressure."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. There's more water above."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-m-rgh",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the increase in pressure 5.0 m below the surface of water (1000 kg/m³)? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "5000 Pa",
          "feedback": "Include g."
        },
        {
          "text": "49 000 Pa",
          "correct": true,
          "feedback": "Yes. ρgΔh = 1000 × 9.8 × 5.0."
        },
        {
          "text": "49 Pa",
          "feedback": "Use ρ = 1000 kg/m³."
        },
        {
          "text": "2040 Pa",
          "feedback": "Multiply all three."
        }
      ],
      "extended": true
    },
    {
      "id": "liquid-pressure.p-m-denser",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At the same depth, the pressure is greater in which liquid?",
      "options": [
        {
          "text": "The denser liquid",
          "correct": true,
          "feedback": "Yes. Pressure depends on depth and density."
        },
        {
          "text": "The less dense liquid",
          "feedback": "A denser liquid gives more pressure."
        },
        {
          "text": "The liquid in the wider container",
          "feedback": "Width doesn't matter."
        },
        {
          "text": "The liquid with more volume",
          "feedback": "Volume doesn't matter."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-m-depth-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At what depth in water (1000 kg/m³) is the extra pressure 98 000 Pa? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "9.6 × 10⁸ m",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "10 m",
          "correct": true,
          "feedback": "Yes. Δh = Δp ÷ (ρg) = 98 000 ÷ 9800."
        },
        {
          "text": "0.1 m",
          "feedback": "That's ρg ÷ Δp."
        },
        {
          "text": "98 m",
          "feedback": "Divide by ρg, not by 1000."
        }
      ],
      "extended": true
    },
    {
      "id": "liquid-pressure.p-m-shapes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A narrow tube and a wide tank both hold water 2.0 m deep. How do the pressures at their bottoms compare?",
      "options": [
        {
          "text": "The tube's is larger",
          "feedback": "Width doesn't affect pressure at a given depth."
        },
        {
          "text": "It depends on the volume of water",
          "feedback": "Volume doesn't matter."
        },
        {
          "text": "They are equal",
          "correct": true,
          "feedback": "Yes. Only depth and density matter."
        },
        {
          "text": "The tank's is larger",
          "feedback": "More water, but spread over more area."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-m-sea",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A diver is at 10 m in a freshwater lake and then at 10 m in the sea. Where is the water pressure on her greater?",
      "options": [
        {
          "text": "Equal, since the depths are equal",
          "feedback": "Density matters too."
        },
        {
          "text": "In the lake",
          "feedback": "Fresh water is less dense."
        },
        {
          "text": "It depends on the size of the lake",
          "feedback": "Only depth and density matter."
        },
        {
          "text": "In the sea",
          "correct": true,
          "feedback": "Yes. Sea water is denser."
        }
      ]
    },
    {
      "id": "liquid-pressure.p-x-depth",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A pressure sensor is lowered into water and the extra pressure is recorded at different depths. Plot extra pressure against depth, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.2,
          2.0
        ],
        [
          0.4,
          3.9
        ],
        [
          0.6,
          5.9
        ],
        [
          0.8,
          7.8
        ],
        [
          1.0,
          9.8
        ]
      ],
      "x": {
        "label": "depth / m",
        "max": 1.2,
        "step": 0.2
      },
      "y": {
        "label": "extra pressure / kPa",
        "max": 12,
        "step": 2
      },
      "gradientMeaning": "ρg, the density of the water × g",
      "explanation": "Pressure is proportional to depth. The gradient is about 9.75 kPa/m, which equals ρg: 1000 kg/m³ × 9.8 N/kg = 9800 Pa/m.",
      "form": "practical",
      "table": [
        [
          "0.2",
          "2.0"
        ],
        [
          "0.4",
          "3.9"
        ],
        [
          "0.6",
          "5.9"
        ],
        [
          "0.8",
          "7.8"
        ],
        [
          "1.0",
          "9.8"
        ]
      ],
      "gradientUnit": "kPa/m",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-x-anomaly",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student records extra pressure at depths of 0.2, 0.4, 0.6, 0.8 and 1.0 m as 2.0, 3.9, 7.4, 7.8 and 9.8 kPa. Which reading is anomalous?",
      "options": [
        {
          "text": "2.0 kPa at 0.2 m",
          "feedback": "That fits: about 9.8 kPa per metre."
        },
        {
          "text": "7.4 kPa at 0.6 m",
          "correct": true,
          "feedback": "Yes. It should be about 5.9 kPa; it doesn't fit the steady pattern."
        },
        {
          "text": "9.8 kPa at 1.0 m",
          "feedback": "That fits the pattern."
        },
        {
          "text": "None of them",
          "feedback": "One reading is well off the pattern."
        }
      ],
      "form": "practical"
    },
    {
      "id": "liquid-pressure.p-x-rho",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "The gradient of a graph of extra pressure against depth for a liquid is 9.8 kPa/m. Calculate the density of the liquid. ($g$ = 9.8 N/kg)",
      "answer": 1000,
      "tolerance": 5,
      "explanation": "The gradient equals ρg. 9.8 kPa/m = 9800 Pa/m, so ρ = 9800 ÷ 9.8 = 1000 kg/m³.",
      "form": "practical",
      "unit": "kg/m³",
      "units": [
        "kgm⁻³"
      ],
      "sigFigs": [
        2,
        4
      ],
      "extended": true
    },
    {
      "id": "liquid-pressure.p-x-salt",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "The experiment is repeated in salt water. Plot extra pressure against depth, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.2,
          2.1
        ],
        [
          0.4,
          4.1
        ],
        [
          0.6,
          6.1
        ],
        [
          0.8,
          8.1
        ],
        [
          1.0,
          10.1
        ]
      ],
      "x": {
        "label": "depth / m",
        "max": 1.2,
        "step": 0.2
      },
      "y": {
        "label": "extra pressure / kPa",
        "max": 12,
        "step": 2
      },
      "gradientMeaning": "ρg for the salt water",
      "explanation": "The gradient is about 10 kPa/m, steeper than for fresh water (9.8 kPa/m) because salt water is denser: ρ ≈ 10 × 1000 ÷ 9.8 kg/m³.",
      "form": "practical",
      "table": [
        [
          "0.2",
          "2.1"
        ],
        [
          "0.4",
          "4.1"
        ],
        [
          "0.6",
          "6.1"
        ],
        [
          "0.8",
          "8.1"
        ],
        [
          "1.0",
          "10.1"
        ]
      ],
      "gradientUnit": "kPa/m",
      "extended": true
    },
    {
      "id": "liquid-pressure.p-d-bottle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which hole in the bottle squirts water the furthest?",
      "options": [
        {
          "text": "R, the lowest hole",
          "correct": true,
          "feedback": "Yes. Pressure increases with depth, so the jet from R is strongest."
        },
        {
          "text": "P, the highest hole",
          "feedback": "P has the least water above it, so the lowest pressure."
        },
        {
          "text": "All the same",
          "feedback": "Pressure depends on depth."
        },
        {
          "text": "Q, the middle hole",
          "feedback": "R is deeper, so its pressure is greater."
        }
      ],
      "figure": {
        "alt": "A tall bottle of water with three small holes, P near the top, Q in the middle and R near the bottom. Water squirts sideways from each hole.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 200,
            "items": [
              {
                "poly": [
                  [
                    60,
                    20
                  ],
                  [
                    60,
                    190
                  ],
                  [
                    120,
                    190
                  ],
                  [
                    120,
                    20
                  ]
                ]
              },
              {
                "poly": [
                  [
                    60,
                    40
                  ],
                  [
                    120,
                    40
                  ],
                  [
                    120,
                    190
                  ],
                  [
                    60,
                    190
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "circle": [
                  120,
                  70,
                  3
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  120,
                  115,
                  3
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  120,
                  160,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "P",
                "at": [
                  128,
                  66
                ]
              },
              {
                "text": "Q",
                "at": [
                  128,
                  111
                ]
              },
              {
                "text": "R",
                "at": [
                  128,
                  156
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "liquid-pressure.p-d-read-pressure",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Use the graph to find the pressure due to the water at a depth of 4.0 m.",
      "answer": 39.2,
      "tolerance": 1.2,
      "explanation": "Go up from 4.0 m to the line and across: about 39 kPa (9.8 kPa for each metre of depth).",
      "form": "diagram",
      "unit": "kPa",
      "figure": {
        "alt": "Graph of pressure due to water against depth: a straight line from (0, 0) to (10 m, 98 kPa).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "depth / m",
              "max": 11,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "pressure / kPa",
              "max": 110,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100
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
                    10,
                    98
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "liquid-pressure.p-d-sketch-depth",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "Sketch a graph of the pressure due to the water against depth in a lake, from the surface to 10 m deep.",
      "x": {
        "label": "depth / m",
        "max": 10,
        "ticks": [
          0,
          5,
          10
        ]
      },
      "y": {
        "label": "pressure",
        "max": 100
      },
      "segments": [
        {
          "from": 0,
          "to": 10,
          "shape": "rise",
          "label": "Pressure increases steadily (proportional to depth)"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          10,
          98
        ]
      ],
      "explanation": "Pressure due to a liquid is proportional to depth (Δp = ρgΔh), so the graph is a straight line through the origin.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.6,
          "tolY": 7,
          "label": "Zero at the surface"
        }
      ]
    },
    {
      "id": "liquid-pressure.p-d-shapes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The three containers hold water to the same depth. How do the pressures at their bases compare?",
      "options": [
        {
          "text": "Greatest in Z, which widens upwards",
          "feedback": "Shape doesn't matter, only depth and density."
        },
        {
          "text": "They are the same in all three",
          "correct": true,
          "feedback": "Yes. Pressure depends on depth and density, not on the shape or width."
        },
        {
          "text": "Greatest in Y, the widest",
          "feedback": "Y holds more water, but the pressure at a depth doesn't depend on width."
        },
        {
          "text": "Greatest in X, the narrowest",
          "feedback": "Width doesn't affect pressure at a given depth."
        }
      ],
      "figure": {
        "alt": "Three containers of different shapes, a narrow tube X, a wide tank Y and a flask Z that widens upwards, all filled with water to the same depth.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    30,
                    30
                  ],
                  [
                    30,
                    130
                  ],
                  [
                    50,
                    130
                  ],
                  [
                    50,
                    30
                  ]
                ]
              },
              {
                "poly": [
                  [
                    30,
                    50
                  ],
                  [
                    50,
                    50
                  ],
                  [
                    50,
                    130
                  ],
                  [
                    30,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    80,
                    30
                  ],
                  [
                    80,
                    130
                  ],
                  [
                    160,
                    130
                  ],
                  [
                    160,
                    30
                  ]
                ]
              },
              {
                "poly": [
                  [
                    80,
                    50
                  ],
                  [
                    160,
                    50
                  ],
                  [
                    160,
                    130
                  ],
                  [
                    80,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    195,
                    130
                  ],
                  [
                    215,
                    130
                  ],
                  [
                    240,
                    30
                  ]
                ]
              },
              {
                "poly": [
                  [
                    195,
                    130
                  ],
                  [
                    180,
                    30
                  ]
                ]
              },
              {
                "poly": [
                  [
                    184,
                    50
                  ],
                  [
                    235,
                    50
                  ],
                  [
                    215,
                    130
                  ],
                  [
                    195,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "X",
                "at": [
                  40,
                  146
                ],
                "anchor": "middle"
              },
              {
                "text": "Y",
                "at": [
                  120,
                  146
                ],
                "anchor": "middle"
              },
              {
                "text": "Z",
                "at": [
                  205,
                  146
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "liquid-pressure.p-d-sketch-diver",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "A diver swims steadily down to 20 m, stays there for a while, then swims steadily back to the surface. Sketch the pressure due to the water on her against time.",
      "x": {
        "label": "time",
        "max": 60
      },
      "y": {
        "label": "pressure",
        "max": 220
      },
      "segments": [
        {
          "from": 0,
          "to": 20,
          "shape": "rise",
          "label": "Going down steadily: pressure rises steadily"
        },
        {
          "from": 20,
          "to": 40,
          "shape": "flat",
          "label": "At a constant depth: pressure constant"
        },
        {
          "from": 40,
          "to": 60,
          "shape": "fall",
          "label": "Coming up: pressure falls back"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          20,
          196
        ],
        [
          40,
          196
        ],
        [
          60,
          0
        ]
      ],
      "explanation": "Pressure is proportional to depth, so it rises as she descends, stays constant at a fixed depth, and falls as she rises.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 2,
          "tolY": 20,
          "label": "Zero at the surface"
        },
        {
          "x": 60,
          "y": 0,
          "tolX": 2,
          "tolY": 20,
          "label": "Zero when she is back at the surface"
        }
      ]
    },
    {
      "id": "liquid-pressure.p-d-oil-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A pressure sensor is lowered into an oil. Choose suitable scales, plot extra pressure against depth, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.5,
          4.0
        ],
        [
          1.0,
          7.9
        ],
        [
          1.5,
          11.8
        ],
        [
          2.0,
          15.8
        ],
        [
          2.5,
          19.6
        ]
      ],
      "x": {
        "label": "depth / m",
        "max": 3,
        "step": 0.5
      },
      "y": {
        "label": "extra pressure / kPa",
        "max": 25,
        "step": 5
      },
      "gradientMeaning": "ρg for the oil",
      "explanation": "Suitable scales are 0.5 m and 5 kPa per large square. The gradient is about 7.82 kPa/m, which is ρg, so the oil's density is about 7.82 × 1000 ÷ 9.8 ≈ 800 kg/m³.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          0.2,
          0.5,
          1.0
        ],
        "y": [
          2,
          5,
          10
        ],
        "squares": [
          6,
          5
        ]
      },
      "table": [
        [
          "0.5",
          "4.0"
        ],
        [
          "1.0",
          "7.9"
        ],
        [
          "1.5",
          "11.8"
        ],
        [
          "2.0",
          "15.8"
        ],
        [
          "2.5",
          "19.6"
        ]
      ],
      "gradientUnit": "kPa/m",
      "extended": true
    },
  ],
  // practice-bank:end
};
