import type { Topic } from "../../schema";
import { ar } from "../shared";

export const workEnergyTheorem: Topic = {
  id: "work-energy-theorem",
  title: "Kinetic energy and the work–energy theorem",
  summary: "A bullet punches through plywood and comes out with a tenth of its energy. How fast is it going?",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two cars, same mass. One is at 40 km/h, the other at 80 km/h. Both brake with the same force."],
      question: {
        kind: "mcq",
        id: "work-energy-theorem.braking",
        question: "How much more work do the brakes do to stop the faster car?",
        options: [
          { text: "4 times as much", correct: true, feedback: "Yes. The energy of motion goes as $v^2$: twice the speed, four times the energy to remove." },
          { text: "2 times as much", feedback: "Kinetic energy grows with the square of speed, not in proportion to it." },
          { text: "The same", feedback: "The faster car carries much more energy of motion, and all of it must be removed by the brakes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Start from $v^2 - u^2 = 2as$. Multiply by $m/2$: $\\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = mas = Fs$.",
        "The right side is the work done by the net force. The left side is the change in $\\frac{1}{2}mv^2$, which we call **kinetic energy**.",
      ],
    },
    {
      type: "name-it",
      term: "Work–energy theorem",
      statement:
        "The change in kinetic energy of a particle equals the work done on it by the net force. Kinetic energy $K = \\frac{1}{2}mv^2$ is a scalar, in joules. The theorem holds for variable forces too.",
      formula: "K_f - K_i = W_{net}",
    },
    {
      type: "derivation",
      title: "The work–energy theorem",
      steps: [
        "For a constant net force $F$ the acceleration is constant, so $v^2 - u^2 = 2as$.",
        "Multiply both sides by $\\tfrac12 m$: $\\tfrac12 mv^2 - \\tfrac12 mu^2 = mas$.",
        "$ma = F$, so the right side is $Fs$: the work done by the net force.",
      ],
      result: "K_f - K_i = W",
    },
    {
      type: "predict",
      messages: ["A 50 g bullet at 200 m/s goes through plywood and comes out with 10% of its kinetic energy."],
      question: {
        kind: "mcq",
        id: "work-energy-theorem.bullet",
        question: "What is its exit speed?",
        options: [
          { text: "About 63 m/s", correct: true, feedback: "Yes. $K$ drops from 1000 J to 100 J: $v = \\sqrt{2 \\times 100/0.05} \\approx 63.2$ m/s. Speed falls by $\\sqrt{10}$, not by 10." },
          { text: "20 m/s", feedback: "That's 10% of the speed. Energy goes as $v^2$, so speed falls by $\\sqrt{10}$." },
          { text: "180 m/s", feedback: "It lost 90% of its energy, so it's much slower than that." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A raindrop falls at constant terminal speed. Gravity does positive work on it; air resistance does negative work."],
      question: {
        kind: "mcq",
        id: "work-energy-theorem.raindrop",
        question: "What is the total work done on the drop?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. Its speed is constant, so $\\Delta K = 0$. The two works are equal and opposite." },
          { text: "Positive, since it falls", feedback: "Gravity does positive work, but air resistance does equal negative work. Speed doesn't change, so the net work is zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 1000 kg car moving at 20 m s⁻¹ brakes and stops in 50 m. Find the average braking force.",
      steps: [
        "Initial KE: $\\tfrac12 \\times 1000 \\times 20^2 = 200\\,000$ J. Final KE: 0.",
        "Work–energy theorem: the brakes' work equals the change in KE, $-200\\,000$ J.",
        "$W = -F \\times 50$, so $F = 200\\,000/50$.",
      ],
      answer: "4000 N, opposite to the motion.",
    },
    {
      type: "explain-it",
      id: "work-energy-theorem.explain-derive",
      prompt: "Derive the work–energy theorem for a constant force in one dimension.",
      modelAnswer:
        "For constant acceleration, $v^2 - u^2 = 2as$. Multiply both sides by $m/2$: $\\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = mas$. By the second law $ma = F$, so the right side is $Fs$, the work done by the net force. Hence $K_f - K_i = W$: the change in kinetic energy equals the work done by the net force.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "work-energy-theorem.exam-state",
          question: "State the work–energy theorem.",
          modelAnswer: "The work done by the net force on a body equals the change in its kinetic energy: $W = K_f - K_i$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "work-energy-theorem.exam-ar-negative",
          question:
            "**Assertion (A):** Kinetic energy can never be negative.\n**Reason (R):** $K = \\frac{1}{2}mv^2$, and both $m$ and $v^2$ are never negative.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "work-energy-theorem.exam-momentum",
          question: "Show that $K = p^2/2m$. If two bodies have equal momenta, which has more kinetic energy?",
          modelAnswer: "$K = \\frac{1}{2}mv^2 = (mv)^2/2m = p^2/2m$. For equal $p$, $K \\propto 1/m$: the lighter body has more kinetic energy.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "work-energy-theorem.exam-double-p",
          question: "If a body's momentum increases by 100%, by what percentage does its kinetic energy increase?",
          options: [
            { text: "300%", correct: true, feedback: "Yes. $K \\propto p^2$: doubling $p$ makes $K$ four times, an increase of 300%." },
            { text: "100%", feedback: "$K = p^2/2m$, so $K$ goes up by a factor of 4." },
            { text: "400%", feedback: "It becomes 4 times as large; the increase is 300%." },
            { text: "200%", feedback: "Square the factor: $2^2 = 4$, so the increase is 300%." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kinetic energy", meaning: "$K = \\frac{1}{2}mv^2 = p^2/2m$." },
      ],
      formulas: [
        { tex: "W_{net} = \\Delta K = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mu^2", note: "Work–energy theorem.", units: "J" },
      ],
      points: [
        "Uses net work done by all forces.",
        "Stopping distance ∝ $v^2$ for the same braking force.",
        "Same momentum: lighter body has more KE ($K = p^2/2m$).",
      ],
      mistakes: [
        "Don't use only one force's work; the theorem needs net work.",
        "Don't forget KE ∝ $v^2$: double speed, four times KE.",
      ],
      examTips: [
        "Derive it from $v^2 - u^2 = 2as$ for constant force.",
        "Good for problems without time; use it instead of kinematics.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "work-energy-theorem.p-double-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If the speed of a body is doubled, its kinetic energy becomes",
      "options": [
        {
          "text": "4 times",
          "correct": true,
          "feedback": "$K \\propto v^2$, so $2^2 = 4$."
        },
        {
          "text": "2 times",
          "feedback": "Kinetic energy depends on the square of the speed."
        },
        {
          "text": "unchanged",
          "feedback": "Kinetic energy depends on speed."
        },
        {
          "text": "8 times",
          "feedback": "That would be $v^3$; kinetic energy goes as $v^2$."
        }
      ]
    },
    {
      "id": "work-energy-theorem.p-p-and-k",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The kinetic energy $K$ of a body of mass $m$ and momentum $p$ is",
      "options": [
        {
          "text": "$K = \\dfrac{2p^2}{m}$",
          "feedback": "Substitute $v = p/m$ into $\\tfrac12 mv^2$."
        },
        {
          "text": "$K = \\dfrac{p}{2m}$",
          "feedback": "Momentum must be squared."
        },
        {
          "text": "$K = \\dfrac{p^2}{2m}$",
          "correct": true,
          "feedback": "From $K = \\tfrac12 mv^2$ and $p = mv$."
        },
        {
          "text": "$K = \\dfrac{p^2}{m}$",
          "feedback": "Don't forget the factor $\\tfrac12$."
        }
      ]
    },
    {
      "id": "work-energy-theorem.p-bullet-plank",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 20 g bullet enters a 10 cm thick plank at 500 m s⁻¹ and comes out at 300 m s⁻¹. Find the work done by the plank and its average resistive force.",
      "modelAnswer": "By the work–energy theorem, the work done by the plank is the change in kinetic energy: $\\tfrac12 \\times 0.02 \\times (300^2 - 500^2) = -1600$ J.\nThis work is done over 0.1 m, so the average resistive force is $1600/0.1 = 16\\,000$ N."
    },
    {
      "id": "work-energy-theorem.p-state-prove",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the work–energy theorem and prove it for a constant force.",
      "modelAnswer": "The work done by the net force on a body equals the change in its kinetic energy.\nFor a constant force, $v^2 - u^2 = 2as$; multiplying by $\\tfrac12 m$ gives $\\tfrac12 mv^2 - \\tfrac12 mu^2 = mas$.\nSince $ma = F$, the right side is $Fs$, the work done, so $W = K_f - K_i$."
    },
    {
      "id": "work-energy-theorem.p-car-brake",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 1000 kg car moving at 20 m s⁻¹ brakes to rest in 50 m. Find its initial kinetic energy and the braking force. How far would it skid from 40 m s⁻¹ with the same force?",
      "modelAnswer": "The initial kinetic energy is $\\tfrac12 \\times 1000 \\times 20^2 = 200\\,000$ J.\nThe braking force does work equal to this energy over 50 m, so the force is $200\\,000/50 = 4000$ N.\nAt double the speed the kinetic energy is four times, so with the same force the car skids $4 \\times 50 = 200$ m."
    },
    {
      "id": "work-energy-theorem.p-wet-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the work–energy theorem. (b) Prove it for a constant force. (c) A 10 N force acts on a 2 kg body at rest over 5 m. Find the work done and the final speed.",
      "modelAnswer": "(a) The work done by the net force on a body equals the change in its kinetic energy.\n(b) For constant acceleration, $v^2 - u^2 = 2as$.\nMultiplying both sides by $\\tfrac12 m$ gives $\\tfrac12 mv^2 - \\tfrac12 mu^2 = mas = Fs$, which is the work done.\n(c) The work done by the force is $W = Fs = 10 \\times 5 = 50$ J.\nThis equals the final kinetic energy, so $\\tfrac12 \\times 2 \\times v^2 = 50$ and the final speed is $v \\approx 7.07$ m s⁻¹."
    },
    {
      "id": "work-energy-theorem.p-ar-v2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** If the speed of a body is doubled, its kinetic energy becomes four times as large.\n**Reason (R):** Kinetic energy is a scalar quantity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The factor of four comes from $K \\propto v^2$."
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
      "id": "work-energy-theorem.p-case-car",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 1000 kg car speeds up from 10 m s⁻¹ to 20 m s⁻¹ on a level road.",
      "parts": [
        {
          "kind": "mcq",
          "id": "work-energy-theorem.p-case-car-1",
          "question": "The increase in its kinetic energy is",
          "options": [
            {
              "text": "300 kJ",
              "feedback": "Don't forget the $\\tfrac12$."
            },
            {
              "text": "200 kJ",
              "feedback": "That's the final kinetic energy."
            },
            {
              "text": "50 kJ",
              "feedback": "Square the speeds before subtracting."
            },
            {
              "text": "150 kJ",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 1000 \\times (400 - 100)$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work-energy-theorem.p-case-car-2",
          "question": "The net work done on the car is",
          "options": [
            {
              "text": "200 kJ",
              "feedback": "It equals the change, not the final value."
            },
            {
              "text": "150 kJ",
              "correct": true,
              "feedback": "Work–energy theorem."
            },
            {
              "text": "50 kJ",
              "feedback": "It equals the change in kinetic energy."
            },
            {
              "text": "0",
              "feedback": "Its speed changed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work-energy-theorem.p-case-car-3",
          "question": "If this happens over 100 m, the average net force is",
          "options": [
            {
              "text": "15 000 N",
              "feedback": "150 000 ÷ 100 = 1500."
            },
            {
              "text": "1000 N",
              "feedback": "Use $W = Fs$."
            },
            {
              "text": "150 N",
              "feedback": "Divide by 100 m."
            },
            {
              "text": "1500 N",
              "correct": true,
              "feedback": "150 000 ÷ 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work-energy-theorem.p-case-car-4",
          "question": "If it takes 10 s, the average power is",
          "options": [
            {
              "text": "150 kW",
              "feedback": "Divide by 10."
            },
            {
              "text": "1.5 kW",
              "feedback": "150 000 ÷ 10 = 15 000 W."
            },
            {
              "text": "15 kW",
              "correct": true,
              "feedback": "150 kJ ÷ 10 s."
            },
            {
              "text": "1500 W",
              "feedback": "That's the force in N."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
