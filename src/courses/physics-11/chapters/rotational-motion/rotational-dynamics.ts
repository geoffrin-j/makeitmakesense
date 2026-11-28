import type { Topic } from "../../schema";
import { ar } from "../shared";

export const rotationalDynamics: Topic = {
  id: "rotational-dynamics",
  title: "Dynamics of rotation",
  summary: "Pull a rope wound round a well's pulley. The rotational version of F = ma tells you how fast it spins up.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You pull steadily on a rope wound round a heavy wheel. It spins up faster and faster."],
      question: {
        kind: "mcq",
        id: "rotational-dynamics.pull",
        question: "What would make it spin up faster, with the same pull?",
        options: [
          {
            text: "A wheel with less moment of inertia, or a bigger radius to wind the rope on",
            correct: true,
            feedback: "Yes. A bigger radius gives more torque; a smaller $I$ resists less. Angular acceleration $= \\tau/I$.",
          },
          { text: "Nothing; the same force gives the same spin", feedback: "Where the force acts (torque) and the wheel's $I$ both matter." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Newton's second law for rotation",
      statement:
        "For rotation about a fixed axis, the net external torque equals the moment of inertia times the angular acceleration. The work done by a torque turning through $d\\theta$ is $\\tau\\,d\\theta$, and the power is $\\tau\\omega$.",
      formula: "\\tau = I\\alpha, \\qquad W = \\int\\tau\\,d\\theta, \\qquad P = \\tau\\omega",
    },
    {
      type: "derivation",
      title: "$\\tau = I\\alpha$ for a fixed axis",
      steps: [
        "For rotation about a fixed axis, angular momentum is $L = I\\omega$.",
        "Torque is its rate of change: $\\tau = \\frac{dL}{dt} = \\frac{d(I\\omega)}{dt}$.",
        "For a rigid body $I$ doesn't change, so $\\tau = I\\frac{d\\omega}{dt} = I\\alpha$.",
      ],
      result: "\\tau = I\\alpha",
    },
    {
      type: "chat",
      messages: [
        "Every linear quantity has a rotational twin: $x \\to \\theta$, $v \\to \\omega$, $a \\to \\alpha$, $m \\to I$, $F \\to \\tau$, $p \\to L = I\\omega$, $\\frac{1}{2}mv^2 \\to \\frac{1}{2}I\\omega^2$, $Fv \\to \\tau\\omega$.",
        "The work–energy theorem carries over too: work done by torques = change in $\\frac{1}{2}I\\omega^2$.",
      ],
    },
    {
      type: "predict",
      messages: ["A 25 N steady pull acts on a cord wound on a flywheel: mass 20 kg, radius 0.20 m, $I = MR^2/2$, frictionless axle."],
      question: {
        kind: "mcq",
        id: "rotational-dynamics.flywheel",
        question: "What is its angular acceleration?",
        options: [
          { text: "12.5 rad s⁻²", correct: true, feedback: "Yes. $\\tau = 25 \\times 0.2 = 5$ N m; $I = \\frac{1}{2}(20)(0.04) = 0.4$ kg m². $\\alpha = 5/0.4 = 12.5$ rad s⁻²." },
          { text: "1.25 m s⁻²", feedback: "That's $F/m$, linear thinking. Use $\\alpha = \\tau/I$." },
          { text: "6.25 rad s⁻²", feedback: "That uses $I = MR^2$ (a ring). For a disc-like flywheel, $I = MR^2/2 = 0.4$ kg m²." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["After 2 m of cord has unwound, the pull has done $25 \\times 2 = 50$ J of work."],
      question: {
        kind: "mcq",
        id: "rotational-dynamics.energy",
        question: "What is the flywheel's kinetic energy then (starting from rest)?",
        options: [
          { text: "50 J", correct: true, feedback: "Yes. No friction, so all the work becomes rotational KE: $\\frac{1}{2}I\\omega^2 = 50$ J." },
          { text: "Less than 50 J, some goes into the cord", feedback: "The cord is massless and nothing rubs, so no energy is lost." },
          { text: "100 J", feedback: "Energy can't exceed the work done on it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A steady torque of 10 N m acts for 4 s on a wheel ($I = 2$ kg m²) that starts at rest. Find its angular acceleration, final angular speed and kinetic energy, and check against the work done.",
      steps: [
        "$\\alpha = \\tau/I = 10/2 = 5$ rad s⁻². After 4 s, $\\omega = 5 \\times 4 = 20$ rad s⁻¹.",
        "$K = \\tfrac12 I\\omega^2 = \\tfrac12 \\times 2 \\times 400 = 400$ J.",
        "Angle turned: $\\theta = \\tfrac12\\alpha t^2 = 40$ rad. Work by the torque: $\\tau\\theta = 10 \\times 40 = 400$ J. It matches the kinetic energy, as the work–energy theorem says.",
      ],
      answer: "5 rad s⁻²; 20 rad s⁻¹; 400 J.",
    },
    {
      type: "explain-it",
      id: "rotational-dynamics.explain-tau",
      prompt: "Derive $\\tau = I\\alpha$ for a rigid body rotating about a fixed axis, starting from the work done by a torque.",
      modelAnswer:
        "A force $F$ at distance $r$ from the axis, turning the body through $d\\theta$, does work $F(r\\,d\\theta) = \\tau\\,d\\theta$. Power $P = dW/dt = \\tau\\omega$. With no losses this equals the rate of increase of kinetic energy: $\\frac{d}{dt}(\\frac{1}{2}I\\omega^2) = I\\omega\\alpha$. So $\\tau\\omega = I\\omega\\alpha$, giving $\\tau = I\\alpha$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "rotational-dynamics.exam-power",
          question: "Write the expression for the power delivered by a torque $\\tau$ to a body rotating at $\\omega$.",
          modelAnswer: "$P = \\tau\\omega$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "rotational-dynamics.exam-ar-analogue",
          question:
            "**Assertion (A):** Torque plays the role in rotation that force plays in translation.\n**Reason (R):** $\\tau = I\\alpha$ has the same form as $F = ma$.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "rotational-dynamics.exam-flywheel",
          question: "A flywheel (20 kg, radius 20 cm, $I = MR^2/2$) on a frictionless axle is pulled by a cord with a steady 25 N. Find (a) $\\alpha$ (b) the work done when 2 m of cord unwinds (c) its KE then.",
          modelAnswer:
            "(a) $\\tau = FR = 5$ N m; $I = 0.4$ kg m²; $\\alpha = 12.5$ rad s⁻².\n(b) $W = Fs = 25 \\times 2 = 50$ J.\n(c) KE = 50 J: with no friction, all the work becomes rotational kinetic energy (equivalently, $\\theta = 2/0.2 = 10$ rad, $\\omega^2 = 2\\alpha\\theta = 250$, $\\frac{1}{2}I\\omega^2 = 50$ J).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "rotational-dynamics.exam-stop",
          question: "A wheel ($I = 2$ kg m²) spins at 20 rad/s. What constant torque stops it in 10 s?",
          options: [
            { text: "4 N m", correct: true, feedback: "Yes. $\\alpha = 20/10 = 2$ rad s⁻²; $\\tau = I\\alpha = 4$ N m (opposing the spin)." },
            { text: "40 N m", feedback: "That's $I\\omega$, the angular momentum. Divide by the time." },
            { text: "2 N m", feedback: "That's $\\alpha$. Multiply by $I = 2$." },
            { text: "400 N m", feedback: "Use $\\tau = I\\alpha$, with $\\alpha = \\Delta\\omega/t$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Newton's second law for rotation", meaning: "The net external torque on a body rotating about a fixed axis equals its moment of inertia times its angular acceleration: $\\tau = I\\alpha$." },
        { term: "Rotational power", meaning: "The rate at which a torque does work on a rotating body: $P = \\tau\\omega$." },
      ],
      formulas: [
        { tex: "\\tau = I\\alpha", note: "Newton's second law for rotation (fixed axis).", units: "N m = kg m² × rad s⁻²" },
        { tex: "W = \\tau\\theta,\\quad P = \\tau\\omega", note: "Work and power in rotation.", units: "J; W" },
      ],
      points: [
        "Analogy: $F \\leftrightarrow \\tau$, $m \\leftrightarrow I$, $a \\leftrightarrow \\alpha$, $p \\leftrightarrow L$.",
        "Work–energy: $\\tau\\theta = \\frac{1}{2}I\\omega^2 - \\frac{1}{2}I\\omega_0^2$.",
      ],
      mistakes: [
        "Don't use degrees in $W = \\tau\\theta$.",
        "Don't mix linear and angular quantities in one equation without $r$.",
      ],
      examTips: [
        "Use $\\alpha$ in rad s⁻²; convert revolutions.",
        "For a rope on a pulley, the torque is $T R$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "rotational-dynamics.p-tau-alpha",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The rotational equivalent of $F = ma$ is",
      "options": [
        {
          "text": "$\\tau = m\\alpha$",
          "feedback": "In rotation, mass is replaced by moment of inertia."
        },
        {
          "text": "$\\tau = I\\alpha$",
          "correct": true,
          "feedback": "Torque ↔ force, $I$ ↔ mass, $\\alpha$ ↔ acceleration."
        },
        {
          "text": "$\\tau = \\tfrac12 I\\omega^2$",
          "feedback": "That is rotational kinetic energy."
        },
        {
          "text": "$\\tau = I\\omega$",
          "feedback": "That is angular momentum."
        }
      ]
    },
    {
      "id": "rotational-dynamics.p-flywheel",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A torque of 10 N m acts on a flywheel of moment of inertia 2 kg m², initially at rest. Find its angular acceleration and its angular speed after 4 s.",
      "modelAnswer": "From $\\tau = I\\alpha$, the angular acceleration is $\\alpha = 10/2 = 5$ rad s⁻².\nAfter 4 s from rest, the angular speed is $\\omega = \\alpha t = 5 \\times 4 = 20$ rad s⁻¹."
    },
    {
      "id": "rotational-dynamics.p-analogy",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give three pairs of analogous quantities in linear and rotational motion, with the matching equations.",
      "modelAnswer": "Mass corresponds to moment of inertia $I$, and force corresponds to torque: $F = ma$ becomes $\\tau = I\\alpha$.\nLinear momentum corresponds to angular momentum: $p = mv$ becomes $L = I\\omega$.\nKinetic energy $\\tfrac12 mv^2$ becomes $\\tfrac12 I\\omega^2$, and power $Fv$ becomes $\\tau\\omega$."
    },
    {
      "id": "rotational-dynamics.p-rope-cylinder",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A rope is wound round a solid cylinder of mass 4 kg and radius 0.2 m that can turn about its axis. The rope is pulled with a steady 8 N. Find the angular acceleration and the length of rope unwound in 2 s from rest.",
      "modelAnswer": "The moment of inertia of the cylinder is $\\tfrac12 MR^2 = 0.08$ kg m², and the torque is $FR = 8 \\times 0.2 = 1.6$ N m.\nSo the angular acceleration is $\\alpha = \\tau/I = 1.6/0.08 = 20$ rad s⁻².\nIn 2 s it turns $\\theta = \\tfrac12 \\times 20 \\times 4 = 40$ rad, which unwinds $R\\theta = 0.2 \\times 40 = 8$ m of rope."
    },
    {
      "id": "rotational-dynamics.p-work-power",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Show that the work done by a constant torque is $\\tau\\theta$ and its power is $\\tau\\omega$. (b) A constant torque of 20 N m acts on a flywheel with $I = 5$ kg m², starting from rest. Find its angular speed after 10 s, the angle turned, the work done and its kinetic energy.",
      "modelAnswer": "(a) When a force $F$ at radius $r$ turns a body through a small angle $d\\theta$, it moves $r\\,d\\theta$ and does work $Fr\\,d\\theta = \\tau\\,d\\theta$.\nFor a constant torque the total work is $\\tau\\theta$, and the power is $dW/dt = \\tau\\omega$.\n(b) The angular acceleration is $\\alpha = 20/5 = 4$ rad s⁻², so after 10 s the angular speed is 40 rad s⁻¹.\nThe angle turned is $\\tfrac12 \\times 4 \\times 10^2 = 200$ rad, so the work done is $20 \\times 200 = 4000$ J.\nThe kinetic energy is $\\tfrac12 \\times 5 \\times 40^2 = 4000$ J, equal to the work done, as the work–energy theorem requires."
    },
    {
      "id": "rotational-dynamics.p-hanging-mass",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 2 kg mass hangs from a light rope wound round a pulley that is a uniform disc of mass 4 kg and radius 0.1 m. The mass is released from rest. Find (a) its acceleration, (b) the tension, (c) the pulley's angular acceleration, (d) the mass's speed after falling 1 m. Take $g = 10$ m s⁻².",
      "modelAnswer": "For the hanging mass, Newton's second law gives $mg - T = ma$, i.e. $20 - T = 2a$.\nFor the pulley, $TR = I\\alpha$ with $I = \\tfrac12 MR^2$ and $\\alpha = a/R$, which gives $T = \\tfrac12 Ma = 2a$.\n(a) Combining, $20 - 2a = 2a$, so the acceleration is $a = 5$ m s⁻².\n(b) The tension is $T = 2a = 10$ N, and (c) the angular acceleration is $\\alpha = a/R = 5/0.1 = 50$ rad s⁻².\n(d) After falling 1 m, the speed is $v = \\sqrt{2as} = \\sqrt{2 \\times 5 \\times 1} \\approx 3.16$ m s⁻¹.",
      "figure": {
        "alt": "A 2 kg mass hangs from a light rope wound round a pulley that is a uniform disc of mass 4 kg and radius 0.1 m, free to turn about a fixed horizontal axle.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  60,
                  10,
                  140,
                  10
                ]
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  50
                ],
                "thin": true
              },
              {
                "circle": [
                  100,
                  50,
                  26
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  50,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "4 kg disc",
                "at": [
                  132,
                  44
                ]
              },
              {
                "line": [
                  126,
                  50,
                  126,
                  118
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    112,
                    118
                  ],
                  [
                    140,
                    118
                  ],
                  [
                    140,
                    148
                  ],
                  [
                    112,
                    148
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  146,
                  138
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rotational-dynamics.p-ar-flywheel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A flywheel helps an engine run smoothly.\n**Reason (R):** A flywheel turns about a fixed axis.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. It smooths the motion because its large moment of inertia resists changes in speed."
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
      "id": "rotational-dynamics.p-case-flywheel",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A constant torque of 20 N m acts on a flywheel of moment of inertia 4 kg m², starting from rest.",
      "parts": [
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-flywheel-1",
          "question": "Its angular acceleration is",
          "options": [
            {
              "text": "5 rad s⁻²",
              "correct": true,
              "feedback": "20 ÷ 4."
            },
            {
              "text": "0.2 rad s⁻²",
              "feedback": "That's $I/\\tau$."
            },
            {
              "text": "20 rad s⁻²",
              "feedback": "Divide by 4."
            },
            {
              "text": "80 rad s⁻²",
              "feedback": "Divide torque by $I$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-flywheel-2",
          "question": "Its angular speed after 6 s is",
          "options": [
            {
              "text": "90 rad s⁻¹",
              "feedback": "That's the angle turned."
            },
            {
              "text": "6 rad s⁻¹",
              "feedback": "Multiply by 5."
            },
            {
              "text": "30 rad s⁻¹",
              "correct": true,
              "feedback": "5 × 6."
            },
            {
              "text": "120 rad s⁻¹",
              "feedback": "Use $\\alpha = 5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-flywheel-3",
          "question": "The angle turned in 6 s is",
          "options": [
            {
              "text": "30 rad",
              "feedback": "That's the angular speed."
            },
            {
              "text": "180 rad",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "15 rad",
              "feedback": "$t^2 = 36$."
            },
            {
              "text": "90 rad",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 5 \\times 36$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-flywheel-4",
          "question": "The work done by the torque in 6 s is",
          "options": [
            {
              "text": "600 J",
              "feedback": "Use $\\tau\\theta$."
            },
            {
              "text": "3600 J",
              "feedback": "$\\tfrac12 \\times 4 \\times 900 = 1800$."
            },
            {
              "text": "120 J",
              "feedback": "Multiply by the angle in radians."
            },
            {
              "text": "1800 J",
              "correct": true,
              "feedback": "$\\tau\\theta = 20 \\times 90$; also $\\tfrac12 I\\omega^2$."
            }
          ]
        }
      ]
    },
    {
      "id": "rotational-dynamics.p-case-pulley",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 2 kg mass hangs from a rope wound round a pulley that is a uniform disc of mass 4 kg and radius 0.1 m, as shown. It is released from rest. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-pulley-1",
          "question": "The moment of inertia of the pulley is",
          "options": [
            {
              "text": "0.04 kg m²",
              "feedback": "Use $\\tfrac12 MR^2$ for a disc."
            },
            {
              "text": "0.02 kg m²",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 4 \\times 0.01$."
            },
            {
              "text": "0.2 kg m²",
              "feedback": "Square 0.1."
            },
            {
              "text": "0.01 kg m²",
              "feedback": "$\\tfrac12 \\times 4 \\times 0.01 = 0.02$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-pulley-2",
          "question": "The acceleration of the mass is",
          "options": [
            {
              "text": "5 m s⁻²",
              "correct": true,
              "feedback": "$20 - 2a = 2a$."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "The pulley must also be spun up."
            },
            {
              "text": "3.3 m s⁻²",
              "feedback": "$T = \\tfrac12 Ma = 2a$."
            },
            {
              "text": "2.5 m s⁻²",
              "feedback": "$20 = 4a$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-pulley-3",
          "question": "The tension in the rope is",
          "options": [
            {
              "text": "20 N",
              "feedback": "The mass accelerates, so $T < mg$."
            },
            {
              "text": "5 N",
              "feedback": "$T = 2a = 10$."
            },
            {
              "text": "0",
              "feedback": "The rope turns the pulley."
            },
            {
              "text": "10 N",
              "correct": true,
              "feedback": "$\\tfrac12 Ma = 2 \\times 5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rotational-dynamics.p-case-pulley-4",
          "question": "The pulley's angular acceleration is",
          "options": [
            {
              "text": "500 rad s⁻²",
              "feedback": "5 ÷ 0.1 = 50."
            },
            {
              "text": "0.5 rad s⁻²",
              "feedback": "5 ÷ 0.1 = 50."
            },
            {
              "text": "50 rad s⁻²",
              "correct": true,
              "feedback": "$a/R = 5/0.1$."
            },
            {
              "text": "5 rad s⁻²",
              "feedback": "Divide by the radius."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A 2 kg mass hangs from a rope wound round a 4 kg disc pulley of radius 0.1 m on a fixed axle.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  60,
                  10,
                  140,
                  10
                ]
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  50
                ],
                "thin": true
              },
              {
                "circle": [
                  100,
                  50,
                  26
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  100,
                  50,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "4 kg",
                "at": [
                  132,
                  44
                ]
              },
              {
                "line": [
                  126,
                  50,
                  126,
                  118
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    112,
                    118
                  ],
                  [
                    140,
                    118
                  ],
                  [
                    140,
                    148
                  ],
                  [
                    112,
                    148
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  146,
                  138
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
