import type { Topic } from "../../schema";
import { ar } from "../shared";

export const relativeVelocity: Topic = {
  id: "relative-velocity",
  title: "Relative velocity",
  summary: "Sitting in a train next to another train, you can't tell which one is moving. Velocity depends on who's watching.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Your train and the one on the next track both leave the station side by side, both at 60 km/h, same direction.",
      ],
      question: {
        kind: "mcq",
        id: "relative-velocity.trains",
        question: "Looking out of the window, how does the other train seem to move?",
        options: [
          { text: "It seems to be at rest", correct: true, feedback: "Yes. The gap between you never changes, so relative to you it isn't moving." },
          { text: "At 60 km/h", feedback: "That's its speed relative to the ground. Relative to you, also at 60 km/h, the gap never changes." },
          { text: "At 120 km/h", feedback: "That would be if you were going in opposite directions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each train sees the other standing still because their velocities are equal. What you see from a moving train depends only on the **difference** between the two velocities.",
      ],
    },
    {
      type: "name-it",
      term: "Relative velocity",
      statement:
        "The velocity of object A **relative to** object B is the velocity A seems to have when seen from B. Along a straight line:",
      formula: "v_{AB} = v_A - v_B, \\qquad v_{BA} = v_B - v_A = -v_{AB}",
    },
    {
      type: "predict",
      messages: ["Now the other train goes the opposite way: you at +60 km/h, it at −40 km/h."],
      question: {
        kind: "mcq",
        id: "relative-velocity.opposite",
        question: "How fast does it seem to rush past you?",
        options: [
          { text: "100 km/h", correct: true, feedback: "Yes. $v_{BA} = -40 - 60 = -100$ km/h. It flashes past at 100 km/h, in the backward direction." },
          { text: "20 km/h", feedback: "That's for the same direction. With opposite signs, subtracting gives a bigger number." },
          { text: "−20 km/h", feedback: "Use $v_B - v_A = (-40) - (+60) = -100$ km/h." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "On an x–t graph, two objects with equal velocities give parallel straight lines: the gap between them stays fixed. Different velocities give lines that meet or move apart.",
        "Overtaking is a relative-velocity problem. Only the speed difference closes the gap.",
      ],
    },
    {
      type: "trap",
      messages: [
        "A police van at 30 km/h fires a bullet (muzzle speed 150 m/s) at a thief's car ahead, speeding away at 192 km/h, same direction.",
      ],
      question: {
        kind: "mcq",
        id: "relative-velocity.bullet",
        question: "At what speed does the bullet hit the car?",
        options: [
          {
            text: "105 m/s",
            correct: true,
            feedback: "Yes. Bullet over ground: 150 + 8.3 = 158.3 m/s. Car: 53.3 m/s. Relative speed: 158.3 − 53.3 = 105 m/s.",
          },
          { text: "150 m/s", feedback: "That's relative to the van. The car is running away, so the bullet hits it more gently." },
          { text: "96.7 m/s", feedback: "You've ignored the van's own speed. The bullet leaves at 150 m/s relative to the van, which is already doing 8.3 m/s." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two trains on parallel tracks are 1 km apart and moving towards each other at 54 km/h and 36 km/h. How soon do they meet?",
      steps: [
        "Take the first train's direction as positive: $v_A = +54$ km/h, $v_B = -36$ km/h.",
        "Velocity of A relative to B: $v_A - v_B = 54 - (-36) = 90$ km/h $= 25$ m s⁻¹.",
        "Seen from B, A covers the 1000 m gap at 25 m s⁻¹: $t = 1000/25$.",
      ],
      answer: "40 s.",
    },
    {
      type: "explain-it",
      id: "relative-velocity.explain-overtake",
      prompt: "A car at 72 km/h overtakes a truck at 54 km/h on a straight road. Explain how to find the time it takes to gain 50 m on the truck.",
      modelAnswer:
        "Only the relative velocity closes the gap. Relative velocity of the car with respect to the truck = 72 − 54 = 18 km/h = 5 m/s. The car must gain 50 m relative to the truck, so time = 50 m ÷ 5 m/s = 10 s.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "relative-velocity.exam-same",
          question: "Two objects move in the same direction with the same velocity. What is their relative velocity?",
          modelAnswer: "Zero: each appears at rest to the other.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "relative-velocity.exam-ar-parallel",
          question:
            "**Assertion (A):** The x–t graphs of two objects moving with equal velocities are parallel straight lines.\n**Reason (R):** Their relative velocity is zero, so the distance between them stays constant.",
          options: ar(0, [
            "Correct.",
            "R explains A: constant separation means parallel lines.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "relative-velocity.exam-north-south",
          question: "Train A moves north at 72 km/h and train B moves south at 54 km/h. Find the velocity of B relative to A, and of A relative to B.",
          modelAnswer:
            "Take north as positive: $v_A = +20$ m/s, $v_B = -15$ m/s.\n$v_{BA} = v_B - v_A = -35$ m/s: 35 m/s (126 km/h) towards the south.\n$v_{AB} = +35$ m/s: 35 m/s towards the north.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "relative-velocity.exam-pass",
          question: "Two trains, each 100 m long, run on parallel tracks in the same direction at 72 km/h and 54 km/h. How long does the faster one take to pass the slower one completely?",
          options: [
            { text: "40 s", correct: true, feedback: "Yes. Relative speed 5 m/s; it must gain both lengths, 200 m. 200 ÷ 5 = 40 s." },
            { text: "20 s", feedback: "Passing completely means gaining 200 m (both train lengths), not 100 m." },
            { text: "5.7 s", feedback: "That uses the sum of speeds (35 m/s), which is for opposite directions." },
            { text: "11.1 s", feedback: "Use the relative speed (20 − 15 = 5 m/s), not one train's speed." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Relative velocity", meaning: "Velocity of A as seen from B: $v_{AB} = v_A - v_B$." },
      ],
      formulas: [
        { tex: "v_{AB} = v_A - v_B,\\quad v_{BA} = -v_{AB}", note: "In one dimension, with signs.", units: "m s⁻¹" },
      ],
      points: [
        "Same direction: relative speed = difference of speeds.",
        "Opposite directions: relative speed = sum of speeds.",
        "If $v_{AB} = 0$, A and B move together; their x–t graphs are parallel.",
        "Time to meet or overtake = separation ÷ relative speed.",
      ],
      mistakes: [
        "Don't add speeds for objects moving in the same direction.",
        "Don't forget the lengths of both trains when they cross.",
        "Don't mix up $v_{AB}$ and $v_{BA}$: they're opposite.",
      ],
      examTips: [
        "Fix one positive direction before subtracting.",
        "For trains crossing, the distance is the sum of their lengths.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "relative-velocity.p-trains-cross",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two trains, each 100 m long, move in opposite directions on parallel tracks at 20 m s⁻¹ and 30 m s⁻¹. How long do they take to cross each other completely?",
      "options": [
        {
          "text": "2 s",
          "feedback": "The trains must clear both lengths, 200 m in total, not 100 m."
        },
        {
          "text": "10 s",
          "feedback": "Use relative speed 50 m s⁻¹ and total length 200 m."
        },
        {
          "text": "20 s",
          "feedback": "In opposite directions the speeds add (50 m s⁻¹), they don't subtract."
        },
        {
          "text": "4 s",
          "correct": true,
          "feedback": "Relative speed is 50 m s⁻¹ and the distance to clear is 200 m."
        }
      ]
    },
    {
      "id": "relative-velocity.p-same-road",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Car B travels at 72 km h⁻¹ behind car A, which travels at 54 km h⁻¹ on the same straight road. Find B's velocity relative to A, and the time B takes to close a 100 m gap.",
      "modelAnswer": "Relative velocity $v_{BA} = 72 - 54 = 18$ km h⁻¹ $= 5$ m s⁻¹, in the direction of motion.\nTime to close the gap $= 100/5 = 20$ s."
    },
    {
      "id": "relative-velocity.p-police-chase",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A car moving at a constant 20 m s⁻¹ passes a police jeep at rest. At that instant the jeep starts with a uniform acceleration of 2 m s⁻². When and where does the jeep catch the car, and how fast is the jeep moving then?",
      "modelAnswer": "Car's position $x_c = 20t$; jeep's position $x_j = \\tfrac12 \\times 2 \\times t^2 = t^2$.\nThey meet when $t^2 = 20t$, i.e. $t = 20$ s, at a distance of $20 \\times 20 = 400$ m.\nThe jeep's speed then is $at = 2 \\times 20 = 40$ m s⁻¹."
    },
    {
      "id": "relative-velocity.p-overtake",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Car A moves at 36 km h⁻¹. Car B is 200 m behind it on the same road, moving at 54 km h⁻¹ in the same direction. (a) Find B's velocity relative to A. (b) How long does B take to catch A? (c) How far does B travel in that time? (d) If A were instead moving towards B at 36 km h⁻¹, how long would they take to meet?",
      "modelAnswer": "Speeds in SI units: A moves at 10 m s⁻¹ and B moves at 15 m s⁻¹.\n(a) Relative velocity of B with respect to A $= 15 - 10 = 5$ m s⁻¹ forwards.\n(b) Time to close 200 m $= 200/5 = 40$ s.\n(c) Distance travelled by B $= 15 \\times 40 = 600$ m.\n(d) Moving towards each other, the relative speed is $15 + 10 = 25$ m s⁻¹, so they meet after $200/25 = 8$ s."
    },
    {
      "id": "relative-velocity.p-head-on",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Two trains on the same straight track move towards each other at 72 km h⁻¹ each. When they are 1 km apart, both drivers brake with the same uniform deceleration. (a) Find the minimum deceleration that avoids a collision. (b) How far does each train go before stopping? (c) How long does braking take?",
      "modelAnswer": "Each train moves at $72$ km h⁻¹ $= 20$ m s⁻¹.\nWith deceleration $a$, each train stops in a distance $u^2/2a = 400/2a = 200/a$ metres.\nTo avoid a collision, $2 \\times 200/a \\le 1000$, so $a \\ge 0.4$ m s⁻²; the minimum deceleration is 0.4 m s⁻².\n(b) At this deceleration each train covers $200/0.4 = 500$ m, so they stop just touching.\n(c) Braking time $= u/a = 20/0.4 = 50$ s."
    },
    {
      "id": "relative-velocity.p-ar-same-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Two trains moving side by side in the same direction at equal speeds appear to be at rest relative to each other.\n**Reason (R):** The velocity of A relative to B is $v_A + v_B$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. It is $v_A - v_B$."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. It is $v_A - v_B$."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "relative-velocity.p-case-overtake",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Car A moves at 54 km h⁻¹ along a straight highway. Car B is 100 m behind it in the same lane, moving at 90 km h⁻¹ in the same direction.",
      "parts": [
        {
          "kind": "mcq",
          "id": "relative-velocity.p-case-overtake-1",
          "question": "The velocity of B relative to A is",
          "options": [
            {
              "text": "36 km h⁻¹ backwards",
              "feedback": "B gains on A, so it is forwards."
            },
            {
              "text": "40 m s⁻¹ forwards",
              "feedback": "In the same direction the speeds subtract."
            },
            {
              "text": "25 m s⁻¹ forwards",
              "feedback": "That is B's speed relative to the road."
            },
            {
              "text": "10 m s⁻¹ forwards",
              "correct": true,
              "feedback": "25 − 15 m s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-velocity.p-case-overtake-2",
          "question": "How long does B take to catch up with A?",
          "options": [
            {
              "text": "6.7 s",
              "feedback": "Use 100 ÷ 10."
            },
            {
              "text": "4 s",
              "feedback": "Use the relative speed, 10 m s⁻¹."
            },
            {
              "text": "2.5 s",
              "feedback": "That uses the closing speed for opposite directions."
            },
            {
              "text": "10 s",
              "correct": true,
              "feedback": "100 m ÷ 10 m s⁻¹."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-velocity.p-case-overtake-3",
          "question": "If the cars moved towards each other instead, their relative speed would be",
          "options": [
            {
              "text": "25 m s⁻¹",
              "feedback": "Add both speeds."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Moving towards each other, the speeds add."
            },
            {
              "text": "15 m s⁻¹",
              "feedback": "Add both speeds."
            },
            {
              "text": "40 m s⁻¹",
              "correct": true,
              "feedback": "15 + 25."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-velocity.p-case-overtake-4",
          "question": "The velocity of A relative to B (same direction) is",
          "options": [
            {
              "text": "10 m s⁻¹ forwards",
              "feedback": "Seen from B, A is falling behind."
            },
            {
              "text": "40 m s⁻¹ backwards",
              "feedback": "Subtract the speeds."
            },
            {
              "text": "zero",
              "feedback": "Their speeds differ."
            },
            {
              "text": "10 m s⁻¹ backwards",
              "correct": true,
              "feedback": "$v_A - v_B = -10$ m s⁻¹."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
