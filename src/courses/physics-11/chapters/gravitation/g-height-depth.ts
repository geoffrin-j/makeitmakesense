import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gHeightDepth: Topic = {
  id: "g-height-depth",
  title: "g above and below the surface",
  summary: "Go down a deep mine and you get closer to the Earth's centre. Gravity still gets weaker.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "A climber stands on top of Mount Everest, about 8.8 km above sea level.",
        "Gravity weakens with distance from the Earth's centre.",
      ],
      question: {
        kind: "mcq",
        id: "g-height-depth.everest",
        question: "How much weaker is $g$ on top of Everest?",
        options: [
          {
            text: "Much weaker, close to floating",
            feedback:
              "8.8 km sounds high, but the Earth's radius is 6400 km. You've barely moved away from the centre.",
          },
          {
            text: "Slightly weaker, by less than 1%",
            correct: true,
            feedback: "Yes. About 0.3% weaker. Your weight would drop by roughly the weight of a samosa.",
          },
          {
            text: "Exactly the same",
            feedback: "Any increase in distance from the centre weakens gravity, even if only slightly.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At height $h$ you're $R_E + h$ from the centre, so $g(h) = GM_E/(R_E+h)^2$.",
        "When $h$ is small compared with $R_E$, this simplifies to $g(h) \\approx g(1 - 2h/R_E)$.",
        "For Everest: $2 \\times 8.8 / 6400 \\approx 0.003$, so $g$ is about 0.3% smaller. Small, as you guessed.",
      ],
    },
    {
      type: "predict",
      messages: [
        "Now go the other way. You take a lift down a deep mine, a few kilometres underground. You're now **closer** to the Earth's centre.",
      ],
      question: {
        kind: "mcq",
        id: "g-height-depth.mine",
        question: "What happens to $g$?",
        options: [
          {
            text: "It increases, because you're closer to the centre",
            feedback:
              "That would be true if all the Earth's mass were still below you. But some of it is now above you. Let's see what that does.",
          },
          {
            text: "It decreases",
            correct: true,
            feedback: "Yes. Now the question is why.",
          },
          { text: "It stays the same", feedback: "It does change. Let's see which way, and why." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At depth $d$, split the Earth in two: an outer shell of thickness $d$ above you, and an inner ball of radius $R_E - d$ below you.",
        "Here's a surprising result Newton proved: inside a uniform shell, the pulls from all sides **cancel exactly**. The shell pulls you with zero net force.",
        "So only the inner ball counts. It has less mass, and that loss wins over getting closer. Overall, $g$ falls in a straight line as you go down.",
      ],
    },
    {
      type: "name-it",
      intro: "So $g$ is largest at the surface and falls off both ways.",
      term: "g with height and depth",
      statement:
        "At a small height $h$ above the surface ($h \\ll R_E$): $g(h) \\approx g\\,(1 - 2h/R_E)$.\nAt a depth $d$ below the surface: $g(d) = g\\,(1 - d/R_E)$, treating the Earth as a uniform sphere.",
      formula: "g(d) = g\\left(1 - \\dfrac{d}{R_E}\\right)",
    },
    {
      type: "derivation",
      title: "$g$ at a height $h$",
      steps: [
        "At height $h$ the distance from the centre is $R_E + h$: $g(h) = \\frac{GM_E}{(R_E + h)^2}$.",
        "Take out $R_E^2$: $g(h) = \\frac{GM_E}{R_E^2(1 + h/R_E)^2} = g\\left(1 + \\frac{h}{R_E}\\right)^{-2}$.",
        "For $h \\ll R_E$, the binomial approximation gives $(1 + h/R_E)^{-2} \\approx 1 - \\frac{2h}{R_E}$.",
      ],
      result: "g(h) \\approx g\\left(1 - \\frac{2h}{R_E}\\right)",
    },
    {
      type: "derivation",
      title: "$g$ at a depth $d$",
      steps: [
        "Take the Earth as a uniform sphere of density $\\rho$: $M_E = \\tfrac43\\pi R_E^3\\rho$, so $g = \\frac{GM_E}{R_E^2} = \\tfrac43\\pi G\\rho R_E$.",
        "At depth $d$ the shell above you pulls equally in all directions, so its pull cancels. Only the inner sphere of radius $R_E - d$ counts: $g(d) = \\tfrac43\\pi G\\rho(R_E - d)$.",
        "Divide: $\\frac{g(d)}{g} = \\frac{R_E - d}{R_E}$.",
        "At the centre, $d = R_E$, so $g = 0$.",
      ],
      result: "g(d) = g\\left(1 - \\frac{d}{R_E}\\right)",
    },
    {
      type: "trap",
      messages: ["Follow the depth formula all the way down."],
      question: {
        kind: "mcq",
        id: "g-height-depth.centre",
        question: "What is $g$ at the very centre of the Earth?",
        options: [
          {
            text: "Infinite, because the distance to the centre is zero",
            feedback:
              "$GM/r^2$ only works outside the sphere. Inside, only the mass below you counts, and at the centre there's none.",
          },
          {
            text: "The largest anywhere",
            feedback: "Remember the shell result: at the centre, every bit of the Earth is \"above\" you, pulling equally from all sides.",
          },
          {
            text: "Zero",
            correct: true,
            feedback: "Yes. Put $d = R_E$ into $g(1 - d/R_E)$ and you get zero.",
          },
          { text: "9.8 m s⁻², same as the surface", feedback: "$g$ falls steadily as you go down. At the centre it reaches zero." },
        ],
      },
      after: [
        "At the centre, the Earth pulls you equally in every direction, so the pulls cancel. You'd be weightless.",
      ],
    },
    {
      type: "visual",
      visual: "g-graph",
      caption:
        "Inside the Earth, g rises in a straight line from zero at the centre. Outside, it falls as 1/r². It's greatest right at the surface.",
    },
    {
      type: "worked",
      problem: "At what height above the surface, and at what depth below it, is $g$ 1% less than at the surface? ($R_E = 6400$ km)",
      steps: [
        "Height: $g(h) \\approx g(1 - 2h/R_E)$. A 1% drop needs $2h/R_E = 0.01$, so $h = 0.005 \\times 6400 = 32$ km.",
        "Depth: $g(d) = g(1 - d/R_E)$. A 1% drop needs $d/R_E = 0.01$, so $d = 64$ km.",
        "Going up, $g$ falls twice as fast as going down.",
      ],
      answer: "32 km up, or 64 km down.",
    },
    {
      type: "explain-it",
      id: "g-height-depth.explain-mine",
      prompt:
        "A friend says, \"In a deep mine you're closer to the centre of the Earth, so gravity must be stronger there.\" Explain why they're wrong.",
      modelAnswer:
        "The shell of rock above you pulls you equally from all sides, so its net pull is zero. Only the part of the Earth below you, a sphere of radius (R − d), pulls you. That sphere has much less mass, and this outweighs being closer to the centre. So g decreases with depth: g(d) = g(1 − d/R).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "g-height-depth.exam-zero",
          question: "Where is the value of $g$ zero for the Earth?",
          modelAnswer: "At the centre of the Earth (depth $d = R_E$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "g-height-depth.exam-ar-depth",
          question:
            "**Assertion (A):** The value of $g$ decreases as we go down into the Earth.\n**Reason (R):** At depth $d$, the outer shell exerts no net force, and only the mass of the inner sphere of radius $(R_E - d)$ attracts the body.",
          options: ar(0, [
            "Correct. Only the shrinking inner sphere pulls, which is why g falls with depth.",
            "R is the reason for A: the outer shell cancels out, leaving less mass to pull.",
            "R is true. Newton's shell result says a uniform shell exerts no net force on a body inside it.",
            "A is true. g decreases with depth and is zero at the centre.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "g-height-depth.exam-one-percent",
          question:
            "Find (a) the height and (b) the depth at which $g$ is 1% less than at the surface. Take $R_E = 6400$ km.",
          modelAnswer:
            "(a) $2h/R_E = 0.01$, so $h = 0.005 \\times 6400 = 32$ km.\n(b) $d/R_E = 0.01$, so $d = 0.01 \\times 6400 = 64$ km.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "g-height-depth.exam-height-r",
          question: "At a height equal to the Earth's radius above the surface, the value of $g$ is:",
          options: [
            {
              text: "$g/4$",
              correct: true,
              feedback: "Yes. You're $2R_E$ from the centre, so $g' = GM/(2R_E)^2 = g/4$.",
            },
            {
              text: "$g/2$",
              feedback: "Doubling the distance from the centre divides $g$ by $2^2$, not 2.",
            },
            {
              text: "Zero",
              feedback:
                "That's what $g(1 - 2h/R_E)$ seems to give (it actually gives $-g$). That shortcut only works when $h \\ll R_E$. Use $g' = GM/(R_E + h)^2$.",
            },
            { text: "$g/9$", feedback: "That would be at $3R_E$ from the centre. Here you're at $2R_E$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Variation of $g$", meaning: "The value of $g$ is greatest at Earth's surface; it decreases with height above the surface and with depth below it, becoming zero at the centre." },
      ],
      formulas: [
        { tex: "g(h) \\approx g\\left(1 - \\frac{2h}{R_E}\\right)", note: "Small height $h \\ll R_E$." },
        { tex: "g(d) = g\\left(1 - \\frac{d}{R_E}\\right)", note: "Depth $d$ below the surface." },
      ],
      points: [
        "$g$ decreases both with height and with depth; it's maximum at the surface.",
        "At the centre of the Earth, $g = 0$.",
        "For the same small distance, $g$ falls twice as fast going up as going down.",
      ],
      mistakes: [
        "Don't use $1 - 2h/R$ when $h$ is comparable to $R$.",
        "Don't think $g$ increases with depth; it decreases to zero at the centre.",
        "Don't mix up the factor 2 (height) and 1 (depth).",
      ],
      examTips: [
        "Use the exact form $g(R/(R + h))^2$ when $h$ isn't small.",
        "State 'uniform density' for the depth formula.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "g-height-depth.p-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The acceleration due to gravity at the centre of the Earth is",
      "options": [
        {
          "text": "infinite",
          "feedback": "Gravity doesn't blow up at the centre; the mass pulling inwards shrinks to zero."
        },
        {
          "text": "9.8 m s⁻²",
          "feedback": "That is the value at the surface; $g$ falls as you go deeper."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "The pulls from all sides cancel at the centre."
        },
        {
          "text": "twice its surface value",
          "feedback": "$g$ is greatest at the surface, not below it."
        }
      ]
    },
    {
      "id": "g-height-depth.p-one-percent",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "At what height above the Earth's surface is $g$ 1% less than at the surface? Take $R_E = 6400$ km.",
      "modelAnswer": "For heights much smaller than the Earth's radius, $g_h = g\\left(1 - \\dfrac{2h}{R_E}\\right)$, so a 1% drop needs $2h/R_E = 0.01$.\nSolving for the height gives $h = 0.005 \\times 6400 = 32$ km above the surface."
    },
    {
      "id": "g-height-depth.p-depth-equals-height",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the value of $g$ at a small height $h$ above the surface equals its value at a depth of $2h$.",
      "modelAnswer": "At a small height, $g_h = g(1 - 2h/R)$, and at depth $d$, $g_d = g(1 - d/R)$.\nSetting them equal gives $d/R = 2h/R$, so $d = 2h$."
    },
    {
      "id": "g-height-depth.p-variation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How does the acceleration due to gravity vary (a) with height above the surface, (b) with depth below the surface? (c) Where is it greatest?",
      "modelAnswer": "(a) Above the surface, $g$ decreases with height, as $g(R/(R + h))^2$, roughly $g(1 - 2h/R)$ for small heights.\n(b) Below the surface, $g$ decreases linearly with depth, as $g(1 - d/R)$, reaching zero at the centre.\n(c) So $g$ is greatest at the Earth's surface itself."
    },
    {
      "id": "g-height-depth.p-derive-both",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Derive an expression for $g$ at a height $h$ above the Earth's surface, and simplify it for $h \\ll R$. (b) Derive an expression for $g$ at a depth $d$. (c) Sketch how $g$ varies with distance from the centre.",
      "modelAnswer": "(a) At height $h$ the distance from the centre is $R + h$, so $g_h = \\dfrac{GM}{(R + h)^2} = g\\left(\\dfrac{R}{R + h}\\right)^2$.\nFor heights much smaller than the radius, the binomial approximation turns this into $g_h \\approx g(1 - 2h/R)$.\n(b) At depth $d$ only the inner sphere of radius $R - d$ pulls; for uniform density its mass is $M(R - d)^3/R^3$.\nSo the value at depth is $g_d = \\dfrac{GM(R - d)}{R^3} = g(1 - d/R)$, falling linearly with depth.\n(c) $g$ rises in a straight line from zero at the centre to its largest value at the surface, then falls off as $1/r^2$ outside.",
      "figure": {
        "alt": "g against distance r from the Earth's centre: a straight line rising from zero at the centre to its largest value at the surface r = R, then falling off as 1/r² outside.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "r",
              "max": 4.2
            },
            "y": {
              "label": "g",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    1,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    1,
                    1
                  ],
                  [
                    1.5,
                    0.444
                  ],
                  [
                    2,
                    0.25
                  ],
                  [
                    3,
                    0.111
                  ],
                  [
                    4,
                    0.0625
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  1
                ],
                "text": "R",
                "dot": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "g-height-depth.p-quarter-g",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Take $R_E = 6400$ km. (a) At what height above the surface is $g$ a quarter of its surface value? (b) At what depth is it a quarter? (c) Why can't the formula $g(1 - 2h/R)$ be used for (a)?",
      "modelAnswer": "(a) Outside the Earth, $g_h = g\\left(\\dfrac{R}{R + h}\\right)^2$, and a quarter needs $R/(R + h) = \\tfrac12$.\nSo $R + h = 2R$, which gives a height $h = R = 6400$ km.\n(b) Below the surface, $g_d = g(1 - d/R) = g/4$, so $d/R = \\tfrac34$.\nThis gives a depth $d = 4800$ km.\n(c) $g(1 - 2h/R)$ is only an approximation for heights much smaller than $R$; here $h = R$, so the exact formula must be used."
    },
    {
      "id": "g-height-depth.p-ar-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The value of $g$ at the centre of the Earth is zero.\n**Reason (R):** At the centre, the pulls from the mass on all sides cancel.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "g-height-depth.p-ar-max",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The value of $g$ is greatest at the Earth's surface.\n**Reason (R):** At sea level, $g$ is about 9.8 m s⁻².",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. $g$ is greatest at the surface because it decreases both above and below it."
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
      "id": "g-height-depth.p-case-g-graph",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The graphs show four suggestions for how $g$ varies with the distance $r$ from the Earth's centre ($R$ is the Earth's radius).",
      "parts": [
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-g-graph-1",
          "question": "Which graph is correct?",
          "options": [
            {
              "text": "(c)",
              "feedback": "$g$ doesn't stay constant inside."
            },
            {
              "text": "(d)",
              "feedback": "$g$ doesn't keep rising outside."
            },
            {
              "text": "(a)",
              "feedback": "$g$ is zero at the centre, not largest."
            },
            {
              "text": "(b)",
              "correct": true,
              "feedback": "Linear rise inside, $1/r^2$ fall outside."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-g-graph-2",
          "question": "Inside the Earth (uniform density), $g$ is proportional to",
          "options": [
            {
              "text": "$r^2$",
              "feedback": "It's linear in $r$."
            },
            {
              "text": "$r$",
              "correct": true,
              "feedback": "$g_d = g(1 - d/R) = gr/R$."
            },
            {
              "text": "nothing: it's constant",
              "feedback": "It falls to zero at the centre."
            },
            {
              "text": "$1/r^2$",
              "feedback": "That's outside."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-g-graph-3",
          "question": "At a height equal to $R$ above the surface, $g$ is",
          "options": [
            {
              "text": "$g/2$",
              "feedback": "Inverse square: 1/4."
            },
            {
              "text": "$g/4$",
              "correct": true,
              "feedback": "Distance from centre doubles."
            },
            {
              "text": "zero",
              "feedback": "Only at infinity."
            },
            {
              "text": "$g$",
              "feedback": "It falls with height."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-g-graph-4",
          "question": "At a depth of $R/2$, $g$ is",
          "options": [
            {
              "text": "$2g$",
              "feedback": "It's less than at the surface."
            },
            {
              "text": "$g/4$",
              "feedback": "Inside, it's linear."
            },
            {
              "text": "$g/2$",
              "correct": true,
              "feedback": "$g(1 - 1/2)$."
            },
            {
              "text": "zero",
              "feedback": "Only at the centre."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Four graphs of g against r: (a) falls from a maximum at the centre; (b) rises linearly from zero at the centre to a peak at R, then falls off as 1/r²; (c) constant inside, then falls outside; (d) rises all the way.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "r",
              "max": 4
            },
            "y": {
              "label": "g",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    1
                  ],
                  [
                    1,
                    0.6
                  ],
                  [
                    2,
                    0.3
                  ],
                  [
                    3.5,
                    0.1
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
              "max": 4.2
            },
            "y": {
              "label": "g",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    1,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    1,
                    1
                  ],
                  [
                    1.5,
                    0.444
                  ],
                  [
                    2,
                    0.25
                  ],
                  [
                    3,
                    0.111
                  ],
                  [
                    4,
                    0.0625
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  1
                ],
                "text": "R",
                "dot": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
              "max": 4
            },
            "y": {
              "label": "g",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    1
                  ],
                  [
                    1,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    1,
                    1
                  ],
                  [
                    2,
                    0.25
                  ],
                  [
                    3.5,
                    0.08
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "r",
              "max": 4
            },
            "y": {
              "label": "g",
              "max": 1.2
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    3.5,
                    1
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "g-height-depth.p-case-height-depth",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For heights small compared with the Earth's radius $R = 6400$ km, $g_h \\approx g(1 - 2h/R)$. At a depth $d$, $g_d = g(1 - d/R)$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-height-depth-1",
          "question": "At what height is $g$ 1% less than at the surface?",
          "options": [
            {
              "text": "64 km",
              "feedback": "That's the depth for a 1% drop."
            },
            {
              "text": "16 km",
              "feedback": "$h = 0.005R = 32$ km."
            },
            {
              "text": "640 km",
              "feedback": "1% of R is 64 km; halve it."
            },
            {
              "text": "32 km",
              "correct": true,
              "feedback": "$2h/R = 0.01$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-height-depth-2",
          "question": "At what depth is $g$ 1% less than at the surface?",
          "options": [
            {
              "text": "32 km",
              "feedback": "That's the height."
            },
            {
              "text": "64 km",
              "correct": true,
              "feedback": "$d/R = 0.01$."
            },
            {
              "text": "128 km",
              "feedback": "$d = 0.01R$."
            },
            {
              "text": "6.4 km",
              "feedback": "1% of 6400 km is 64 km."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-height-depth-3",
          "question": "Going up 32 km or down 32 km, $g$ falls more",
          "options": [
            {
              "text": "going up",
              "correct": true,
              "feedback": "The height formula has a factor of 2."
            },
            {
              "text": "going down",
              "feedback": "Height: $2h/R$; depth: $d/R$."
            },
            {
              "text": "equally",
              "feedback": "Height has twice the effect."
            },
            {
              "text": "not at all",
              "feedback": "It falls both ways."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "g-height-depth.p-case-height-depth-4",
          "question": "The height formula $g(1 - 2h/R)$ should not be used for",
          "options": [
            {
              "text": "any height",
              "feedback": "It works for small heights."
            },
            {
              "text": "h = 10 km",
              "feedback": "Still much less than R."
            },
            {
              "text": "h = 1 km",
              "feedback": "That's small: fine."
            },
            {
              "text": "$h = R$",
              "correct": true,
              "feedback": "It's only valid for $h \\ll R$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
