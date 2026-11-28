import type { Topic } from "../../schema";

export const diffusionAndMass: Topic = {
  id: "diffusion-and-mass",
  title: "Diffusion and relative molecular mass",
  summary: "Extended: ammonia and hydrogen chloride race along a glass tube, and the white ring shows who won. Lighter molecules diffuse faster.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: [
        "**Extended:** cotton wool soaked in ammonia solution goes into one end of a long glass tube, and cotton wool soaked in hydrochloric acid into the other. Both give off gases, which diffuse along the tube.",
        "Where they meet, they react to make a white solid: $\\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$, ammonium chloride.",
      ],
      question: {
        kind: "mcq",
        id: "diffusion-and-mass.ring",
        question: "Where do you think the white ring forms?",
        options: [
          { text: "Nearer the hydrochloric acid end", correct: true, feedback: "Yes. The ammonia travels further in the same time, so it diffuses faster. Now, why?" },
          { text: "Exactly in the middle", feedback: "It would be in the middle only if both gases diffused at the same rate. They don't." },
          { text: "Nearer the ammonia end", feedback: "That would mean hydrogen chloride is faster. In fact the ring forms nearer the hydrochloric acid end." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compare the masses of the two molecules. Each element has a **relative atomic mass**, $A_r$ (on the Periodic Table): H = 1, N = 14, Cl = 35.5.",
        "Add up the $A_r$ values of all the atoms in a molecule to get its **relative molecular mass**, $M_r$. Ammonia, $\\ce{NH3}$: 14 + (3 × 1) = 17. Hydrogen chloride, $\\ce{HCl}$: 1 + 35.5 = 36.5.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "diffusion-and-mass.mr-co2",
        question: "C = 12 and O = 16. What is the relative molecular mass of carbon dioxide, CO₂?",
        options: [
          { text: "44", correct: true, feedback: "Yes. 12 + (2 × 16) = 44." },
          { text: "28", feedback: "That's 12 + 16: one oxygen. CO₂ has two oxygen atoms." },
          { text: "384", feedback: "That multiplies 12 × 16 × 2. Add the atoms' masses instead." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Rate of diffusion and Mr",
      statement: "The lower the relative molecular mass of a gas, the faster it diffuses (at the same temperature). Lighter particles move faster on average.",
    },
    {
      type: "visual",
      visual: "diffusion-tube",
      caption: "Try each pair of gases. The white ring always forms nearer the end of the gas with the higher Mr.",
    },
    {
      type: "chat",
      messages: [
        "So ammonia ($M_r$ = 17) diffuses faster than hydrogen chloride ($M_r$ = 36.5). In the same time it travels further, and the two gases meet nearer the hydrochloric acid end.",
        "The tube must be sealed with the cotton wool (no draughts), and both pieces put in at the same time, so it is a fair race.",
      ],
    },
    {
      type: "trap",
      messages: [
        "A beaker of hydrogen gas ($\\ce{H2}$, $M_r$ = 2) is held over a porous pot, which is full of air. The pot is joined to a U-tube of water. Gases can pass through the tiny holes in the pot.",
      ],
      question: {
        kind: "mcq",
        id: "diffusion-and-mass.pot",
        question: "Air is mostly nitrogen ($M_r$ = 28) and oxygen ($M_r$ = 32). What happens to the pressure inside the pot at first?",
        options: [
          { text: "It increases: hydrogen diffuses in faster than air diffuses out", correct: true, feedback: "Yes. Hydrogen's much lower Mr means it diffuses in faster than the heavier air particles diffuse out, so for a while there are more particles inside, and the pressure rises." },
          { text: "It stays the same, because gases move both ways", feedback: "They do move both ways, but not at the same rate. Hydrogen gets in faster than air gets out." },
          { text: "It decreases: hydrogen is lighter, so it pulls less", feedback: "Pressure comes from particles hitting the walls. More particles get in than out, so the pressure rises." },
          { text: "It decreases: air diffuses out faster", feedback: "Air has the higher Mr, so it diffuses more slowly than hydrogen." },
        ],
      },
      after: ["The extra pressure pushes the water in the U-tube down on the pot's side. The porous pot is a classic exam set-up."],
    },
    {
      type: "worked",
      problem: "**Extended:** which diffuses faster, chlorine ($\\ce{Cl2}$) or carbon monoxide ($\\ce{CO}$)? Use $A_r$: C = 12, O = 16, Cl = 35.5.",
      steps: [
        "$M_r$ of $\\ce{Cl2}$ = 2 × 35.5 = 71.",
        "$M_r$ of $\\ce{CO}$ = 12 + 16 = 28.",
        "Carbon monoxide has the lower $M_r$, so it diffuses faster.",
      ],
      answer: "Carbon monoxide ($M_r$ 28) diffuses faster than chlorine ($M_r$ 71).",
    },
    {
      type: "explain-it",
      id: "diffusion-and-mass.teach",
      prompt: "Teach it: explain why the white ring of ammonium chloride forms nearer the hydrochloric acid end of the tube. Use relative molecular masses.",
      modelAnswer:
        "Ammonia has a relative molecular mass of 17 and hydrogen chloride has 36.5. The gas with the lower relative molecular mass diffuses faster, because its lighter particles move faster on average. So in the same time the ammonia travels further along the tube than the hydrogen chloride, and the two gases meet and react nearer the hydrochloric acid end, forming the white ring there.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "diffusion-and-mass.exam-fastest",
          question: "**Extended:** which gas diffuses fastest at room temperature? (H = 1, C = 12, N = 14, O = 16)",
          options: [
            { text: "methane, CH₄", correct: true, feedback: "Yes. Mr = 16, the lowest here." },
            { text: "nitrogen, N₂", feedback: "Mr = 28, higher than methane's 16." },
            { text: "oxygen, O₂", feedback: "Mr = 32, higher than methane's 16." },
            { text: "carbon dioxide, CO₂", feedback: "Mr = 44: the heaviest here, so the slowest." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "diffusion-and-mass.exam-tube",
          question: "**Extended:** in the ammonia and hydrogen chloride tube experiment, the white ring forms nearer the hydrochloric acid end. Explain why. [2]",
          modelAnswer: "Ammonia has a lower relative molecular mass (17) than hydrogen chloride (36.5).\nSo ammonia diffuses faster and travels further along the tube before the gases meet.",
        },
        {
          format: "practical",
          kind: "written",
          id: "diffusion-and-mass.exam-fair",
          question: "**Extended:** suggest two things the student must do to make the tube experiment a fair comparison of the two gases. [2]",
          modelAnswer: "Put both pieces of cotton wool into the ends of the tube at the same time.\nSeal both ends (with the cotton wool or bungs) and keep the tube still and level, so there are no draughts.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Relative molecular mass, Mr", meaning: "The sum of the relative atomic masses of all the atoms in a molecule." },
      ],
      formulas: [{ tex: "M_r(\\ce{NH3}) = 14 + 3 \\times 1 = 17", note: "Add the Ar of every atom: HCl = 1 + 35.5 = 36.5." }],
      points: [
        "Extended: the lower the Mr of a gas, the faster it diffuses (at the same temperature).",
        "Extended: NH₃ (17) diffuses faster than HCl (36.5): the white ring of NH₄Cl forms nearer the HCl end.",
        "Extended: hydrogen (Mr 2) diffuses into a porous pot faster than air (Mr about 29) diffuses out, so the pressure inside rises.",
        "Lighter particles move faster on average at the same temperature.",
      ],
      mistakes: [
        "Don't say the heavier gas diffuses faster.",
        "Don't multiply Ar values: add them, using the number of each atom (NH₃ is 14 + 1 + 1 + 1).",
        "Don't say the ring forms in the middle: only if the gases had the same Mr.",
      ],
      examTips: [
        "Always quote both Mr values when comparing rates of diffusion.",
        "Link Mr → speed of particles → rate of diffusion → where the gases meet.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "diffusion-and-mass.p-mr-nh3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what is the relative molecular mass of ammonia, NH₃? (H = 1, N = 14)",
      "options": [
        {
          "text": "17",
          "correct": true,
          "feedback": "Yes. 14 + (3 × 1) = 17."
        },
        {
          "text": "15",
          "feedback": "That's 14 + 1: only one hydrogen. NH₃ has three."
        },
        {
          "text": "45",
          "feedback": "Add 14 for N and 1 for each of the three H atoms: 17."
        },
        {
          "text": "42",
          "feedback": "That's 3 × 14. There is one N and three H."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-def-mr",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** state what is meant by the relative molecular mass, Mr, of a substance.",
      "modelAnswer": "It is the sum of the relative atomic masses of all the atoms in one molecule of the substance.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-x-safety",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** concentrated ammonia solution and concentrated hydrochloric acid are used in the diffusion tube experiment. Which is the most important safety precaution?",
      "options": [
        {
          "text": "Heat the tube to make the gases move faster",
          "feedback": "Heating these could release more harmful gas; it isn't needed."
        },
        {
          "text": "Smell each end to check the gases are there",
          "feedback": "Never smell these gases directly: they are harmful."
        },
        {
          "text": "Wear eye protection and use them in a fume cupboard",
          "correct": true,
          "feedback": "Yes. Both give off harmful, irritating gases."
        },
        {
          "text": "Shake the tube to mix the gases",
          "feedback": "Shaking spoils the experiment and doesn't make it safer."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "diffusion-and-mass.p-mr-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which gas diffuses faster than oxygen, O₂ (Mr = 32)?",
      "options": [
        {
          "text": "helium, He (Mr = 4)",
          "correct": true,
          "feedback": "Yes. Lower Mr, so it diffuses faster."
        },
        {
          "text": "carbon dioxide, CO₂ (Mr = 44)",
          "feedback": "Higher Mr than oxygen, so slower."
        },
        {
          "text": "sulfur dioxide, SO₂ (Mr = 64)",
          "feedback": "Higher Mr than oxygen, so slower."
        },
        {
          "text": "chlorine, Cl₂ (Mr = 71)",
          "feedback": "Much higher Mr, so much slower."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-ring-place",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diffusion tube shown, where does the white ring of ammonium chloride form?",
      "options": [
        {
          "text": "P",
          "feedback": "That's nearer the ammonia end, which would mean hydrogen chloride was faster. It isn't."
        },
        {
          "text": "No ring forms",
          "feedback": "The gases meet and react to form solid ammonium chloride, seen as a white ring."
        },
        {
          "text": "Q",
          "feedback": "The ring forms halfway only if both gases diffuse at the same rate. Their Mr values differ."
        },
        {
          "text": "R",
          "correct": true,
          "feedback": "Yes. Ammonia (Mr 17) diffuses faster than hydrogen chloride (Mr 36.5), so it travels further: the ring forms nearer end B."
        }
      ],
      "figure": {
        "alt": "A long glass tube. At end A, cotton wool soaked in ammonia solution; at end B, cotton wool soaked in concentrated hydrochloric acid. Three positions are marked along the tube: P (30% of the way from A), Q (halfway) and R (70% of the way from A).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 80,
            "items": [
              {
                "poly": [
                  [
                    20,
                    30
                  ],
                  [
                    240,
                    30
                  ],
                  [
                    240,
                    50
                  ],
                  [
                    20,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    10,
                    28
                  ],
                  [
                    26,
                    28
                  ],
                  [
                    26,
                    52
                  ],
                  [
                    10,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "poly": [
                  [
                    234,
                    28
                  ],
                  [
                    250,
                    28
                  ],
                  [
                    250,
                    52
                  ],
                  [
                    234,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "A",
                "at": [
                  20,
                  70
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  240,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  86.0,
                  50,
                  86.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "P",
                "at": [
                  86.0,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  130.0,
                  50,
                  130.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "Q",
                "at": [
                  130.0,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  174.0,
                  50,
                  174.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "R",
                "at": [
                  174.0,
                  70
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-def-ar",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** where would you find the relative atomic mass, Ar, of an element, and what is it used for when comparing rates of diffusion?",
      "modelAnswer": "The Ar values are on the Periodic Table; adding the Ar of every atom in a molecule gives its Mr, and the gas with the lower Mr diffuses faster.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-short-faster",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** hydrogen (Mr = 2) and carbon dioxide (Mr = 44) are released at the same time at one end of a long tube. State which reaches the other end first, and explain why.",
      "modelAnswer": "Hydrogen reaches the other end first.\nIt has a much lower Mr, so its particles move faster on average and it diffuses faster.",
      "form": "short",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-calc-mr-hcl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** calculate the relative molecular masses of hydrogen chloride, HCl, and hydrogen bromide, HBr. (H = 1, Cl = 35.5, Br = 80)",
      "modelAnswer": "Mr of HCl = 1 + 35.5 = 36.5.\nMr of HBr = 1 + 80 = 81.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Mr of HCl",
            "value": 36.5
          },
          {
            "label": "Mr of HBr",
            "value": 81.0
          }
        ]
      }
    },
    {
      "id": "diffusion-and-mass.p-desc-tube",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the diffusion tube experiment with ammonia and hydrogen chloride, and state what is seen.",
      "modelAnswer": "Cotton wool soaked in ammonia solution is put in one end of a long glass tube, and cotton wool soaked in concentrated hydrochloric acid in the other end, at the same time.\nThe two gases diffuse along the tube towards each other.\nWhere they meet they react, and a white ring (of ammonium chloride) forms, nearer the hydrochloric acid end.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-x-plot-ring",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** students use tubes of different lengths and measure where the white ring forms. Plot distance of the ring from the ammonia end against the length of the tube, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          11.8
        ],
        [
          40,
          23.5
        ],
        [
          60,
          35.6
        ],
        [
          80,
          47.0
        ],
        [
          100,
          59.2
        ]
      ],
      "x": {
        "label": "length of tube / cm",
        "max": 100,
        "step": 20
      },
      "y": {
        "label": "distance from ammonia end / cm",
        "max": 60,
        "step": 10
      },
      "gradientMeaning": "the fraction of the tube's length that the ammonia travels",
      "explanation": "The points lie on a straight line through the origin. The gradient, about 0.592, means the ring always forms about 0.6 of the way from the ammonia end: ammonia diffuses faster than hydrogen chloride, whatever the length of the tube. The gradient has no unit (cm ÷ cm).",
      "form": "practical",
      "table": [
        [
          "20",
          "11.8"
        ],
        [
          "40",
          "23.5"
        ],
        [
          "60",
          "35.6"
        ],
        [
          "80",
          "47.0"
        ],
        [
          "100",
          "59.2"
        ]
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-d-ring-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows a 50 cm tube with the white ring formed. Which statement is correct?",
      "options": [
        {
          "text": "The ring shows that the gases did not move",
          "feedback": "The ring forms where the moving gases meet and react."
        },
        {
          "text": "Hydrogen chloride travelled 30 cm, so it diffuses faster",
          "feedback": "The ring is 30 cm from the ammonia end, so ammonia travelled 30 cm."
        },
        {
          "text": "Both gases travelled 25 cm",
          "feedback": "The ring isn't in the middle: it is 30 cm from A and 20 cm from B."
        },
        {
          "text": "Ammonia travelled 30 cm while hydrogen chloride travelled 20 cm, so ammonia diffuses faster",
          "correct": true,
          "feedback": "Yes. In the same time, ammonia went further."
        }
      ],
      "figure": {
        "alt": "A glass tube 50 cm long, with ammonia at end A and hydrogen chloride at end B. A white ring has formed 30 cm from end A (20 cm from end B).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 80,
            "items": [
              {
                "poly": [
                  [
                    20,
                    30
                  ],
                  [
                    240,
                    30
                  ],
                  [
                    240,
                    50
                  ],
                  [
                    20,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    10,
                    28
                  ],
                  [
                    26,
                    28
                  ],
                  [
                    26,
                    52
                  ],
                  [
                    10,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "poly": [
                  [
                    234,
                    28
                  ],
                  [
                    250,
                    28
                  ],
                  [
                    250,
                    52
                  ],
                  [
                    234,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "A",
                "at": [
                  20,
                  70
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  240,
                  70
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    149.0,
                    30
                  ],
                  [
                    155.0,
                    30
                  ],
                  [
                    155.0,
                    50
                  ],
                  [
                    149.0,
                    50
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "white ring",
                "at": [
                  152.0,
                  24
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "diffusion-and-mass.p-st-tube",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "**Extended:** a student sets up a 1.0 m glass tube with cotton wool soaked in ammonia solution at one end and cotton wool soaked in concentrated hydrochloric acid at the other. After 5 minutes a white ring forms 60 cm from the ammonia end. $\\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-tube-1",
          "question": "Name the white solid.",
          "modelAnswer": "Ammonium chloride.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-tube-2",
          "question": "Calculate the Mr of ammonia and of hydrogen chloride. (H = 1, N = 14, Cl = 35.5)",
          "modelAnswer": "Mr of NH₃ = 14 + 3 × 1 = 17.\nMr of HCl = 1 + 35.5 = 36.5.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mr of ammonia",
                "value": 17.0
              },
              {
                "label": "Mr of hydrogen chloride",
                "value": 36.5
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-tube-3",
          "question": "Explain why the ring forms nearer the hydrochloric acid end.",
          "modelAnswer": "Ammonia has a lower Mr than hydrogen chloride.\nSo ammonia diffuses faster and travels further in the same time.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "diffusion-and-mass.p-st-tube-4",
          "question": "The experiment is repeated in a warmer room. What happens?",
          "options": [
            {
              "text": "The ring forms later",
              "feedback": "Warmer particles move faster, so the gases meet sooner."
            },
            {
              "text": "The ring forms in the middle",
              "feedback": "Ammonia is still the faster gas, so the ring stays nearer the HCl end."
            },
            {
              "text": "No ring forms",
              "feedback": "The gases still meet and react."
            },
            {
              "text": "The ring forms sooner, in about the same place",
              "correct": true,
              "feedback": "Yes. Both gases diffuse faster, so they meet sooner; their relative speeds stay about the same."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-pot-pressure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a porous pot full of air is surrounded by hydrogen (Mr = 2). Air is mainly nitrogen (Mr = 28) and oxygen (Mr = 32). What happens to the pressure inside the pot at first, and why?",
      "options": [
        {
          "text": "It decreases, because hydrogen diffuses in faster than air diffuses out",
          "feedback": "More particles getting in means more collisions with the walls: the pressure rises."
        },
        {
          "text": "It increases, because hydrogen diffuses in faster than air diffuses out",
          "correct": true,
          "feedback": "Yes. More particles get in than out, so for a while the pressure inside rises."
        },
        {
          "text": "It increases, because hydrogen particles are larger",
          "feedback": "It's about Mr and speed, not particle size."
        },
        {
          "text": "It stays the same, because diffusion happens both ways at the same rate",
          "feedback": "The rates differ: the lighter hydrogen is much faster."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-pot-co2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the porous pot full of air is now surrounded by carbon dioxide (Mr = 44) instead. What happens to the pressure inside the pot at first?",
      "options": [
        {
          "text": "It increases, because carbon dioxide is denser",
          "feedback": "The pressure falls: air leaves faster than CO₂ enters."
        },
        {
          "text": "It increases, because carbon dioxide diffuses in faster",
          "feedback": "CO₂ has the higher Mr, so it diffuses more slowly than air."
        },
        {
          "text": "It decreases, because air diffuses out faster than carbon dioxide diffuses in",
          "correct": true,
          "feedback": "Yes. Air (Mr about 29) is lighter than CO₂ (44), so more particles leave than enter, and the pressure falls."
        },
        {
          "text": "It stays the same",
          "feedback": "The two gases diffuse at different rates, so the pressure changes."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-methylamine",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** methylamine, CH₃NH₂, reacts with hydrogen chloride to form a white solid. In a diffusion tube, methylamine replaces ammonia. (H = 1, C = 12, N = 14, Cl = 35.5) Compared with the ammonia experiment, where does the white ring form?",
      "options": [
        {
          "text": "Exactly in the middle",
          "feedback": "The Mr values (31 and 36.5) aren't equal, so the rates aren't equal."
        },
        {
          "text": "Closer to the middle, but still nearer the hydrogen chloride end",
          "correct": true,
          "feedback": "Yes. Methylamine's Mr is 31: still lower than HCl's 36.5, but much closer to it than ammonia's 17, so the speeds are more alike."
        },
        {
          "text": "Nearer the methylamine end",
          "feedback": "Methylamine (Mr 31) is still lighter than HCl, so it is still faster."
        },
        {
          "text": "Even nearer the hydrogen chloride end than before",
          "feedback": "Methylamine is heavier than ammonia, so it is slower; the ring moves towards the middle."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-same-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why must both pieces of cotton wool be put into the tube at the same time?",
      "options": [
        {
          "text": "So the tube does not get too hot",
          "feedback": "Starting together is about timing, not temperature."
        },
        {
          "text": "So the gases do not react",
          "feedback": "The point is for them to react where they meet."
        },
        {
          "text": "So both gases diffuse for the same time; otherwise one has a head start",
          "correct": true,
          "feedback": "Yes. It's a race: they must start together."
        },
        {
          "text": "So the white ring forms in the middle",
          "feedback": "The ring forms where the gases meet; starting together makes the comparison fair."
        }
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-def-rule",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state how the relative molecular mass of a gas affects its rate of diffusion.",
      "modelAnswer": "The lower the relative molecular mass, the faster the gas diffuses (at the same temperature).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-short-pot",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a beaker of hydrogen is held over a porous pot containing air. The pot is joined to a U-tube of water. Explain why the water level on the pot's side of the U-tube goes down.",
      "modelAnswer": "Hydrogen has a lower Mr than air, so it diffuses into the pot faster than air diffuses out.\nThe number of gas particles in the pot increases, so the pressure inside rises and pushes the water down.",
      "form": "short",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-calc-rates",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** in a 100 cm diffusion tube, a white ring forms 59 cm from the ammonia end after 4.0 minutes. Calculate the average rate of diffusion of ammonia and of hydrogen chloride, in cm per minute, and how many times faster ammonia diffused.",
      "modelAnswer": "Ammonia: 59 ÷ 4.0 = 14.75, about 15 cm per minute.\nHydrogen chloride travelled 100 − 59 = 41 cm: 41 ÷ 4.0 = 10.25, about 10 cm per minute.\nRatio = 14.75 ÷ 10.25, so ammonia diffused about 1.4 times faster.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Rate for ammonia",
            "value": 14.75,
            "unit": "cm/min",
            "unitGiven": true
          },
          {
            "label": "Rate for hydrogen chloride",
            "value": 10.25,
            "unit": "cm/min",
            "unitGiven": true
          },
          {
            "label": "How many times faster",
            "value": 1.43902,
            "ecf": "a1 / a2"
          }
        ]
      }
    },
    {
      "id": "diffusion-and-mass.p-calc-mr-compare",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** calculate the Mr of methane, CH₄, and of sulfur dioxide, SO₂. Use them to state which gas diffuses faster. (H = 1, C = 12, O = 16, S = 32)",
      "modelAnswer": "Mr of CH₄ = 12 + 4 × 1 = 16.\nMr of SO₂ = 32 + 2 × 16 = 64.\nMethane has the lower Mr, so methane diffuses faster.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Mr of methane",
            "value": 16.0
          },
          {
            "label": "Mr of sulfur dioxide",
            "value": 64.0
          },
          {
            "label": "Which gas diffuses faster?",
            "choices": [
              "Methane",
              "Sulfur dioxide"
            ],
            "correct": 0,
            "ecf": "a1 < a2 ? 0 : 1"
          }
        ]
      }
    },
    {
      "id": "diffusion-and-mass.p-desc-porous",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe and explain how a porous pot and a U-tube of water can show that hydrogen diffuses faster than air.",
      "modelAnswer": "A porous pot full of air, sealed to a U-tube of water, has a beaker of hydrogen placed over it.\nHydrogen (Mr 2) diffuses into the pot faster than air (Mr about 29) diffuses out, because it has a lower Mr.\nSo the pressure inside the pot increases, and the water level on the pot's side of the U-tube goes down.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-prac-improve",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** in a diffusion tube experiment, the white ring forms in a different place each time the experiment is repeated. Suggest three improvements to make the results more reliable.",
      "modelAnswer": "Put both pieces of cotton wool in at exactly the same time.\nUse the same volume and concentration of each solution on the cotton wool each time.\nKeep the tube level, sealed at both ends and away from draughts, and repeat to find a mean distance.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-x-ring-fraction",
      "kind": "numeric",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a tube 120 cm long, the white ring forms 71 cm from the ammonia end. Calculate the fraction of the tube's length travelled by the ammonia, to 2 significant figures.",
      "answer": 0.59,
      "tolerance": 0.006,
      "explanation": "Fraction = 71 ÷ 120 = 0.5917, which is 0.59 to 2 significant figures. Ammonia covers about 0.6 of the length because it diffuses faster than hydrogen chloride.",
      "form": "practical",
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-d-plot-ring-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** students record where the white ring forms in tubes of different lengths. Choose suitable scales, plot distance of the ring from the ammonia end against tube length, draw the line of best fit and find its gradient.",
      "points": [
        [
          30,
          17.7
        ],
        [
          50,
          29.6
        ],
        [
          70,
          41.5
        ],
        [
          90,
          53.0
        ],
        [
          110,
          65.1
        ]
      ],
      "x": {
        "label": "length of tube / cm",
        "max": 120,
        "step": 20
      },
      "y": {
        "label": "distance from ammonia end / cm",
        "max": 70,
        "step": 10
      },
      "gradientMeaning": "the fraction of the tube's length that the ammonia travels",
      "explanation": "Suitable scales are 20 cm across and 10 cm up per large square, so the points use more than half the grid. The gradient, about 0.591, is the same for every tube: ammonia travels about 0.6 of the length because it diffuses faster than hydrogen chloride.",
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
          7
        ]
      },
      "table": [
        [
          "30",
          "17.7"
        ],
        [
          "50",
          "29.6"
        ],
        [
          "70",
          "41.5"
        ],
        [
          "90",
          "53.0"
        ],
        [
          "110",
          "65.1"
        ]
      ],
      "extended": true
    },
    {
      "id": "diffusion-and-mass.p-d-panel-tube",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the same experiment is set up with ammonia at end A and hydrogen bromide (Mr = 81) at end B, instead of hydrogen chloride (Mr = 36.5). Compared with the ammonia–hydrogen chloride tube, the white ring forms…",
      "options": [
        {
          "text": "in the same place",
          "feedback": "HBr diffuses more slowly than HCl, so the meeting point moves towards B."
        },
        {
          "text": "nearer end A",
          "feedback": "Ammonia (17) is still much the lighter gas, so it still travels further."
        },
        {
          "text": "in the middle",
          "feedback": "The Mr values (17 and 81) are very different, so the rates are too."
        },
        {
          "text": "even nearer end B",
          "correct": true,
          "feedback": "Yes. HBr is heavier than HCl, so it is slower; ammonia gets even further before they meet."
        }
      ],
      "figure": {
        "alt": "A long glass tube. At end A, cotton wool soaked in ammonia solution; at end B, cotton wool soaked in concentrated hydrochloric acid. Three positions are marked along the tube: P (30% of the way from A), Q (halfway) and R (70% of the way from A).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 80,
            "items": [
              {
                "poly": [
                  [
                    20,
                    30
                  ],
                  [
                    240,
                    30
                  ],
                  [
                    240,
                    50
                  ],
                  [
                    20,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    10,
                    28
                  ],
                  [
                    26,
                    28
                  ],
                  [
                    26,
                    52
                  ],
                  [
                    10,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "poly": [
                  [
                    234,
                    28
                  ],
                  [
                    250,
                    28
                  ],
                  [
                    250,
                    52
                  ],
                  [
                    234,
                    52
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "A",
                "at": [
                  20,
                  70
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  240,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  86.0,
                  50,
                  86.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "P",
                "at": [
                  86.0,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  130.0,
                  50,
                  130.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "Q",
                "at": [
                  130.0,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  174.0,
                  50,
                  174.0,
                  58
                ],
                "thin": true
              },
              {
                "text": "R",
                "at": [
                  174.0,
                  70
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "diffusion-and-mass.p-st-gases",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** the table gives four gases. (H = 1, C = 12, N = 14, O = 16, Cl = 35.5)\n\n| gas | formula |\n|---|---|\n| methane | CH₄ |\n| nitrogen | N₂ |\n| carbon dioxide | CO₂ |\n| chlorine | Cl₂ |",
      "parts": [
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-gases-1",
          "question": "Calculate the Mr of methane and of chlorine.",
          "modelAnswer": "Mr of CH₄ = 12 + 4 × 1 = 16.\nMr of Cl₂ = 2 × 35.5 = 71.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Mr of methane",
                "value": 16.0
              },
              {
                "label": "Mr of chlorine",
                "value": 71.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-gases-2",
          "question": "Put the four gases in order of rate of diffusion, fastest first.",
          "modelAnswer": "Methane (16), nitrogen (28), carbon dioxide (44), chlorine (71).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "diffusion-and-mass.p-st-gases-3",
          "question": "Explain why the gas with the lowest Mr diffuses fastest.",
          "modelAnswer": "At the same temperature, particles with a lower mass move faster on average.\nSo they spread out (diffuse) more quickly.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "diffusion-and-mass.p-st-gases-4",
          "question": "A small leak of each gas happens at the same time in a closed room. Which would be detected first by a sensor across the room?",
          "options": [
            {
              "text": "nitrogen",
              "feedback": "Nitrogen (28) is slower than methane (16)."
            },
            {
              "text": "methane",
              "correct": true,
              "feedback": "Yes. Lowest Mr, so fastest diffusion."
            },
            {
              "text": "carbon dioxide",
              "feedback": "CO₂ (44) is slower than methane and nitrogen."
            },
            {
              "text": "chlorine",
              "feedback": "Chlorine (71) has the highest Mr: the slowest."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
