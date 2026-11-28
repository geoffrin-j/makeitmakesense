import type { Topic } from "../../schema";
import { ar } from "../shared";

export const collisions: Topic = {
  id: "collisions",
  title: "Collisions",
  summary: "Hit a carrom coin dead centre with the striker and the striker stops dead. Equal masses swap velocities.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["On a carrom board, you flick the striker straight at a coin of the same mass, hitting it head-on."],
      question: {
        kind: "mcq",
        id: "collisions.carrom",
        question: "Ideally (perfectly elastic, no friction), what happens?",
        options: [
          { text: "The striker stops and the coin moves off with the striker's speed", correct: true, feedback: "Yes. In a head-on elastic collision, equal masses simply swap velocities." },
          { text: "Both move forward at half the speed", feedback: "That conserves momentum but loses kinetic energy. In an elastic collision KE is conserved too." },
          { text: "The striker bounces back", feedback: "That happens when a light body hits a heavier one. With equal masses, the striker stops." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Elastic and inelastic collisions",
      statement:
        "In **every** collision of an isolated system, total linear momentum is conserved. In an **elastic** collision, total kinetic energy is also conserved. In an **inelastic** collision some kinetic energy turns into heat, sound or deformation. If the bodies stick together, it is **completely (perfectly) inelastic** and the KE loss is greatest.",
    },
    {
      type: "derivation",
      title: "Velocities after a 1-D elastic collision",
      steps: [
        "Momentum: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$, so $m_1(u_1 - v_1) = m_2(v_2 - u_2)$. Call this (1).",
        "Kinetic energy: $\\tfrac12 m_1u_1^2 + \\tfrac12 m_2u_2^2$ $= \\tfrac12 m_1v_1^2 + \\tfrac12 m_2v_2^2$. Rearranged: $m_1(u_1 - v_1)(u_1 + v_1)$ $= m_2(v_2 - u_2)(v_2 + u_2)$. Call this (2).",
        "Divide (2) by (1): $u_1 + v_1 = u_2 + v_2$, i.e. $u_1 - u_2 = v_2 - v_1$. The speed of approach equals the speed of separation.",
        "Put $v_2 = u_1 + v_1 - u_2$ into (1) and solve for $v_1$; then find $v_2$ the same way.",
      ],
      result: "\\begin{gathered}v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2u_2}{m_1 + m_2} \\\\ v_2 = \\frac{(m_2 - m_1)u_2 + 2m_1u_1}{m_1 + m_2}\\end{gathered}",
    },
    {
      type: "chat",
      messages: [
        "Head-on elastic collision, $m_2$ initially at rest. Solving both conservation laws together gives:",
        "$v_{1f} = \\dfrac{m_1 - m_2}{m_1 + m_2}v_{1i}$ and $v_{2f} = \\dfrac{2m_1}{m_1 + m_2}v_{1i}$.",
      ],
    },
    {
      type: "visual",
      visual: "collision-1d",
      caption: "Change the target's mass (the moving body has mass 1 kg and speed 4 m/s). Watch the final velocities.",
    },
    {
      type: "predict",
      messages: ["In a nuclear reactor, fast neutrons must be slowed down. They collide elastically with nuclei in a moderator."],
      question: {
        kind: "mcq",
        id: "collisions.moderator",
        question: "Which makes the best moderator?",
        options: [
          {
            text: "Light nuclei like deuterium or carbon",
            correct: true,
            feedback: "Yes. A neutron hitting deuterium (twice its mass) head-on loses about 89% of its KE; hitting carbon, about 28%. A heavy nucleus would just bounce it back.",
          },
          { text: "Heavy nuclei like lead", feedback: "A light body bouncing off a heavy one keeps almost all its speed. Similar masses take the most energy." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A 2 kg ball at 3 m/s hits a 1 kg ball at rest. They stick together and move off at 2 m/s."],
      question: {
        kind: "mcq",
        id: "collisions.lost",
        question: "How much kinetic energy is lost?",
        options: [
          { text: "3 J", correct: true, feedback: "Yes. Before: $\\frac{1}{2}(2)(9) = 9$ J. After: $\\frac{1}{2}(3)(4) = 6$ J. Momentum is conserved (6 kg m/s both times); KE isn't." },
          { text: "0 J, momentum is conserved", feedback: "Momentum is conserved, but kinetic energy isn't in an inelastic collision. Compute both." },
          { text: "9 J", feedback: "They're still moving afterwards, with 6 J." },
        ],
      },
      after: [
        "In two dimensions, momentum is conserved along each axis separately. For an elastic glancing collision of equal masses with one at rest, the two move off at **90°** to each other.",
      ],
    },
    {
      type: "worked",
      problem: "A 1 kg ball moving at 4 m s⁻¹ hits a 3 kg ball at rest head-on, elastically. Find both velocities afterwards.",
      steps: [
        "$v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 = \\frac{1 - 3}{4} \\times 4 = -2$ m s⁻¹. It bounces back.",
        "$v_2 = \\frac{2m_1}{m_1 + m_2}u_1 = \\frac{2}{4} \\times 4 = 2$ m s⁻¹.",
        "Check energy: before, $\\tfrac12 \\times 1 \\times 16 = 8$ J. After, $\\tfrac12 \\times 1 \\times 4 + \\tfrac12 \\times 3 \\times 4 = 2 + 6 = 8$ J. Conserved, as it should be.",
      ],
      answer: "The 1 kg ball bounces back at 2 m s⁻¹; the 3 kg ball moves forward at 2 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "collisions.explain-equal",
      prompt: "Use the elastic-collision formulas to show what happens when (a) the masses are equal and (b) a very light body hits a very heavy one at rest.",
      modelAnswer:
        "(a) $m_1 = m_2$: $v_{1f} = 0$ and $v_{2f} = v_{1i}$. The first body stops and the second moves off with its velocity: they exchange velocities. (b) $m_1 \\ll m_2$: $v_{1f} \\approx -v_{1i}$ and $v_{2f} \\approx 0$. The light body bounces back with almost the same speed, and the heavy body hardly moves (like a ball bouncing off a wall).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "collisions.exam-conserved",
          question: "Which quantity is conserved in all collisions, and which only in elastic collisions?",
          modelAnswer: "Linear momentum is conserved in all collisions; kinetic energy only in elastic ones.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "collisions.exam-ar-swap",
          question:
            "**Assertion (A):** In a head-on elastic collision of two equal masses, one at rest, the bodies exchange velocities.\n**Reason (R):** In an elastic collision, both linear momentum and kinetic energy are conserved.",
          options: ar(0, [
            "Correct.",
            "R explains A: solving both conservation laws with $m_1 = m_2$ gives $v_{1f} = 0$, $v_{2f} = v_{1i}$.",
            "R is true: that's what elastic means.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "collisions.exam-neutron",
          question: "A neutron (mass $m$) collides head-on, elastically, with a deuterium nucleus (mass $2m$) at rest. What fraction of its kinetic energy does it lose?",
          modelAnswer:
            "$v_{1f} = \\frac{m - 2m}{3m}v_{1i} = -\\frac{1}{3}v_{1i}$. Its KE becomes $(1/3)^2 = 1/9$ of the original. Fraction lost $= 8/9 \\approx 0.89$ (89%).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "collisions.exam-billiards",
          question: "A cue ball hits an identical ball at rest in an elastic glancing collision. The target goes off at 37° to the original direction. At what angle does the cue ball go?",
          options: [
            { text: "53°, on the other side", correct: true, feedback: "Yes. For equal masses in an elastic collision with one at rest, $\\theta_1 + \\theta_2 = 90°$." },
            { text: "37°, on the other side", feedback: "Symmetric angles would need equal final speeds. The rule here is $\\theta_1 + \\theta_2 = 90°$." },
            { text: "0°, it carries straight on", feedback: "Then the target couldn't go off at 37° while conserving sideways momentum." },
            { text: "143°", feedback: "It can't bounce backwards when hitting an equal mass at rest. Use $\\theta_1 + \\theta_2 = 90°$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Elastic collision", meaning: "Momentum and kinetic energy both conserved." },
        { term: "Inelastic collision", meaning: "Momentum conserved, KE not; perfectly inelastic: bodies stick together." },
      ],
      formulas: [
        { tex: "v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1,\\quad v_2 = \\frac{2m_1}{m_1 + m_2}u_1", note: "1D elastic collision with $m_2$ at rest.", units: "m s⁻¹" },
        { tex: "v = \\frac{m_1u_1 + m_2u_2}{m_1 + m_2}", note: "Perfectly inelastic (bodies stick).", units: "m s⁻¹" },
      ],
      points: [
        "Equal masses, elastic, one at rest: they exchange velocities.",
        "Light body hits heavy one at rest: bounces back; heavy hits light: light flies off at nearly $2u$.",
        "Momentum is conserved in all collisions (isolated system).",
      ],
      mistakes: [
        "Don't conserve KE in inelastic collisions.",
        "Don't forget that momentum is conserved in every collision of an isolated system.",
        "Don't use the 1D elastic formulas when the target isn't at rest without adapting them.",
      ],
      examTips: [
        "Check KE before and after to classify a collision.",
        "In 2D, conserve x and y momentum separately.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "collisions.p-elastic-conserved",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In an elastic collision, what is conserved?",
      "options": [
        {
          "text": "only momentum",
          "feedback": "That's true of every collision; elastic ones also keep kinetic energy."
        },
        {
          "text": "only kinetic energy",
          "feedback": "Momentum is always conserved for an isolated system."
        },
        {
          "text": "both momentum and kinetic energy",
          "correct": true,
          "feedback": "That's what makes it elastic."
        },
        {
          "text": "neither",
          "feedback": "Both are conserved in an elastic collision."
        }
      ]
    },
    {
      "id": "collisions.p-equal-masses",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a head-on elastic collision between two equal masses, one of which is at rest, the two bodies",
      "options": [
        {
          "text": "move together at half the speed",
          "feedback": "That would conserve momentum but lose half the kinetic energy."
        },
        {
          "text": "exchange velocities",
          "correct": true,
          "feedback": "The moving one stops and the other moves off with its velocity."
        },
        {
          "text": "stick together",
          "feedback": "Sticking together is a perfectly inelastic collision."
        },
        {
          "text": "both stop",
          "feedback": "Both stopping would destroy all the momentum."
        }
      ]
    },
    {
      "id": "collisions.p-restitution",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define the coefficient of restitution. A ball dropped from 1.6 m rebounds to 0.9 m. Find it.",
      "modelAnswer": "The coefficient of restitution is the ratio of the relative speed of separation to the relative speed of approach: $e = v_{sep}/v_{app}$.\nFor a ball bouncing off the floor, $e = \\sqrt{h_2/h_1} = \\sqrt{0.9/1.6} = 0.75$."
    },
    {
      "id": "collisions.p-types",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give three differences between elastic and inelastic collisions.",
      "modelAnswer": "In an elastic collision kinetic energy is conserved; in an inelastic collision some kinetic energy is lost.\nIn an elastic collision the bodies regain their shapes; in an inelastic one there is some permanent deformation, heat or sound.\nCollisions between atoms are often elastic, while a ball of clay hitting the floor is inelastic; momentum is conserved in both."
    },
    {
      "id": "collisions.p-elastic-2-1",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 2 kg ball moving at 4 m s⁻¹ collides head-on and elastically with a 1 kg ball at rest. Find their velocities after the collision and check that kinetic energy is conserved.",
      "modelAnswer": "For a 1-D elastic collision, $v_1 = \\dfrac{m_1 - m_2}{m_1 + m_2}u_1 = \\tfrac13 \\times 4 \\approx 1.33$ m s⁻¹.\nThe struck ball moves off with $v_2 = \\dfrac{2m_1}{m_1 + m_2}u_1 = \\tfrac43 \\times 4 \\approx 5.33$ m s⁻¹, both in the original direction.\nThe kinetic energy before is 16 J, and after it is $\\tfrac12 \\times 2 \\times 1.78 + \\tfrac12 \\times 1 \\times 28.4 \\approx 16$ J, so it is conserved."
    },
    {
      "id": "collisions.p-elastic-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the final velocities for a one-dimensional elastic collision of mass $m_1$ moving at $u_1$ with mass $m_2$ at rest. Discuss the cases (a) $m_1 = m_2$, (b) $m_1 \\gg m_2$, (c) $m_1 \\ll m_2$.",
      "modelAnswer": "Momentum gives $m_1u_1 = m_1v_1 + m_2v_2$, and kinetic energy gives $m_1u_1^2 = m_1v_1^2 + m_2v_2^2$.\nDividing one by the other leads to $u_1 = v_2 - v_1$; solving the two equations gives $v_1 = \\dfrac{m_1 - m_2}{m_1 + m_2}u_1$ and $v_2 = \\dfrac{2m_1}{m_1 + m_2}u_1$.\n(a) For equal masses, $v_1 = 0$ and $v_2 = u_1$: the bodies exchange velocities.\n(b) A very heavy body hitting a light one carries on almost unchanged, and the light body moves off at about $2u_1$.\n(c) A very light body hitting a heavy one bounces back with nearly its original speed, while the heavy body hardly moves."
    },
    {
      "id": "collisions.p-ballistic",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 10 g bullet is fired into a 1.99 kg wooden block hanging from a string and stays in it. The block rises 20 cm. Find (a) the speed of the block just after impact, (b) the speed of the bullet, (c) the kinetic energy lost. (d) Why can't energy conservation be used for the impact itself? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) After the impact mechanical energy is conserved as the block rises, so its speed is $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 0.2} = 2$ m s⁻¹.\n(b) Momentum is conserved during the impact: $0.01\\,u = (0.01 + 1.99) \\times 2$.\nSo the bullet's speed was $u = 400$ m s⁻¹.\n(c) The kinetic energy falls from $\\tfrac12 \\times 0.01 \\times 400^2 = 800$ J to $\\tfrac12 \\times 2 \\times 2^2 = 4$ J, so 796 J is lost.\n(d) The impact is perfectly inelastic: most of the energy turns into heat and deformation of the wood, so only momentum is conserved there."
    },
    {
      "id": "collisions.p-ar-elastic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** In an elastic collision, the total kinetic energy is conserved.\n**Reason (R):** In every collision of an isolated system, the total momentum is conserved.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true but is about momentum; it doesn't explain why kinetic energy is conserved."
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
      "id": "collisions.p-ar-exchange",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a head-on elastic collision between two equal masses, one at rest, the bodies exchange velocities.\n**Reason (R):** In an elastic collision, the lighter body always bounces back.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: a light body hit by a heavy one moves forward."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "collisions.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a collision, two bodies exert large forces on each other for a short time. If no external force acts, total momentum is conserved. If total kinetic energy is also conserved, the collision is elastic; otherwise it is inelastic. When the bodies stick together, it is perfectly inelastic.",
      "parts": [
        {
          "kind": "mcq",
          "id": "collisions.p-case-types-1",
          "question": "Which quantity is conserved in every collision of an isolated system?",
          "options": [
            {
              "text": "Shape of each body",
              "feedback": "Bodies may deform."
            },
            {
              "text": "Total momentum",
              "correct": true,
              "feedback": "No external force means no change in momentum."
            },
            {
              "text": "Total kinetic energy",
              "feedback": "Only in elastic collisions."
            },
            {
              "text": "Speed of each body",
              "feedback": "Speeds change."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-types-2",
          "question": "In an elastic collision, what else is conserved?",
          "options": [
            {
              "text": "Each body's velocity",
              "feedback": "Velocities change."
            },
            {
              "text": "Each body's momentum",
              "feedback": "Momentum is passed between them."
            },
            {
              "text": "Nothing else",
              "feedback": "Kinetic energy is also conserved."
            },
            {
              "text": "Total kinetic energy",
              "correct": true,
              "feedback": "That's the definition."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-types-3",
          "question": "In a perfectly inelastic collision, the bodies",
          "options": [
            {
              "text": "exchange velocities",
              "feedback": "That's an elastic collision of equal masses."
            },
            {
              "text": "stop",
              "feedback": "Momentum must be conserved."
            },
            {
              "text": "bounce apart with the same speeds",
              "feedback": "That's elastic."
            },
            {
              "text": "stick together",
              "correct": true,
              "feedback": "They move off with a common velocity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-types-4",
          "question": "Which is closest to an elastic collision?",
          "options": [
            {
              "text": "A car crash",
              "feedback": "Lots of deformation and heat."
            },
            {
              "text": "A bullet embedding in wood",
              "feedback": "Perfectly inelastic."
            },
            {
              "text": "A lump of clay hitting a wall",
              "feedback": "It sticks: perfectly inelastic."
            },
            {
              "text": "Two steel balls bouncing off each other",
              "correct": true,
              "feedback": "Very little kinetic energy is lost."
            }
          ]
        }
      ]
    },
    {
      "id": "collisions.p-case-elastic",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 1 kg ball moving at 6 m s⁻¹ makes a head-on elastic collision with a 2 kg ball at rest.",
      "parts": [
        {
          "kind": "mcq",
          "id": "collisions.p-case-elastic-1",
          "question": "The velocity of the 1 kg ball after the collision is",
          "options": [
            {
              "text": "0",
              "feedback": "Only equal masses exchange velocities."
            },
            {
              "text": "2 m s⁻¹ backwards",
              "correct": true,
              "feedback": "$\\frac{1 - 2}{3} \\times 6 = -2$."
            },
            {
              "text": "2 m s⁻¹ forwards",
              "feedback": "A light ball hitting a heavier one bounces back."
            },
            {
              "text": "6 m s⁻¹ backwards",
              "feedback": "It keeps some speed but not all."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-elastic-2",
          "question": "The velocity of the 2 kg ball after the collision is",
          "options": [
            {
              "text": "3 m s⁻¹ forwards",
              "feedback": "$\\tfrac23 \\times 6 = 4$."
            },
            {
              "text": "4 m s⁻¹ forwards",
              "correct": true,
              "feedback": "$\\frac{2 \\times 1}{3} \\times 6 = 4$."
            },
            {
              "text": "6 m s⁻¹ forwards",
              "feedback": "Use $v_2 = \\frac{2m_1}{m_1 + m_2}u_1$."
            },
            {
              "text": "2 m s⁻¹ forwards",
              "feedback": "Check momentum: $-2 + 2 \\times 4 = 6$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-elastic-3",
          "question": "Total momentum after the collision is",
          "options": [
            {
              "text": "8 kg m s⁻¹",
              "feedback": "Include the 1 kg ball's −2."
            },
            {
              "text": "10 kg m s⁻¹",
              "feedback": "The 1 kg ball's momentum is negative."
            },
            {
              "text": "0",
              "feedback": "Momentum before was 6 kg m s⁻¹."
            },
            {
              "text": "6 kg m s⁻¹",
              "correct": true,
              "feedback": "−2 + 8; it equals the momentum before."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-elastic-4",
          "question": "Total kinetic energy after the collision is",
          "options": [
            {
              "text": "36 J",
              "feedback": "$\\tfrac12 \\times 1 \\times 36 = 18$ before."
            },
            {
              "text": "18 J",
              "correct": true,
              "feedback": "2 + 16, the same as before."
            },
            {
              "text": "16 J",
              "feedback": "Add the 1 kg ball's 2 J."
            },
            {
              "text": "2 J",
              "feedback": "Add the 2 kg ball's 16 J."
            }
          ]
        }
      ]
    },
    {
      "id": "collisions.p-case-through",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 20 g bullet moving at 500 m s⁻¹ passes straight through a 1 kg wooden block at rest on a smooth floor and comes out at 300 m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "collisions.p-case-through-1",
          "question": "The block's velocity afterwards is",
          "options": [
            {
              "text": "0.2 m s⁻¹",
              "feedback": "The momentum lost is 4 kg m s⁻¹."
            },
            {
              "text": "6 m s⁻¹",
              "feedback": "10 − 6 = 4."
            },
            {
              "text": "4 m s⁻¹",
              "correct": true,
              "feedback": "$0.02 \\times 500 = 0.02 \\times 300 + 1 \\times V$."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "The bullet keeps some momentum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-through-2",
          "question": "The bullet's kinetic energy before is",
          "options": [
            {
              "text": "5000 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "250 J",
              "feedback": "500² = 250 000."
            },
            {
              "text": "10 J",
              "feedback": "That's the momentum."
            },
            {
              "text": "2500 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 0.02 \\times 500^2$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-through-3",
          "question": "The total kinetic energy afterwards is",
          "options": [
            {
              "text": "2500 J",
              "feedback": "Kinetic energy is lost."
            },
            {
              "text": "900 J",
              "feedback": "Add the block's 8 J."
            },
            {
              "text": "1592 J",
              "feedback": "That's how much is lost."
            },
            {
              "text": "908 J",
              "correct": true,
              "feedback": "900 (bullet) + 8 (block)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collisions.p-case-through-4",
          "question": "In this collision,",
          "options": [
            {
              "text": "neither is conserved",
              "feedback": "Momentum is conserved."
            },
            {
              "text": "both are lost",
              "feedback": "Momentum is conserved on a smooth floor."
            },
            {
              "text": "kinetic energy is conserved",
              "feedback": "Over 1500 J is lost."
            },
            {
              "text": "momentum is conserved but kinetic energy is not",
              "correct": true,
              "feedback": "The lost energy becomes heat and deformation."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
