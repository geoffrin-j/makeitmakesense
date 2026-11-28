import type { Topic } from "../../schema";
import { ar } from "../shared";

export const newtonsCooling: Topic = {
  id: "newtons-cooling",
  title: "Newton's law of cooling",
  summary: "Hot chai cools fast at first, then slower and slower. The gap from room temperature sets the pace.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A cup of chai at 90 °C sits in a 30 °C room. You check it every few minutes."],
      question: {
        kind: "mcq",
        id: "newtons-cooling.chai",
        question: "How does it cool?",
        options: [
          {
            text: "Quickly at first, then more and more slowly",
            correct: true,
            feedback: "Yes. The rate of cooling depends on how much hotter it is than the room, and that gap keeps shrinking.",
          },
          { text: "At a steady rate, so many degrees per minute", feedback: "Watch closely and the drop per minute shrinks as it approaches room temperature." },
          { text: "Slowly at first, then faster", feedback: "It's the other way: biggest temperature gap, fastest cooling." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The bigger the gap between the chai and the room, the faster heat leaks out. As the gap shrinks, so does the rate of cooling.",
      ],
    },
    {
      type: "name-it",
      term: "Newton's law of cooling",
      statement:
        "For small temperature differences, the rate at which a body loses heat is proportional to the difference between its temperature $T$ and that of its surroundings $T_s$. $k$ depends on the body's surface area and nature. The temperature excess then decays exponentially, and a graph of $\\ln(T - T_s)$ against time is a straight line with negative slope.",
      formula: "-\\frac{dQ}{dt} = k\\,(T - T_s), \\qquad \\frac{dT}{dt} = -K\\,(T - T_s)",
    },
    {
      type: "visual",
      visual: "cooling-curve",
      caption: "Chai at 90 °C cooling over an hour. Change the room temperature and compare the cooling rate at the start and at 30 minutes.",
    },
    {
      type: "predict",
      messages: ["The chai is at 90 °C now and will be at 60 °C later. The room is at 30 °C."],
      question: {
        kind: "mcq",
        id: "newtons-cooling.rate",
        question: "How does its rate of cooling at 60 °C compare with that at 90 °C?",
        options: [
          { text: "Half", correct: true, feedback: "Yes. Excess over the room: 60 K then 30 K, so the rate halves." },
          { text: "Two-thirds", feedback: "Compare excesses over the room (60 and 30), not the temperatures themselves (90 and 60)." },
          { text: "The same", feedback: "The rate depends on the temperature difference, which has halved." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A handy method for exam problems: over a short interval, use the **average** temperature to find the excess.",
        "(Temperature drop)/(time) = $K \\times$ (average temperature − room temperature). Write this for two intervals and divide to cancel $K$.",
      ],
    },
    {
      type: "trap",
      messages: ["Tea cools from 80 °C to 70 °C in 4 minutes in a 20 °C room."],
      question: {
        kind: "mcq",
        id: "newtons-cooling.interval",
        question: "How long will it take to cool from 60 °C to 50 °C?",
        options: [
          { text: "About 6.3 minutes", correct: true, feedback: "Yes. First interval: average 75 °C, excess 55 K. Second: average 55 °C, excess 35 K. Same 10 °C drop, so $t = 4 \\times 55/35 \\approx 6.3$ min." },
          { text: "4 minutes: same 10 °C drop", feedback: "Same drop, but at a smaller excess, so cooling is slower." },
          { text: "About 2.5 minutes", feedback: "Cooler tea cools more slowly, so it takes longer, not less." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A body cools from 60 °C to 50 °C in 10 minutes in a room at 25 °C. What will its temperature be after another 10 minutes?",
      steps: [
        "Average-temperature method. First interval: average 55 °C, excess 30 °C. $\\frac{10}{10} = K \\times 30$, so $K = \\frac{1}{30}$ per minute.",
        "Second interval, ending at $T$: average $\\frac{50 + T}{2}$, excess $\\frac{50 + T}{2} - 25 = \\frac{T}{2}$.",
        "$\\frac{50 - T}{10} = \\frac{1}{30} \\times \\frac{T}{2}$, so $50 - T = \\frac{T}{6}$ and $T = \\frac{300}{7}$.",
      ],
      answer: "About 43 °C. It drops only 7 °C this time, because the excess is smaller.",
    },
    {
      type: "explain-it",
      id: "newtons-cooling.explain-limits",
      prompt: "Why does Newton's law of cooling hold only for small temperature differences?",
      modelAnswer:
        "Heat loss by radiation goes as $T^4 - T_s^4$, and convection also changes in character for large differences, so the true rate isn't simply proportional to $T - T_s$. When the difference is small, $T^4 - T_s^4 \\approx 4T_s^3(T - T_s)$, and all the losses together are proportional to the temperature difference. So the law is an approximation valid for small differences.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "newtons-cooling.exam-state",
          question: "State Newton's law of cooling.",
          modelAnswer: "The rate of loss of heat of a body is directly proportional to the difference between its temperature and that of its surroundings, for small differences.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "newtons-cooling.exam-ar-graph",
          question:
            "**Assertion (A):** A graph of $\\ln(T - T_s)$ against time is a straight line for a cooling body.\n**Reason (R):** By Newton's law, the temperature excess decreases exponentially with time.",
          options: ar(0, [
            "Correct. $T - T_s = (T_0 - T_s)e^{-Kt}$, so its log falls linearly.",
            "R gives the exponential form that makes the log graph straight, so it does explain A.",
            "R is true: integrating $dT/dt = -K(T - T_s)$ gives an exponential.",
            "A is true: that's how the law is verified experimentally.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "newtons-cooling.exam-body",
          question: "A body cools from 90 °C to 70 °C in 5 minutes in a room at 30 °C. How long will it take to cool from 70 °C to 50 °C?",
          modelAnswer:
            "First: $20/5 = K(80 - 30)$, so $K = 0.08$ min⁻¹.\nSecond: $20/t = 0.08 \\times (60 - 30)$, so $t = 20/2.4$ $\\approx 8.3$ minutes.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "newtons-cooling.exam-milk",
          question: "You want your coffee as hot as possible after 10 minutes. Should you add the cold milk now or just before drinking?",
          options: [
            {
              text: "Now: the cooler mixture loses heat more slowly for the 10 minutes",
              correct: true,
              feedback: "Yes. Adding milk first lowers the excess over the room, so less heat is lost while you wait.",
            },
            { text: "Just before drinking: hot coffee keeps its heat better", feedback: "Hotter coffee actually loses heat faster. Cool it first with milk to slow the loss." },
            { text: "It makes no difference", feedback: "It does: the rate of loss depends on how far above room temperature it is." },
            { text: "Now, because milk insulates the coffee", feedback: "Right choice, wrong reason: it's the smaller temperature excess that slows cooling." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Newton's law of cooling", meaning: "Rate of heat loss is proportional to the temperature difference with the surroundings (small differences)." },
      ],
      formulas: [
        { tex: "\\frac{dT}{dt} = -K(T - T_s)", note: "Rate of cooling.", units: "K s⁻¹ (or °C min⁻¹)" },
        { tex: "\\frac{\\Delta T}{t} = K(\\bar T - T_s)", note: "Exam approximation using the average temperature." },
      ],
      points: [
        "Temperature excess decays exponentially.",
        "Graph of $\\ln(T - T_s)$ against $t$ is a straight line with negative slope.",
      ],
      mistakes: [
        "Don't use the body's own temperature; use its excess over the room.",
        "Don't apply the law for very large temperature differences.",
      ],
      examTips: [
        "Write the equation for both intervals and divide to cancel $K$.",
        "Use the average temperature of each interval.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "newtons-cooling.p-next-ten",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A body cools from 80 °C to 70 °C in 5 minutes in a room at 20 °C. Estimate how long it takes to cool from 70 °C to 60 °C.",
      "modelAnswer": "By Newton's law of cooling, the rate of cooling is proportional to the average excess temperature: in the first interval it is $10/5 = 2$ °C per minute with an average excess of $75 - 20 = 55$ °C.\nIn the second interval the average excess is $65 - 20 = 45$ °C, so the rate is $2 \\times 45/55 \\approx 1.64$ °C per minute and the time is $10/1.64 \\approx 6.1$ minutes."
    },
    {
      "id": "newtons-cooling.p-law-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State Newton's law of cooling. (b) Under what conditions does it hold? (c) Describe the cooling curve. (d) A liquid cools from 70 °C to 60 °C in 5 minutes in surroundings at 30 °C. Estimate the time it takes to cool from 60 °C to 50 °C.",
      "modelAnswer": "(a) The rate of loss of heat from a body is directly proportional to the difference between its temperature and the temperature of the surroundings.\n(b) It holds well only when this temperature difference is small and heat is lost mainly by convection and radiation.\n(c) The cooling curve (temperature against time) falls steeply at first and then more and more slowly, as the body gets closer to the room temperature.\n(d) In the first interval the rate is $10/5 = 2$ °C per minute with an average excess of $65 - 30 = 35$ °C.\nIn the second interval the average excess is $55 - 30 = 25$ °C, so the rate is $2 \\times 25/35 \\approx 1.43$ °C per minute, and the time is about 7 minutes."
    },
    {
      "id": "newtons-cooling.p-ar-rate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A cup of hot tea cools faster at first and more slowly later.\n**Reason (R):** The rate of cooling stays the same throughout.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The rate falls as the temperature difference shrinks."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The rate falls as the temperature difference shrinks."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "newtons-cooling.p-case-cooling",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A beaker of hot water cools in a room at 20 °C. Its temperature is recorded every minute and plotted, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "newtons-cooling.p-case-cooling-1",
          "question": "The water cools fastest",
          "options": [
            {
              "text": "at a steady rate throughout",
              "feedback": "The curve gets flatter."
            },
            {
              "text": "at the end",
              "feedback": "It slows down as it nears room temperature."
            },
            {
              "text": "at the start",
              "correct": true,
              "feedback": "The temperature difference is largest then."
            },
            {
              "text": "only after 10 minutes",
              "feedback": "It cools fastest at first."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "newtons-cooling.p-case-cooling-2",
          "question": "After a long time, the water's temperature approaches",
          "options": [
            {
              "text": "20 °C",
              "correct": true,
              "feedback": "Room temperature."
            },
            {
              "text": "0 °C",
              "feedback": "It can't cool below the room."
            },
            {
              "text": "−273 °C",
              "feedback": "It stops at room temperature."
            },
            {
              "text": "40 °C",
              "feedback": "It keeps cooling until 20 °C."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "newtons-cooling.p-case-cooling-3",
          "question": "Newton's law of cooling says the rate of cooling is proportional to",
          "options": [
            {
              "text": "the excess temperature over the surroundings",
              "correct": true,
              "feedback": "That's why the curve flattens."
            },
            {
              "text": "the time",
              "feedback": "It depends on the temperature difference."
            },
            {
              "text": "the mass of the water",
              "feedback": "The rate depends on the excess temperature."
            },
            {
              "text": "the absolute temperature",
              "feedback": "It's the difference that matters."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "newtons-cooling.p-case-cooling-4",
          "question": "The shape of the cooling curve is",
          "options": [
            {
              "text": "flat at first, then steep",
              "feedback": "It's the other way round."
            },
            {
              "text": "a straight line",
              "feedback": "The rate changes."
            },
            {
              "text": "rising",
              "feedback": "The temperature falls."
            },
            {
              "text": "steep at first, then flattening out",
              "correct": true,
              "feedback": "An exponential-like decay."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Cooling curve: temperature falls steeply from 80 °C at t = 0 and flattens out, approaching 20 °C after about 20 minutes.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (min)",
              "max": 22,
              "ticks": [
                5,
                10,
                15,
                20
              ]
            },
            "y": {
              "label": "T (°C)",
              "max": 90,
              "ticks": [
                20,
                40,
                60,
                80
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    3,
                    61
                  ],
                  [
                    6,
                    48
                  ],
                  [
                    10,
                    36
                  ],
                  [
                    15,
                    27
                  ],
                  [
                    21,
                    22
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0,
                    20
                  ],
                  [
                    21,
                    20
                  ]
                ],
                "dashed": true
              }
            ],
            "labels": [
              {
                "at": [
                  15,
                  20
                ],
                "text": "room",
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
