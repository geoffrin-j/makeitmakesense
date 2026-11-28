import type { Topic } from "../../schema";

export const measuringDensity: Topic = {
  id: "measuring-density",
  title: "Measuring density",
  summary: "A jeweller checks a ring without scratching it: a balance, a cup of water and one division. Three classic methods.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You want the density of a key. A kitchen balance gives its mass easily."],
      question: {
        kind: "mcq",
        id: "measuring-density.key",
        question: "How could you find its volume?",
        options: [
          { text: "Lower it into water in a measuring cylinder and see how far the level rises", correct: true, feedback: "Yes. The key pushes aside (displaces) its own volume of water. That's the displacement method." },
          { text: "Measure its length, width and height with a ruler", feedback: "That works for a regular block, but a key's shape is too irregular." },
          { text: "Weigh it in air and multiply by 9.8", feedback: "That gives its weight, not its volume." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every density measurement needs two things: the **mass** (from a balance) and the **volume**. Then $\\rho = m/V$. Only the way of finding the volume changes.",
        "**Regular solid** (a cube or block): measure length, width and height with a ruler (or vernier calipers for small blocks). Volume = l × w × h. For a cylinder, V = πr²h.",
      ],
    },
    {
      type: "name-it",
      term: "Volume by displacement",
      statement:
        "For an irregular solid that sinks: read the water level in a measuring cylinder, lower the solid in completely, read the level again. Volume of the solid = new reading − first reading.",
      formula: "V = V_2 - V_1",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "measuring-density.rise",
        question: "The water in a measuring cylinder rises from 50.0 cm³ to 62.5 cm³ when a pebble is lowered in. What is the pebble's volume?",
        options: [
          { text: "12.5 cm³", correct: true, feedback: "Yes. 62.5 − 50.0 = 12.5 cm³: the pebble displaced its own volume of water." },
          { text: "62.5 cm³", feedback: "That's the final reading, including the water. Subtract the starting reading." },
          { text: "112.5 cm³", feedback: "Subtract the readings, don't add them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For a bigger object, use a **displacement (eureka) can**: fill it to the spout, lower the object in, and collect the overflow in a measuring cylinder. The overflow volume is the object's volume.",
        "**A liquid**: weigh an empty measuring cylinder, pour in some liquid and read its volume, then weigh again. Mass of liquid = full − empty. Density = that mass ÷ the volume.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "measuring-density.oil",
        question: "Empty measuring cylinder: 82.0 g. With 50.0 cm³ of cooking oil: 128.0 g. What is the density of the oil?",
        options: [
          { text: "0.92 g/cm³", correct: true, feedback: "Yes. Mass of oil = 128.0 − 82.0 = 46.0 g; ρ = 46.0 ÷ 50.0 = 0.92 g/cm³." },
          { text: "2.56 g/cm³", feedback: "That uses the full cylinder's mass. Subtract the empty cylinder first." },
          { text: "1.09 g/cm³", feedback: "That's volume ÷ mass. Density is mass ÷ volume." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "measuring-density.bubble",
        question: "A student finds the volume of a stone by displacement. An air bubble stays stuck to the stone under the water. What happens to the density they calculate?",
        options: [
          { text: "It comes out too small", correct: true, feedback: "Yes. The bubble raises the water level too, so the volume reading is too big; mass ÷ too-big volume = too-small density." },
          { text: "It comes out too large", feedback: "The bubble adds to the measured volume. A bigger V in ρ = m/V gives a smaller density." },
          { text: "No effect", feedback: "The bubble displaces water, so it's counted as part of the stone's volume." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A stone has a mass of 156 g. The water level in a measuring cylinder rises from 40.0 cm³ to 100.0 cm³ when the stone is lowered in. Find its density in g/cm³ and kg/m³.",
      steps: [
        "Volume = 100.0 − 40.0 = 60.0 cm³.",
        "$\\rho = \\dfrac{156}{60.0}$ $= 2.6$ g/cm³.",
        "In kg/m³: 2.6 × 1000 = 2600 kg/m³.",
      ],
      answer: "2.6 g/cm³ = 2600 kg/m³ (typical of rock such as granite).",
    },
    {
      type: "explain-it",
      id: "measuring-density.teach",
      prompt: "Teach it: describe to a friend how to measure the density of (a) a small irregular stone and (b) a liquid, including the calculation.",
      modelAnswer:
        "(a) Find the mass of the stone with a balance. Half-fill a measuring cylinder with water and read the volume at the bottom of the meniscus, eye level. Lower the stone in on a thread until fully under water and read the new volume. The stone's volume is the difference. Density = mass ÷ volume. (b) Measure the mass of an empty measuring cylinder, add some liquid, read its volume, then measure the mass again. The mass of liquid is the difference in the two masses; density = mass of liquid ÷ volume of liquid.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "measuring-density.exam-apparatus",
          question: "Which apparatus is needed to find the density of a metal cube?",
          options: [
            { text: "A balance and a ruler", correct: true, feedback: "Yes. Balance for the mass; ruler for the sides, giving volume = side³." },
            { text: "A newton meter only", feedback: "That gives weight but no volume." },
            { text: "A measuring cylinder only", feedback: "That could give the volume, but you also need the mass." },
            { text: "A stopwatch and a ruler", feedback: "Time isn't needed for density." },
          ],
        },
        {
          format: "practical",
          kind: "written",
          id: "measuring-density.exam-improve",
          question:
            "A student measures the density of a small pebble by displacement using a 250 cm³ measuring cylinder marked every 5 cm³. Suggest two ways to make the volume measurement more accurate. [2]",
          modelAnswer:
            "Use a narrower measuring cylinder with smaller divisions (for example 50 cm³ marked every 1 cm³), or measure several identical pebbles together.\nRead the bottom of the meniscus with the eye level with the surface, and make sure no air bubbles cling to the pebble (tap it), and no water splashes out.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "measuring-density.exam-cylinder",
          question:
            "A metal cylinder has a radius of 1.5 cm, a height of 4.0 cm and a mass of 250 g. Calculate its density. [3]",
          modelAnswer:
            "V = πr²h = π × 1.5² × 4.0.\nV = 28.3 cm³.\nρ = m ÷ V = 250 ÷ 28.3 = 8.8 g/cm³.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Displacement", meaning: "The volume of liquid pushed aside by an object put into it; equal to the volume of the submerged object." }],
      formulas: [
        { tex: "V_{\\text{block}} = l \\times w \\times h", note: "Regular solid.", units: "cm³" },
        { tex: "V_{\\text{cylinder}} = \\pi r^2 h", note: "Cylinder.", units: "cm³" },
        { tex: "V = V_2 - V_1", note: "Irregular solid by displacement.", units: "cm³" },
        { tex: "m_{\\text{liquid}} = m_{\\text{full}} - m_{\\text{empty}}", note: "Liquid: weigh the cylinder before and after.", units: "g" },
      ],
      points: [
        "Regular solid: balance + ruler. Irregular solid: balance + measuring cylinder (or eureka can).",
        "Liquid: balance + measuring cylinder (weigh empty, then with liquid).",
        "The solid must sink and must not dissolve or absorb water.",
      ],
      mistakes: [
        "Don't forget to subtract the empty cylinder's mass for a liquid.",
        "Don't let air bubbles cling to the object: they make the volume too large.",
        "Don't drop the object in: water splashes out and the reading is too low.",
      ],
      examTips: [
        "\"Describe how to determine the density\": give the apparatus, the readings, and the equation.",
        "Name the quantity you subtract: \"volume = final reading − initial reading\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "measuring-density.p-def-displacement",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A stone is lowered into a full eureka can and water overflows. State what is meant by the volume of water displaced.",
      "modelAnswer": "It is the volume of water pushed aside (overflowing) by the stone, which equals the volume of the stone under the water.",
      "form": "definition"
    },
    {
      "id": "measuring-density.p-short-conditions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two conditions an object must meet for its volume to be found by displacement of water.",
      "modelAnswer": "The object must sink in the water (be completely submerged).\nIt must not dissolve in or absorb the water.",
      "form": "short"
    },
    {
      "id": "measuring-density.p-calc-stone",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The diagram shows the water level in a measuring cylinder before and after a stone of mass 120 g is lowered in. Calculate the density of the stone.",
      "modelAnswer": "Volume of the stone = 55 − 40 = 15 cm³.\nDensity = mass ÷ volume = 120 ÷ 15, so the stone's density is 8.0 g/cm³.",
      "figure": {
        "alt": "A measuring cylinder before and after a stone is lowered in on a thread. Before: water level at 40 cm³. After: water level at 55 cm³.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    30,
                    20
                  ],
                  [
                    30,
                    140
                  ],
                  [
                    80,
                    140
                  ],
                  [
                    80,
                    20
                  ]
                ]
              },
              {
                "poly": [
                  [
                    30,
                    70
                  ],
                  [
                    30,
                    140
                  ],
                  [
                    80,
                    140
                  ],
                  [
                    80,
                    70
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "40 cm³",
                "at": [
                  55,
                  64
                ],
                "anchor": "middle"
              },
              {
                "text": "before",
                "at": [
                  55,
                  150
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    130,
                    20
                  ],
                  [
                    130,
                    140
                  ],
                  [
                    180,
                    140
                  ],
                  [
                    180,
                    20
                  ]
                ]
              },
              {
                "poly": [
                  [
                    130,
                    52
                  ],
                  [
                    130,
                    140
                  ],
                  [
                    180,
                    140
                  ],
                  [
                    180,
                    52
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  155,
                  10,
                  155,
                  118
                ],
                "thin": true
              },
              {
                "circle": [
                  155,
                  125,
                  9
                ],
                "fill": "solid"
              },
              {
                "text": "55 cm³",
                "at": [
                  155,
                  46
                ],
                "anchor": "middle"
              },
              {
                "text": "after",
                "at": [
                  155,
                  150
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Density of the stone",
            "value": 8.0,
            "unit": "g/cm³"
          }
        ],
        "method": [
          {
            "text": "Volume of the stone = 55 − 40 = 15 cm³",
            "sub": "55-40",
            "value": 15.0
          }
        ]
      }
    },
    {
      "id": "measuring-density.p-desc-block",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to find the density of a rectangular block of wood.",
      "modelAnswer": "Measure the mass of the block with a balance.\nMeasure its length, width and height with a ruler and calculate volume = length × width × height.\nCalculate the density = mass ÷ volume.",
      "form": "descriptive"
    },
    {
      "id": "measuring-density.p-desc-milk",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to find the density of milk using a measuring cylinder and a balance.",
      "modelAnswer": "Measure the mass of the empty measuring cylinder with the balance.\nPour some milk into the cylinder, read its volume at eye level, and measure the mass of the cylinder with the milk.\nMass of milk = second mass − first mass, and density = mass of milk ÷ volume of milk.",
      "form": "descriptive"
    },
    {
      "id": "measuring-density.p-prac-key",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student wants to find the density of a metal key. State the apparatus she needs and the two quantities she must measure.",
      "modelAnswer": "She needs a balance and a measuring cylinder with water (and a thread to lower the key in).\nShe must measure the mass of the key and its volume (by displacement).",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-prac-precautions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Suggest three precautions a student should take when measuring the volume of a pebble by displacement in a measuring cylinder.",
      "modelAnswer": "Read the bottom of the meniscus with the eye level with the water surface.\nLower the pebble gently on a thread so that no water splashes out.\nMake sure the pebble is completely under the water and that no air bubbles stick to it.",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-st-ring",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A jeweller tests whether a ring is pure gold. The ring's mass is 9.65 g. When lowered into water in a narrow measuring cylinder, the water level rises by 0.50 cm³. The density of pure gold is 19.3 g/cm³.",
      "parts": [
        {
          "kind": "written",
          "id": "measuring-density.p-st-ring-1",
          "question": "State the volume of the ring.",
          "modelAnswer": "The volume of the ring is 0.50 cm³.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "measuring-density.p-st-ring-2",
          "question": "Calculate the density of the ring.",
          "modelAnswer": "Density = mass ÷ volume = 9.65 ÷ 0.50.\nSo the density of the ring is 19.3 g/cm³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Density of the ring",
                "value": 19.3,
                "unit": "g/cm³"
              }
            ],
            "method": [
              {
                "text": "Uses density = mass ÷ volume: 9.65 ÷ 0.50",
                "eq": "density",
                "sub": "9.65/0.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-density.p-st-ring-3",
          "question": "State whether the ring could be pure gold. Give a reason.",
          "modelAnswer": "Yes, the ring could be pure gold.\nIts density is the same as the density of pure gold, 19.3 g/cm³.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "measuring-density.p-st-ring-4",
          "question": "Why does the jeweller use a narrow measuring cylinder?",
          "options": [
            {
              "text": "Narrow cylinders hold more water",
              "feedback": "They hold less; the point is precision."
            },
            {
              "text": "Its smaller divisions measure the small volume more precisely",
              "correct": true,
              "feedback": "Yes. A small change in volume makes a big change in level."
            },
            {
              "text": "It increases the density of the water",
              "feedback": "The cylinder's shape doesn't change the water's density."
            },
            {
              "text": "A wide cylinder would make the ring float",
              "feedback": "Gold sinks in water whatever the cylinder."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "measuring-density.p-def-method",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain what is meant by the displacement method of measuring volume, and why it is used for irregularly shaped objects.",
      "modelAnswer": "The object is lowered into a liquid and the increase in the liquid level (or the overflow) is measured; this equals the object's volume.\nIt is used because an irregular object has no simple dimensions to measure with a ruler.",
      "form": "definition"
    },
    {
      "id": "measuring-density.p-calc-cylinder",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A solid metal cylinder has a radius of 2.0 cm, a length of 10.0 cm and a mass of 1.00 kg. Calculate its density in g/cm³.",
      "modelAnswer": "Volume = πr²h = π × 2.0² × 10.0, which is 126 cm³.\nMass = 1.00 kg = 1000 g.\nDensity = 1000 ÷ 126, so the density of the cylinder is 7.96 g/cm³ (about 8.0 g/cm³).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Density",
            "value": 7.95775,
            "unit": "g/cm³",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Volume = πr²h = π × 2.0² × 10.0 = 126 cm³",
            "value": 125.664
          },
          {
            "text": "Mass in grams: 1.00 kg = 1000 g",
            "value": 1000.0
          }
        ]
      }
    },
    {
      "id": "measuring-density.p-calc-milk",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An empty beaker has a mass of 120 g. With 250 cm³ of milk in it, the mass is 378 g. Calculate the density of the milk.",
      "modelAnswer": "Mass of milk = 378 − 120 = 258 g.\nDensity = mass ÷ volume = 258 ÷ 250.\nSo the density of the milk is 1.03 g/cm³.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Density of the milk",
            "value": 1.032,
            "unit": "g/cm³"
          }
        ],
        "method": [
          {
            "text": "Mass of milk = 378 − 120 = 258 g",
            "value": 258.0
          },
          {
            "text": "Uses density = mass ÷ volume: 258 ÷ 250",
            "eq": "density",
            "sub": "258/250"
          }
        ]
      }
    },
    {
      "id": "measuring-density.p-desc-eureka",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A sculptor wants the volume of a small irregular statue that is too wide to fit in a measuring cylinder. Describe how a displacement (eureka) can is used to find its volume.",
      "modelAnswer": "Fill the eureka can with water until water just stops dripping from the spout.\nPlace an empty measuring cylinder under the spout.\nLower the statue gently into the can until it is completely under the water, and collect all the water that overflows.\nThe volume of water collected in the measuring cylinder equals the volume of the statue.",
      "form": "descriptive"
    },
    {
      "id": "measuring-density.p-prac-identify",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to identify an unknown metal from its density, given an irregular lump of the metal, a balance, a measuring cylinder, water, thread and a table of densities.",
      "modelAnswer": "Measure the mass of the lump with the balance.\nPartly fill the measuring cylinder with water and read the volume at eye level; lower the lump in on the thread and read the new volume.\nThe volume of the lump is the difference between the two readings; calculate density = mass ÷ volume.\nRepeat and average, then compare the density with the table to identify the metal.",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-prac-sugar",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student tries to find the density of a sugar cube by lowering it into water in a measuring cylinder. Explain the problem with this method and suggest two better ways to find its volume.",
      "modelAnswer": "Sugar dissolves in water, so the volume reading would be wrong (and the cube would shrink).\nThe cube is a regular shape, so its sides could be measured with a ruler and the volume calculated (l × w × h).\nAlternatively, use a liquid in which sugar does not dissolve, such as cooking oil, for the displacement method.",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-short-bubble",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "While measuring the volume of a stone by displacement, an air bubble is trapped under the stone. State and explain the effect on the calculated density.",
      "modelAnswer": "The bubble also displaces water, so the measured volume is larger than the stone's true volume.\nDensity = mass ÷ volume, so a larger volume gives a smaller value.\nThe calculated density is therefore lower than the true density.",
      "form": "short"
    },
    {
      "id": "measuring-density.p-desc-crown",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A museum suspects that a \"gold\" statue is actually silver covered in a thin layer of gold. Describe how its density could be measured without damaging it, and how the result would show the truth. (Gold: 19.3 g/cm³; silver: 10.5 g/cm³)",
      "modelAnswer": "Measure the mass of the statue with an accurate balance.\nFind its volume by displacement: lower it gently on a thread into a full eureka can and collect the overflowing water in a measuring cylinder.\nCalculate the density = mass ÷ volume, repeating to check the measurements.\nIf the density is 19.3 g/cm³, the statue is solid gold.\nIf it is much lower, close to 10.5 g/cm³, the statue is mostly silver with only a thin gold layer.",
      "form": "descriptive"
    },
    {
      "id": "measuring-density.p-prac-cork",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to find the density of a cork, which floats in water. You have a balance, a measuring cylinder, water, a small heavy sinker and thread.",
      "modelAnswer": "Measure the mass of the cork on the balance.\nLower the sinker alone into water in the measuring cylinder and read the volume.\nTie the cork to the sinker, lower both until completely under water, and read the new volume.\nThe cork's volume is the difference between the two readings; its density = mass of cork ÷ its volume.",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-prac-three",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Three students measure the density of the same metal: 7.8, 7.9 and 9.2 g/cm³. Identify the anomalous value, suggest a cause, find the best value, and identify the metal from: aluminium 2.7, iron 7.9, copper 8.9, lead 11.3 g/cm³.",
      "modelAnswer": "The anomalous value is 9.2 g/cm³, which is much larger than the other two.\nIt could be caused by measuring too small a volume, for example if water splashed out before the second reading.\nThe best value is the average of the other two: (7.8 + 7.9) ÷ 2 = 7.85 g/cm³.\nThis is closest to 7.9 g/cm³, so the metal is iron.",
      "form": "practical"
    },
    {
      "id": "measuring-density.p-st-crown",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "Legend says a king asked a scientist to test whether his crown was pure gold. The crown has a mass of 1.00 kg. Lowered into a full container of water, it displaces 60 cm³. (Gold: 19.3 g/cm³; silver: 10.5 g/cm³)",
      "parts": [
        {
          "kind": "written",
          "id": "measuring-density.p-st-crown-1",
          "question": "Calculate the density of the crown.",
          "modelAnswer": "Density = 1000 g ÷ 60 cm³.\nSo the density of the crown is 16.7 g/cm³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Density of the crown",
                "value": 16.6667,
                "unit": "g/cm³"
              }
            ],
            "method": [
              {
                "text": "Mass in grams ÷ volume: 1000 ÷ 60",
                "eq": "density",
                "sub": "1000/60"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-density.p-st-crown-2",
          "question": "Calculate the volume a 1.00 kg crown of pure gold would displace.",
          "modelAnswer": "V = m ÷ ρ = 1000 ÷ 19.3.\nSo a pure gold crown would displace 51.8 cm³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Volume of a pure gold crown",
                "value": 51.8135,
                "unit": "cm³"
              }
            ],
            "method": [
              {
                "text": "Uses V = m ÷ ρ: 1000 ÷ 19.3",
                "eq": "density",
                "sub": "1000/19.3"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-density.p-st-crown-3",
          "question": "Explain what the results show about the crown.",
          "modelAnswer": "The crown's density (16.7 g/cm³) is less than that of gold, so it is not pure gold.\nIt must contain some less dense metal, such as silver, which makes its volume larger for the same mass.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "measuring-density.p-st-crown-4",
          "question": "Suggest why it is easier to detect the difference using a large crown than a small ring.",
          "modelAnswer": "The crown displaces a large volume, so the difference (60 against 52 cm³) is easy to measure.\nFor a small ring the difference in volume would be tiny, smaller than the reading error of a measuring cylinder.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "measuring-density.p-m-irregular",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which apparatus is needed to find the volume of an irregularly shaped stone?",
      "options": [
        {
          "text": "A ruler only",
          "feedback": "An irregular shape has no simple dimensions."
        },
        {
          "text": "A newton meter",
          "feedback": "That gives weight."
        },
        {
          "text": "A measuring cylinder with water",
          "correct": true,
          "feedback": "Yes. Volume by displacement."
        },
        {
          "text": "A balance",
          "feedback": "That gives mass, not volume."
        }
      ]
    },
    {
      "id": "measuring-density.p-m-displace",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 70 g metal nut makes the water in a measuring cylinder rise from 25 cm³ to 33 cm³. What is its density?",
      "options": [
        {
          "text": "2.8 g/cm³",
          "feedback": "That divides by 25 cm³; use the change in level."
        },
        {
          "text": "560 g/cm³",
          "feedback": "That multiplies."
        },
        {
          "text": "2.1 g/cm³",
          "feedback": "That divides by 33 cm³; use the change in level."
        },
        {
          "text": "8.75 g/cm³",
          "correct": true,
          "feedback": "Yes. Volume = 8 cm³; 70 ÷ 8 = 8.75 g/cm³."
        }
      ]
    },
    {
      "id": "measuring-density.p-m-liquid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An empty beaker has a mass of 50 g. With 100 cm³ of a liquid in it, the mass is 130 g. What is the liquid's density?",
      "options": [
        {
          "text": "0.80 g/cm³",
          "correct": true,
          "feedback": "Yes. Mass of liquid = 80 g; 80 ÷ 100 = 0.80 g/cm³."
        },
        {
          "text": "1.25 g/cm³",
          "feedback": "That's 100 ÷ 80, upside down."
        },
        {
          "text": "0.50 g/cm³",
          "feedback": "That uses the empty beaker's mass."
        },
        {
          "text": "1.3 g/cm³",
          "feedback": "That includes the beaker's mass."
        }
      ]
    },
    {
      "id": "measuring-density.p-m-bubble",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An air bubble clings to a stone while its volume is measured by displacement. How does this affect the calculated density?",
      "options": [
        {
          "text": "The density cannot be calculated",
          "feedback": "It can, but it will be too small."
        },
        {
          "text": "It is too small",
          "correct": true,
          "feedback": "Yes. The measured volume is too large, so mass ÷ volume is too small."
        },
        {
          "text": "It is too large",
          "feedback": "The bubble increases the volume reading, which decreases the density."
        },
        {
          "text": "No effect",
          "feedback": "The bubble displaces water too."
        }
      ]
    },
    {
      "id": "measuring-density.p-x-displacement",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A stone is lowered into the measuring cylinder. The diagram shows the water level before (dashed) and after. What is the volume of the stone?",
      "answer": 12,
      "tolerance": 0.5,
      "explanation": "The level rises from 40 cm³ to 52 cm³, so the stone's volume is 52 − 40 = 12 cm³.",
      "form": "practical",
      "unit": "cm³",
      "units": [
        "ml",
        "cm3"
      ],
      "figure": {
        "alt": "A measuring cylinder scaled from 30 to 60 cm³, with a mark every 1 cm³ and numbers every 5 cm³. The bottom of the water's meniscus is at 52 cm³. A dashed line marks the earlier level of 40 cm³.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 220,
            "items": [
              {
                "poly": [
                  [
                    70,
                    8
                  ],
                  [
                    70,
                    212
                  ],
                  [
                    130,
                    212
                  ],
                  [
                    130,
                    8
                  ]
                ]
              },
              {
                "poly": [
                  [
                    70,
                    212
                  ],
                  [
                    70,
                    61.20000000000002
                  ],
                  [
                    85,
                    64.20000000000002
                  ],
                  [
                    100,
                    65.20000000000002
                  ],
                  [
                    115,
                    64.20000000000002
                  ],
                  [
                    130,
                    61.20000000000002
                  ],
                  [
                    130,
                    212
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  70,
                  206.0,
                  86,
                  206.0
                ],
                "thin": true
              },
              {
                "text": "30",
                "at": [
                  64,
                  210.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  199.6,
                  78,
                  199.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  193.2,
                  78,
                  193.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  186.8,
                  78,
                  186.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  180.4,
                  78,
                  180.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  174.0,
                  86,
                  174.0
                ],
                "thin": true
              },
              {
                "text": "35",
                "at": [
                  64,
                  178.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  167.6,
                  78,
                  167.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  161.2,
                  78,
                  161.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  154.8,
                  78,
                  154.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  148.4,
                  78,
                  148.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  142.0,
                  86,
                  142.0
                ],
                "thin": true
              },
              {
                "text": "40",
                "at": [
                  64,
                  146.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  135.60000000000002,
                  78,
                  135.60000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  129.2,
                  78,
                  129.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  122.8,
                  78,
                  122.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  116.4,
                  78,
                  116.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  110.0,
                  86,
                  110.0
                ],
                "thin": true
              },
              {
                "text": "45",
                "at": [
                  64,
                  114.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  103.6,
                  78,
                  103.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  97.2,
                  78,
                  97.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  90.80000000000001,
                  78,
                  90.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  84.4,
                  78,
                  84.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  78.0,
                  86,
                  78.0
                ],
                "thin": true
              },
              {
                "text": "50",
                "at": [
                  64,
                  82.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  71.60000000000002,
                  78,
                  71.60000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  65.20000000000002,
                  78,
                  65.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  58.79999999999998,
                  78,
                  58.79999999999998
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  52.39999999999998,
                  78,
                  52.39999999999998
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  46.0,
                  86,
                  46.0
                ],
                "thin": true
              },
              {
                "text": "55",
                "at": [
                  64,
                  50.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  39.599999999999994,
                  78,
                  39.599999999999994
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  33.19999999999999,
                  78,
                  33.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  26.80000000000001,
                  78,
                  26.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  20.400000000000006,
                  78,
                  20.400000000000006
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  14.0,
                  86,
                  14.0
                ],
                "thin": true
              },
              {
                "text": "60",
                "at": [
                  64,
                  18.0
                ],
                "anchor": "end"
              },
              {
                "text": "cm³",
                "at": [
                  138,
                  18
                ]
              },
              {
                "line": [
                  136,
                  142.0,
                  160,
                  142.0
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "before",
                "at": [
                  162,
                  146.0
                ]
              },
              {
                "text": "after",
                "at": [
                  162,
                  69.20000000000002
                ]
              },
              {
                "line": [
                  136,
                  65.20000000000002,
                  160,
                  65.20000000000002
                ],
                "thin": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-density.p-x-precision",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A measuring cylinder has 1 cm³ divisions. Which reading is recorded correctly?",
      "options": [
        {
          "text": "64.5",
          "feedback": "A reading must include its unit."
        },
        {
          "text": "64.53 cm³",
          "feedback": "That claims far more precision than 1 cm³ divisions allow."
        },
        {
          "text": "about 60 cm³",
          "feedback": "That throws away the precision the scale gives."
        },
        {
          "text": "64.5 cm³",
          "correct": true,
          "feedback": "Yes. Readings can be taken to half a division, with the unit."
        }
      ],
      "form": "practical"
    },
    {
      "id": "measuring-density.p-x-liquid",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "An empty measuring cylinder has a mass of 48.6 g. With 50.0 cm³ of oil in it, the mass is 92.1 g. Calculate the density of the oil.",
      "answer": 0.87,
      "tolerance": 0.005,
      "explanation": "Mass of oil = 92.1 − 48.6 = 43.5 g. Density = 43.5 ÷ 50.0 = 0.87 g/cm³ (0.870 to 3 significant figures).",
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
      "id": "measuring-density.p-x-liquid-graph",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "Different volumes of a liquid are poured into a measuring cylinder, and the total mass of the cylinder and liquid is recorded each time. Plot total mass against volume, draw the line of best fit and find its gradient.",
      "points": [
        [
          10,
          58.2
        ],
        [
          20,
          66.9
        ],
        [
          30,
          75.6
        ],
        [
          40,
          84.3
        ],
        [
          50,
          93.0
        ]
      ],
      "x": {
        "label": "volume of liquid / cm³",
        "max": 60,
        "step": 10
      },
      "y": {
        "label": "total mass / g",
        "max": 100,
        "step": 10,
        "min": 40
      },
      "gradientMeaning": "the density of the liquid",
      "explanation": "The gradient is the extra mass for each extra cm³ of liquid, which is its density: about 0.87 g/cm³. The line meets the mass axis at about 49.5 g, the mass of the empty cylinder.",
      "form": "practical",
      "table": [
        [
          "10",
          "58.2"
        ],
        [
          "20",
          "66.9"
        ],
        [
          "30",
          "75.6"
        ],
        [
          "40",
          "84.3"
        ],
        [
          "50",
          "93.0"
        ]
      ],
      "gradientUnit": "g/cm³"
    },
    {
      "id": "measuring-density.p-d-total-mass",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "The graph shows the total mass of a measuring cylinder and liquid against the volume of liquid. Use it to find the density of the liquid.",
      "answer": 0.87,
      "tolerance": 0.02,
      "explanation": "The line rises from 50 g (the empty cylinder) to 93.5 g as 50 cm³ is added: density = gradient = 43.5 g ÷ 50 cm³ = 0.87 g/cm³.",
      "form": "diagram",
      "unit": "g/cm³",
      "figure": {
        "alt": "Graph of total mass of a measuring cylinder and liquid against volume of liquid: a straight line from (0 cm³, 50 g) to (50 cm³, 93.5 g).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "volume of liquid / cm³",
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
              "label": "total mass / g",
              "max": 100,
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
                    50
                  ],
                  [
                    50,
                    93.5
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-density.p-d-mv-panels",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student plots the total mass of a cylinder and its liquid against the volume of liquid in it. Which graph will she get?",
      "options": [
        {
          "text": "(d)",
          "feedback": "Adding liquid can't reduce the mass."
        },
        {
          "text": "(a)",
          "feedback": "That would be the mass of the liquid alone, which starts at zero."
        },
        {
          "text": "(b)",
          "correct": true,
          "feedback": "Yes. A straight line sloping up, starting at the mass of the empty cylinder, not zero."
        },
        {
          "text": "(c)",
          "feedback": "The total mass rises as liquid is added."
        }
      ],
      "figure": {
        "alt": "Four graphs of mass against volume. (a) a straight line from the origin sloping up. (b) a straight line sloping up from a point above the origin. (c) a horizontal line. (d) a straight line sloping down.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 10
            },
            "y": {
              "label": "m",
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
                    10,
                    8
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 10
            },
            "y": {
              "label": "m",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    4
                  ],
                  [
                    10,
                    9
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 10
            },
            "y": {
              "label": "m",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    5
                  ],
                  [
                    10,
                    5
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 10
            },
            "y": {
              "label": "m",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    8
                  ],
                  [
                    10,
                    2
                  ]
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
