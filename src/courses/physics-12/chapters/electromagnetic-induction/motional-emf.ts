import type { Topic } from "../../schema";
import { ar } from "../shared";

export const motionalEmf: Topic = {
  id: "motional-emf",
  title: "Motional emf",
  summary: "Slide a metal rod across a magnetic field and its free electrons get pushed along it. The rod becomes a battery with emf Blv.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A metal rod slides along two parallel rails in a magnetic field pointing into the page. The rails are joined by a resistor."],
      question: {
        kind: "mcq",
        id: "motional-emf.what",
        question: "Why does a current flow?",
        options: [
          {
            text: "The area of the circuit, and so the flux through it, keeps changing as the rod moves",
            correct: true,
            feedback: "Yes. Equivalently, the free charges in the moving rod feel a magnetic force along it.",
          },
          { text: "The rails are magnetised by the field", feedback: "The field is steady; it's the area that changes." },
          { text: "Friction charges the rod", feedback: "It's induction, not friction." },
        ],
      },
    },
    {
      type: "derivation",
      title: "emf of a rod moving on rails (from flux)",
      steps: [
        "Let the rod (length l) be a distance x from the resistor end. The flux through the circuit is $\\Phi = Blx$.",
        "As the rod moves at speed v, x increases at rate $\\frac{dx}{dt} = v$.",
        "So $\\varepsilon = -\\frac{d\\Phi}{dt} = -Bl\\frac{dx}{dt}$, of magnitude $Blv$.",
      ],
      result: "\\varepsilon = Blv",
    },
    {
      type: "derivation",
      title: "The same emf from the Lorentz force",
      steps: [
        "A free charge q in the rod moves with it at velocity v, perpendicular to B, so it feels a force $qvB$ along the rod.",
        "Moving the charge the length l of the rod, this force does work $W = qvBl$.",
        "The emf is the work done per unit charge: $\\varepsilon = \\frac{W}{q} = Blv$. The same result, now explained by the force on moving charges.",
      ],
      result: "\\varepsilon = Blv",
    },
    {
      type: "visual",
      visual: "sliding-rod",
      caption: "Change the field and the speed. Watch the emf, the current, the force opposing the rod, and the power you must supply.",
    },
    {
      type: "derivation",
      title: "Force and power",
      steps: [
        "With circuit resistance R, the current is $I = \\frac{Blv}{R}$.",
        "The current-carrying rod in field B feels a force $F = IlB = \\frac{B^2l^2v}{R}$, opposing its motion (Lenz's law).",
        "To keep it moving steadily, you must push with this force, supplying power $P = Fv = \\frac{B^2l^2v^2}{R}$.",
        "This equals the heat produced, $I^2R = \\frac{B^2l^2v^2}{R}$: mechanical energy becomes electrical energy, then heat.",
      ],
      result: "P = \\frac{B^2l^2v^2}{R} = I^2R",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "motional-emf.double",
        question: "If the rod's speed is doubled, the power you must supply:",
        options: [
          { text: "quadruples", correct: true, feedback: "Yes. P ∝ v²." },
          { text: "doubles", feedback: "Both the force and the speed double." },
          { text: "stays the same", feedback: "Faster motion needs more power." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says the moving rod keeps going forever once pushed, as the field does no work."],
      question: {
        kind: "mcq",
        id: "motional-emf.slows",
        question: "What actually happens if you stop pushing?",
        options: [
          {
            text: "It slows down: the magnetic force on the induced current opposes its motion, and its kinetic energy becomes heat in R",
            correct: true,
            feedback: "Yes. That's magnetic braking.",
          },
          { text: "It keeps going at constant speed", feedback: "Only if no current flows (open circuit)." },
          { text: "It speeds up", feedback: "That would violate Lenz's law." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A rod 0.5 m long moves at 2 m s⁻¹ on rails in a field of 0.5 T. The circuit resistance is 2 Ω. Find the emf, the current, the force needed to keep it moving, and the power.",
      steps: [
        "$\\varepsilon = Blv = 0.5 \\times 0.5 \\times 2$ $= 0.5$ V.",
        "$I = \\frac{0.5}{2}$ $= 0.25$ A.",
        "$F = IlB = 0.25 \\times 0.5 \\times 0.5$ $= 0.0625$ N.",
        "$P = Fv$ $= 0.125$ W, equal to $I^2R = 0.0625 \\times 2$.",
      ],
      answer: "0.5 V; 0.25 A; 0.0625 N; 0.125 W.",
    },
    {
      type: "explain-it",
      id: "motional-emf.explain",
      prompt: "Derive the emf induced in a rod moving perpendicular to a magnetic field, using (a) Faraday's law, (b) the Lorentz force.",
      modelAnswer:
        "(a) A rod of length l slides at speed v on rails in a field B perpendicular to the plane of the circuit. If the rod is at distance x from the closed end, the flux through the circuit is Φ = Blx. Since dx/dt = v, the induced emf has magnitude dΦ/dt = Blv. (b) Each free charge q in the rod moves with velocity v perpendicular to B, so it feels a magnetic force qvB along the rod. The work done by this force in moving the charge along the length of the rod is qvBl, and the emf, being the work done per unit charge, is Blv. Both methods give ε = Blv.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "motional-emf.exam-formula",
          question: "Write the emf induced in a rod of length l moving at speed v perpendicular to a field B.",
          modelAnswer: "ε = Blv.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "motional-emf.exam-ar-brake",
          question:
            "**Assertion (A):** A conducting rod sliding freely on rails in a magnetic field, with the rails joined by a resistor, gradually slows down.\n**Reason (R):** The induced current in the rod experiences a magnetic force opposing its motion.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "motional-emf.exam-plane",
          question: "An aircraft with a wingspan of 30 m flies horizontally at 200 m s⁻¹ where the vertical component of the Earth's field is 4 × 10⁻⁵ T. Find the emf between its wingtips.",
          modelAnswer: "The wings cut the vertical field, so ε = Blv = 4 × 10⁻⁵ × 30 × 200.\nε = 0.24 V between the wingtips.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "motional-emf.exam-rotate",
          question: "A metal rod of length l rotates with angular speed ω about one end, in a plane perpendicular to a uniform field B. The emf between its ends is:",
          options: [
            { text: "½Bωl²", correct: true, feedback: "Yes. Speed varies from 0 to ωl; average speed ωl/2 gives B × l × ωl/2." },
            { text: "Bωl²", feedback: "The speed isn't ωl all along the rod; average it." },
            { text: "Bωl", feedback: "Check the units: you need B × l × (speed)." },
            { text: "zero", feedback: "Each part of the rod cuts field lines." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\varepsilon = Blv", note: "Rod moving perpendicular to B." },
        { tex: "F = \\frac{B^2l^2v}{R}", note: "Force opposing the motion." },
        { tex: "P = \\frac{B^2l^2v^2}{R} = I^2R", note: "Power supplied = heat produced." },
        { tex: "\\varepsilon = \\tfrac12 B\\omega l^2", note: "Rod rotating about one end." },
      ],
      points: [
        "Explained by changing flux or by the force qv × B on the rod's charges.",
        "The opposing force is Lenz's law in action: magnetic braking.",
      ],
      mistakes: ["Use the component of B perpendicular to both the rod and v."],
      examTips: ["Energy check: Fv should equal I²R."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "motional-emf.p-rod-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A rod 1 m long moves at 5 m s⁻¹ perpendicular to a field of 0.2 T, sliding on rails joined by a 4 Ω resistor. Find the emf and the current.",
      "modelAnswer": "The emf is ε = Blv = 0.2 × 1 × 5 = 1 V.\nThe current is I = ε/R = 1/4 = 0.25 A."
    },
    {
      "id": "motional-emf.p-rails-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A metal rod 25 cm long slides at a steady 3 m s⁻¹ along horizontal rails in a vertical magnetic field of 0.4 T. The rails are joined by a 0.5 Ω resistor; other resistances are negligible. The figure shows the set-up from above; the dots show the field, pointing up out of the page.",
      "parts": [
        {
          "kind": "mcq",
          "id": "motional-emf.p-rails-e-1",
          "question": "The emf induced in the rod is",
          "options": [
            {
              "text": "1.2 V",
              "feedback": "Use l = 0.25 m."
            },
            {
              "text": "0.03 V",
              "feedback": "Check the arithmetic."
            },
            {
              "text": "0.3 V",
              "correct": true,
              "feedback": "Blv = 0.4 × 0.25 × 3."
            },
            {
              "text": "3 V",
              "feedback": "Blv = 0.3 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-rails-e-2",
          "question": "The current in the circuit is",
          "options": [
            {
              "text": "1.5 A",
              "feedback": "I = ε/R."
            },
            {
              "text": "0.15 A",
              "feedback": "Divide ε by R."
            },
            {
              "text": "0.6 A",
              "correct": true,
              "feedback": "0.3/0.5."
            },
            {
              "text": "6 A",
              "feedback": "0.3/0.5 = 0.6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-rails-e-3",
          "question": "The force needed to keep the rod moving steadily is",
          "options": [
            {
              "text": "0.6 N",
              "feedback": "F = IlB."
            },
            {
              "text": "0.06 N, against the motion",
              "feedback": "You must push forwards to balance the drag."
            },
            {
              "text": "zero",
              "feedback": "The magnetic force on the current opposes the motion."
            },
            {
              "text": "0.06 N, along the motion",
              "correct": true,
              "feedback": "IlB = 0.6 × 0.25 × 0.4, balancing the magnetic drag."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-rails-e-4",
          "question": "The power you supply is",
          "options": [
            {
              "text": "0.06 W",
              "feedback": "P = Fv = 0.06 × 3."
            },
            {
              "text": "0.9 W",
              "feedback": "I²R = 0.36 × 0.5."
            },
            {
              "text": "0.18 W, all turned into heat in the resistor",
              "correct": true,
              "feedback": "Fv = I²R = 0.18 W."
            },
            {
              "text": "zero",
              "feedback": "You do work against the drag."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Seen from above: two horizontal rails 25 cm apart joined at the left end by a 0.5 Ω resistor. A rod lies across the rails and moves to the right at 3 m s⁻¹. Dots show the magnetic field of 0.4 T, vertical (out of the page).",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 150,
            "items": [
              {
                "line": [
                  30,
                  20,
                  265,
                  20
                ]
              },
              {
                "line": [
                  30,
                  130,
                  265,
                  130
                ]
              },
              {
                "line": [
                  30,
                  20,
                  30,
                  60
                ]
              },
              {
                "line": [
                  30,
                  90,
                  30,
                  130
                ]
              },
              {
                "poly": [
                  [
                    24,
                    60
                  ],
                  [
                    36,
                    60
                  ],
                  [
                    36,
                    90
                  ],
                  [
                    24,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "text": "0.5 Ω",
                "at": [
                  42,
                  80
                ]
              },
              {
                "line": [
                  170,
                  14,
                  170,
                  136
                ],
                "accent": true
              },
              {
                "line": [
                  176,
                  75,
                  222,
                  75
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "3 m/s",
                "at": [
                  200,
                  12
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "25 cm",
                "at": [
                  160,
                  148
                ],
                "anchor": "end",
                "small": true
              },
              {
                "circle": [
                  70,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  70,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  70,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  100,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  100,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  100,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  130,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  130,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  130,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  160,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  160,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  160,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  190,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  190,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  190,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  220,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  220,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  220,
                  115,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  250,
                  35,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  250,
                  75,
                  2
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  250,
                  115,
                  2
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "motional-emf.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the emf induced in a rod of length l moving with speed v on rails perpendicular to a field B. Find the force needed to keep it moving and show that the power supplied equals the heat produced in a resistance R.",
      "modelAnswer": "With the rod a distance x from the closed end, the flux through the circuit is Φ = Blx, and dx/dt = v.\nSo the induced emf is ε = dΦ/dt = Blv (also obtained from the force qvB on each charge, doing work qvBl).\nThe current is I = Blv/R, and the rod carrying it feels a magnetic force IlB = B²l²v/R opposing its motion (Lenz's law), so this force must be applied to keep it moving.\nThe power supplied is P = Fv = B²l²v²/R.\nThe heat produced per second is I²R = (Blv/R)²R = B²l²v²/R, the same, as energy conservation requires."
    },
    {
      "id": "motional-emf.p-lengthwise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A straight rod moves along its own length, perpendicular to a uniform magnetic field. The emf between its ends is",
      "options": [
        {
          "text": "maximum",
          "feedback": "No charge is pushed along the rod."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "The force qv × B is then perpendicular to the rod, not along it."
        },
        {
          "text": "Blv",
          "feedback": "That's when v is perpendicular to the rod."
        },
        {
          "text": "½Blv",
          "feedback": "It's zero."
        }
      ]
    },
    {
      "id": "motional-emf.p-rotate-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A metal rod 1 m long rotates at 5 revolutions per second about one end, in a plane perpendicular to a field of 0.5 T. Find the emf between its ends.",
      "modelAnswer": "The speed along the rod rises from 0 at the pivot to ωl at the free end, with ω = 2π × 5 ≈ 31.4 rad s⁻¹.\nUsing the average speed ωl/2, the emf is ε = Bl × ωl/2 = ½Bωl².\nε = ½ × 0.5 × 31.4 × 1² ≈ 7.9 V."
    },
    {
      "id": "motional-emf.p-spin",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A rod of length l rotates with angular speed ω about one end, perpendicular to a uniform field B. The emf between its ends is",
      "options": [
        {
          "text": "2Bωl²",
          "feedback": "It's half, not double."
        },
        {
          "text": "Bωl",
          "feedback": "Check the units."
        },
        {
          "text": "Bωl²",
          "feedback": "Average the speed along the rod."
        },
        {
          "text": "½Bωl²",
          "correct": true,
          "feedback": "Average speed ωl/2."
        }
      ]
    },
    {
      "id": "motional-emf.p-ar-falling",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A metal rod falling horizontally through a horizontal magnetic field perpendicular to it develops an emf between its ends.\n**Reason (R):** Free charges in the moving rod feel a magnetic force along its length.",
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
      "id": "motional-emf.p-terminal-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A rod of mass 20 g and length 0.4 m slides without friction down a pair of vertical rails joined by a 1 Ω resistor, in a horizontal field of 0.5 T perpendicular to the rails. Find its terminal speed. (g = 9.8 m s⁻²)",
      "modelAnswer": "At speed v, the current is Blv/R, and the magnetic force on the rod is B²l²v/R, acting upward against its motion.\nAt terminal speed, this force balances the weight: B²l²v/R = mg, so v = mgR/(B²l²).\nv = 0.02 × 9.8 × 1/(0.25 × 0.16) = 4.9 m s⁻¹."
    },
    {
      "id": "motional-emf.p-fall-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A horizontal rod of mass 20 g and length 0.4 m can slide freely down two vertical conducting rails, joined at the top by a 1 Ω resistor. A horizontal field of 0.5 T is perpendicular to the plane of the rails. The rod is released from rest. (g = 9.8 m s⁻²)",
      "parts": [
        {
          "kind": "mcq",
          "id": "motional-emf.p-fall-d-1",
          "question": "As the rod speeds up, the magnetic force on it",
          "options": [
            {
              "text": "acts downward, speeding it up",
              "feedback": "Lenz's law: it opposes the motion."
            },
            {
              "text": "is zero",
              "feedback": "A current flows in the rod."
            },
            {
              "text": "grows and acts upward, opposing its fall",
              "correct": true,
              "feedback": "F = B²l²v/R, opposing the motion."
            },
            {
              "text": "stays constant",
              "feedback": "It's proportional to v."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-fall-d-2",
          "question": "Its terminal speed is",
          "options": [
            {
              "text": "9.8 m s⁻¹",
              "feedback": "Divide mgR by B²l²."
            },
            {
              "text": "0.49 m s⁻¹",
              "feedback": "B²l² = 0.25 × 0.16 = 0.04."
            },
            {
              "text": "4.9 m s⁻¹",
              "correct": true,
              "feedback": "mgR/B²l² = 0.196/0.04."
            },
            {
              "text": "it never reaches one",
              "feedback": "The drag grows until it balances the weight."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-fall-d-3",
          "question": "At terminal speed, the current in the circuit is",
          "options": [
            {
              "text": "0.2 A",
              "feedback": "Include v."
            },
            {
              "text": "4.9 A",
              "feedback": "I = Blv/R."
            },
            {
              "text": "0.98 A",
              "correct": true,
              "feedback": "Blv/R = 0.5 × 0.4 × 4.9."
            },
            {
              "text": "9.8 A",
              "feedback": "Check Blv = 0.98 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "motional-emf.p-fall-d-4",
          "question": "At terminal speed, the rate at which heat is produced in the resistor is about",
          "options": [
            {
              "text": "zero",
              "feedback": "A current flows."
            },
            {
              "text": "4.8 W",
              "feedback": "mgv = 0.196 × 4.9."
            },
            {
              "text": "0.96 W, equal to the rate gravity does work, mgv",
              "correct": true,
              "feedback": "Energy conservation."
            },
            {
              "text": "0.196 W",
              "feedback": "That's mg in newtons; multiply by v."
            }
          ]
        }
      ]
    },
    {
      "id": "motional-emf.p-energy-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A rod of length l slides at constant speed v on rails in a field B perpendicular to the plane, the rails being joined by a resistance R. Derive the emf, the current, the force needed and show that energy is conserved. Evaluate these for B = 0.5 T, l = 0.4 m, v = 4 m s⁻¹, R = 2 Ω.",
      "modelAnswer": "The flux through the circuit is Blx, increasing at rate Blv, so the emf is ε = Blv and the current is I = Blv/R.\nThe rod carrying I in field B feels a force IlB = B²l²v/R opposing its motion, so an equal force must be applied to keep v constant.\nThe mechanical power supplied, Fv = B²l²v²/R, equals the heat produced per second, I²R = B²l²v²/R, so energy is conserved.\nHere ε = 0.5 × 0.4 × 4 = 0.8 V and I = 0.8/2 = 0.4 A.\nThe force needed is 0.4 × 0.4 × 0.5 = 0.08 N, and the power is 0.08 × 4 = 0.32 W, equal to I²R = 0.16 × 2 = 0.32 W."
    },
  ],
  // practice-bank:end
};
