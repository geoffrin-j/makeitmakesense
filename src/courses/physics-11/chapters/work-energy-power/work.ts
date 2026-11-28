import type { Topic } from "../../schema";
import { ar } from "../shared";

export const work: Topic = {
  id: "work",
  title: "Work",
  summary: "Holding a heavy bag for an hour tires you out. In physics, you did no work on it at all.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A coolie holds a heavy suitcase on his head, standing still on the platform for ten minutes."],
      question: {
        kind: "mcq",
        id: "work.coolie",
        question: "How much work does he do on the suitcase, in the physics sense?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. The suitcase doesn't move, so no work is done on it, however tiring it feels. Physics work needs a displacement." },
          { text: "A lot, because he's tired", feedback: "His muscles use energy internally, but the suitcase has no displacement. Work on it is zero." },
          { text: "It depends on the suitcase's weight", feedback: "With zero displacement, the work is zero whatever the weight." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In physics, work needs two things: a force, and a displacement along that force. Holding a suitcase still gives a force but no displacement, so no work is done on it, however tired you get.",
      ],
    },
    {
      type: "name-it",
      term: "Work done by a constant force",
      statement:
        "The work done by a force is the dot product of the force and the displacement. Work is a scalar; its SI unit is the joule (1 J = 1 N m). Other units: erg ($10^{-7}$ J), electron volt ($1.6 \\times 10^{-19}$ J), kilowatt hour ($3.6 \\times 10^{6}$ J).",
      formula: "W = \\vec F\\cdot\\vec d = Fd\\cos\\theta",
    },
    {
      type: "chat",
      messages: [
        "Work is zero if the displacement is zero, the force is zero, or the force is perpendicular to the displacement ($\\theta = 90°$). Work is **negative** when the force opposes the displacement ($90° < \\theta \\le 180°$). Friction slowing a sliding block does negative work.",
      ],
    },
    {
      type: "predict",
      messages: ["A cyclist skids to a stop in 10 m. The road's force on the cycle is 200 N, directly opposing the motion."],
      question: {
        kind: "mcq",
        id: "work.cyclist",
        question: "How much work does the road do on the cycle?",
        options: [
          { text: "−2000 J", correct: true, feedback: "Yes. $W = 200 \\times 10 \\times \\cos 180° = -2000$ J. This negative work is what stops the cycle." },
          { text: "+2000 J", feedback: "The force is opposite to the displacement, so $\\cos 180° = -1$." },
          { text: "0 J", feedback: "The cycle moves 10 m against the force, so work is done: negative work." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "work.on-road",
        question: "By the third law the cycle pushes the road with 200 N. How much work does the cycle do on the road?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. The road doesn't move, so there's no displacement. Equal and opposite forces need not do equal and opposite work." },
          { text: "+2000 J", feedback: "The force is there, but the road doesn't move. No displacement, no work." },
          { text: "−2000 J", feedback: "Work needs the point where the force acts to move. The road stays put." },
        ],
      },
    },
    {
      type: "worked",
      problem: "You pull a trolley 10 m along a level floor with a 50 N force along a handle at 60° above the floor. Friction of 20 N opposes the motion. Find the work done by you, by friction, and in total.",
      steps: [
        "Your work: $W = Fd\\cos\\theta = 50 \\times 10 \\times \\cos 60°$ $= 250$ J.",
        "Friction acts opposite to the motion, $\\theta = 180°$: $W = 20 \\times 10 \\times (-1) = -200$ J.",
        "Gravity and the normal force are perpendicular to the motion, so they do no work. Total: $250 - 200 = 50$ J.",
      ],
      answer: "250 J by you, −200 J by friction, 50 J in total.",
    },
    {
      type: "explain-it",
      id: "work.explain-zero",
      prompt: "Give three situations where a force acts but does no work, and say why in each.",
      modelAnswer:
        "(1) Holding a bag still: the force acts but there is no displacement. (2) A satellite in circular orbit, or a stone whirled in a circle: the centripetal force is perpendicular to the displacement at every instant, so $\\cos 90° = 0$. (3) The normal force on a block sliding along a level floor: it's perpendicular to the motion. In each case $W = Fd\\cos\\theta = 0$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "work.exam-kwh",
          question: "How many joules are there in 1 kWh?",
          modelAnswer: "$1 \\text{ kWh} = 1000 \\text{ W} \\times 3600 \\text{ s} = 3.6 \\times 10^6$ J.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "work.exam-ar-circular",
          question:
            "**Assertion (A):** The centripetal force does no work on a body in uniform circular motion.\n**Reason (R):** The centripetal force is always perpendicular to the displacement.",
          options: ar(0, ["Correct.", "R explains A: $\\cos 90° = 0$.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "work.exam-signs",
          question: "State whether the work done is positive or negative: (a) by a person lifting a bucket out of a well; (b) by gravity on the bucket; (c) by friction on a body sliding down an incline; (d) by air resistance on a swinging pendulum.",
          modelAnswer: "(a) Positive (force and displacement both up). (b) Negative (gravity down, displacement up). (c) Negative (friction opposes motion). (d) Negative (resistance opposes motion).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "work.exam-vector",
          question: "A force $\\vec F = (3\\hat i + 4\\hat j)$ N moves a body from the origin to the point $(2, -1)$ m. Work done?",
          options: [
            { text: "2 J", correct: true, feedback: "Yes. $\\vec d = 2\\hat i - \\hat j$; $W = 6 - 4 = 2$ J." },
            { text: "10 J", feedback: "Watch the sign of the y-displacement: $(4)(-1) = -4$." },
            { text: "5 J", feedback: "That's $|\\vec F|$. Take the dot product with $\\vec d$." },
            { text: "−2 J", feedback: "$3 \\times 2 + 4 \\times (-1) = +2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Work", meaning: "$W = \\vec F\\cdot\\vec d = Fd\\cos\\theta$; a scalar, unit joule (J)." },
      ],
      formulas: [
        { tex: "W = Fd\\cos\\theta", note: "Constant force, straight displacement.", units: "J = N m, $[ML^2T^{-2}]$" },
      ],
      points: [
        "Positive work when $\\theta < 90°$, zero at 90°, negative when $\\theta > 90°$.",
        "No displacement → no work (holding a heavy bag still).",
        "Friction on a sliding body does negative work; normal force on a level surface does zero work.",
        "Centripetal force does no work.",
      ],
      mistakes: [
        "Don't say work is done when there's no displacement (holding a bag).",
        "Don't forget work can be negative (friction, braking).",
        "Don't use $\\theta$ between force and the vertical; use the angle between force and displacement.",
      ],
      examTips: [
        "Identify which force's work is asked for.",
        "1 J = 1 N m; 1 kWh = 3.6 × 10⁶ J.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "work.p-zero-work",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "No work is done by a force on a moving body when the force is",
      "options": [
        {
          "text": "opposite to the displacement",
          "feedback": "Then the work is negative, not zero."
        },
        {
          "text": "perpendicular to the displacement",
          "correct": true,
          "feedback": "$W = Fs\\cos 90^\\circ = 0$."
        },
        {
          "text": "large",
          "feedback": "Size doesn't matter if the force is perpendicular to the motion."
        },
        {
          "text": "along the displacement",
          "feedback": "Then the work is positive and largest."
        }
      ]
    },
    {
      "id": "work.p-friction-sign",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The work done by kinetic friction on a block sliding over a fixed floor is",
      "options": [
        {
          "text": "positive",
          "feedback": "Kinetic friction opposes the sliding."
        },
        {
          "text": "negative",
          "correct": true,
          "feedback": "Friction acts opposite to the displacement."
        },
        {
          "text": "positive or negative, depending on the speed",
          "feedback": "On a sliding block it is always negative."
        },
        {
          "text": "zero",
          "feedback": "The block moves along the friction's line of action."
        }
      ]
    },
    {
      "id": "work.p-define-work",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define work done by a constant force. When is it zero? Write its SI unit.",
      "modelAnswer": "Work is the product of the force and the displacement in the direction of the force: $W = Fs\\cos\\theta$, measured in joules.\nIt is zero when there is no displacement or when the force is perpendicular to the displacement."
    },
    {
      "id": "work.p-pull-crate",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A crate is pulled 10 m along a floor by a 50 N force at 60° to the horizontal. Find the work done by the force.",
      "modelAnswer": "Only the component of the force along the displacement does work: $W = Fs\\cos\\theta$.\nSo the work done is $W = 50 \\times 10 \\times \\cos 60^\\circ = 250$ J."
    },
    {
      "id": "work.p-closed-path",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Show that the work done by gravity on a body taken around any closed path is zero. What does this tell us about gravity?",
      "modelAnswer": "Going up through a height $h$, gravity does work $-mgh$; coming back down to the start, it does $+mgh$, and horizontal parts of the path need no work against gravity.\nSo the total work around a closed path is zero, which shows that gravity is a conservative force."
    },
    {
      "id": "work.p-work-signs",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define the work done by a constant force at angle $\\theta$ to the displacement. (b) When is the work positive, negative and zero? Give one example of each.",
      "modelAnswer": "(a) The work done is the force times the displacement times the cosine of the angle between them: $W = Fs\\cos\\theta$.\nIt is a scalar, measured in joules.\n(b) The work is positive when $\\theta < 90^\\circ$, e.g. gravity acting on a falling ball.\nIt is negative when $\\theta > 90^\\circ$, e.g. friction acting on a sliding block, or brakes slowing a car.\nIt is zero when $\\theta = 90^\\circ$ or there is no displacement, e.g. a coolie carrying a load across a level platform does no work against gravity."
    },
    {
      "id": "work.p-ar-coolie",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A porter carrying a load on his head across a level platform does no work against gravity.\n**Reason (R):** The force he applies (upwards) is perpendicular to his displacement (horizontal).",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. $W = Fs\\cos 90^\\circ = 0$."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason."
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
      "id": "work.p-ar-friction-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The work done by friction on a body can be positive.\n**Reason (R):** Static friction makes a box on the floor of an accelerating truck move forward with it.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. There friction acts along the box's displacement."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the example that explains A."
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
      "id": "work.p-case-trolley",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A trolley is pulled 5 m along a level floor by a 20 N force.",
      "parts": [
        {
          "kind": "mcq",
          "id": "work.p-case-trolley-1",
          "question": "The work done if the force is along the motion is",
          "options": [
            {
              "text": "4 J",
              "feedback": "Multiply, don't divide."
            },
            {
              "text": "100 J",
              "correct": true,
              "feedback": "20 × 5."
            },
            {
              "text": "25 J",
              "feedback": "20 × 5 = 100."
            },
            {
              "text": "0",
              "feedback": "The force is along the displacement."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work.p-case-trolley-2",
          "question": "The work done if the force is at 60° to the motion is",
          "options": [
            {
              "text": "0",
              "feedback": "Only a perpendicular force does no work."
            },
            {
              "text": "50 J",
              "correct": true,
              "feedback": "$100\\cos 60^\\circ$."
            },
            {
              "text": "100 J",
              "feedback": "Only the component along the motion does work."
            },
            {
              "text": "86.6 J",
              "feedback": "Use $\\cos 60^\\circ = 0.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work.p-case-trolley-3",
          "question": "The work done by the floor's normal force is",
          "options": [
            {
              "text": "equal to $mg \\times 5$",
              "feedback": "The normal force is perpendicular to the motion."
            },
            {
              "text": "negative",
              "feedback": "Perpendicular forces do no work."
            },
            {
              "text": "100 J",
              "feedback": "The normal force is vertical."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "It is perpendicular to the motion."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "work.p-case-trolley-4",
          "question": "A 4 N friction force acts over the 5 m. Its work is",
          "options": [
            {
              "text": "0",
              "feedback": "Friction does negative work."
            },
            {
              "text": "−4 J",
              "feedback": "Multiply by 5 m."
            },
            {
              "text": "+20 J",
              "feedback": "Friction opposes the motion."
            },
            {
              "text": "−20 J",
              "correct": true,
              "feedback": "Opposite to the motion."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
