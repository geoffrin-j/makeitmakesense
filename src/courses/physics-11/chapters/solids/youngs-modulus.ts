import type { Topic } from "../../schema";
import { ar } from "../shared";

export const youngsModulus: Topic = {
  id: "youngs-modulus",
  title: "Young's modulus",
  summary: "A rubber band stretches far more than a steel wire. So which one is more elastic? Physics says steel.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A rubber band and a steel wire of the same size each carry a small load. The rubber band stretches far more."],
      question: {
        kind: "mcq",
        id: "youngs-modulus.more-elastic",
        question: "In physics, which is more elastic?",
        options: [
          {
            text: "The steel wire",
            correct: true,
            feedback: "Yes. In physics, more elastic means it takes a larger stress to produce a given strain. Steel resists stretching far more strongly.",
          },
          { text: "The rubber band, since it stretches more", feedback: "In everyday speech, yes. In physics, elasticity is measured by how much stress is needed per unit strain, and steel needs far more." },
          { text: "They're equally elastic: both spring back", feedback: "Both spring back, but steel needs a much bigger stress for the same strain. That ratio is what we compare." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In physics, \"elastic\" means springing back strongly. Steel needs a far bigger stress than rubber to reach the same strain, so steel has the bigger ratio of stress to strain.",
      ],
    },
    {
      type: "name-it",
      term: "Young's modulus",
      statement:
        "Within the proportional limit, the ratio of tensile (or compressive) stress to longitudinal strain. It is the slope of the straight part of the stress–strain graph, and has the unit of stress: N m⁻² (Pa).",
      formula: "Y = \\frac{\\sigma}{\\varepsilon} = \\frac{F/A}{\\Delta L/L} = \\frac{F L}{A\\,\\Delta L}",
    },
    {
      type: "chat",
      messages: [
        "Some values: steel about $2.0 \\times 10^{11}$ Pa, copper $1.1 \\times 10^{11}$, aluminium $0.70 \\times 10^{11}$, bone $9.4 \\times 10^9$. Metals have large Young's moduli: it takes a large force to stretch them slightly. That's why steel goes into bridges, machines and building frames.",
      ],
    },
    {
      type: "visual",
      visual: "wire-stretch",
      caption: "Change the load and the material. The same load stretches copper and aluminium more than steel.",
    },
    {
      type: "predict",
      messages: ["A steel wire 2.0 m long with radius 1.0 mm carries a load of 314 N. $Y_{steel} = 2.0 \\times 10^{11}$ Pa."],
      question: {
        kind: "mcq",
        id: "youngs-modulus.wire",
        question: "How much does it stretch?",
        options: [
          {
            text: "1.0 mm",
            correct: true,
            feedback: "Yes. $A = \\pi(10^{-3})^2 = 3.14 \\times 10^{-6}$ m², so the stress is $10^8$ Pa. Strain $= 10^8/(2 \\times 10^{11}) = 5 \\times 10^{-4}$, and $\\Delta L = 5 \\times 10^{-4} \\times 2.0$ m $= 1.0$ mm.",
          },
          { text: "0.5 mm", feedback: "$5 \\times 10^{-4}$ is the strain. Multiply by the length, 2.0 m." },
          { text: "1.0 cm", feedback: "Check the powers of ten: the strain is $5 \\times 10^{-4}$, and $\\Delta L = 10^{-3}$ m." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two wires of the same material carry the same load. Wire B is twice as long as wire A and has twice the diameter."],
      question: {
        kind: "mcq",
        id: "youngs-modulus.ratio",
        question: "How does B's extension compare with A's?",
        options: [
          { text: "Half as much", correct: true, feedback: "Yes. $\\Delta L = FL/(AY)$, and $A \\propto d^2$: twice the length, four times the area, so $2/4 = 1/2$." },
          { text: "The same: the changes cancel", feedback: "Length doubles $\\Delta L$, but doubling the diameter makes the area four times as large." },
          { text: "Twice as much", feedback: "That counts the length but forgets that the area goes as $d^2$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A wire 1.0 m long with cross-section 0.50 mm² stretches by 0.50 mm under a 50 N load. Find its Young's modulus. Which metal could it be?",
      steps: [
        "$Y = \\frac{FL}{A\\,\\Delta L}$.",
        "$= \\frac{50 \\times 1.0}{0.50 \\times 10^{-6} \\times 0.50 \\times 10^{-3}}$ $= \\frac{50}{2.5 \\times 10^{-10}}$.",
        "$Y = 2.0 \\times 10^{11}$ Pa, which matches steel.",
      ],
      answer: "$2.0 \\times 10^{11}$ Pa: steel.",
    },
    {
      type: "explain-it",
      id: "youngs-modulus.explain-material",
      prompt: "A thick and a thin copper wire are stretched. Do they have the same Young's modulus? Explain.",
      modelAnswer:
        "Yes. Young's modulus is a property of the material, not of the particular wire. The thick wire needs a larger force for the same extension, but its area is larger in the same proportion, so stress/strain = $FL/(A\\Delta L)$ comes out the same for both. The wires differ in stiffness, not in Young's modulus.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "youngs-modulus.exam-graph",
          question: "What does the slope of the linear part of a stress–strain graph give?",
          modelAnswer: "Young's modulus of the material.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "youngs-modulus.exam-ar-steel",
          question:
            "**Assertion (A):** Steel is more elastic than rubber.\n**Reason (R):** For the same stress, steel shows a much smaller strain than rubber.",
          options: ar(0, [
            "Correct. Smaller strain for the same stress means a larger Young's modulus: more elastic in the physics sense.",
            "R is exactly the reason: it's how elasticity is compared.",
            "R is true: steel barely stretches under a stress that stretches rubber a lot.",
            "A is true in physics, even though it sounds odd.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "youngs-modulus.exam-bone",
          question:
            "A thighbone 0.40 m long, with cross-sectional area $6.0 \\times 10^{-4}$ m², carries a compressive load of 940 N. Find how much it shortens. ($Y_{bone} = 9.4 \\times 10^9$ Pa)",
          modelAnswer:
            "$\\Delta L = FL/(YA)$ $= (940 \\times 0.40)/(9.4 \\times 10^9 \\times 6.0 \\times 10^{-4})$ $= 376/(5.64 \\times 10^6)$ $\\approx 6.7 \\times 10^{-5}$ m, about 0.067 mm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "youngs-modulus.exam-series",
          question:
            "A copper wire and a steel wire of the same length and cross-section are joined end to end and a load is hung from them. Find (extension of copper)/(extension of steel). ($Y_{Cu} = 1.1 \\times 10^{11}$ Pa, $Y_{steel} = 2.0 \\times 10^{11}$ Pa)",
          options: [
            { text: "About 1.8", correct: true, feedback: "Yes. Both carry the same tension, with the same $L$ and $A$, so $\\Delta L \\propto 1/Y$: $2.0/1.1 \\approx 1.8$." },
            { text: "About 0.55", feedback: "That's steel over copper. Copper has the smaller $Y$, so it stretches more." },
            { text: "1", feedback: "Same tension, same size, but different materials: the extensions differ." },
            { text: "It depends on the load", feedback: "The load cancels in the ratio: both wires carry the same tension." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Young's modulus", meaning: "Ratio of tensile (or compressive) stress to longitudinal strain within the proportional limit." },
      ],
      formulas: [
        { tex: "Y = \\frac{FL}{A\\,\\Delta L}", note: "Young's modulus; unit Pa.", units: "Pa" },
      ],
      points: [
        "Steel ≈ $2.0 \\times 10^{11}$ Pa; copper $1.1 \\times 10^{11}$; aluminium $0.7 \\times 10^{11}$; bone $9.4 \\times 10^9$.",
        "Larger $Y$ = more elastic (steel is more elastic than rubber).",
        "$Y$ is a property of the material, not the wire's size.",
        "$\\Delta L \\propto L/d^2$ for the same load.",
      ],
      mistakes: [
        "Don't think a thicker wire has a larger $Y$; $Y$ belongs to the material.",
        "Don't forget area uses radius squared: $\\pi r^2$.",
        "Don't use diameter where radius is needed.",
      ],
      examTips: [
        "Slope of the linear stress–strain graph = $Y$.",
        "Wires in series carry the same tension.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "youngs-modulus.p-rubber-steel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is more elastic, rubber or steel?",
      "options": [
        {
          "text": "steel, because it has a much larger Young's modulus",
          "correct": true,
          "feedback": "More stress is needed for the same strain."
        },
        {
          "text": "both are equally elastic",
          "feedback": "Steel's modulus is far larger."
        },
        {
          "text": "rubber, because it stretches more",
          "feedback": "In physics, 'more elastic' means larger modulus."
        },
        {
          "text": "rubber, because it returns to shape",
          "feedback": "Steel does too, within its elastic limit."
        }
      ]
    },
    {
      "id": "youngs-modulus.p-double-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two wires of the same material and cross-section carry the same load. One is twice as long as the other. Its extension is",
      "options": [
        {
          "text": "the same",
          "feedback": "Each metre of wire stretches by the same amount, so a longer wire stretches more in total."
        },
        {
          "text": "half as large",
          "feedback": "Extension grows with length, not the other way round."
        },
        {
          "text": "four times as large",
          "feedback": "Extension is proportional to $L$, not $L^2$."
        },
        {
          "text": "twice as large",
          "correct": true,
          "feedback": "$\\Delta L = FL/AY$, so $\\Delta L \\propto L$."
        }
      ]
    },
    {
      "id": "youngs-modulus.p-define-y",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define Young's modulus and write a formula for it in terms of the load, length, area and extension. Give its SI unit.",
      "modelAnswer": "Young's modulus is the ratio of longitudinal (tensile) stress to longitudinal strain, within the elastic limit.\nIn terms of the measurements, $Y = \\dfrac{F/A}{\\Delta L/L} = \\dfrac{FL}{A\\,\\Delta L}$; its SI unit is N m⁻² (Pa)."
    },
    {
      "id": "youngs-modulus.p-steel-wire",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A steel wire 2 m long with a cross-section of $1.0 \\times 10^{-6}$ m² carries a load of 100 N. Find its extension. Take $Y = 2.0 \\times 10^{11}$ Pa.",
      "modelAnswer": "From the definition of Young's modulus, the extension is $\\Delta L = \\dfrac{FL}{AY}$.\nSo $\\Delta L = \\dfrac{100 \\times 2}{1.0 \\times 10^{-6} \\times 2.0 \\times 10^{11}} = 1.0 \\times 10^{-3}$ m, which is 1 mm."
    },
    {
      "id": "youngs-modulus.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Wire A has length $L$ and radius $r$; wire B, of the same material, has length $2L$ and radius $2r$. They carry the same load. Find the ratio of their extensions.",
      "modelAnswer": "The extension is $\\Delta L = \\dfrac{FL}{\\pi r^2Y}$, so for the same load and material it is proportional to $L/r^2$.\nFor wire B, $L/r^2$ is $2L/(4r^2)$, half the value for wire A.\nSo the ratio of extensions is $\\Delta L_A : \\Delta L_B = 2 : 1$."
    },
    {
      "id": "youngs-modulus.p-experiment",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe a laboratory method to find the Young's modulus of the material of a wire.",
      "modelAnswer": "Two identical long wires hang from the same rigid support: a reference wire with a fixed load, and the experimental wire with a scale pan.\nA vernier scale between the wires measures the extension of the experimental wire relative to the reference wire, which cancels any sag of the support or change in temperature.\nThe original length $L$ is measured with a metre scale and the radius $r$ with a screw gauge at several places.\nLoads are added in steps, and the extension $\\Delta L$ is read for each, staying within the elastic limit.\nYoung's modulus is then found from $Y = \\dfrac{MgL}{\\pi r^2\\Delta L}$, using the slope of the load–extension graph."
    },
    {
      "id": "youngs-modulus.p-steel-brass",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A steel wire and a brass wire, each 1 m long with a cross-section of $1.0 \\times 10^{-6}$ m², are joined end to end and hung from a support. A 100 N load hangs at the bottom. Find (a) the stress in each, (b) the extension of each, (c) the total extension, (d) the elastic energy stored. Take $Y_{steel} = 2.0 \\times 10^{11}$ Pa and $Y_{brass} = 1.0 \\times 10^{11}$ Pa.",
      "modelAnswer": "(a) Each wire carries the full 100 N load over the same area, so the stress in each is $100/(1.0 \\times 10^{-6}) = 1.0 \\times 10^8$ Pa.\n(b) The extension of the steel wire is $\\dfrac{FL}{AY} = \\dfrac{100 \\times 1}{10^{-6} \\times 2 \\times 10^{11}} = 0.5$ mm.\nThe brass wire has half the Young's modulus, so its extension is twice as large, 1.0 mm.\n(c) The total extension is $0.5 + 1.0 = 1.5$ mm.\n(d) The elastic energy stored is $\\tfrac12 \\times 100 \\times 1.5 \\times 10^{-3} = 0.075$ J.",
      "figure": {
        "alt": "A steel wire (top) and a brass wire (bottom), each 1 m long, joined end to end and hanging from a rigid support, with a 100 N load at the bottom.",
        "panels": [
          {
            "type": "scene",
            "w": 160,
            "h": 200,
            "items": [
              {
                "line": [
                  30,
                  10,
                  130,
                  10
                ]
              },
              {
                "line": [
                  80,
                  10,
                  80,
                  80
                ],
                "accent": true
              },
              {
                "text": "steel, 1 m",
                "at": [
                  88,
                  48
                ]
              },
              {
                "circle": [
                  80,
                  80,
                  3
                ],
                "fill": "solid"
              },
              {
                "line": [
                  80,
                  80,
                  80,
                  150
                ],
                "dashed": true
              },
              {
                "text": "brass, 1 m",
                "at": [
                  88,
                  118
                ]
              },
              {
                "poly": [
                  [
                    64,
                    150
                  ],
                  [
                    96,
                    150
                  ],
                  [
                    96,
                    176
                  ],
                  [
                    64,
                    176
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "100 N",
                "at": [
                  102,
                  168
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "youngs-modulus.p-ar-y-length",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Young's modulus of a material depends on the length of the wire.\n**Reason (R):** Young's modulus depends on the cross-sectional area of the wire.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: Y is a property of the material."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: Young's modulus depends only on the material."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "youngs-modulus.p-case-two-wires",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A steel wire and a brass wire, each 1 m long with a cross-section of $10^{-6}$ m², are joined end to end and carry a 100 N load, as shown. $Y_{steel} = 2 \\times 10^{11}$ Pa and $Y_{brass} = 1 \\times 10^{11}$ Pa.",
      "parts": [
        {
          "kind": "mcq",
          "id": "youngs-modulus.p-case-two-wires-1",
          "question": "The stress in each wire is",
          "options": [
            {
              "text": "zero in the upper wire",
              "feedback": "The upper wire carries the load too."
            },
            {
              "text": "$10^8$ Pa in steel, $5 \\times 10^7$ Pa in brass",
              "feedback": "Both carry the full 100 N."
            },
            {
              "text": "$2 \\times 10^8$ Pa in both",
              "feedback": "100 ÷ 10⁻⁶ = 10⁸."
            },
            {
              "text": "$10^8$ Pa in both",
              "correct": true,
              "feedback": "Same force, same area."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-modulus.p-case-two-wires-2",
          "question": "The extension of the steel wire is",
          "options": [
            {
              "text": "0.5 mm",
              "correct": true,
              "feedback": "$FL/AY = 100/(10^{-6} \\times 2 \\times 10^{11})$."
            },
            {
              "text": "0.05 mm",
              "feedback": "100 ÷ 2 × 10⁵ = 5 × 10⁻⁴ m."
            },
            {
              "text": "5 mm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1 mm",
              "feedback": "That's the brass wire."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-modulus.p-case-two-wires-3",
          "question": "The total extension is",
          "options": [
            {
              "text": "1 mm",
              "feedback": "Add both wires."
            },
            {
              "text": "2 mm",
              "feedback": "0.5 + 1.0 = 1.5."
            },
            {
              "text": "0.75 mm",
              "feedback": "Brass stretches twice as much as steel."
            },
            {
              "text": "1.5 mm",
              "correct": true,
              "feedback": "0.5 + 1.0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-modulus.p-case-two-wires-4",
          "question": "The total elastic energy stored is",
          "options": [
            {
              "text": "0.05 J",
              "feedback": "Use the total extension."
            },
            {
              "text": "0.15 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "75 J",
              "feedback": "Convert mm to m."
            },
            {
              "text": "0.075 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 100 \\times 0.0015$."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Steel wire above a brass wire, joined end to end, hanging from a support with a 100 N load.",
        "panels": [
          {
            "type": "scene",
            "w": 160,
            "h": 200,
            "items": [
              {
                "line": [
                  30,
                  10,
                  130,
                  10
                ]
              },
              {
                "line": [
                  80,
                  10,
                  80,
                  80
                ],
                "accent": true
              },
              {
                "text": "steel",
                "at": [
                  88,
                  48
                ]
              },
              {
                "circle": [
                  80,
                  80,
                  3
                ],
                "fill": "solid"
              },
              {
                "line": [
                  80,
                  80,
                  80,
                  150
                ],
                "dashed": true
              },
              {
                "text": "brass",
                "at": [
                  88,
                  118
                ]
              },
              {
                "poly": [
                  [
                    64,
                    150
                  ],
                  [
                    96,
                    150
                  ],
                  [
                    96,
                    176
                  ],
                  [
                    64,
                    176
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "100 N",
                "at": [
                  102,
                  168
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
