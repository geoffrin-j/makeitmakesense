import type { Topic } from "../../schema";
import { ar } from "../shared";

export const expansionWork: Topic = {
  id: "expansion-work",
  title: "Work of expansion",
  summary: "A gas rushing into empty space does no work at all. Here's why.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "A gas is held in one half of a box. The other half is a perfect vacuum, with nothing in it at all.",
        "You remove the divider and the gas rushes in to fill the whole box.",
      ],
      question: {
        kind: "mcq",
        id: "expansion-work.vacuum",
        question: "How much work does the gas do?",
        options: [
          {
            text: "A lot, because it expanded a lot",
            feedback: "Expanding isn't enough. Work means pushing against something, and the vacuum offers nothing to push.",
          },
          { text: "Zero", correct: true, feedback: "Yes. With nothing pushing back, the gas does no work." },
          { text: "It depends on which gas it is", feedback: "For any gas, there's nothing to push against in a vacuum. The work is zero." },
        ],
      },
      after: ["This is called **free expansion**. Work is done only when the gas pushes against an outside pressure."],
    },
    {
      type: "chat",
      messages: [
        "Picture gas in a cylinder with a piston. Outside, the air presses on the piston with pressure $p_{ex}$.",
        "When the gas expands by $\\Delta V$, it pushes the piston out against that pressure and does work $p_{ex}\\Delta V$. The gas loses that energy, so with NCERT's sign rule $w = -p_{ex}\\Delta V$.",
      ],
    },
    {
      type: "predict",
      messages: ["A gas expands from 1 L to 5 L against a constant external pressure of 1 bar."],
      question: {
        kind: "mcq",
        id: "expansion-work.one-bar",
        question: "What is $w$? (1 L bar = 100 J)",
        options: [
          {
            text: "−400 J",
            correct: true,
            feedback: "Yes. $w = -1 \\times (5 - 1) = -4$ L bar $= -400$ J.",
          },
          { text: "+400 J", feedback: "The gas expanded, so it did work and lost energy. The sign is negative." },
          { text: "−4 J", feedback: "−4 is in L bar. Convert: 1 L bar = 100 J." },
          { text: "0", feedback: "There's an external pressure of 1 bar this time, so work is done." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Two formulas you'll use for expansion work.",
      term: "Pressure–volume work",
      statement:
        "Against a constant external pressure (irreversible): $w = -p_{ex}(V_f - V_i)$.\nFor a **reversible** isothermal expansion of an ideal gas, where the outside pressure stays just below the gas pressure at every step:",
      formula: "w_{rev} = -2.303\\,nRT\\log\\dfrac{V_f}{V_i}",
    },
    {
      type: "visual",
      visual: "pv-work",
      caption:
        "The work is the area under the p–V path. Expanding slowly (reversibly) follows the curve; expanding in one step against the final pressure covers only the box. Drag to see how the gap grows.",
    },
    {
      type: "trap",
      messages: ["Same gas, same start (10 L) and same end (20 L), same temperature. Two routes."],
      question: {
        kind: "mcq",
        id: "expansion-work.max-work",
        question: "Which route gets more work out of the gas?",
        options: [
          {
            text: "A sudden expansion against the final pressure",
            feedback: "In one step, the gas pushes against the lowest pressure the whole way. That gives the least work, as the box in the graph shows.",
          },
          {
            text: "A slow, reversible expansion",
            correct: true,
            feedback: "Yes. The gas always pushes against the most pressure it can, so it does the maximum work.",
          },
          {
            text: "Both the same, since start and end are the same",
            feedback: "That would be true for a state function. Work isn't one: it depends on the route.",
          },
        ],
      },
    },
    {
      type: "derivation",
      title: "Work in a reversible isothermal expansion of an ideal gas",
      steps: [
        "In a reversible change, the external pressure is always only infinitesimally less than the gas pressure, so we can use $p_{ex} \\approx p$ for each tiny step: $dw = -p\\,dV$.",
        "For an ideal gas, $p = nRT/V$. So $dw = -nRT\\,\\dfrac{dV}{V}$.",
        "At constant $T$, add up (integrate) all the steps from $V_i$ to $V_f$: $w = -nRT\\displaystyle\\int_{V_i}^{V_f}\\dfrac{dV}{V} = -nRT\\ln\\dfrac{V_f}{V_i}$.",
        "Convert to base-10 logs ($\\ln x = 2.303\\log x$).",
      ],
      result: "w_{rev} = -2.303\\,nRT\\log\\dfrac{V_f}{V_i}",
    },
    {
      type: "chat",
      messages: [
        "One more useful case: an ideal gas at constant temperature. Its internal energy depends only on temperature, so $\\Delta U = 0$.",
        "The first law then gives $q = -w$. Whatever work the gas does, it takes in exactly that much heat.",
        "And in free expansion of an ideal gas, $w = 0$, $q = 0$ and $\\Delta U = 0$.",
      ],
    },
    {
      type: "worked",
      problem: "2.0 mol of an ideal gas at 300 K expands reversibly and isothermally from 10 L to 20 L. Find $w$, $q$ and $\\Delta U$. ($R$ = 8.314 J K⁻¹ mol⁻¹)",
      steps: [
        "$w = -2.303\\,nRT\\log(V_f/V_i)$ = −2.303 × 2.0 × 8.314 × 300 × log 2.",
        "log 2 = 0.301, so $w$ = −2.303 × 2.0 × 8.314 × 300 × 0.301 = −3.46 × 10³ J.",
        "Ideal gas at constant temperature: $\\Delta U$ = 0.",
        "First law: $q = \\Delta U - w$ = 0 − (−3.46 kJ) = +3.46 kJ.",
      ],
      answer: "$w$ = −3.46 kJ (work done by the gas), $q$ = +3.46 kJ (heat absorbed), $\\Delta U$ = 0.",
    },
    {
      type: "explain-it",
      id: "expansion-work.explain-free",
      prompt: "Explain why no work is done when an ideal gas expands into a vacuum.",
      modelAnswer:
        "Work in expansion is done against the external pressure: w = −p_ex ΔV. In a vacuum, the external pressure is zero, so there's nothing to push against. Even though the volume increases, w = −0 × ΔV = 0.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "expansion-work.exam-free",
          question: "What is the work done when an ideal gas expands freely into a vacuum?",
          modelAnswer: "Zero, because the external pressure is zero ($w = -p_{ex}\\Delta V = 0$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "expansion-work.exam-ar-reversible",
          question:
            "**Assertion (A):** The work done by a gas in a reversible isothermal expansion is the maximum possible between the same two states.\n**Reason (R):** In a reversible process, the external pressure is only infinitesimally smaller than the gas pressure at every stage.",
          options: ar(0, [
            "Correct. Pushing against the largest possible pressure at every stage gives the most work.",
            "R does explain A: the gas works against the highest pressure possible all the way.",
            "R is true. That's what makes the process reversible.",
            "A is true. The curve encloses the biggest area under the p–V path.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "expansion-work.exam-reversible",
          question:
            "1 mol of an ideal gas expands reversibly and isothermally at 300 K from 10 L to 20 L. Calculate the work done. ($R = 8.314$ J K⁻¹ mol⁻¹, $\\log 2 = 0.3010$)",
          modelAnswer:
            "$w = -2.303\\,nRT\\log(V_f/V_i) = -2.303 \\times 1 \\times 8.314 \\times 300 \\times \\log 2$\n$= -2.303 \\times 2494.2 \\times 0.3010 \\approx -1729$ J $\\approx -1.73$ kJ.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "expansion-work.exam-q",
          question:
            "An ideal gas expands isothermally from 2 L to 7 L against a constant external pressure of 2 bar. The heat absorbed by the gas is:",
          options: [
            {
              text: "+1000 J",
              correct: true,
              feedback: "Yes. $w = -2 \\times 5 = -10$ L bar $= -1000$ J. Isothermal ideal gas: $\\Delta U = 0$, so $q = -w = +1000$ J.",
            },
            { text: "−1000 J", feedback: "That's $w$. With $\\Delta U = 0$, $q = -w$." },
            { text: "0", feedback: "$q = 0$ only in free expansion. Here the gas does work, so it must absorb heat to keep $\\Delta U = 0$." },
            { text: "+10 J", feedback: "10 is in L bar. Multiply by 100 to get joules." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Reversible process",
          meaning: "A process carried out so slowly that the system is always almost in equilibrium; it can be reversed at any stage by an infinitesimal change.",
        },
        { term: "Free expansion", meaning: "Expansion of a gas against zero external pressure (into a vacuum). No work is done." },
      ],
      formulas: [
        { tex: "w = -p_{ex}\\,(V_f - V_i)", note: "Irreversible expansion or compression against constant external pressure.", units: "J (use L bar × 100)" },
        { tex: "w_{rev} = -2.303\\,nRT\\log\\dfrac{V_f}{V_i}", note: "Reversible isothermal change of an ideal gas.", units: "J" },
        { tex: "q = -w,\\quad \\Delta U = 0", note: "Isothermal change of an ideal gas (any path)." },
        { tex: "1\\ \\text{L bar} = 100\\ \\text{J}", note: "Unit conversion for p–V work." },
      ],
      points: [
        "Expansion: $w$ negative (gas does work). Compression: $w$ positive.",
        "Free expansion of an ideal gas: $w = 0$, $q = 0$, $\\Delta U = 0$.",
        "Reversible isothermal expansion gives the maximum work between two states.",
        "Work equals the area under the p–V path, so it depends on the path.",
      ],
      mistakes: [
        "Don't forget work in free expansion is zero.",
        "Don't use $\\log$ without 2.303.",
      ],
      examTips: [
        "Check units: if $p$ is in bar and $V$ in L, convert L bar to J (× 100).",
        "Use $\\log$ (base 10) with 2.303, or $\\ln$ without it. Don't mix them.",
        "In \"isothermal ideal gas\" questions, write $\\Delta U = 0$ first. It often gives $q$ straight away.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "expansion-work.p-w-pv",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Show that the work done when a gas expands against a constant external pressure is $w = -p_{ex}\\Delta V$. Find the work done when a gas expands from 1 L to 6 L against 2 bar.",
      "modelAnswer": "The gas pushes a piston of area $A$ a distance $l$ against a force $p_{ex}A$, so the work done by the gas is $p_{ex}Al = p_{ex}\\Delta V$.\nWork done by the system lowers its energy, so with the sign convention $w = -p_{ex}\\Delta V$.\nHere the external pressure is $2 \\times 10^5$ Pa and the volume grows by $5 \\times 10^{-3}$ m³, so the work done on the gas is $w = -1000$ J (the gas does 1000 J of work)."
    },
    {
      "id": "expansion-work.p-isothermal",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "2 mol of an ideal gas expands isothermally and reversibly at 300 K from 10 L to 20 L. Find w, q and ΔU. ($R = 8.314$ J K⁻¹ mol⁻¹, log 2 = 0.301)",
      "modelAnswer": "For a reversible isothermal expansion, $w = -2.303\\,nRT\\log(V_2/V_1) = -2.303 \\times 2 \\times 8.314 \\times 300 \\times 0.301$.\nSo the work is about −3.46 kJ (work is done by the gas).\nFor an ideal gas at constant temperature $\\Delta U = 0$, so $q = -w = +3.46$ kJ."
    },
    {
      "id": "expansion-work.p-max-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When a gas expands isothermally from the same initial to the same final volume, the most work is done by the gas if the expansion is",
      "options": [
        {
          "text": "irreversible against a constant pressure",
          "feedback": "Less area under the p–V path."
        },
        {
          "text": "reversible",
          "correct": true,
          "feedback": "The external pressure is always just below the gas pressure."
        },
        {
          "text": "into a vacuum",
          "feedback": "No work is done."
        },
        {
          "text": "the same in all cases",
          "feedback": "Work depends on the path."
        }
      ]
    },
    {
      "id": "expansion-work.p-ar-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** No work is done when an ideal gas expands into a vacuum.\n**Reason (R):** Expansion into a vacuum needs work to be done on the gas.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: the external pressure is zero, so no work is done either way."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "expansion-work.p-case-pv",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "One mole of an ideal gas at 300 K expands from 1 L to 6 L, either reversibly and isothermally, or in one irreversible step against a constant 1 bar, as shown. The work done by the gas is the area under its path (1 bar L = 100 J).",
      "parts": [
        {
          "kind": "mcq",
          "id": "expansion-work.p-case-pv-1",
          "question": "The work done on the gas in the irreversible step is",
          "options": [
            {
              "text": "−600 J",
              "feedback": "ΔV is 5 L, not 6 L."
            },
            {
              "text": "+500 J",
              "feedback": "Expansion: work done on the gas is negative."
            },
            {
              "text": "0",
              "feedback": "The gas pushes against 1 bar."
            },
            {
              "text": "−500 J",
              "correct": true,
              "feedback": "$-p_{ex}\\Delta V = -1 \\times 5$ bar L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "expansion-work.p-case-pv-2",
          "question": "The work in the reversible expansion is about",
          "options": [
            {
              "text": "+1075 J",
              "feedback": "The gas does work, so w is negative."
            },
            {
              "text": "−600 J",
              "feedback": "Use the logarithm."
            },
            {
              "text": "−1075 J",
              "correct": true,
              "feedback": "$-pV\\ln(V_2/V_1) = -6\\ln 6$ bar L."
            },
            {
              "text": "−500 J",
              "feedback": "That's the irreversible path."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "expansion-work.p-case-pv-3",
          "question": "Which path does more work on the surroundings?",
          "options": [
            {
              "text": "Both equally",
              "feedback": "Work depends on the path."
            },
            {
              "text": "Neither does any work",
              "feedback": "Both do work."
            },
            {
              "text": "The irreversible one",
              "feedback": "Its area is smaller."
            },
            {
              "text": "The reversible one",
              "correct": true,
              "feedback": "It has the larger area under the curve."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "expansion-work.p-case-pv-4",
          "question": "ΔU for both paths is",
          "options": [
            {
              "text": "different for the two paths",
              "feedback": "ΔU is a state function."
            },
            {
              "text": "−500 J",
              "feedback": "That's w for one path."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Isothermal, ideal gas: start and end states match."
            },
            {
              "text": "−1075 J",
              "feedback": "ΔU = 0 for an ideal gas at constant T."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Pressure–volume diagram for 1 mol of gas expanding from 1 L to 6 L: the reversible isothermal path is a curve (pV = 6 bar L) falling from 6 bar to 1 bar; the one-step irreversible path drops at once to 1 bar and then runs horizontally at 1 bar from 1 L to 6 L.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V (L)",
              "max": 6.6,
              "ticks": [
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "p (bar)",
              "max": 6.6,
              "ticks": [
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    1,
                    6
                  ],
                  [
                    1.5,
                    4
                  ],
                  [
                    2,
                    3
                  ],
                  [
                    3,
                    2
                  ],
                  [
                    4,
                    1.5
                  ],
                  [
                    6,
                    1
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    1,
                    6
                  ],
                  [
                    1,
                    1
                  ]
                ],
                "dashed": true
              },
              {
                "points": [
                  [
                    1,
                    1
                  ],
                  [
                    6,
                    1
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  2,
                  3
                ],
                "text": "reversible"
              },
              {
                "at": [
                  1.3,
                  1
                ],
                "text": "irreversible"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "expansion-work.p-work-compare",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Derive the work done in a reversible isothermal expansion of an ideal gas. (b) 1 mol of an ideal gas at 300 K expands isothermally from 1 bar to 0.1 bar. Find the work done reversibly and the work done irreversibly against a constant 0.1 bar. (c) Which is larger, and why? ($R = 8.314$ J K⁻¹ mol⁻¹)",
      "modelAnswer": "(a) In a reversible expansion $p_{ex}$ is always equal to the gas pressure $p = nRT/V$, so $w = -\\int_{V_1}^{V_2} \\dfrac{nRT}{V}\\,dV = -2.303\\,nRT\\log\\dfrac{V_2}{V_1}$.\n(b) For the reversible path, $V_2/V_1 = p_1/p_2 = 10$, so $w = -2.303 \\times 8.314 \\times 300 \\times 1 \\approx -5.74$ kJ.\nFor the irreversible path, the volumes are $V_1 = RT/p_1 \\approx 0.0249$ m³ and $V_2 = 0.249$ m³.\nSo the work done irreversibly is $w = -p_{ex}\\Delta V = -10^4 \\times 0.224 \\approx -2.24$ kJ.\n(c) The reversible expansion does more work, because the gas always pushes against the largest possible opposing pressure."
    },
  ],
  // practice-bank:end
};
