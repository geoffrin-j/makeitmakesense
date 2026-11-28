import type { Topic } from "../../schema";
import { ar } from "../shared";

export const momentumConservation: Topic = {
  id: "momentum-conservation",
  title: "Conservation of momentum",
  summary: "A gun kicks back when it fires. Nobody pushed it. Momentum explains the kick, and exactly how hard it is.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A gun and its bullet are both at rest. Then it fires: the bullet flies forward, and the gun jerks back."],
      question: {
        kind: "mcq",
        id: "momentum-conservation.recoil",
        question: "Why does the gun move backward?",
        options: [
          {
            text: "The bullet pushes back on the gun with an equal and opposite force",
            correct: true,
            feedback: "Yes. Equal and opposite forces for the same time give equal and opposite changes in momentum.",
          },
          { text: "The explosion only pushes backward", feedback: "The gases push both ways: bullet forward, gun back. Third law: the two forces are equal and opposite." },
          { text: "The shooter pulls it back", feedback: "Even a gun hung on a string recoils. The kick comes from the bullet pushing back on it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Force on bullet $\\vec F$, force on gun $-\\vec F$, for the same time $\\Delta t$. So the bullet gains momentum $\\vec F\\Delta t$ and the gun gains $-\\vec F\\Delta t$.",
        "Total momentum before: zero. After: $\\vec p_b + \\vec p_g = 0$. It hasn't changed.",
      ],
    },
    {
      type: "name-it",
      term: "Law of conservation of momentum",
      statement:
        "The total momentum of an isolated system of interacting particles is conserved. Internal forces change individual momenta, but in equal and opposite pairs, so the total stays the same. In a collision of A and B:",
      formula: "\\vec p_A + \\vec p_B = {\\vec p}'_A + {\\vec p}'_B",
    },
    {
      type: "derivation",
      title: "Conservation of momentum, and gun recoil",
      steps: [
        "From the second law: if the net external force is zero, $\\frac{dp}{dt} = 0$, so the total momentum stays constant.",
        "From the third law: in a collision, B pushes A with $F_{AB}$ and A pushes B with $F_{BA}$, for the same short time $\\Delta t$.",
        "Changes in momentum: $F_{AB}\\Delta t = p_A' - p_A$ and $F_{BA}\\Delta t = p_B' - p_B$.",
        "Third law: $F_{AB} = -F_{BA}$. So $p_A' - p_A = -(p_B' - p_B)$, which gives $p_A + p_B = p_A' + p_B'$.",
        "Recoil: before firing, gun (mass $M$) and bullet (mass $m$) are at rest, total momentum 0. After: $MV + mv = 0$, so $V = -\\frac{mv}{M}$. The gun moves backward, far slower than the bullet.",
      ],
      result: "p_A + p_B = p_A' + p_B'",
    },
    {
      type: "predict",
      messages: ["A 4 kg gun fires a 20 g bullet at 400 m/s."],
      question: {
        kind: "mcq",
        id: "momentum-conservation.recoil-speed",
        question: "What is the gun's recoil speed?",
        options: [
          { text: "2 m/s", correct: true, feedback: "Yes. $0.02 \\times 400 = 8$ kg m/s, so $v_g = 8/4 = 2$ m/s backward." },
          { text: "400 m/s", feedback: "Same momentum, not same speed. The gun is 200 times heavier, so it's 200 times slower." },
          { text: "0.5 m/s", feedback: "Bullet momentum $= 0.020 \\times 400 = 8$ kg m/s. Divide by 4 kg." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two lumps of clay collide and stick together. A lot of kinetic energy turns into heat and sound."],
      question: {
        kind: "mcq",
        id: "momentum-conservation.inelastic",
        question: "Is total momentum still conserved?",
        options: [
          { text: "Yes", correct: true, feedback: "Yes. Momentum is conserved in every collision of an isolated system, elastic or not. Kinetic energy is what's lost." },
          { text: "No, energy was lost so momentum was too", feedback: "Energy and momentum are separate. Equal and opposite internal forces always keep total momentum fixed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When should you reach for this law? Whenever bodies interact through large, brief internal forces: collisions, explosions, a gun firing, someone jumping off a boat.",
        "In that instant, outside forces like friction are tiny by comparison and act for almost no time. So momentum just before equals momentum just after.",
      ],
    },
    {
      type: "worked",
      problem: "A 2000 kg truck moving at 10 m/s hits a parked 1000 kg car. They lock together. Find their speed just after, and the kinetic energy lost.",
      steps: [
        "Momentum before: $2000 \\times 10 + 1000 \\times 0 = 20\\,000$ kg m s⁻¹.",
        "After, they move together with mass 3000 kg: $3000\\,v = 20\\,000$, so $v \\approx 6.7$ m s⁻¹.",
        "KE before: $\\tfrac12 \\times 2000 \\times 10^2 = 100\\,000$ J. KE after: $\\tfrac12 \\times 3000 \\times 6.7^2$ $\\approx 67\\,000$ J.",
        "About 33 000 J goes into crumpling metal, heat and sound. Momentum is conserved; kinetic energy isn't.",
      ],
      answer: "About 6.7 m s⁻¹; roughly a third of the kinetic energy is lost.",
    },
    {
      type: "explain-it",
      id: "momentum-conservation.explain-derive",
      prompt: "Use Newton's second and third laws to show that momentum is conserved when two bodies collide.",
      modelAnswer:
        "During the collision, A exerts force $\\vec F_{BA}$ on B and B exerts $\\vec F_{AB}$ on A, for the same contact time $\\Delta t$. By the second law, $\\vec F_{AB}\\Delta t = {\\vec p}'_A - \\vec p_A$ and $\\vec F_{BA}\\Delta t = {\\vec p}'_B - \\vec p_B$. By the third law $\\vec F_{AB} = -\\vec F_{BA}$, so ${\\vec p}'_A - \\vec p_A = -({\\vec p}'_B - \\vec p_B)$, giving ${\\vec p}'_A + {\\vec p}'_B = \\vec p_A + \\vec p_B$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "momentum-conservation.exam-state",
          question: "State the law of conservation of linear momentum.",
          modelAnswer: "The total momentum of an isolated system (no net external force) remains constant.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "momentum-conservation.exam-ar-internal",
          question:
            "**Assertion (A):** Internal forces cannot change the total momentum of a system.\n**Reason (R):** Internal forces occur in equal and opposite pairs.",
          options: ar(0, [
            "Correct.",
            "R explains A: the changes cancel in pairs.",
            "R is true: third law.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "momentum-conservation.exam-stick",
          question: "A 2 kg trolley at 3 m/s runs into a 1 kg trolley at rest and they stick together. Find their common velocity.",
          modelAnswer: "Momentum before $= 2 \\times 3 = 6$ kg m/s. After: $(2 + 1)v = 6$, so $v = 2$ m/s in the original direction.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "momentum-conservation.exam-shell",
          question: "A shell at rest explodes into two pieces of mass ratio 1 : 2. The lighter piece flies off at 30 m/s. What is the speed of the heavier piece?",
          options: [
            { text: "15 m/s, in the opposite direction", correct: true, feedback: "Yes. $m(30) = 2m\\,v$, so $v = 15$ m/s, opposite." },
            { text: "30 m/s", feedback: "Equal momentum, not equal speed. Twice the mass means half the speed." },
            { text: "60 m/s", feedback: "Heavier pieces move slower for the same momentum." },
            { text: "10 m/s", feedback: "Ratio 1 : 2 means the heavy piece has twice the mass: 30 ÷ 2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conservation of momentum", meaning: "The total momentum of an isolated system (no net external force) stays constant." },
      ],
      formulas: [
        { tex: "m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2", note: "Two bodies, before and after.", units: "kg m s⁻¹" },
        { tex: "V = -\\frac{m\\,v}{M}", note: "Recoil of a gun of mass $M$ firing mass $m$ at $v$.", units: "m s⁻¹" },
      ],
      points: [
        "Follows from the second and third laws.",
        "Holds in collisions and explosions, whatever the internal forces.",
        "A body at rest that explodes: total momentum stays zero.",
      ],
      mistakes: [
        "Don't apply conservation when a net external force acts.",
        "Don't forget the minus sign in recoil velocity.",
        "Don't conserve kinetic energy in explosions; only momentum.",
      ],
      examTips: [
        "Choose a positive direction and keep signs.",
        "State 'no external force' before applying conservation.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "momentum-conservation.p-recoil",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A gun recoils when it fires a bullet. This is explained by the conservation of",
      "options": [
        {
          "text": "linear momentum",
          "correct": true,
          "feedback": "The total momentum stays zero, so the gun moves backwards as the bullet goes forwards."
        },
        {
          "text": "angular momentum",
          "feedback": "Nothing is rotating here; it is linear momentum."
        },
        {
          "text": "mass",
          "feedback": "Conservation of mass says nothing about the motion."
        },
        {
          "text": "energy",
          "feedback": "Energy is conserved too, but it doesn't fix the recoil direction and speed; momentum does."
        }
      ]
    },
    {
      "id": "momentum-conservation.p-astronaut",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An astronaut floating at rest outside a spaceship, holding a spanner, can get back to the ship by",
      "options": [
        {
          "text": "waiting for gravity to pull them back",
          "feedback": "Both are in orbit together; nothing pulls the astronaut towards the ship."
        },
        {
          "text": "waving the arms",
          "feedback": "Internal movements can't move the centre of mass."
        },
        {
          "text": "throwing the spanner away from the ship",
          "correct": true,
          "feedback": "By conservation of momentum the astronaut moves the other way, towards the ship."
        },
        {
          "text": "making swimming movements",
          "feedback": "There is no air or water to push against."
        }
      ]
    },
    {
      "id": "momentum-conservation.p-explosion-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A bomb at rest explodes into two pieces whose masses are in the ratio 1 : 2. The ratio of their speeds is",
      "options": [
        {
          "text": "1 : 1",
          "feedback": "Equal speeds would give unequal momenta, and the total wouldn't stay zero."
        },
        {
          "text": "4 : 1",
          "feedback": "Speed is inversely proportional to mass, not to mass squared."
        },
        {
          "text": "2 : 1",
          "correct": true,
          "feedback": "Equal and opposite momenta, so the lighter piece moves twice as fast."
        },
        {
          "text": "1 : 2",
          "feedback": "The lighter piece must move faster to have the same momentum."
        }
      ]
    },
    {
      "id": "momentum-conservation.p-gun-calc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 4 kg gun fires a 20 g bullet at 400 m s⁻¹. Find the recoil velocity of the gun.",
      "modelAnswer": "Total momentum is zero before firing, so it stays zero: $4 \\times V + 0.02 \\times 400 = 0$.\nSo the recoil velocity is $V = -2$ m s⁻¹, i.e. 2 m s⁻¹ opposite to the bullet."
    },
    {
      "id": "momentum-conservation.p-skaters",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Two skaters of mass 60 kg and 40 kg stand together at rest on ice and push each other apart. If the 60 kg skater moves off at 2 m s⁻¹, find the velocity of the other.",
      "modelAnswer": "The total momentum is zero before and after the push: $60 \\times 2 + 40 \\times v = 0$.\nSo the 40 kg skater moves at $v = -3$ m s⁻¹, i.e. 3 m s⁻¹ in the opposite direction."
    },
    {
      "id": "momentum-conservation.p-stick",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 2 kg ball moving at 6 m s⁻¹ hits a 4 kg ball at rest and they stick together. Find their common velocity and the kinetic energy lost.",
      "modelAnswer": "Momentum is conserved: $2 \\times 6 = (2 + 4)v$, so the common velocity is $v = 2$ m s⁻¹.\nKinetic energy falls from $\\tfrac12 \\times 2 \\times 36 = 36$ J to $\\tfrac12 \\times 6 \\times 4 = 12$ J, so 24 J is lost."
    },
    {
      "id": "momentum-conservation.p-derive",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the law of conservation of linear momentum and derive it from Newton's third law for two colliding bodies.",
      "modelAnswer": "Law: if no net external force acts on a system, its total linear momentum stays constant.\nDuring a collision, body A pushes B with $F_{BA}$ and B pushes A with $F_{AB} = -F_{BA}$, for the same time $\\Delta t$.\nSo $\\Delta p_A = F_{AB}\\Delta t = -\\Delta p_B$, which gives $\\Delta(p_A + p_B) = 0$: the total momentum is unchanged."
    },
    {
      "id": "momentum-conservation.p-boat-jump",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 60 kg man jumps horizontally from a 240 kg boat at rest, with a speed of 4 m s⁻¹ relative to the ground. Find the boat's velocity. Why does the boat move at all?",
      "modelAnswer": "Before the jump the man and boat are at rest, so their total momentum is zero.\nAfter the jump, $60 \\times 4 + 240 \\times V = 0$, so the boat moves at $V = -1$ m s⁻¹, i.e. 1 m s⁻¹ backwards.\nThe boat moves because the man pushes it backwards as he jumps (third law), keeping the total momentum zero."
    },
    {
      "id": "momentum-conservation.p-three-pieces",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A shell at rest explodes into three pieces. Two pieces of 1 kg each fly off at right angles to each other at 12 m s⁻¹. The third piece has a mass of 2 kg. Find its velocity.",
      "modelAnswer": "The two 1 kg pieces have momenta of 12 kg m s⁻¹ each at right angles, so their combined momentum is $\\sqrt{12^2 + 12^2} \\approx 17.0$ kg m s⁻¹.\nThe total momentum must stay zero, so the third piece carries 17.0 kg m s⁻¹ in the opposite direction.\nIts speed is $17.0/2 \\approx 8.5$ m s⁻¹, at 135° to each of the other two pieces."
    },
    {
      "id": "momentum-conservation.p-law-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the law of conservation of linear momentum. (b) Derive it for two colliding bodies using Newton's second and third laws. (c) Use it to find the recoil speed of a 3 kg rifle firing a 15 g bullet at 600 m s⁻¹.",
      "modelAnswer": "(a) When no net external force acts on a system, its total linear momentum stays constant.\n(b) During the collision, A exerts $F_{BA}$ on B and B exerts $F_{AB}$ on A, and by the third law $F_{AB} = -F_{BA}$.\nBy the second law the changes in momentum over the contact time are $\\Delta p_A = F_{AB}\\Delta t$ and $\\Delta p_B = F_{BA}\\Delta t$.\nAdding them gives $\\Delta p_A + \\Delta p_B = 0$, so the total momentum is the same before and after.\n(c) $3V + 0.015 \\times 600 = 0$, so the rifle recoils at $V = 3$ m s⁻¹, opposite to the bullet."
    },
    {
      "id": "momentum-conservation.p-bullet-block",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A 10 g bullet moving at 300 m s⁻¹ embeds itself in a 2 kg wooden block at rest on a smooth floor. Find (a) their common velocity, (b) the kinetic energy before and after, (c) where the lost energy goes.",
      "modelAnswer": "(a) Momentum is conserved: $0.01 \\times 300 = 2.01\\,v$.\nSo the block and bullet move off together at $v \\approx 1.49$ m s⁻¹.\n(b) The kinetic energy before is that of the bullet alone: $\\tfrac12 \\times 0.01 \\times 300^2 = 450$ J.\nAfter the collision it is $\\tfrac12 \\times 2.01 \\times 1.49^2 \\approx 2.2$ J, so about 448 J is lost.\n(c) The lost energy becomes heat, sound and the work of deforming the wood; momentum is conserved but kinetic energy is not."
    },
    {
      "id": "momentum-conservation.p-glancing",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 2 kg ball moving east at 5 m s⁻¹ strikes a 3 kg ball at rest. Afterwards the 2 kg ball moves north at 2 m s⁻¹. Find (a) the velocity of the 3 kg ball, (b) whether kinetic energy is conserved.",
      "modelAnswer": "(a) Conserving the eastward momentum: $2 \\times 5 = 3v_x$, so $v_x \\approx 3.33$ m s⁻¹.\nConserving the northward momentum: $0 = 2 \\times 2 + 3v_y$, so $v_y \\approx -1.33$ m s⁻¹ (southwards).\nSo the 3 kg ball moves at $\\sqrt{3.33^2 + 1.33^2} \\approx 3.59$ m s⁻¹, at $\\tan^{-1}(0.4) \\approx 22^\\circ$ south of east.\n(b) The kinetic energy before is $\\tfrac12 \\times 2 \\times 25 = 25$ J.\nAfter, it is $\\tfrac12 \\times 2 \\times 4 + \\tfrac12 \\times 3 \\times 12.9 \\approx 23.3$ J, so about 1.7 J is lost: the collision is inelastic."
    },
    {
      "id": "momentum-conservation.p-ar-recoil",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A gun recoils when it fires a bullet.\n**Reason (R):** The total momentum of the gun and bullet stays zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The gun must gain backward momentum equal to the bullet's forward momentum."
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
      "id": "momentum-conservation.p-ar-explosion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** When a bomb explodes in mid-air, the total momentum of its fragments just after the explosion equals its momentum just before.\n**Reason (R):** The total kinetic energy of the fragments is more than that of the bomb before the explosion.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Momentum is conserved because the explosion forces are internal."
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
      "id": "momentum-conservation.p-ar-inelastic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a perfectly inelastic collision, momentum is conserved but kinetic energy is not.\n**Reason (R):** In a perfectly inelastic collision, the bodies bounce apart.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. In a perfectly inelastic collision the bodies stick together."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. In a perfectly inelastic collision the bodies stick together."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "momentum-conservation.p-case-gun",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 5 kg gun at rest fires a 50 g bullet at 200 m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-gun-1",
          "question": "The total momentum before firing is",
          "options": [
            {
              "text": "250 kg m s⁻¹",
              "feedback": "Everything is at rest."
            },
            {
              "text": "1000 kg m s⁻¹",
              "feedback": "Nothing moves before firing."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Everything is at rest."
            },
            {
              "text": "10 kg m s⁻¹",
              "feedback": "That's the bullet's momentum after."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-gun-2",
          "question": "The bullet's momentum after firing is",
          "options": [
            {
              "text": "10 000 kg m s⁻¹",
              "feedback": "Convert 50 g to 0.05 kg."
            },
            {
              "text": "1 kg m s⁻¹",
              "feedback": "0.05 × 200 = 10."
            },
            {
              "text": "10 kg m s⁻¹",
              "correct": true,
              "feedback": "0.05 × 200."
            },
            {
              "text": "zero",
              "feedback": "The bullet moves fast."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-gun-3",
          "question": "The gun's recoil speed is",
          "options": [
            {
              "text": "10 m s⁻¹",
              "feedback": "Divide by the gun's mass."
            },
            {
              "text": "2 m s⁻¹",
              "correct": true,
              "feedback": "10 ÷ 5."
            },
            {
              "text": "0.5 m s⁻¹",
              "feedback": "10 ÷ 5 = 2."
            },
            {
              "text": "200 m s⁻¹",
              "feedback": "The gun is much heavier."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-gun-4",
          "question": "The gun recoils",
          "options": [
            {
              "text": "in the same direction as the bullet",
              "feedback": "That would double the momentum."
            },
            {
              "text": "not at all",
              "feedback": "It must recoil to conserve momentum."
            },
            {
              "text": "upwards",
              "feedback": "It moves back along the line of fire."
            },
            {
              "text": "opposite to the bullet",
              "correct": true,
              "feedback": "So that the total momentum stays zero."
            }
          ]
        }
      ]
    },
    {
      "id": "momentum-conservation.p-case-trolleys",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 2 kg trolley moving at 3 m s⁻¹ collides with a 1 kg trolley at rest. They stick together.",
      "parts": [
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-trolleys-1",
          "question": "Their common velocity is",
          "options": [
            {
              "text": "3 m s⁻¹",
              "feedback": "The mass increases, so the speed drops."
            },
            {
              "text": "2 m s⁻¹",
              "correct": true,
              "feedback": "6 kg m s⁻¹ ÷ 3 kg."
            },
            {
              "text": "1.5 m s⁻¹",
              "feedback": "6 ÷ 3 = 2."
            },
            {
              "text": "1 m s⁻¹",
              "feedback": "Total momentum is 6 kg m s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-trolleys-2",
          "question": "The kinetic energy before the collision is",
          "options": [
            {
              "text": "6 J",
              "feedback": "That's after."
            },
            {
              "text": "3 J",
              "feedback": "That's what is lost."
            },
            {
              "text": "9 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2 \\times 9$."
            },
            {
              "text": "18 J",
              "feedback": "Don't forget the $\\tfrac12$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-trolleys-3",
          "question": "The kinetic energy after the collision is",
          "options": [
            {
              "text": "9 J",
              "feedback": "Some is lost when they stick."
            },
            {
              "text": "6 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 3 \\times 4$."
            },
            {
              "text": "12 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "3 J",
              "feedback": "That's the loss."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-trolleys-4",
          "question": "This collision is",
          "options": [
            {
              "text": "elastic",
              "feedback": "Kinetic energy isn't conserved."
            },
            {
              "text": "perfectly inelastic",
              "correct": true,
              "feedback": "They stick together and kinetic energy is lost."
            },
            {
              "text": "impossible",
              "feedback": "Momentum is conserved."
            },
            {
              "text": "explosive",
              "feedback": "Kinetic energy decreases."
            }
          ]
        }
      ]
    },
    {
      "id": "momentum-conservation.p-case-three-bits",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 3 kg shell at rest explodes into three 1 kg pieces. One flies east at 6 m s⁻¹ and another north at 8 m s⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-three-bits-1",
          "question": "The momentum of the third piece is",
          "options": [
            {
              "text": "zero",
              "feedback": "It must balance the other two."
            },
            {
              "text": "2 kg m s⁻¹",
              "feedback": "Use Pythagoras."
            },
            {
              "text": "10 kg m s⁻¹",
              "correct": true,
              "feedback": "It must cancel $\\sqrt{6^2 + 8^2}$."
            },
            {
              "text": "14 kg m s⁻¹",
              "feedback": "Add as vectors, not numbers."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-three-bits-2",
          "question": "Its speed is",
          "options": [
            {
              "text": "5 m s⁻¹",
              "feedback": "Its mass is 1 kg."
            },
            {
              "text": "14 m s⁻¹",
              "feedback": "Combine 6 and 8 with Pythagoras."
            },
            {
              "text": "10 m s⁻¹",
              "correct": true,
              "feedback": "10 kg m s⁻¹ ÷ 1 kg."
            },
            {
              "text": "7 m s⁻¹",
              "feedback": "$\\sqrt{36 + 64} = 10$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-three-bits-3",
          "question": "It moves towards the",
          "options": [
            {
              "text": "north-west",
              "feedback": "It needs a southward part to cancel the northward piece."
            },
            {
              "text": "south-west",
              "correct": true,
              "feedback": "Opposite to the combined north-east momentum of the others."
            },
            {
              "text": "south-east",
              "feedback": "It needs a westward part to cancel the eastward piece."
            },
            {
              "text": "north-east",
              "feedback": "It must cancel the others."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "momentum-conservation.p-case-three-bits-4",
          "question": "The total kinetic energy of the pieces is",
          "options": [
            {
              "text": "200 J",
              "feedback": "$\\tfrac12 mv^2$: 18, 32 and 50 J."
            },
            {
              "text": "100 J",
              "correct": true,
              "feedback": "18 + 32 + 50."
            },
            {
              "text": "50 J",
              "feedback": "Add all three pieces."
            },
            {
              "text": "zero",
              "feedback": "That's the momentum."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
