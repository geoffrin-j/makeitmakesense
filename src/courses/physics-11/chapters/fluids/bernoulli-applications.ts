import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bernoulliApplications: Topic = {
  id: "bernoulli-applications",
  title: "Torricelli's law and dynamic lift",
  summary: "Why does a spinning cricket ball swerve, and how does a 300-tonne plane stay up? Bernoulli again.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A water tank on the roof springs a small leak near its base. The water spurts out sideways."],
      question: {
        kind: "mcq",
        id: "bernoulli-applications.leak",
        question: "How does the speed of the jet compare with a stone dropped from the water surface down to the hole?",
        options: [
          {
            text: "They're the same: $\\sqrt{2gh}$",
            correct: true,
            feedback: "Yes. The water at the hole has 'fallen' through height $h$ in energy terms, just like the stone.",
          },
          { text: "The jet is slower, because water is held back by the tank", feedback: "For a small hole in a wide tank, the speed matches free fall from the surface." },
          { text: "The jet is faster, because of the water pressure", feedback: "The extra pressure at depth is exactly what gives it $\\sqrt{2gh}$, no more." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Water at the surface has height on its side but no speed. At the hole the height is used up, and the pressure is atmospheric at both places, so that energy must show up as speed.",
      ],
    },
    {
      type: "name-it",
      term: "Torricelli's law (speed of efflux)",
      statement:
        "For a small hole at depth $h$ below the surface of an open tank (wide compared with the hole), Bernoulli gives an outflow speed equal to that of a body falling freely through $h$. If the tank is sealed at pressure $P$, $v = \\sqrt{2gh + 2(P - P_a)/\\rho}$; when $P \\gg P_a$, the pressure term dominates, as in a rocket.",
      formula: "v = \\sqrt{2 g h}",
    },
    {
      type: "derivation",
      title: "Torricelli's law of efflux",
      steps: [
        "An open tank has a small hole a depth $h$ below the water surface.",
        "Apply Bernoulli between the surface and the hole. Both are at atmospheric pressure $P_a$. The surface falls so slowly that its speed is about 0.",
        "Taking the hole as height zero: $P_a + 0 + \\rho gh = P_a + \\tfrac12\\rho v^2 + 0$.",
        "So $v = \\sqrt{2gh}$: the same speed as a body falling freely through $h$.",
      ],
      result: "v = \\sqrt{2gh}",
    },
    {
      type: "predict",
      messages: ["A hole is 5.0 m below the water surface in a large open tank. $g = 9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "bernoulli-applications.efflux",
        question: "How fast does the water come out?",
        options: [
          { text: "About 9.9 m/s", correct: true, feedback: "Yes. $\\sqrt{2 \\times 9.8 \\times 5.0} = \\sqrt{98}$." },
          { text: "About 49 m/s", feedback: "That's $gh \\times 5$. Take the square root of $2gh$." },
          { text: "About 7.0 m/s", feedback: "That's $\\sqrt{gh}$. Torricelli's law has the factor 2: $\\sqrt{2gh}$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two tanks, one with water and one with mercury, each have a hole 1 m below the surface."],
      question: {
        kind: "mcq",
        id: "bernoulli-applications.density",
        question: "Which jet is faster?",
        options: [
          { text: "Both the same", correct: true, feedback: "Yes. $v = \\sqrt{2gh}$ has no $\\rho$. Mercury has more pressure at the hole, but also more mass to push." },
          { text: "Mercury, since it's heavier", feedback: "Greater pressure, but also greater density. They cancel." },
          { text: "Water, since it's lighter", feedback: "Density cancels out of Torricelli's law." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Dynamic lift** is the force on a body moving through a fluid: a wing, a hydrofoil, a spinning ball.",
        "An aeroplane wing (an **aerofoil**) is shaped and tilted so the streamlines crowd together above it. Air flows faster on top, so the pressure there is lower, and the wing is pushed up.",
        "A spinning ball drags air round with it. On one side that adds to the air's speed past the ball, on the other it subtracts. The pressure difference pushes the ball sideways: the **Magnus effect**.",
      ],
    },
    {
      type: "predict",
      messages: ["A ball moves forward and spins so that its top surface moves in the same direction as the oncoming air (backwards relative to the ball's motion)."],
      question: {
        kind: "mcq",
        id: "bernoulli-applications.magnus",
        question: "Which way does it get pushed?",
        options: [
          { text: "Upwards", correct: true, feedback: "Yes. Air flows faster over the top, so the pressure there is lower: an upward lift. This is backspin, and it makes a ball float." },
          { text: "Downwards", feedback: "The spin adds to the air's speed over the top, so pressure is lower above. The push is up." },
          { text: "Not at all: spin doesn't matter", feedback: "Without spin the flow is symmetric and there's no lift. With spin it isn't." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Water in a tank stands 5.0 m above the ground. A small hole is 1.8 m above the ground. How fast does the water leave, and how far from the tank does it land? ($g = 10$ m s⁻²)",
      steps: [
        "Depth of the hole below the surface: $h = 5.0 - 1.8 = 3.2$ m. Torricelli: $v = \\sqrt{2gh} = \\sqrt{64} = 8.0$ m s⁻¹, horizontal.",
        "The jet is now a projectile, falling 1.8 m: $t = \\sqrt{2 \\times 1.8/10} = 0.6$ s.",
        "Horizontal distance: $8.0 \\times 0.6$.",
      ],
      answer: "8.0 m s⁻¹; it lands 4.8 m from the tank.",
    },
    {
      type: "explain-it",
      id: "bernoulli-applications.explain-wing",
      prompt: "Explain how an aeroplane wing produces lift.",
      modelAnswer:
        "The wing's shape and its tilt to the oncoming air make the streamlines crowd together above it, so the air moves faster over the top than underneath. By Bernoulli's principle the pressure is lower where the air is faster. The higher pressure below and lower pressure above give a net upward force over the wing area, the dynamic lift, which balances the plane's weight.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bernoulli-applications.exam-magnus",
          question: "What is the Magnus effect?",
          modelAnswer: "The sideways (or upward) force on a spinning ball moving through a fluid, caused by the pressure difference from different air speeds on its two sides.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bernoulli-applications.exam-ar-efflux",
          question:
            "**Assertion (A):** The speed of efflux from a hole in an open tank does not depend on the density of the liquid.\n**Reason (R):** The speed of efflux is $\\sqrt{2gh}$.",
          options: ar(0, [
            "Correct. $\\sqrt{2gh}$ contains no density.",
            "R is why A is true, so it does explain it.",
            "R is true: Torricelli's law.",
            "A is true: water and mercury give the same speed.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bernoulli-applications.exam-plane",
          question:
            "A small aircraft of mass 1000 kg has a wing area of 15 m² and flies level. The average air speed past the wing is 60 m/s. Estimate the pressure difference across the wings and the fractional difference in air speed above and below. ($\\rho_{air} = 1.2$ kg m⁻³, $g = 9.8$ m s⁻²)",
          modelAnswer:
            "Lift = weight: $\\Delta P = 9800/15$ $\\approx 650$ Pa.\n$\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ $= \\rho v_{av}(v_2 - v_1)$.\n$(v_2 - v_1)/v_{av}$ $= \\Delta P/(\\rho v_{av}^2)$ $= 650/(1.2 \\times 3600)$ $\\approx 0.15$: air above is about 15% faster.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bernoulli-applications.exam-range",
          question: "A tank stands on a platform. Water fills it to 0.80 m above a small hole in its side, and the hole is 1.25 m above the ground. How far from the tank does the jet hit the ground? ($g = 9.8$ m s⁻²)",
          options: [
            { text: "About 2.0 m", correct: true, feedback: "Yes. $v = \\sqrt{2g(0.80)} \\approx 3.96$ m/s; fall time $= \\sqrt{2(1.25)/g} \\approx 0.505$ s; range $\\approx 2.0$ m. In general $R = 2\\sqrt{hH}$." },
            { text: "About 1.0 m", feedback: "Find $v = \\sqrt{2gh}$ for $h = 0.80$ m, then the time to fall 1.25 m." },
            { text: "About 4.0 m", feedback: "Check the fall time: $\\sqrt{2 \\times 1.25/9.8} \\approx 0.5$ s." },
            { text: "About 3.2 m", feedback: "Use $R = vt$ with $v \\approx 3.96$ m/s and $t \\approx 0.505$ s." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Torricelli's law", meaning: "The speed of efflux of a liquid from a small hole at depth $h$ below the free surface of an open tank equals the speed of a body falling freely through $h$: $v = \\sqrt{2gh}$." },
        { term: "Dynamic lift", meaning: "The upward force on a body (such as an aerofoil or a spinning ball) moving through a fluid, caused by the pressure difference that arises because the fluid flows faster on one side." },
        { term: "Magnus effect", meaning: "The sideways lift on a spinning ball moving through air, caused by the faster air flow on one side of the ball." },
      ],
      formulas: [
        { tex: "v = \\sqrt{2gh}", note: "Torricelli's law: efflux from an open tank.", units: "m s⁻¹" },
        { tex: "v = \\sqrt{2gh + \\frac{2(P - P_a)}{\\rho}}", note: "Sealed tank at pressure $P$.", units: "m s⁻¹" },
      ],
      points: [
        "Efflux speed doesn't depend on density.",
        "Aerofoil: faster air above → lower pressure → dynamic lift.",
        "Magnus effect: a spinning ball swerves towards the side where air moves faster relative to it.",
      ],
      mistakes: [
        "Don't include density in Torricelli's law for an open tank.",
        "Don't say a wing's lift comes only from air hitting its underside.",
      ],
      examTips: [
        "Range of a jet: $R = 2\\sqrt{hH}$ (depth $h$ of hole, height $H$ above ground).",
        "Wing lift: $\\Delta P \\times$ area = weight.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bernoulli-applications.p-torricelli",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Water in an open tank stands 5 m above a small hole in its side. Find the speed with which water comes out. Take $g = 10$ m s⁻².",
      "modelAnswer": "By Torricelli's law, the water leaves the hole at the speed it would gain by falling freely through the depth $h$: $v = \\sqrt{2gh}$.\nSo the speed of efflux is $v = \\sqrt{2 \\times 10 \\times 5} = 10$ m s⁻¹.",
      "figure": {
        "alt": "A wide open tank of water; a small hole in its side is 5 m below the water surface, and water comes out of the hole horizontally.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "line": [
                  30,
                  20,
                  30,
                  150
                ]
              },
              {
                "line": [
                  30,
                  150,
                  130,
                  150
                ]
              },
              {
                "line": [
                  130,
                  20,
                  130,
                  120
                ]
              },
              {
                "poly": [
                  [
                    30,
                    40
                  ],
                  [
                    130,
                    40
                  ],
                  [
                    130,
                    150
                  ],
                  [
                    30,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    120
                  ],
                  [
                    160,
                    124
                  ],
                  [
                    185,
                    140
                  ],
                  [
                    200,
                    165
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  140,
                  40,
                  140,
                  120
                ],
                "thin": true
              },
              {
                "text": "h = 5 m",
                "at": [
                  146,
                  80
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "bernoulli-applications.p-venturi",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Water flows through a venturimeter whose main pipe has an area of 20 cm² and whose throat has an area of 10 cm². The pressure difference between them is 1500 Pa. Find the speed in the main pipe and the rate of flow.",
      "modelAnswer": "By continuity, halving the area doubles the speed, so the speed in the throat is $v_2 = 2v_1$.\nBernoulli's equation gives $\\Delta P = \\tfrac12\\rho(v_2^2 - v_1^2) = \\tfrac12 \\times 1000 \\times 3v_1^2 = 1500v_1^2$, so $1500 = 1500v_1^2$ and $v_1 = 1$ m s⁻¹.\nThe rate of flow is $A_1v_1 = 20 \\times 10^{-4} \\times 1 = 2 \\times 10^{-3}$ m³ s⁻¹, i.e. 2 litres per second.",
      "figure": {
        "alt": "A horizontal pipe of cross-section 20 cm² narrowing smoothly to a throat of 10 cm² and widening again; water flows from left to right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 110,
            "items": [
              {
                "poly": [
                  [
                    10,
                    30
                  ],
                  [
                    80,
                    30
                  ],
                  [
                    110,
                    45
                  ],
                  [
                    130,
                    45
                  ],
                  [
                    160,
                    30
                  ],
                  [
                    230,
                    30
                  ]
                ]
              },
              {
                "poly": [
                  [
                    10,
                    80
                  ],
                  [
                    80,
                    80
                  ],
                  [
                    110,
                    65
                  ],
                  [
                    130,
                    65
                  ],
                  [
                    160,
                    80
                  ],
                  [
                    230,
                    80
                  ]
                ]
              },
              {
                "line": [
                  20,
                  55,
                  60,
                  55
                ],
                "arrow": true
              },
              {
                "text": "20 cm²",
                "at": [
                  45,
                  22
                ],
                "anchor": "middle"
              },
              {
                "text": "10 cm²",
                "at": [
                  120,
                  40
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "bernoulli-applications.p-ar-lift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** An aeroplane wing gets an upward lift.\n**Reason (R):** Aeroplanes cruise at high altitudes, where the air is thin.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Lift comes from faster air, and so lower pressure, over the top of the wing."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bernoulli-applications.p-case-tank",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A wide open tank holds water. A small hole in its side is 5 m below the water surface, as shown. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "bernoulli-applications.p-case-tank-1",
          "question": "The speed of the water coming out is",
          "options": [
            {
              "text": "100 m s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "10 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{2gh}$ (Torricelli)."
            },
            {
              "text": "50 m s⁻¹",
              "feedback": "$\\sqrt{2 \\times 10 \\times 5}$."
            },
            {
              "text": "5 m s⁻¹",
              "feedback": "Use $v = \\sqrt{2gh}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bernoulli-applications.p-case-tank-2",
          "question": "This speed equals that of a body",
          "options": [
            {
              "text": "moving at 50 m s⁻¹",
              "feedback": "It's 10 m s⁻¹."
            },
            {
              "text": "falling freely through 5 m",
              "correct": true,
              "feedback": "That's Torricelli's result."
            },
            {
              "text": "at rest",
              "feedback": "It's moving fast."
            },
            {
              "text": "thrown up at 5 m s⁻¹",
              "feedback": "It's free fall through the depth."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bernoulli-applications.p-case-tank-3",
          "question": "A hole 20 m below the surface would give a speed of",
          "options": [
            {
              "text": "20 m s⁻¹",
              "correct": true,
              "feedback": "Speed ∝ √h: four times the depth, twice the speed."
            },
            {
              "text": "40 m s⁻¹",
              "feedback": "Speed goes as √h."
            },
            {
              "text": "14 m s⁻¹",
              "feedback": "$\\sqrt{400} = 20$."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Deeper means faster."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bernoulli-applications.p-case-tank-4",
          "question": "If the tank held oil instead of water, the speed would be",
          "options": [
            {
              "text": "more",
              "feedback": "It doesn't depend on density."
            },
            {
              "text": "zero",
              "feedback": "Oil still flows."
            },
            {
              "text": "less",
              "feedback": "Density doesn't appear."
            },
            {
              "text": "the same",
              "correct": true,
              "feedback": "Density cancels in Torricelli's law."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A wide open tank of water; a small hole in its side is 5 m below the water surface, and water comes out of the hole horizontally.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "line": [
                  30,
                  20,
                  30,
                  150
                ]
              },
              {
                "line": [
                  30,
                  150,
                  130,
                  150
                ]
              },
              {
                "line": [
                  130,
                  20,
                  130,
                  120
                ]
              },
              {
                "poly": [
                  [
                    30,
                    40
                  ],
                  [
                    130,
                    40
                  ],
                  [
                    130,
                    150
                  ],
                  [
                    30,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    130,
                    120
                  ],
                  [
                    160,
                    124
                  ],
                  [
                    185,
                    140
                  ],
                  [
                    200,
                    165
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  140,
                  40,
                  140,
                  120
                ],
                "thin": true
              },
              {
                "text": "h = 5 m",
                "at": [
                  146,
                  80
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
