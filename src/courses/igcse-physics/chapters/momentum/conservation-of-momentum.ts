import type { Topic } from "../../schema";

export const conservationOfMomentum: Topic = {
  id: "conservation-of-momentum",
  title: "Conservation of momentum",
  summary: "Extended. A skater pushes off from a friend and both glide apart. Before the push their total momentum was zero; after, it still is.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two ice skaters stand still, facing each other. They push apart. The heavier skater moves off slowly; the lighter one quickly."],
      question: {
        kind: "mcq",
        id: "conservation-of-momentum.skaters",
        question: "What is their total momentum after the push?",
        options: [
          { text: "Zero, just as before", correct: true, feedback: "Yes. Their momenta are equal in size and opposite in direction, so they add to zero." },
          { text: "Greater than before, because both are moving", feedback: "Momentum has direction. Equal and opposite momenta cancel: the total stays zero." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When objects collide, push apart or join together, they exert equal and opposite forces on each other for the same time. So they get equal and opposite impulses: what one gains, the other loses.",
        "The result: if no external resultant force acts, the **total momentum stays the same**. That's the **principle of conservation of momentum**.",
      ],
    },
    {
      type: "name-it",
      term: "Conservation of momentum",
      intro: "Extended",
      statement:
        "When no external resultant force acts on a system, the total momentum before a collision or explosion equals the total momentum after it.",
      formula: "m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2",
    },
    {
      type: "visual",
      visual: "collision-1d",
      caption: "A 1 kg ball at 4 m/s hits a ball at rest. Change the target's mass: the velocities change, but the total momentum stays 4 kg m/s.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conservation-of-momentum.stick",
        question: "A 2.0 kg trolley at 3.0 m/s hits a stationary 1.0 kg trolley. They stick together. How fast do they move off together?",
        options: [
          { text: "2.0 m/s", correct: true, feedback: "Yes. Before: 2.0 × 3.0 = 6.0 kg m/s. After: (2.0 + 1.0) × v = 6.0, so v = 2.0 m/s." },
          { text: "3.0 m/s", feedback: "The same momentum is now shared by more mass, so they move more slowly." },
          { text: "1.5 m/s", feedback: "Divide the total momentum (6.0) by the total mass (3.0 kg)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Method:** choose a positive direction. Write the total momentum before, then the total momentum after (velocities in the opposite direction are negative), set them equal and solve.",
        "**Explosions** start with zero momentum: a gun and bullet, a rocket and its exhaust gas, a cannon recoiling. After, the two parts have equal and opposite momenta.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "conservation-of-momentum.recoil",
        question: "A 4.0 kg gun fires a 0.010 kg bullet at 400 m/s. What is the gun's recoil velocity?",
        options: [
          { text: "1.0 m/s backwards", correct: true, feedback: "Yes. Total momentum stays zero: 0.010 × 400 = 4.0 kg m/s forwards, so the gun needs 4.0 kg m/s backwards: 4.0 ÷ 4.0 = 1.0 m/s." },
          { text: "Zero, because momentum is conserved", feedback: "The **total** stays zero. The bullet's forward momentum must be balanced by the gun moving backwards." },
          { text: "400 m/s backwards", feedback: "The momenta are equal, not the velocities. The heavy gun moves much more slowly." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 1200 kg car moving east at 15 m/s collides head-on with an 800 kg car moving west at 10 m/s. They lock together. Find their velocity just after the collision.",
      steps: [
        "Take east as positive. Before: 1200 × 15 + 800 × (−10) = 18 000 − 8000 = 10 000 kg m/s.",
        "After: (1200 + 800) × v = 2000 v.",
        "So 2000 v = 10 000, v = 5.0 m/s. Positive, so east.",
      ],
      answer: "5.0 m/s east, moving together.",
    },
    {
      type: "explain-it",
      id: "conservation-of-momentum.teach",
      prompt: "Teach it: state the principle of conservation of momentum and use it to explain why a rifle recoils when it fires a bullet.",
      modelAnswer:
        "The principle says that when no external resultant force acts, the total momentum of a system before an interaction equals the total momentum after it. Before firing, the rifle and bullet are at rest, so their total momentum is zero. When the bullet is fired forwards it gains momentum, so the rifle must gain an equal momentum in the opposite direction for the total to stay zero. The rifle has a much larger mass, so its recoil velocity is much smaller than the bullet's velocity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "conservation-of-momentum.exam-total",
          question: "Ball X (2.0 kg, 5.0 m/s to the right) collides with ball Y (3.0 kg, at rest). After the collision X is at rest. What is Y's velocity?",
          options: [
            { text: "3.3 m/s to the right", correct: true, feedback: "Yes. 10 kg m/s before; all of it is now Y's: 10 ÷ 3.0 = 3.3 m/s." },
            { text: "5.0 m/s to the right", feedback: "Y has more mass, so the same momentum gives it a smaller velocity." },
            { text: "2.0 m/s to the right", feedback: "That's 10 ÷ 5, using the total mass, but X is at rest after the collision." },
            { text: "3.3 m/s to the left", feedback: "Y must move to the right to keep the total momentum to the right." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "conservation-of-momentum.exam-state",
          question: "State the principle of conservation of momentum. [2]",
          modelAnswer:
            "The total momentum of a system remains constant (total momentum before = total momentum after an interaction),\nprovided no external resultant force acts on the system.",
        },
        {
          format: "structured",
          kind: "written",
          id: "conservation-of-momentum.exam-boat",
          question:
            "A 60 kg student jumps horizontally off the back of a stationary 120 kg boat at 3.0 m/s. (a) Calculate the boat's velocity just afterwards. (b) Explain why the boat moves. [4]",
          modelAnswer:
            "(a) Total momentum before = 0, so momentum after: 60 × 3.0 + 120 × v = 0.\nv = −180 ÷ 120 = −1.5 m/s, i.e. 1.5 m/s in the opposite direction to the student.\n(b) The student pushes on the boat and the boat pushes on the student (equal and opposite forces).\nFor the total momentum to stay zero, the boat must gain momentum equal and opposite to the student's.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principle of conservation of momentum", meaning: "When no external resultant force acts, the total momentum of a system before an interaction equals the total momentum after it." },
      ],
      formulas: [
        { tex: "m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2", note: "Two objects; velocities in the negative direction carry a minus sign.", units: "kg m/s" },
        { tex: "(m_1 + m_2)v = m_1u_1 + m_2u_2", note: "When the objects stick together.", units: "kg m/s" },
      ],
      points: [
        "Choose a positive direction first.",
        "Explosions and recoil: total momentum before = 0, so momenta after are equal and opposite.",
        "Sticking together: same momentum, more mass, lower speed.",
      ],
      mistakes: [
        "Don't ignore direction: opposite velocities are negative.",
        "Don't say momentum is conserved when an external force (like friction) acts strongly.",
        "Don't assume kinetic energy is conserved in a sticking collision: it isn't.",
      ],
      examTips: [
        "Write \"total momentum before = total momentum after\" as your first line.",
        "Give the direction of the final velocity in words.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conservation-of-momentum.p-explosion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two trolleys at rest are pushed apart by a spring between them. What is their total momentum afterwards?",
      "options": [
        {
          "text": "It depends on the trolleys' speeds",
          "feedback": "Whatever their speeds, the total stays zero."
        },
        {
          "text": "Equal to the energy stored in the spring",
          "feedback": "Momentum and energy are different quantities."
        },
        {
          "text": "Zero",
          "correct": true,
          "feedback": "Yes. It was zero before, and momentum is conserved: their momenta are equal and opposite."
        },
        {
          "text": "Twice the momentum of one trolley",
          "feedback": "Momentum has direction: equal and opposite momenta cancel."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-short-principle",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the principle of conservation of momentum.",
      "modelAnswer": "The total momentum of a system stays the same (total before = total after a collision or explosion),\nprovided no external resultant force acts on the system.",
      "form": "short",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-desc-gun",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe and explain why a gun recoils (moves backwards) when it fires a bullet.",
      "modelAnswer": "Before firing, the gun and bullet are at rest, so their total momentum is zero.\nThe bullet gains momentum forwards when fired.\nFor the total momentum to stay zero, the gun gains an equal momentum backwards, so it recoils.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-prac-trolleys",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how two trolleys and light gates could be used to show that momentum is conserved when a moving trolley collides with a stationary one and they stick together.",
      "modelAnswer": "Measure the mass of each trolley with a balance.\nUse a light gate to measure the speed of the first trolley before the collision, and a second light gate to measure the speed of the joined trolleys afterwards.\nCalculate the total momentum (mass × velocity) before and after; they should be equal.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-st-trolleys",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A 2.0 kg trolley moving at 3.0 m/s collides with a stationary 1.0 kg trolley. They stick together.",
      "parts": [
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-trolleys-1",
          "question": "Calculate the momentum of the first trolley before the collision.",
          "modelAnswer": "p = mv = 2.0 × 3.0.\nSo the momentum before the collision is 6.0 kg m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Momentum before",
                "value": 6.0,
                "unit": "kg m/s"
              }
            ],
            "method": [
              {
                "text": "Uses p = mv: 2.0 × 3.0",
                "eq": "momentum",
                "sub": "2*3"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-trolleys-2",
          "question": "State the total momentum of both trolleys after the collision, and why.",
          "modelAnswer": "The total momentum after is 6.0 kg m/s.\nMomentum is conserved, as no external resultant force acts.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-trolleys-3",
          "question": "Calculate the speed of the trolleys after the collision.",
          "modelAnswer": "Total mass = 3.0 kg, so v = 6.0 ÷ 3.0.\nSo the trolleys move off together at 2.0 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed after the collision",
                "value": 2.0,
                "unit": "m/s",
                "ecf": "p1 / 3"
              }
            ],
            "method": [
              {
                "text": "Same momentum shared by the total mass, 3.0 kg: 6.0 ÷ 3.0",
                "sub": "6/3"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-short-skaters",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Two skaters, one heavier than the other, stand still and push apart. Explain why the lighter skater moves away faster.",
      "modelAnswer": "Their total momentum stays zero, so they gain momenta equal in size and opposite in direction.\nSince momentum = mass × velocity, the skater with the smaller mass must have the larger velocity.",
      "form": "short",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-calc-recoil",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 3.5 kg rifle fires a 0.010 kg bullet at 700 m/s. Calculate the recoil velocity of the rifle.",
      "modelAnswer": "The total momentum is zero before and after firing.\nMomentum of the bullet = 0.010 × 700 = 7.0 kg m/s forwards.\nSo the rifle's recoil velocity is 7.0 ÷ 3.5 = 2.0 m/s backwards.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Recoil speed of the rifle",
            "value": 2.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Momentum of the bullet: 0.010 × 700 = 7.0 kg m/s",
            "eq": "momentum",
            "sub": "0.01*700"
          },
          {
            "text": "The rifle's momentum is equal and opposite: 7.0 ÷ 3.5",
            "sub": "7/3.5"
          }
        ]
      }
    },
    {
      "id": "conservation-of-momentum.p-desc-rocket",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Use the principle of conservation of momentum to explain how a rocket accelerates in space, where there is no air to push against.",
      "modelAnswer": "The rocket pushes hot exhaust gases backwards out of its engine at high speed.\nThe gases gain momentum backwards.\nThe total momentum of the rocket and gases stays the same, so the rocket gains an equal momentum forwards.\nAs it keeps ejecting gas, the rocket's forward velocity keeps increasing, with no air needed.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-prac-explosion",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to show that momentum is conserved when two trolleys, initially at rest, are pushed apart by a spring-loaded plunger.",
      "modelAnswer": "Measure the masses of both trolleys with a balance and place them together, at rest, on a level runway.\nRelease the plunger and measure the velocity of each trolley as it moves off, using a light gate on each side.\nCalculate each momentum (mass × velocity), taking one direction as positive.\nThe momenta should be equal in size and opposite in direction, so the total is zero, as it was before.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-st-cars",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A 1000 kg car moving at 12 m/s crashes into the back of a stationary 1500 kg car. The cars lock together.",
      "parts": [
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-cars-1",
          "question": "Calculate the total momentum before the collision.",
          "modelAnswer": "Momentum = 1000 × 12 + 1500 × 0 (the second car is at rest).\nSo the total momentum before the collision is 12 000 kg m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Total momentum before",
                "value": 12000.0,
                "unit": "kg m/s"
              }
            ],
            "method": [
              {
                "text": "Uses p = mv: 1000 × 12",
                "eq": "momentum",
                "sub": "1000*12"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-cars-2",
          "question": "Calculate the speed of the cars just after the collision.",
          "modelAnswer": "Total momentum after = 12 000 kg m/s, shared by 2500 kg.\nSo the cars move together at 12 000 ÷ 2500 = 4.8 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed after the collision",
                "value": 4.8,
                "unit": "m/s",
                "ecf": "p1 / 2500"
              }
            ],
            "method": [
              {
                "text": "Same momentum shared by the total mass, 2500 kg",
                "sub": "12000/2500",
                "value": 2500.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-cars-3",
          "question": "The collision lasts 0.20 s. Calculate the average force on the stationary car.",
          "modelAnswer": "Its change in momentum = 1500 × 4.8 = 7200 kg m/s.\nSo the average force on it is 7200 ÷ 0.20 = 36 000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average force on the stationary car",
                "value": 36000.0,
                "unit": "N",
                "ecf": "1500 * p2 / 0.2"
              }
            ],
            "method": [
              {
                "text": "Its change in momentum: 1500 × 4.8 = 7200 kg m/s",
                "value": 7200.0,
                "ecf": "1500 * p2"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-head-on",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Trolley X (2.0 kg) moves right at 3.0 m/s and trolley Y (1.0 kg) moves left at 3.0 m/s. They collide and stick together. What is their velocity afterwards?",
      "options": [
        {
          "text": "Zero",
          "feedback": "The momenta are not equal: X's is 6.0 and Y's is 3.0 kg m/s."
        },
        {
          "text": "1.0 m/s to the left",
          "feedback": "X has the larger momentum, so the pair moves right."
        },
        {
          "text": "3.0 m/s to the right",
          "feedback": "Y's momentum is to the left: subtract it."
        },
        {
          "text": "1.0 m/s to the right",
          "correct": true,
          "feedback": "Yes. Total momentum = 6.0 − 3.0 = 3.0 kg m/s right; 3.0 ÷ 3.0 kg = 1.0 m/s."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-def-conditions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "State the principle of conservation of momentum, and explain why it does not apply to a car braking on a road unless the Earth is included.",
      "modelAnswer": "The total momentum of a system is constant (total before = total after) if no external resultant force acts on it.\nWhen the car brakes, friction from the road is an external resultant force on the car, so the car's momentum changes.\nIf the Earth is included in the system, that friction becomes an internal force, and the Earth gains the momentum the car loses.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-short-ke",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two cars collide and stick together. Momentum is conserved, but the total kinetic energy after the collision is much less than before. Explain where the kinetic energy goes, and why this doesn't break any law.",
      "modelAnswer": "Momentum is conserved because no external resultant force acts on the two cars during the collision.\nKinetic energy is not conserved: much of it is transferred to bending the metal (doing work against forces), heating and sound.\nTotal energy is still conserved, because the kinetic energy has only been transferred to other stores.",
      "form": "short",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-calc-two-moving",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A 70 kg ice skater moving at 4.0 m/s collides head-on with a 50 kg skater moving towards him at 2.0 m/s. They hold on to each other. Calculate their velocity just afterwards.",
      "modelAnswer": "Taking the first skater's direction as positive, momentum before = 70 × 4.0 + 50 × (−2.0) = 280 − 100 = 180 kg m/s.\nAfter the collision the total mass is 120 kg and the momentum is still 180 kg m/s.\nSo v = 180 ÷ 120 = 1.5 m/s.\nThe velocity is positive, so they move together in the first skater's original direction.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Speed just afterwards",
            "value": 1.5,
            "unit": "m/s"
          },
          {
            "label": "Direction",
            "choices": [
              "The first skater's original direction",
              "The second skater's original direction"
            ],
            "correct": 0
          }
        ],
        "method": [
          {
            "text": "Momentum before: 70 × 4.0 − 50 × 2.0 = 180 kg m/s (opposite directions)",
            "value": 180.0
          },
          {
            "text": "Total mass 120 kg: v = 180 ÷ 120",
            "sub": "180/120"
          }
        ]
      }
    },
    {
      "id": "conservation-of-momentum.p-desc-newtons-cradle",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "In a Newton's cradle, one steel ball swings in and hits a row of identical balls; one ball swings out at the other end at almost the same speed. Explain this using the conservation of momentum, and explain why the swinging eventually stops.",
      "modelAnswer": "Before the collision, the moving ball has momentum mv; the others are at rest.\nAfter the collision, momentum is conserved, so the total must still be mv: one identical ball moving at the same speed v carries exactly this.\nThe middle balls pass the momentum along through tiny collisions without moving noticeably.\nEach collision and air resistance transfer a little energy to heating and sound, so the swings get smaller and stop.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-prac-plan",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to test whether momentum is conserved when a moving trolley collides with a stationary trolley of different mass and they stick together. Include how to process and judge the results.",
      "modelAnswer": "Measure the mass of each trolley with a balance; fix Velcro or a pin and cork so they stick together on collision.\nTilt the runway slightly so that a trolley rolls at constant speed (compensating for friction).\nUse a card and light gate to find the speed of the moving trolley before the collision, and a second light gate to find the speed of the joined trolleys afterwards.\nCalculate total momentum before (m₁u₁) and after ((m₁ + m₂)v), repeating with different masses.\nIf the two totals agree within experimental error each time, momentum is conserved.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-st-astronaut",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "An 80 kg astronaut (with her suit) floats at rest outside a space station. To get back to the station, she throws a 4.0 kg tool away from it at 6.0 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-astronaut-1",
          "question": "State the total momentum of the astronaut and tool before the throw.",
          "modelAnswer": "The total momentum before the throw is zero.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-astronaut-2",
          "question": "Calculate the astronaut's velocity after the throw.",
          "modelAnswer": "Total momentum after = 0, so 4.0 × 6.0 + 80 × v = 0.\nThe astronaut's momentum is −24 kg m/s.\nSo v = −24 ÷ 80 = −0.30 m/s: she moves at 0.30 m/s towards the station.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Her speed",
                "value": 0.3,
                "unit": "m/s"
              },
              {
                "label": "Direction",
                "choices": [
                  "Towards the station",
                  "Away from the station"
                ],
                "correct": 0
              }
            ],
            "method": [
              {
                "text": "Tool's momentum 4.0 × 6.0 = 24 kg m/s; hers is equal and opposite",
                "eq": "momentum",
                "sub": "4*6",
                "value": 24.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-astronaut-3",
          "question": "The station is 15 m away. Calculate how long she takes to reach it.",
          "modelAnswer": "Time = distance ÷ speed = 15 ÷ 0.30.\nSo she takes 50 s to reach the station.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Time to reach the station",
                "value": 50.0,
                "unit": "s",
                "ecf": "15 / p2"
              }
            ],
            "method": [
              {
                "text": "Uses time = distance ÷ speed: 15 ÷ 0.30",
                "eq": "speed",
                "sub": "15/0.3"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "conservation-of-momentum.p-st-astronaut-4",
          "question": "Explain why she keeps moving at a constant speed after the throw.",
          "modelAnswer": "In space there is no air resistance or friction, so no resultant force acts on her.\nWith no resultant force her momentum, and so her velocity, stays constant.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-m-stick",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 2.0 kg trolley at 6.0 m/s hits a stationary 3.0 kg trolley and they stick together. What is their speed afterwards?",
      "options": [
        {
          "text": "3.0 m/s",
          "feedback": "12 ÷ 5.0 = 2.4."
        },
        {
          "text": "4.0 m/s",
          "feedback": "Divide by the total mass, 5.0 kg."
        },
        {
          "text": "6.0 m/s",
          "feedback": "The same momentum is shared by more mass."
        },
        {
          "text": "2.4 m/s",
          "correct": true,
          "feedback": "Yes. 12 kg m/s ÷ 5.0 kg."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-m-recoil",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 5.0 kg gun fires a 0.020 kg bullet at 500 m/s. What is the gun's recoil speed?",
      "options": [
        {
          "text": "500 m/s",
          "feedback": "The heavy gun moves much more slowly."
        },
        {
          "text": "Zero",
          "feedback": "The total stays zero, so the gun must move back."
        },
        {
          "text": "2.0 m/s",
          "correct": true,
          "feedback": "Yes. 0.020 × 500 = 10 kg m/s, and 10 ÷ 5.0 = 2.0 m/s."
        },
        {
          "text": "0.20 m/s",
          "feedback": "Bullet momentum is 10 kg m/s; divide by 5.0."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-m-headon",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 3.0 kg trolley moving right at 4.0 m/s collides with a 1.0 kg trolley moving left at 6.0 m/s. They stick together. What is their velocity afterwards?",
      "options": [
        {
          "text": "1.5 m/s to the right",
          "correct": true,
          "feedback": "Yes. (12 − 6.0) ÷ 4.0 = 1.5 m/s."
        },
        {
          "text": "Zero",
          "feedback": "The momenta are 12 and 6 kg m/s, not equal."
        },
        {
          "text": "1.5 m/s to the left",
          "feedback": "The right-moving momentum is larger."
        },
        {
          "text": "4.5 m/s to the right",
          "feedback": "The left-moving trolley's momentum must be subtracted."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-m-explode",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A toy at rest springs apart into two pieces of equal mass. Which is correct?",
      "options": [
        {
          "text": "They move off at equal speeds in opposite directions",
          "correct": true,
          "feedback": "Yes. Equal and opposite momenta with equal masses means equal speeds."
        },
        {
          "text": "One piece stays at rest",
          "feedback": "Then the total momentum wouldn't be zero."
        },
        {
          "text": "They have equal momentum in the same direction",
          "feedback": "The momenta must cancel."
        },
        {
          "text": "They move off in the same direction",
          "feedback": "The total momentum must stay zero."
        }
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-x-after",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "After a collision, two trolleys of total mass 1.00 kg move off together at 0.30 m/s. Calculate their total momentum.",
      "answer": 0.3,
      "tolerance": 0.005,
      "explanation": "Momentum = mv = 1.00 × 0.30 = 0.30 kg m/s.",
      "form": "practical",
      "unit": "kg m/s",
      "units": [
        "N s",
        "kgms⁻¹"
      ],
      "sigFigs": [
        2,
        3
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-x-gate-after",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "After a collision, a 10.0 cm card on the joined trolleys blocks a light gate for 0.320 s. Calculate their speed.",
      "answer": 0.3125,
      "tolerance": 0.005,
      "explanation": "Speed = 0.100 m ÷ 0.320 s = 0.3125 m/s, which is 0.31 m/s to 2 significant figures or 0.313 to 3.",
      "form": "practical",
      "unit": "m/s",
      "units": [
        "m s⁻¹",
        "ms-1"
      ],
      "sigFigs": [
        2,
        3
      ],
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-x-tilt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a momentum experiment, why is the runway tilted slightly so a trolley rolls at a constant speed?",
      "options": [
        {
          "text": "To make the trolleys go faster",
          "feedback": "The aim is constant speed, not speed."
        },
        {
          "text": "To compensate for friction, so no resultant external force acts",
          "correct": true,
          "feedback": "Yes. Then momentum is conserved in the collision."
        },
        {
          "text": "To make the light gates work",
          "feedback": "The gates work on a level runway too."
        },
        {
          "text": "To increase the trolleys' masses",
          "feedback": "Tilting doesn't change mass."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "conservation-of-momentum.p-d-vv",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "The graph shows the velocities of trolleys A (1.0 kg) and B before and after they collide. Use conservation of momentum to find the mass of trolley B.",
      "answer": 1.0,
      "tolerance": 0.05,
      "explanation": "Before: 1.0 × 0.60 = 0.60 kg m/s. After: 1.0 × 0.20 + m × 0.40. So 0.40m = 0.40 and m = 1.0 kg.",
      "form": "diagram",
      "unit": "kg",
      "figure": {
        "alt": "Velocity–time graph of a collision. Trolley A (1.0 kg) moves at 0.60 m/s, then after the collision at 0.20 m/s. Trolley B starts at rest, then moves at 0.40 m/s after the collision. The collision happens at 2 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 4,
              "ticks": [
                0,
                1,
                2,
                3,
                4
              ]
            },
            "y": {
              "label": "velocity / (m/s)",
              "max": 0.7,
              "ticks": [
                0,
                0.2,
                0.4,
                0.6
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0.6
                  ],
                  [
                    2,
                    0.6
                  ],
                  [
                    2,
                    0.2
                  ],
                  [
                    4,
                    0.2
                  ]
                ]
              },
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    2,
                    0
                  ],
                  [
                    2,
                    0.4
                  ],
                  [
                    4,
                    0.4
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.5,
                  0.6
                ],
                "text": "A"
              },
              {
                "at": [
                  3,
                  0.4
                ],
                "text": "B"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "conservation-of-momentum.p-d-forces-rocket",
      "kind": "forces",
      "marks": 3,
      "level": "difficult",
      "question": "The rocket is in deep space, far from any planet, with its engine firing. Draw the force(s) acting on it.",
      "scene": {
        "type": "scene",
        "w": 260,
        "h": 200,
        "items": [
          {
            "poly": [
              [
                80,
                86
              ],
              [
                170,
                86
              ],
              [
                196,
                100
              ],
              [
                170,
                114
              ],
              [
                80,
                114
              ]
            ],
            "closed": true,
            "fill": "soft"
          },
          {
            "poly": [
              [
                80,
                86
              ],
              [
                66,
                76
              ],
              [
                66,
                124
              ],
              [
                80,
                114
              ]
            ],
            "closed": true,
            "fill": "hatch"
          },
          {
            "text": "·",
            "at": [
              30,
              40
            ]
          },
          {
            "text": "·",
            "at": [
              220,
              170
            ]
          },
          {
            "text": "·",
            "at": [
              200,
              30
            ]
          }
        ]
      },
      "alt": "A rocket in deep space, far from any planet, with its engine firing; it points to the right.",
      "origin": [
        130,
        100
      ],
      "names": [
        "thrust",
        "weight",
        "air resistance",
        "friction"
      ],
      "expected": [
        {
          "name": "thrust",
          "angle": 0
        }
      ],
      "explanation": "Far from any planet there is no weight to speak of, and there's no air in space, so no air resistance. The only force is the thrust from the exhaust gases.",
      "form": "diagram",
      "extended": true
    },
  ],
  // practice-bank:end
};
