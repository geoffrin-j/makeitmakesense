import type { Topic } from "../../schema";

export const pressure: Topic = {
  id: "pressure",
  title: "Pressure",
  summary: "Snowshoes stop you sinking; a drawing pin goes in with a gentle push. Same force, different area, very different pressure.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You push a drawing pin into a cork board with your thumb. The pin's point is tiny; its head is wide."],
      question: {
        kind: "mcq",
        id: "pressure.pin",
        question: "Why does the point go into the board but the head doesn't hurt your thumb?",
        options: [
          { text: "The same force acts on a tiny area at the point and a large area at the head", correct: true, feedback: "Yes. Small area → huge pressure at the point; large area → small pressure on your thumb." },
          { text: "The force at the point is bigger than at your thumb", feedback: "The force is the same all the way through the pin. What differs is the area it acts on." },
          { text: "Cork is soft and thumbs are hard", feedback: "The key is the area: spread the force out and the pressure is low; focus it and the pressure is high." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Pressure** tells you how concentrated a force is: how much force acts on each unit of area.",
        "Pressure = force ÷ area: $p = \\dfrac{F}{A}$. With force in newtons and area in m², pressure is in **pascals** (Pa). 1 Pa = 1 N/m². You'll also see N/cm² and kPa.",
        "More force on the same area: more pressure. The same force on a bigger area: less pressure.",
      ],
    },
    {
      type: "name-it",
      term: "Pressure",
      statement: "Pressure is force per unit area.",
      formula: "p = \\frac{F}{A} \\qquad \\text{unit: pascal (Pa) = N/m}^2",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pressure.snowshoes",
        question: "A 600 N person stands on snow. Each boot has an area of 0.030 m². Each snowshoe has an area of 0.15 m². Standing on both feet, what is the pressure on the snow with boots, and with snowshoes?",
        options: [
          { text: "10 000 Pa with boots; 2000 Pa with snowshoes", correct: true, feedback: "Yes. Boots: 600 ÷ 0.060 = 10 000 Pa. Snowshoes: 600 ÷ 0.30 = 2000 Pa. Five times the area, a fifth of the pressure." },
          { text: "20 000 Pa with boots; 4000 Pa with snowshoes", feedback: "That uses one boot's area. Standing on both feet, the force is spread over twice the area." },
          { text: "The same, because the weight is the same", feedback: "Same force, but spread over a bigger area: lower pressure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Everyday examples: **large area, low pressure**: tractor tyres and tank tracks on soft ground, snowshoes, wide shoulder straps, foundations of buildings, a bed of nails.",
        "**Small area, high pressure**: knife blades, needles, nails, stiletto heels on soft floors, ice-skate blades.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "pressure.brick",
        question: "A brick rests on a table, first on its large face, then standing on its small end. Which statement is correct?",
        options: [
          { text: "The force on the table is the same; the pressure is larger on the small end", correct: true, feedback: "Yes. The force is the brick's weight either way. Smaller area, larger pressure." },
          { text: "The force is larger on the small end", feedback: "The force is the brick's weight, which doesn't change. It's the pressure that changes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An elephant of weight 48 000 N stands on four feet, each with an area of 0.12 m². A woman of weight 600 N stands on one stiletto heel of area 1.0 cm². Compare the pressures.",
      steps: [
        "Elephant: total area = 4 × 0.12 = 0.48 m². $p = \\dfrac{48\\,000}{0.48}$ $= 100\\,000$ Pa.",
        "Heel: area = 1.0 cm² = 1.0 × 10⁻⁴ m². $p = \\dfrac{600}{1.0 \\times 10^{-4}}$ $= 6\\,000\\,000$ Pa.",
        "The heel's pressure is 60 times larger, which is why stilettos dent wooden floors.",
      ],
      answer: "Elephant: 1.0 × 10⁵ Pa; stiletto heel: 6.0 × 10⁶ Pa, 60 times more.",
    },
    {
      type: "explain-it",
      id: "pressure.teach",
      prompt: "Teach it: explain what pressure is and why tractors have very wide tyres while knives have very thin edges.",
      modelAnswer:
        "Pressure is force per unit area, p = F/A, measured in pascals (N/m²). For the same force, a larger area gives a lower pressure and a smaller area gives a higher pressure. Tractors have wide tyres so their large weight is spread over a large area, giving a low pressure, so they don't sink into soft ground. A knife has a very thin edge, so the force from your hand acts on a tiny area, giving a very high pressure that cuts easily.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "pressure.exam-calc",
          question: "A force of 50 N acts on an area of 0.25 m². What is the pressure?",
          options: [
            { text: "200 Pa", correct: true, feedback: "Yes. 50 ÷ 0.25 = 200 Pa." },
            { text: "12.5 Pa", feedback: "That multiplies. Pressure = force ÷ area." },
            { text: "0.005 Pa", feedback: "That's area ÷ force." },
            { text: "50.25 Pa", feedback: "Divide force by area." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pressure.exam-define",
          question: "Define pressure. [1]",
          modelAnswer: "Pressure is force per unit area.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pressure.exam-straps",
          question: "Explain why a heavy school bag is more comfortable with wide straps than with thin straps. [2]",
          modelAnswer:
            "The weight of the bag (the force on the shoulders) is the same in both cases.\nWide straps spread the force over a larger area, so the pressure on the shoulders is smaller.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pressure", meaning: "Force per unit area." },
        { term: "Pascal", meaning: "A pressure of one newton per square metre." },
      ],
      formulas: [{ tex: "p = \\frac{F}{A}", note: "F = pA; A = F/p.", units: "Pa (N/m²)" }],
      points: [
        "Same force, bigger area: less pressure. Same force, smaller area: more pressure.",
        "1 cm² = 10⁻⁴ m², so 1 N/cm² = 10 000 Pa.",
        "Low pressure: snowshoes, wide tyres, foundations. High pressure: knives, needles, nails.",
      ],
      mistakes: [
        "Don't forget to add up the areas of all the feet, wheels or legs in contact.",
        "Don't use cm² with N and call the answer Pa: convert to m².",
      ],
      examTips: [
        "Everyday-example questions: say which quantity (force or area) is the same and which changes.",
        "Give the answer in Pa unless asked for another unit.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pressure.p-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A crate of weight 600 N rests on a floor. The area in contact with the floor is 2.0 m². What pressure does it exert?",
      "options": [
        {
          "text": "0.0033 Pa",
          "feedback": "That's area ÷ force."
        },
        {
          "text": "1200 Pa",
          "feedback": "That multiplies. Pressure = force ÷ area."
        },
        {
          "text": "300 Pa",
          "correct": true,
          "feedback": "Yes. p = F ÷ A = 600 ÷ 2.0."
        },
        {
          "text": "602 Pa",
          "feedback": "Divide force by area."
        }
      ]
    },
    {
      "id": "pressure.p-def-pressure",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define pressure.",
      "modelAnswer": "Pressure is force per unit area.",
      "form": "definition"
    },
    {
      "id": "pressure.p-def-pascal",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a pressure of 1 pascal.",
      "modelAnswer": "A pressure of 1 pascal is a force of 1 newton acting on an area of 1 square metre (1 Pa = 1 N/m²).",
      "form": "definition"
    },
    {
      "id": "pressure.p-short-knife",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a sharp knife cuts more easily than a blunt one.",
      "modelAnswer": "A sharp knife has a much smaller area at its cutting edge.\nThe same force on a smaller area gives a larger pressure, so it cuts more easily.",
      "form": "short"
    },
    {
      "id": "pressure.p-calc-box",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A box of weight 400 N rests on a base of area 0.50 m². Calculate the pressure on the floor.",
      "modelAnswer": "p = F ÷ A = 400 ÷ 0.50.\nSo the pressure on the floor is 800 Pa.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Pressure",
            "value": 800.0,
            "unit": "Pa"
          }
        ],
        "method": [
          {
            "text": "Uses p = F ÷ A: 400 ÷ 0.50",
            "eq": "pressure",
            "sub": "400/0.5"
          }
        ]
      }
    },
    {
      "id": "pressure.p-calc-force",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Air in a tyre exerts a pressure of 2000 Pa above atmospheric on a patch of area 0.30 m². Calculate the force on the patch.",
      "modelAnswer": "F = pA = 2000 × 0.30.\nSo the force on the patch is 600 N.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Force",
            "value": 600.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Uses F = pA: 2000 × 0.30",
            "eq": "pressure",
            "sub": "2000*0.3"
          }
        ]
      }
    },
    {
      "id": "pressure.p-desc-tyres",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain why tractors have wide tyres and why people wear snowshoes on deep snow.",
      "modelAnswer": "The weight of the tractor or person is a large force that has to be supported.\nWide tyres and snowshoes spread this force over a large area.\nThis gives a low pressure on the ground, so they do not sink into soft mud or snow.",
      "form": "descriptive"
    },
    {
      "id": "pressure.p-prac-feet",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a student could estimate the pressure she exerts on the floor when standing on both feet.",
      "modelAnswer": "Measure her weight with bathroom scales (mass × 9.8 N/kg).\nDraw round both feet on squared paper and count the squares to find the area of contact, converting it to m².\nCalculate the pressure = weight ÷ total area.",
      "form": "practical"
    },
    {
      "id": "pressure.p-st-brick",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A brick has a weight of 24 N. Its faces measure 0.20 m × 0.10 m (largest), 0.20 m × 0.06 m and 0.10 m × 0.06 m (smallest).",
      "parts": [
        {
          "kind": "written",
          "id": "pressure.p-st-brick-1",
          "question": "Calculate the area of the largest face.",
          "modelAnswer": "Area = 0.20 × 0.10 = 0.020 m².",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Area of the largest face",
                "value": 0.02,
                "unit": "m²"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-brick-2",
          "question": "Calculate the pressure on the floor when the brick rests on its largest face.",
          "modelAnswer": "p = F ÷ A = 24 ÷ 0.020.\nSo the pressure on the floor is 1200 Pa.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Pressure",
                "value": 1200.0,
                "unit": "Pa",
                "ecf": "24 / p1"
              }
            ],
            "method": [
              {
                "text": "Uses p = F ÷ A: 24 ÷ 0.020",
                "eq": "pressure",
                "sub": "24/0.02"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-brick-3",
          "question": "State, with a reason, on which face the brick exerts the greatest pressure.",
          "modelAnswer": "On its smallest face (0.10 m × 0.06 m).\nThe weight is the same, so the smallest area gives the greatest pressure.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "pressure.p-cm2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A force of 50 N acts on an area of 2.0 cm². What is the pressure in pascals?",
      "options": [
        {
          "text": "2500 Pa",
          "feedback": "1 cm² = 10⁻⁴ m², not 10⁻² m²."
        },
        {
          "text": "100 Pa",
          "feedback": "That multiplies force by area."
        },
        {
          "text": "250 000 Pa",
          "correct": true,
          "feedback": "Yes. 2.0 cm² = 2.0 × 10⁻⁴ m²; 50 ÷ 0.0002 = 250 000 Pa."
        },
        {
          "text": "25 Pa",
          "feedback": "That's in N/cm². Convert the area to m² first."
        }
      ]
    },
    {
      "id": "pressure.p-def-meaning",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define pressure, and explain what is meant by \"the pressure of the air in a car tyre is 200 kPa above atmospheric\".",
      "modelAnswer": "Pressure is force per unit area.\nIt means the air in the tyre pushes outwards with an extra force of 200 000 N on every square metre of the tyre's inside surface.",
      "form": "definition"
    },
    {
      "id": "pressure.p-short-pin",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A drawing pin has a sharp point and a wide, flat head. Explain why each end is shaped as it is.",
      "modelAnswer": "The sharp point has a tiny area, so the force from the thumb gives a very large pressure that pushes it into the board.\nThe wide head spreads the same force over a large area, so the pressure on the thumb is small and doesn't hurt.",
      "form": "short"
    },
    {
      "id": "pressure.p-calc-table",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A table of weight 360 N stands on four legs, each with an end area of 4.0 cm². Calculate the pressure under the legs in pascals.",
      "modelAnswer": "Total area = 4 × 4.0 = 16 cm² = 1.6 × 10⁻³ m².\nPressure = force ÷ area = 360 ÷ 1.6 × 10⁻³.\nSo the pressure under the legs is 225 000 Pa (2.25 × 10⁵ Pa).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Pressure under the legs",
            "value": 225000.0,
            "unit": "Pa",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Total area 16 cm² = 1.6 × 10⁻³ m²",
            "value": 0.0016
          },
          {
            "text": "Uses p = F ÷ A: 360 ÷ 1.6 × 10⁻³",
            "eq": "pressure",
            "sub": [
              "360/0.0016",
              "360/1.6e-3"
            ]
          }
        ]
      }
    },
    {
      "id": "pressure.p-desc-heels",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Some museums ban stiletto heels because they dent wooden floors, although elephants (on the same floor) would not. Explain this using pressure, and suggest a design change to reduce the damage.",
      "modelAnswer": "Pressure = force ÷ area, so the damage depends on the area as well as the weight.\nA stiletto heel has a tiny area, so even a person's moderate weight produces a very large pressure that dents the wood.\nAn elephant's feet are huge, so its much larger weight is spread over a large area, giving a lower pressure.\nWider heels, or rubber caps that increase the contact area, would reduce the pressure and the damage.",
      "form": "descriptive"
    },
    {
      "id": "pressure.p-prac-sand",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an investigation into how the contact area of a block affects how far it sinks into a tray of sand.",
      "modelAnswer": "The independent variable is the contact area (use the different faces of the block, or blocks of equal weight with different base areas).\nThe dependent variable is the depth of the dent in the sand, measured with a ruler.\nKeep the weight of the block, the type of sand and how level and loosely packed it is the same each time.\nRepeat each test three times and average; a smaller area (higher pressure) should give a deeper dent.",
      "form": "practical"
    },
    {
      "id": "pressure.p-st-forklift",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A crate of mass 450 kg is placed on a warehouse floor. Its base measures 1.5 m × 1.0 m. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "pressure.p-st-forklift-1",
          "question": "Calculate the weight of the crate.",
          "modelAnswer": "W = mg = 450 × 9.8.\nSo the weight of the crate is 4410 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 4410.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 450 × 9.8",
                "eq": "weight",
                "sub": "450*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-forklift-2",
          "question": "Calculate the pressure of the crate on the floor.",
          "modelAnswer": "Area = 1.5 × 1.0 = 1.5 m², so p = 4410 ÷ 1.5.\nSo the pressure on the floor is 2940 Pa.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Pressure on the floor",
                "value": 2940.0,
                "unit": "Pa",
                "ecf": "p1 / 1.5"
              }
            ],
            "method": [
              {
                "text": "Area 1.5 m²; uses p = F ÷ A: 4410 ÷ 1.5",
                "eq": "pressure",
                "sub": "4410/1.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-forklift-3",
          "question": "The crate is then lifted on a forklift that stands on four wheels, each with a contact area of 0.020 m². The forklift weighs 25 000 N. Calculate the pressure under the wheels.",
          "modelAnswer": "Total force = 25 000 + 4410 = 29 410 N.\nTotal area = 4 × 0.020 = 0.080 m².\nSo the pressure under the wheels is 29 410 ÷ 0.080 = 368 000 Pa (about 3.7 × 10⁵ Pa).",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Pressure under the wheels",
                "value": 367625.0,
                "unit": "Pa",
                "ecf": "(25000 + p1) / 0.08"
              }
            ],
            "method": [
              {
                "text": "Total force = 25 000 + 4410 = 29 410 N",
                "value": 29410.0,
                "ecf": "25000 + p1"
              },
              {
                "text": "Total area = 4 × 0.020 = 0.080 m²",
                "value": 0.08
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "pressure.p-def-units",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define pressure and state its SI unit. Show that a pressure of 1 N/cm² is equal to 10 000 Pa.",
      "modelAnswer": "Pressure is force per unit area, and its SI unit is the pascal (Pa), equal to 1 N/m².\n1 m² = 100 cm × 100 cm = 10 000 cm², so 1 cm² = 10⁻⁴ m².\nSo 1 N/cm² = 1 N ÷ 10⁻⁴ m² = 10 000 Pa.",
      "form": "definition"
    },
    {
      "id": "pressure.p-calc-block",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A concrete block measures 0.40 m × 0.20 m × 0.10 m and has a density of 2400 kg/m³. Calculate the maximum and minimum pressures it can exert on the ground. ($g$ = 9.8 N/kg)",
      "modelAnswer": "Volume = 0.40 × 0.20 × 0.10 = 0.0080 m³, so mass = 2400 × 0.0080 = 19.2 kg.\nWeight = 19.2 × 9.8 = 188 N.\nMaximum pressure, on the smallest face (0.20 × 0.10 = 0.020 m²): 188 ÷ 0.020 = 9400 Pa.\nMinimum pressure, on the largest face (0.40 × 0.20 = 0.080 m²): 188 ÷ 0.080 = 2350 Pa.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Maximum pressure",
            "value": 9408.0,
            "unit": "Pa"
          },
          {
            "label": "Minimum pressure",
            "value": 2352.0,
            "unit": "Pa"
          }
        ],
        "method": [
          {
            "text": "Mass = 2400 × 0.0080 = 19.2 kg",
            "eq": "density",
            "value": 19.2
          },
          {
            "text": "Weight = 19.2 × 9.8 = 188 N",
            "eq": "weight",
            "value": 188.16
          }
        ]
      }
    },
    {
      "id": "pressure.p-desc-designs",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain, using the idea of pressure, the design of each of the following: ice-skate blades, camels' large flat feet, the pointed tip of a nail, the wide concrete foundations of a tall building, and the wide straps on a heavy rucksack.",
      "modelAnswer": "Ice skates have very thin blades, so the skater's weight acts on a tiny area, giving a large pressure on the ice.\nCamels have large flat feet, which spread their weight over a large area, giving a low pressure so they don't sink into sand.\nA nail's pointed tip has a tiny area, so the hammer's force produces a very large pressure that drives it into the wood.\nWide foundations spread a building's huge weight over a large area of ground, keeping the pressure low enough that the ground doesn't sink.\nWide rucksack straps spread the bag's weight over a larger area of the shoulders, reducing the pressure and discomfort.",
      "form": "descriptive"
    },
    {
      "id": "pressure.p-prac-feet-eval",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student finds the pressure under her feet by drawing round one foot on centimetre-squared paper and counting only the complete squares. Evaluate her method and suggest improvements.",
      "modelAnswer": "Counting only complete squares underestimates the area, so her calculated pressure is too high.\nShe should count squares that are half or more inside the outline as whole squares and ignore smaller parts.\nIf she stands on both feet, she must double the area of one foot (or draw both).\nThe outline includes parts of the foot that don't touch the floor (the arch), so she could use an inked footprint for a better area.",
      "form": "practical"
    },
    {
      "id": "pressure.p-st-column",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A concrete pillar supports part of a bridge. The pillar and its load have a total weight of 2.4 × 10⁶ N. The ground can safely take a maximum pressure of 2.0 × 10⁵ Pa.",
      "parts": [
        {
          "kind": "written",
          "id": "pressure.p-st-column-1",
          "question": "Calculate the minimum base area needed for the pillar.",
          "modelAnswer": "A = F ÷ p = 2.4 × 10⁶ ÷ 2.0 × 10⁵.\nSo the minimum base area needed is 12 m².",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Minimum base area",
                "value": 12.0,
                "unit": "m²"
              }
            ],
            "method": [
              {
                "text": "Uses A = F ÷ p: 2.4 × 10⁶ ÷ 2.0 × 10⁵",
                "eq": "pressure",
                "sub": [
                  "2.4e6/2e5",
                  "2400000/200000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-column-2",
          "question": "The pillar's square foundation has sides of 4.0 m. Calculate the pressure on the ground.",
          "modelAnswer": "Area = 4.0 × 4.0 = 16 m², so p = 2.4 × 10⁶ ÷ 16.\nSo the pressure on the ground is 1.5 × 10⁵ Pa.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Pressure on the ground",
                "value": 150000.0,
                "unit": "Pa"
              }
            ],
            "method": [
              {
                "text": "Area = 4.0 × 4.0 = 16 m²",
                "value": 16.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "pressure.p-st-column-3",
          "question": "Explain whether this foundation is safe.",
          "modelAnswer": "Yes: 1.5 × 10⁵ Pa is less than the maximum safe pressure of 2.0 × 10⁵ Pa.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "pressure.p-st-column-4",
          "question": "Suggest why engineers build foundations wider than the minimum area.",
          "modelAnswer": "A wider base reduces the pressure further, giving a safety margin.\nThe load may increase (heavy traffic) or the ground may be weaker after rain, so extra area keeps it safe.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "pressure.p-m-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 200 N crate rests on an area of 0.50 m². What pressure does it exert?",
      "options": [
        {
          "text": "100 Pa",
          "feedback": "That multiplies."
        },
        {
          "text": "200.5 Pa",
          "feedback": "Divide force by area."
        },
        {
          "text": "0.0025 Pa",
          "feedback": "That's A ÷ F."
        },
        {
          "text": "400 Pa",
          "correct": true,
          "feedback": "Yes. 200 ÷ 0.50."
        }
      ]
    },
    {
      "id": "pressure.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which unit is equal to the pascal?",
      "options": [
        {
          "text": "kg/m³",
          "feedback": "That's density."
        },
        {
          "text": "N/m²",
          "correct": true,
          "feedback": "Yes. Force per unit area."
        },
        {
          "text": "N m",
          "feedback": "That's a moment (or a joule)."
        },
        {
          "text": "N/m",
          "feedback": "That's a spring constant unit."
        }
      ]
    },
    {
      "id": "pressure.p-m-tyres",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do tractors have wide tyres?",
      "options": [
        {
          "text": "To make the tractor go faster",
          "feedback": "It's about pressure on soft ground."
        },
        {
          "text": "To increase the pressure on the ground",
          "feedback": "Wide tyres lower the pressure."
        },
        {
          "text": "To spread the weight over a large area, reducing pressure",
          "correct": true,
          "feedback": "Yes. So they don't sink into soft ground."
        },
        {
          "text": "To make the tractor lighter",
          "feedback": "Tyre width doesn't reduce weight."
        }
      ]
    },
    {
      "id": "pressure.p-m-cm2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A force of 30 N acts on an area of 3.0 cm². What is the pressure?",
      "options": [
        {
          "text": "10 Pa",
          "feedback": "That's N/cm²; convert the area to m²."
        },
        {
          "text": "100 000 Pa",
          "correct": true,
          "feedback": "Yes. 3.0 cm² = 3.0 × 10⁻⁴ m²; 30 ÷ 0.0003."
        },
        {
          "text": "1000 Pa",
          "feedback": "1 cm² = 10⁻⁴ m², not 10⁻² m²."
        },
        {
          "text": "90 Pa",
          "feedback": "That multiplies."
        }
      ]
    },
    {
      "id": "pressure.p-m-force",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A pressure of 5000 Pa acts on an area of 0.20 m². What force does it produce?",
      "options": [
        {
          "text": "5000 N",
          "feedback": "Multiply by the area."
        },
        {
          "text": "25 000 N",
          "feedback": "That's p ÷ A."
        },
        {
          "text": "1000 N",
          "correct": true,
          "feedback": "Yes. F = pA."
        },
        {
          "text": "0.000040 N",
          "feedback": "That's A ÷ p."
        }
      ]
    },
    {
      "id": "pressure.p-m-brick",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A brick can rest on any of its faces. On which face does it exert the least pressure?",
      "options": [
        {
          "text": "Its largest face",
          "correct": true,
          "feedback": "Yes. Same weight over the largest area."
        },
        {
          "text": "It is the same on every face",
          "feedback": "The area changes, so the pressure changes."
        },
        {
          "text": "Its smallest face",
          "feedback": "That gives the greatest pressure."
        },
        {
          "text": "Its heaviest face",
          "feedback": "The weight is the same whatever the face."
        }
      ]
    },
    {
      "id": "pressure.p-x-feet",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student of weight 540 N stands on both feet. The total area of her feet in contact with the floor is 0.030 m². Calculate the pressure on the floor.",
      "answer": 18000,
      "tolerance": 50,
      "explanation": "p = F ÷ A = 540 ÷ 0.030 = 18 000 Pa.",
      "form": "practical",
      "unit": "Pa",
      "units": [
        "N/m²"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "pressure.p-x-area",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A footprint drawn on centimetre-squared paper covers 120 squares. What is its area in m²?",
      "answer": 0.012,
      "tolerance": 0.0002,
      "explanation": "120 squares × 1 cm² = 120 cm². 1 m² = 10 000 cm², so 120 cm² = 120 ÷ 10 000 = 0.0120 m².",
      "form": "practical",
      "unit": "m²",
      "units": [
        "m2"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
  ],
  // practice-bank:end
};
