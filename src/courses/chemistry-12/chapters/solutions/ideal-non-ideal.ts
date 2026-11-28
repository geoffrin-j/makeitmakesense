import type { Topic } from "../../schema";
import { ar } from "../shared";

export const idealNonIdeal: Topic = {
  id: "ideal-non-ideal",
  title: "Ideal and non-ideal solutions",
  summary: "Mix acetone with ethanol and the vapour pressure is higher than Raoult predicts; mix it with chloroform and it's lower. It all comes down to which attractions win.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Pour chloroform into acetone in a test tube and hold it: the tube gets warm. Mix n-hexane with n-heptane instead and the temperature doesn't change."],
      question: {
        kind: "mcq",
        id: "ideal-non-ideal.warm",
        question: "What does the warming tell you about chloroform and acetone?",
        options: [
          {
            text: "The new chloroform–acetone attractions are stronger than the old ones, so energy is released on mixing",
            correct: true,
            feedback: "Yes. They form hydrogen bonds with each other. A solution like this doesn't behave ideally.",
          },
          { text: "A chemical reaction has made a new compound", feedback: "No new compound forms: you can boil them apart. The heat comes from new intermolecular attractions." },
          { text: "Nothing: all mixtures warm up a little", feedback: "Hexane and heptane don't. Heat appears only when the attractions change on mixing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Call the two liquids A and B. In pure A there are A–A attractions; in pure B, B–B. In the solution, some of these are replaced by A–B attractions.",
        "If A–B attractions are about the same as A–A and B–B, nothing changes energetically: no heat is given out or taken in, and the volume is just the sum of the two. Each component's escaping tendency is unchanged, so Raoult's law holds exactly. That's an **ideal solution**.",
        "Truly ideal solutions are rare. Near-ideal ones: n-hexane + n-heptane, bromoethane + chloroethane, benzene + toluene.",
      ],
    },
    {
      type: "name-it",
      term: "Ideal solution",
      statement:
        "An **ideal solution** obeys Raoult's law over the entire range of concentration. For it, $\\Delta_{\\text{mix}}H = 0$ (no heat absorbed or released on mixing) and $\\Delta_{\\text{mix}}V = 0$ (volume equals the sum of the components' volumes). The A–B interactions are nearly equal to the A–A and B–B interactions. A solution that does not obey Raoult's law over the whole range is **non-ideal**.",
    },
    {
      type: "chat",
      messages: [
        "**Positive deviation**: A–B attractions are **weaker** than A–A and B–B. Molecules escape more easily, so the vapour pressure is **higher** than Raoult predicts. Mixing absorbs heat ($\\Delta_{\\text{mix}}H > 0$) and the volume grows ($\\Delta_{\\text{mix}}V > 0$).",
        "Example: ethanol + acetone. Pure ethanol is hydrogen bonded; acetone molecules squeeze between ethanol molecules and break some of those bonds. Carbon disulphide + acetone also shows positive deviation, since the dipole interactions between them are weaker than acetone–acetone ones.",
      ],
    },
    {
      type: "predict",
      messages: ["Chloroform ($\\ce{CHCl3}$) has an H atom made slightly positive by three Cl atoms. Acetone has a C=O oxygen with lone pairs. Mixed, they form hydrogen bonds with each other that neither has on its own."],
      question: {
        kind: "mcq",
        id: "ideal-non-ideal.chcl3",
        question: "The vapour pressure of the mixture compared with Raoult's law will be",
        options: [
          { text: "lower: negative deviation", correct: true, feedback: "Yes. Stronger A–B attractions hold molecules in the liquid, so fewer escape." },
          { text: "higher: positive deviation", feedback: "That's for weaker A–B attractions. Here the new hydrogen bonds are stronger." },
          { text: "exactly as Raoult predicts", feedback: "New hydrogen bonds change the escaping tendency, so it can't be ideal." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Positive and negative deviations",
      statement:
        "**Positive deviation**: A–B interactions weaker than A–A and B–B; vapour pressure higher than Raoult's law predicts; $\\Delta_{\\text{mix}}H > 0$, $\\Delta_{\\text{mix}}V > 0$ (e.g. ethanol + acetone, CS₂ + acetone). **Negative deviation**: A–B interactions stronger; vapour pressure lower; $\\Delta_{\\text{mix}}H < 0$, $\\Delta_{\\text{mix}}V < 0$ (e.g. chloroform + acetone, phenol + aniline, nitric acid + water).",
    },
    {
      type: "visual",
      visual: "vapour-pressure",
      caption: "Compare the three kinds. With a large deviation the total pressure curve has a maximum or minimum: the composition of an azeotrope.",
    },
    {
      type: "chat",
      messages: [
        "Big deviations give **azeotropes**: mixtures with the same composition in the liquid and the vapour, which boil at a constant temperature. Since the vapour is no richer in either component, fractional distillation can't separate them any further.",
        "Large positive deviation gives a **minimum boiling azeotrope**. Fermenting sugar and distilling gives ethanol of only about 95% by volume; past that, the vapour has the same composition as the liquid.",
        "Large negative deviation gives a **maximum boiling azeotrope**: nitric acid and water at about 68% HNO₃ by mass boils at 393.5 K, higher than either pure liquid.",
      ],
    },
    {
      type: "trap",
      messages: ["A chemist wants 100% ethanol and plans to fractionally distil a 50% ethanol–water mixture more carefully, with a taller column."],
      question: {
        kind: "mcq",
        id: "ideal-non-ideal.azeotrope",
        question: "Will that work?",
        options: [
          {
            text: "No: distillation stops at the azeotrope (about 95% by volume), where liquid and vapour have the same composition",
            correct: true,
            feedback: "Yes. No column, however tall, can separate a mixture whose vapour matches its liquid.",
          },
          { text: "Yes, with a tall enough column any mixture separates", feedback: "Fractional distillation relies on the vapour being richer in one component. At the azeotrope it isn't." },
          { text: "No, because ethanol and water react on heating", feedback: "They don't react. The limit is the azeotrope." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ideal-non-ideal.explain",
      prompt: "Explain positive and negative deviations from Raoult's law in terms of intermolecular forces, giving one example of each and the sign of ΔmixH for each.",
      modelAnswer:
        "In a solution of A and B, some A–A and B–B interactions are replaced by A–B interactions. If the A–B interactions are weaker, molecules escape more easily and the vapour pressure is higher than Raoult's law predicts: a positive deviation, with ΔmixH positive and ΔmixV positive. Ethanol and acetone show it, because acetone breaks some of ethanol's hydrogen bonds. If the A–B interactions are stronger, molecules are held back and the vapour pressure is lower: a negative deviation, with ΔmixH negative and ΔmixV negative. Chloroform and acetone show it, because they form hydrogen bonds with each other.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ideal-non-ideal.exam-azeo",
          question: "What is an azeotrope?",
          modelAnswer: "A binary mixture with the same composition in the liquid and vapour phases, which boils at a constant temperature and can't be separated by fractional distillation.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ideal-non-ideal.exam-ar-mix",
          question:
            "**Assertion (A):** A mixture of chloroform and acetone shows positive deviation from Raoult's law.\n**Reason (R):** Chloroform and acetone form hydrogen bonds with each other.",
          options: ar(3, [
            "A is false: the deviation is negative.",
            "A is false.",
            "A is false, and R is true.",
            "Correct. The A–B hydrogen bonds lower the vapour pressure: negative deviation.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ideal-non-ideal.exam-ideal",
          question: "Give two characteristics of an ideal solution and one example.",
          modelAnswer:
            "An ideal solution obeys Raoult's law over the entire range of concentration, with ΔmixH = 0 and ΔmixV = 0.\nAn example is a mixture of n-hexane and n-heptane (or benzene and toluene).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ideal-non-ideal.exam-max",
          question: "Which mixture forms a maximum boiling azeotrope?",
          options: [
            { text: "Nitric acid and water", correct: true, feedback: "Yes. Large negative deviation: about 68% HNO₃ by mass, boiling at 393.5 K." },
            { text: "Ethanol and water", feedback: "That's a minimum boiling azeotrope (positive deviation)." },
            { text: "n-Hexane and n-heptane", feedback: "Nearly ideal: no azeotrope." },
            { text: "Ethanol and acetone", feedback: "Positive deviation, so it can't give a maximum boiling azeotrope." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ideal solution", meaning: "A solution that obeys Raoult's law over the entire range of concentration; ΔmixH = 0 and ΔmixV = 0." },
        { term: "Non-ideal solution", meaning: "A solution that does not obey Raoult's law over the entire range of concentration." },
        { term: "Azeotrope", meaning: "A binary mixture with the same composition in liquid and vapour phases that boils at a constant temperature." },
      ],
      points: [
        "Positive deviation: A–B weaker; p higher than predicted; ΔmixH > 0, ΔmixV > 0; ethanol + acetone, CS₂ + acetone; minimum boiling azeotrope (ethanol–water, ~95% ethanol by volume).",
        "Negative deviation: A–B stronger; p lower; ΔmixH < 0, ΔmixV < 0; chloroform + acetone, phenol + aniline; maximum boiling azeotrope (HNO₃–water, ~68% HNO₃ by mass, 393.5 K).",
        "Near-ideal: n-hexane + n-heptane, bromoethane + chloroethane, benzene + toluene.",
      ],
      mistakes: ["Chloroform + acetone is negative deviation, not positive.", "Azeotropes can't be separated by fractional distillation."],
      examTips: ["Explain deviations by comparing A–B with A–A and B–B attractions, then state the signs of ΔmixH and ΔmixV."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ideal-non-ideal.p-ideal-props",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For an ideal solution,",
      "options": [
        {
          "text": "$\\Delta_{\\text{mix}}H = 0$ but $\\Delta_{\\text{mix}}V > 0$",
          "feedback": "Both are zero for an ideal solution."
        },
        {
          "text": "$\\Delta_{\\text{mix}}H < 0$ and $\\Delta_{\\text{mix}}V < 0$",
          "feedback": "That's negative deviation."
        },
        {
          "text": "$\\Delta_{\\text{mix}}H > 0$ and $\\Delta_{\\text{mix}}V > 0$",
          "feedback": "That's positive deviation."
        },
        {
          "text": "$\\Delta_{\\text{mix}}H = 0$ and $\\Delta_{\\text{mix}}V = 0$",
          "correct": true,
          "feedback": "No heat change and no volume change on mixing."
        }
      ]
    },
    {
      "id": "ideal-non-ideal.p-deviations-signs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are positive and negative deviations from Raoult's law? Give one example of each.",
      "modelAnswer": "A positive deviation means the vapour pressure is higher than Raoult's law predicts, because A–B attractions are weaker than A–A and B–B ones.\nA negative deviation means the vapour pressure is lower than predicted, because A–B attractions are stronger.\nEthanol and acetone show positive deviation; chloroform and acetone show negative deviation."
    },
    {
      "id": "ideal-non-ideal.p-azeotropes",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What are azeotropes? Name the two types, state the kind of deviation that gives each, and give one example of each with its composition.",
      "modelAnswer": "Azeotropes are binary mixtures with the same composition in the liquid and vapour phases, which boil at a constant temperature.\nThey cannot be separated by fractional distillation.\nSolutions with a large positive deviation from Raoult's law form minimum boiling azeotropes.\nEthanol and water form a minimum boiling azeotrope at about 95% ethanol by volume.\nSolutions with a large negative deviation form maximum boiling azeotropes, such as nitric acid and water at about 68% HNO₃ by mass, boiling at 393.5 K."
    },
    {
      "id": "ideal-non-ideal.p-ar-ethanol-acetone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A mixture of ethanol and acetone shows positive deviation from Raoult's law.\n**Reason (R):** Acetone molecules get between ethanol molecules and break some of the hydrogen bonds between them.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Weaker attractions in the mixture let molecules escape more easily."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains why the vapour pressure is higher."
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
      "id": "ideal-non-ideal.p-hexane-heptane",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does a mixture of n-hexane and n-heptane behave almost as an ideal solution?",
      "modelAnswer": "Both are non-polar alkanes, so the hexane–heptane attractions (London forces) are nearly the same as hexane–hexane and heptane–heptane attractions.\nSo there is almost no heat or volume change on mixing, and each component obeys Raoult's law."
    },
    {
      "id": "ideal-non-ideal.p-case-azeo",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Fermented sugar solution is distilled to make ethanol. However carefully it is fractionally distilled, the distillate never exceeds about 95% ethanol by volume. In contrast, when dilute nitric acid is boiled, water boils off first until the remaining liquid is about 68% HNO₃ by mass, which then boils unchanged at 393.5 K. The figure shows four sketches of vapour pressure against the mole fraction of B for mixtures of two liquids A and B.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ideal-non-ideal.p-case-azeo-1",
          "question": "A mixture that boils at a constant temperature with the same liquid and vapour composition is",
          "options": [
            {
              "text": "a saturated solution",
              "feedback": "Saturation is about the maximum solute dissolved."
            },
            {
              "text": "an ideal solution",
              "feedback": "Ideal solutions can be separated by fractional distillation."
            },
            {
              "text": "an isotonic solution",
              "feedback": "Isotonic is about osmotic pressure."
            },
            {
              "text": "an azeotrope",
              "correct": true,
              "feedback": "It can't be separated further by distillation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ideal-non-ideal.p-case-azeo-2",
          "question": "Each graph in the figure plots total vapour pressure against composition. Which one has the shape for nitric acid–water?",
          "options": [
            {
              "text": "(a)",
              "feedback": "A straight line is an ideal solution."
            },
            {
              "text": "(c)",
              "correct": true,
              "feedback": "Negative deviation: the vapour pressure sags below the ideal line."
            },
            {
              "text": "(b)",
              "feedback": "A curve above the ideal line is positive deviation, like ethanol–water."
            },
            {
              "text": "(d)",
              "feedback": "That's only one component's partial pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ideal-non-ideal.p-case-azeo-3",
          "question": "The ethanol–water azeotrope is",
          "options": [
            {
              "text": "minimum boiling, from a negative deviation",
              "feedback": "Negative deviations give maximum boiling azeotropes."
            },
            {
              "text": "minimum boiling, from a large positive deviation",
              "correct": true,
              "feedback": "Its total vapour pressure has a maximum."
            },
            {
              "text": "ideal",
              "feedback": "Ideal solutions don't form azeotropes."
            },
            {
              "text": "maximum boiling, from a large negative deviation",
              "feedback": "That's nitric acid–water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ideal-non-ideal.p-case-azeo-4",
          "question": "The nitric acid–water azeotrope boils",
          "options": [
            {
              "text": "over a wide range of temperature",
              "feedback": "Azeotropes boil at a constant temperature."
            },
            {
              "text": "below the boiling points of both pure components",
              "feedback": "That's a minimum boiling azeotrope."
            },
            {
              "text": "above the boiling points of both pure components",
              "correct": true,
              "feedback": "Maximum boiling: 393.5 K, above water's 373 K and HNO₃'s."
            },
            {
              "text": "at exactly 373.15 K",
              "feedback": "It boils at 393.5 K."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Four graphs of vapour pressure p (y-axis, 0 to 130 kPa) against mole fraction of B (x-axis, 0 to 1), with pure A at 40 kPa and pure B at 100 kPa. (a) A straight line from 40 to 100. (b) A curve from 40 to 100 that bulges above the straight line, peaking at about 104 near x(B) = 0.8. (c) A curve from 40 to 100 that sags below the straight line, dipping to about 38 near x(B) = 0.2. (d) A straight line falling from 40 to 0.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x(B)",
              "max": 1,
              "ticks": [
                0,
                0.5,
                1
              ]
            },
            "y": {
              "label": "p",
              "max": 130,
              "ticks": [
                40,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    40.0
                  ],
                  [
                    0.1,
                    46.0
                  ],
                  [
                    0.2,
                    52.0
                  ],
                  [
                    0.3,
                    58.0
                  ],
                  [
                    0.4,
                    64.0
                  ],
                  [
                    0.5,
                    70.0
                  ],
                  [
                    0.6,
                    76.0
                  ],
                  [
                    0.7,
                    82.0
                  ],
                  [
                    0.8,
                    88.0
                  ],
                  [
                    0.9,
                    94.0
                  ],
                  [
                    1.0,
                    100.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x(B)",
              "max": 1,
              "ticks": [
                0,
                0.5,
                1
              ]
            },
            "y": {
              "label": "p",
              "max": 130,
              "ticks": [
                40,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    40.0
                  ],
                  [
                    0.1,
                    67.6
                  ],
                  [
                    0.2,
                    82.8
                  ],
                  [
                    0.3,
                    91.3
                  ],
                  [
                    0.4,
                    96.2
                  ],
                  [
                    0.5,
                    99.3
                  ],
                  [
                    0.6,
                    101.5
                  ],
                  [
                    0.7,
                    103.2
                  ],
                  [
                    0.8,
                    104.2
                  ],
                  [
                    0.9,
                    103.7
                  ],
                  [
                    1.0,
                    100.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x(B)",
              "max": 1,
              "ticks": [
                0,
                0.5,
                1
              ]
            },
            "y": {
              "label": "p",
              "max": 130,
              "ticks": [
                40,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    40.0
                  ],
                  [
                    0.1,
                    38.7
                  ],
                  [
                    0.2,
                    38.4
                  ],
                  [
                    0.3,
                    39.8
                  ],
                  [
                    0.4,
                    43.3
                  ],
                  [
                    0.5,
                    49.3
                  ],
                  [
                    0.6,
                    57.6
                  ],
                  [
                    0.7,
                    67.8
                  ],
                  [
                    0.8,
                    78.9
                  ],
                  [
                    0.9,
                    90.0
                  ],
                  [
                    1.0,
                    100.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "x(B)",
              "max": 1,
              "ticks": [
                0,
                0.5,
                1
              ]
            },
            "y": {
              "label": "p",
              "max": 130,
              "ticks": [
                40,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    40
                  ],
                  [
                    1,
                    0
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ideal-non-ideal.p-ideal-vs-nonideal",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Distinguish between ideal solutions and non-ideal solutions showing positive and negative deviations, in terms of (a) Raoult's law, (b) intermolecular forces, (c) ΔmixH, (d) ΔmixV and (e) examples.",
      "modelAnswer": "(a) Ideal solutions obey Raoult's law at all concentrations; non-ideal solutions have vapour pressures higher (positive) or lower (negative) than predicted.\n(b) In ideal solutions A–B forces equal A–A and B–B forces; they are weaker in positive deviation and stronger in negative deviation.\n(c) ΔmixH is zero for ideal, positive for positive deviation and negative for negative deviation.\n(d) ΔmixV is zero for ideal, positive for positive deviation and negative for negative deviation.\n(e) Benzene + toluene is nearly ideal; ethanol + acetone shows positive deviation; chloroform + acetone shows negative deviation."
    },
    {
      "id": "ideal-non-ideal.p-phenol-aniline",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Predict the type of deviation from Raoult's law shown by a mixture of phenol and aniline, and explain.",
      "modelAnswer": "Phenol and aniline form intermolecular hydrogen bonds with each other (between the phenolic O–H and the N of aniline), which are stronger than phenol–phenol and aniline–aniline attractions.\nSo molecules escape less easily and the vapour pressure is lower than predicted: a negative deviation, with ΔmixH negative."
    },
    {
      "id": "ideal-non-ideal.p-max-curve",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The total vapour pressure of a mixture of two liquids lies above the Raoult's law line and passes through a maximum at one composition. What type of deviation is this? State the signs of ΔmixH and ΔmixV, and say what happens if a mixture of that composition is distilled.",
      "modelAnswer": "This is a large positive deviation from Raoult's law, because A–B attractions are weaker than A–A and B–B ones.\nΔmixH is positive (heat is absorbed) and ΔmixV is positive (the volume increases on mixing).\nThe mixture at the maximum is a minimum boiling azeotrope, which distils unchanged, so it can't be separated by fractional distillation."
    },
    {
      "id": "ideal-non-ideal.p-deviation-graphs",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Sketch-describe (in words) the vapour pressure–composition curves for (a) an ideal solution, (b) a solution with positive deviation and (c) one with negative deviation. Explain each in terms of intermolecular forces, and explain how large deviations lead to azeotropes.",
      "modelAnswer": "(a) For an ideal solution the partial pressures and the total vapour pressure are straight lines, because A–B attractions equal A–A and B–B attractions.\n(b) With positive deviation the curves lie above the straight lines, because weaker A–B attractions let molecules escape more easily.\n(c) With negative deviation the curves lie below the straight lines, because stronger A–B attractions hold molecules back.\nA large positive deviation gives a maximum in total vapour pressure, so that mixture boils lowest: a minimum boiling azeotrope (ethanol–water).\nA large negative deviation gives a minimum in vapour pressure, so that mixture boils highest: a maximum boiling azeotrope (nitric acid–water)."
    },
  ],
  // practice-bank:end
};
