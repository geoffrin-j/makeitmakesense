import type { Topic } from "../../schema";
import { ar } from "../shared";

export const springEnergy: Topic = {
  id: "spring-energy",
  title: "Potential energy of a spring",
  summary: "Car makers crash cars into giant springs on purpose. The spring turns the car's motion into stored energy.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Stretch a spring a little: easy. Stretch it twice as far: noticeably harder."],
      question: {
        kind: "mcq",
        id: "spring-energy.stretch",
        question: "How does the spring's pull depend on how far you stretch it?",
        options: [
          { text: "It's proportional to the stretch", correct: true, feedback: "Yes, for small stretches. Double the stretch, double the force. That's Hooke's law." },
          { text: "It's the same for any stretch", feedback: "It gets harder the more you stretch. The force grows with the stretch." },
          { text: "It goes as the square of the stretch", feedback: "The force is proportional to the stretch itself. It's the stored energy that goes as the square." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Spring force and spring potential energy",
      statement:
        "For an ideal spring, $F_s = -kx$ (Hooke's law), where $k$ is the spring constant (N m⁻¹) and the minus sign shows the force pulls back towards the unstretched position. The work done stretching (or compressing) it by $x$ is stored as potential energy:",
      formula: "V(x) = \\tfrac{1}{2}kx^2",
    },
    {
      type: "derivation",
      title: "Potential energy of a spring",
      steps: [
        "To stretch a spring by $x$ you pull with force $kx$. The force grows as you stretch, so you can't just use force × distance.",
        "Work for a tiny extra stretch $dx$: $dW = kx\\,dx$.",
        "Add these from 0 to $x$: $W = \\int_0^x kx\\,dx = \\tfrac12 kx^2$.",
        "That's the area of the triangle under the force–extension graph, $\\tfrac12 \\times x \\times kx$. The work is stored as potential energy.",
      ],
      result: "U = \\tfrac12 kx^2",
    },
    {
      type: "chat",
      messages: [
        "Why $\\frac{1}{2}kx^2$? The force rises from 0 to $kx$. The work is the area under the straight-line F–x graph: a triangle, $\\frac{1}{2} \\times x \\times kx$.",
        "Stretch or compress, $x^2$ is positive: the stored energy is the same either way. The spring force is conservative.",
      ],
    },
    {
      type: "predict",
      messages: ["A 1000 kg car at 18 km/h (5 m/s) on a smooth road hits a spring with $k = 5.25 \\times 10^3$ N m⁻¹."],
      question: {
        kind: "mcq",
        id: "spring-energy.car",
        question: "What is the maximum compression?",
        options: [
          { text: "About 2.18 m", correct: true, feedback: "Yes. $\\frac{1}{2}mv^2 = 1.25 \\times 10^4$ J $= \\frac{1}{2}kx^2$, so $x = \\sqrt{2.5 \\times 10^4/5250} \\approx 2.18$ m." },
          { text: "About 4.76 m", feedback: "That's $x^2$. Take the square root." },
          { text: "About 0.95 m", feedback: "That's $mv/k$. Use energy: $\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Spring A is stretched 2 cm; spring B (same $k$) is stretched 4 cm."],
      question: {
        kind: "mcq",
        id: "spring-energy.double",
        question: "How does B's stored energy compare with A's?",
        options: [
          { text: "4 times as much", correct: true, feedback: "Yes. $V \\propto x^2$: twice the stretch, four times the energy." },
          { text: "2 times as much", feedback: "The force doubles, but energy goes as $x^2$." },
          { text: "The same", feedback: "More stretch means more work done, so more energy stored." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A spring of constant 200 N m⁻¹ is compressed by 10 cm and used to launch a 50 g ball along a smooth floor. How fast does the ball leave?",
      steps: [
        "Stored energy: $\\tfrac12 kx^2 = \\tfrac12 \\times 200 \\times 0.1^2$ $= 1$ J.",
        "All of it becomes the ball's kinetic energy: $\\tfrac12 \\times 0.05 \\times v^2 = 1$.",
        "$v^2 = 40$, so $v \\approx 6.3$ m s⁻¹.",
      ],
      answer: "About 6.3 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "spring-energy.explain-oscillate",
      prompt: "A block on a smooth floor is attached to a spring, pulled to $x_m$ and released. Describe the energy changes as it oscillates.",
      modelAnswer:
        "At $x = \\pm x_m$ the block is momentarily at rest: all the energy, $\\frac{1}{2}kx_m^2$, is spring potential energy. As it moves towards $x = 0$, potential energy turns into kinetic energy; at $x = 0$ it's all kinetic and the block is fastest, with $\\frac{1}{2}mv_{max}^2 = \\frac{1}{2}kx_m^2$. Then the process reverses. With no friction, the total $\\frac{1}{2}mv^2 + \\frac{1}{2}kx^2$ stays constant.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "spring-energy.exam-formula",
          question: "Write the potential energy stored in a spring of constant $k$ compressed by $x$.",
          modelAnswer: "$V = \\frac{1}{2}kx^2$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spring-energy.exam-ar-sign",
          question:
            "**Assertion (A):** A spring stores the same energy whether stretched or compressed by the same amount.\n**Reason (R):** Spring potential energy depends on $x^2$.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spring-energy.exam-vmax",
          question: "A 0.5 kg block on a smooth floor is attached to a spring with $k = 200$ N m⁻¹, pulled 0.1 m and released. Find its maximum speed.",
          modelAnswer: "$\\frac{1}{2}mv_{max}^2 = \\frac{1}{2}kx_m^2$: $v_{max} = x_m\\sqrt{k/m} = 0.1 \\times \\sqrt{400} = 2$ m/s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "spring-energy.exam-work",
          question: "A spring ($k = 800$ N m⁻¹) is already stretched by 5 cm. How much work is needed to stretch it further, to 15 cm?",
          options: [
            { text: "8 J", correct: true, feedback: "Yes. $\\frac{1}{2}(800)(0.15^2 - 0.05^2) = 400 \\times 0.02 = 8$ J." },
            { text: "4 J", feedback: "That's for 0 → 10 cm. Work = change in $\\frac{1}{2}kx^2$ between 5 cm and 15 cm." },
            { text: "9 J", feedback: "That's from 0 to 15 cm. Subtract the energy already stored at 5 cm (1 J)." },
            { text: "80 J", feedback: "Convert cm to m before squaring." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hooke's law (spring)", meaning: "For small extensions, the restoring force of a spring is proportional to its extension and opposite to it: $F = -kx$." },
        { term: "Potential energy of a spring", meaning: "The work done in stretching or compressing a spring by $x$, stored in it: $\\tfrac{1}{2}kx^2$." },
        { term: "Conservative force", meaning: "A force whose work between two points does not depend on the path taken; its work around any closed path is zero." },
      ],
      formulas: [
        { tex: "F = -kx", note: "Hooke's law for a spring.", units: "$k$: N m⁻¹" },
        { tex: "V = \\tfrac{1}{2}kx^2", note: "Spring potential energy.", units: "J" },
      ],
      points: [
        "Spring force is conservative and restoring.",
        "Work to stretch from $x_1$ to $x_2$: $\\frac{1}{2}k(x_2^2 - x_1^2)$.",
        "Block hitting a spring: $\\frac{1}{2}mv^2 = \\frac{1}{2}kx_m^2$ (no friction).",
      ],
      mistakes: [
        "Don't write $kx^2$; it's $\\frac{1}{2}kx^2$.",
        "Don't use $\\frac{1}{2}k(x_2 - x_1)^2$ for work between two extensions; use $\\frac{1}{2}k(x_2^2 - x_1^2)$.",
      ],
      examTips: [
        "Area under the F–x line is a triangle, hence the $\\frac{1}{2}$.",
        "Include friction work if the surface is rough.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spring-energy.p-spring-pe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A spring of constant 200 N m⁻¹ is stretched by 0.1 m. The energy stored in it is",
      "options": [
        {
          "text": "20 J",
          "feedback": "That is $kx$, the force, not the energy."
        },
        {
          "text": "1 J",
          "correct": true,
          "feedback": "$\\tfrac12 kx^2 = \\tfrac12 \\times 200 \\times 0.01$."
        },
        {
          "text": "2 J",
          "feedback": "Don't forget the factor $\\tfrac12$."
        },
        {
          "text": "10 J",
          "feedback": "Square the extension: $x^2 = 0.01$."
        }
      ]
    },
    {
      "id": "spring-energy.p-compress",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 0.5 kg block moving at 2 m s⁻¹ on a smooth floor hits a spring of constant 200 N m⁻¹. Find the maximum compression.",
      "modelAnswer": "All the block's kinetic energy is stored in the spring at maximum compression: $\\tfrac12 mv^2 = \\tfrac12 kx^2$.\nSo $x = v\\sqrt{m/k} = 2\\sqrt{0.5/200} = 0.1$ m, which is 10 cm.",
      "figure": {
        "alt": "A block moving at 2 m/s on a smooth floor towards a spring fixed to a wall on the right.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 100,
            "items": [
              {
                "line": [
                  5,
                  80,
                  215,
                  80
                ]
              },
              {
                "line": [
                  205,
                  30,
                  205,
                  80
                ]
              },
              {
                "poly": [
                  [
                    40,
                    50
                  ],
                  [
                    80,
                    50
                  ],
                  [
                    80,
                    80
                  ],
                  [
                    40,
                    80
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "0.5 kg",
                "at": [
                  60,
                  70
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  44,
                  40,
                  80,
                  40
                ],
                "arrow": true
              },
              {
                "text": "2 m/s",
                "at": [
                  44,
                  33
                ]
              },
              {
                "spring": [
                  130,
                  65,
                  205,
                  65
                ]
              },
              {
                "line": [
                  126,
                  56,
                  126,
                  74
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "spring-energy.p-stretch-range",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A spring has constant 400 N m⁻¹. How much work is needed to stretch it from an extension of 5 cm to 10 cm?",
      "modelAnswer": "The work done equals the increase in the energy stored in the spring, $W = \\tfrac12 k(x_2^2 - x_1^2)$.\nSubstituting the extensions in metres gives $W = \\tfrac12 \\times 400 \\times (0.10^2 - 0.05^2) = 200 \\times 0.0075 = 1.5$ J.\nThis is three times the 0.5 J needed for the first 5 cm, because the force keeps growing as the spring stretches."
    },
    {
      "id": "spring-energy.p-spring-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Show that the energy stored in a spring stretched by $x$ is $\\tfrac12 kx^2$. (b) A 1 kg block moving at 3 m s⁻¹ on a smooth floor hits a spring of constant 100 N m⁻¹. Find the maximum compression and the block's speed when the compression is 0.2 m.",
      "modelAnswer": "(a) The force needed to stretch the spring rises steadily from 0 to $kx$ (Hooke's law).\nThe work done is the area under the force–extension graph, a triangle of area $\\tfrac12 \\times x \\times kx = \\tfrac12 kx^2$, and this is stored as potential energy.\n(b) At maximum compression all the kinetic energy is stored: $\\tfrac12 \\times 1 \\times 9 = \\tfrac12 \\times 100 \\times x^2$, so $x = 0.3$ m.\nAt a compression of 0.2 m, $4.5 = \\tfrac12 v^2 + \\tfrac12 \\times 100 \\times 0.04$.\nSo $\\tfrac12 v^2 = 2.5$ and the block's speed is $v = \\sqrt 5 \\approx 2.24$ m s⁻¹."
    },
    {
      "id": "spring-energy.p-ar-half-kx2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The energy stored in a spring stretched by $x$ is $\\tfrac12 kx^2$.\n**Reason (R):** The spring force grows linearly with $x$, so the work done is the area of a triangle.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Area $= \\tfrac12 \\times x \\times kx$."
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
      "id": "spring-energy.p-case-spring-graph",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The force needed to stretch a spring is plotted against its extension, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-graph-1",
          "question": "The spring constant is",
          "options": [
            {
              "text": "0.005 N m⁻¹",
              "feedback": "That is extension ÷ force."
            },
            {
              "text": "2 N m⁻¹",
              "feedback": "20 ÷ 0.1 = 200."
            },
            {
              "text": "200 N m⁻¹",
              "correct": true,
              "feedback": "Slope = 20 N ÷ 0.1 m."
            },
            {
              "text": "20 N m⁻¹",
              "feedback": "Divide by 0.1 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-graph-2",
          "question": "The energy stored at 0.1 m extension is",
          "options": [
            {
              "text": "2 J",
              "feedback": "It's a triangle: halve it."
            },
            {
              "text": "20 J",
              "feedback": "Area = ½ × 0.1 × 20."
            },
            {
              "text": "1 J",
              "correct": true,
              "feedback": "Area $\\tfrac12 \\times 0.1 \\times 20$."
            },
            {
              "text": "0.5 J",
              "feedback": "½ × 0.1 × 20 = 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-graph-3",
          "question": "The force at 0.05 m extension is",
          "options": [
            {
              "text": "1 N",
              "feedback": "Use $F = kx$."
            },
            {
              "text": "5 N",
              "feedback": "200 × 0.05 = 10."
            },
            {
              "text": "10 N",
              "correct": true,
              "feedback": "200 × 0.05."
            },
            {
              "text": "20 N",
              "feedback": "That's at 0.1 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-graph-4",
          "question": "The work needed to stretch it from 0.05 m to 0.1 m is",
          "options": [
            {
              "text": "0.25 J",
              "feedback": "That's the energy up to 0.05 m."
            },
            {
              "text": "0.75 J",
              "correct": true,
              "feedback": "1 − 0.25."
            },
            {
              "text": "0.5 J",
              "feedback": "At 0.05 m it already stores $\\tfrac12 \\times 200 \\times 0.0025 = 0.25$ J."
            },
            {
              "text": "1 J",
              "feedback": "Subtract the first 0.25 J."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Force–extension graph of a spring: a straight line from the origin to 20 N at 0.1 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 0.12,
              "ticks": [
                0.05,
                0.1
              ]
            },
            "y": {
              "label": "F (N)",
              "max": 24,
              "ticks": [
                10,
                20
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
                    0.1,
                    20
                  ]
                ]
              }
            ],
            "guides": [
              [
                0.1,
                20
              ]
            ]
          }
        ]
      }
    },
    {
      "id": "spring-energy.p-case-spring-friction",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 2 kg block moving at 4 m s⁻¹ hits a spring of constant 800 N m⁻¹. The floor has $\\mu_k = 0.2$ under the block while the spring is compressed. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-friction-1",
          "question": "The block's kinetic energy just before it hits the spring is",
          "options": [
            {
              "text": "8 J",
              "feedback": "Square the speed."
            },
            {
              "text": "32 J",
              "feedback": "Don't forget the $\\tfrac12$."
            },
            {
              "text": "64 J",
              "feedback": "$\\tfrac12 \\times 2 \\times 4^2 = 16$."
            },
            {
              "text": "16 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2 \\times 16$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-friction-2",
          "question": "Without friction, the maximum compression would be",
          "options": [
            {
              "text": "0.2 m",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 800 \\times x^2 = 16$."
            },
            {
              "text": "0.4 m",
              "feedback": "$x = \\sqrt{16/400}$."
            },
            {
              "text": "0.1 m",
              "feedback": "$400x^2 = 16$ gives 0.2 m."
            },
            {
              "text": "0.02 m",
              "feedback": "$x^2 = 0.04$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-friction-3",
          "question": "With friction, the maximum compression is",
          "options": [
            {
              "text": "0.1 m",
              "feedback": "The friction force (4 N) is small compared with the spring force."
            },
            {
              "text": "exactly 0.2 m",
              "feedback": "Friction takes some of the energy."
            },
            {
              "text": "a little less than 0.2 m (about 0.195 m)",
              "correct": true,
              "feedback": "Some energy goes into heat."
            },
            {
              "text": "more than 0.2 m",
              "feedback": "Friction can only remove energy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spring-energy.p-case-spring-friction-4",
          "question": "The energy lost to friction during the compression is about",
          "options": [
            {
              "text": "0",
              "feedback": "Friction acts while it slides."
            },
            {
              "text": "4 J",
              "feedback": "That's the friction force in N."
            },
            {
              "text": "0.8 J",
              "correct": true,
              "feedback": "4 N × 0.195 m."
            },
            {
              "text": "16 J",
              "feedback": "Most of the energy goes into the spring."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
