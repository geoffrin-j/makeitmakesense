import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carnotEngine: Topic = {
  id: "carnot-engine",
  title: "The Carnot engine",
  summary: "What's the best any engine could ever do between two temperatures? Carnot found the answer in 1824.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Engineers keep improving car engines, but none turns more than about 40% of the fuel's heat into work."],
      question: {
        kind: "mcq",
        id: "carnot-engine.limit",
        question: "Is there a hard limit to how efficient they can get?",
        options: [
          {
            text: "Yes: it depends only on the temperatures of the hot source and cold sink",
            correct: true,
            feedback: "Yes. Even a perfect, frictionless engine can't beat $1 - T_2/T_1$. Better materials only get you closer to it.",
          },
          { text: "No: with no friction, 100% is possible", feedback: "Even with no friction, some heat must be rejected to a cold sink. That's the second law." },
          { text: "Yes, exactly 50% for every engine", feedback: "The limit depends on the two temperatures, so it's different for different engines." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The best engine must be reversible. So it must take heat in only when it's at the source temperature $T_1$, and give heat out only at the sink temperature $T_2$: two isothermal steps.",
        "To change temperature between them without touching any other reservoir, it must use two adiabatic steps. That's the **Carnot cycle**: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.",
      ],
    },
    {
      type: "name-it",
      term: "Efficiency of a Carnot engine",
      statement:
        "A reversible engine between a source at $T_1$ and a sink at $T_2$ (in kelvin). **Carnot's theorem:** no engine working between the same two temperatures can be more efficient, and the efficiency doesn't depend on the working substance.",
      formula: "\\eta = 1 - \\frac{T_2}{T_1}",
    },
    {
      type: "derivation",
      title: "Efficiency of a Carnot engine",
      steps: [
        "The cycle: isothermal expansion at $T_1$ (absorbs $Q_1$), adiabatic expansion down to $T_2$, isothermal compression at $T_2$ (gives out $Q_2$), adiabatic compression back to the start.",
        "In the isothermal steps $\\Delta U = 0$, so heat = work: $Q_1 = \\mu RT_1\\ln\\frac{V_2}{V_1}$ and $Q_2 = \\mu RT_2\\ln\\frac{V_3}{V_4}$.",
        "The adiabatic steps give $T_1V_2^{\\gamma - 1} = T_2V_3^{\\gamma - 1}$ and $T_1V_1^{\\gamma - 1} = T_2V_4^{\\gamma - 1}$. Dividing: $\\frac{V_2}{V_1} = \\frac{V_3}{V_4}$.",
        "So the logs cancel and $\\frac{Q_2}{Q_1} = \\frac{T_2}{T_1}$. Efficiency $\\eta = 1 - \\frac{Q_2}{Q_1}$.",
      ],
      result: "\\eta = 1 - \\frac{T_2}{T_1}",
    },
    {
      type: "visual",
      visual: "heat-engine",
      caption: "Change the source and sink temperatures. The arrows' widths show where each 1000 J of heat goes.",
    },
    {
      type: "predict",
      messages: ["A Carnot engine works between 500 K and 300 K."],
      question: {
        kind: "mcq",
        id: "carnot-engine.calc",
        question: "What is its efficiency?",
        options: [
          { text: "40%", correct: true, feedback: "Yes. $1 - 300/500 = 0.40$." },
          { text: "60%", feedback: "That's $T_2/T_1$. Efficiency is $1 - T_2/T_1$." },
          { text: "67%", feedback: "Divide the sink by the source: $300/500 = 0.6$, then subtract from 1." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An inventor claims an engine that works between 400 K and 200 K with 60% efficiency."],
      question: {
        kind: "mcq",
        id: "carnot-engine.claim",
        question: "Should you invest?",
        options: [
          { text: "No: no engine can beat 50% between these temperatures", correct: true, feedback: "Yes. The Carnot limit is $1 - 200/400 = 50\\%$. A real engine would be even lower." },
          { text: "Yes, if it has no friction", feedback: "Even a perfect, frictionless engine is limited to 50% here." },
          { text: "Only if it uses an ideal gas", feedback: "The Carnot limit holds for every working substance." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A Carnot engine with its sink at 300 K is 40% efficient. What is its source temperature? By how much must the source temperature rise for 50% efficiency?",
      steps: [
        "$\\eta = 1 - \\frac{T_2}{T_1}$: $0.40 = 1 - \\frac{300}{T_1}$, so $T_1 = \\frac{300}{0.60} = 500$ K.",
        "For 50%: $T_1 = \\frac{300}{0.50} = 600$ K.",
        "Rise needed: $600 - 500$.",
      ],
      answer: "500 K now; raise it by 100 K.",
    },
    {
      type: "explain-it",
      id: "carnot-engine.explain-steps",
      prompt: "Describe the four steps of a Carnot cycle and say in which steps heat is exchanged.",
      modelAnswer:
        "1. Isothermal expansion at $T_1$: the gas absorbs heat $Q_1$ from the source and does work. 2. Adiabatic expansion: no heat exchange; the gas does work and cools from $T_1$ to $T_2$. 3. Isothermal compression at $T_2$: work is done on the gas and it rejects heat $Q_2$ to the sink. 4. Adiabatic compression: no heat exchange; work done on the gas warms it back to $T_1$. Heat is exchanged only in the two isothermal steps.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carnot-engine.exam-substance",
          question: "Does the efficiency of a Carnot engine depend on the working substance?",
          modelAnswer: "No. It depends only on the source and sink temperatures: $\\eta = 1 - T_2/T_1$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carnot-engine.exam-ar-100",
          question:
            "**Assertion (A):** A Carnot engine cannot have 100% efficiency.\n**Reason (R):** That would require the sink to be at absolute zero, which cannot be reached.",
          options: ar(0, [
            "Correct. $\\eta = 1$ needs $T_2 = 0$ K.",
            "R is why 100% is impossible, so it does explain A.",
            "R is true: absolute zero is unattainable.",
            "A is true: consistent with the second law.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "carnot-engine.exam-work",
          question: "A Carnot engine takes 2000 J from a source at 600 K and rejects heat to a sink at 300 K. Find its efficiency, the work done and the heat rejected per cycle.",
          modelAnswer: "$\\eta = 1 - 300/600$ $= 0.50$.\n$W = \\eta Q_1$ $= 1000$ J.\n$Q_2 = Q_1 - W$ $= 1000$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carnot-engine.exam-raise",
          question: "A Carnot engine with its sink at 300 K is 40% efficient. To make it 50% efficient, the source temperature must be raised by:",
          options: [
            { text: "100 K", correct: true, feedback: "Yes. 40%: $T_1 = 300/0.6 = 500$ K. 50%: $T_1 = 300/0.5 = 600$ K." },
            { text: "50 K", feedback: "Work out $T_1$ for each efficiency: 500 K and 600 K." },
            { text: "200 K", feedback: "$T_1 = T_2/(1 - \\eta)$: 500 K to 600 K." },
            { text: "It can't be done", feedback: "It can: $T_1 = 600$ K gives 50%." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Carnot engine", meaning: "An ideal reversible engine working between two temperatures, using two isothermal and two adiabatic processes." },
        { term: "Carnot's theorem", meaning: "No engine working between two given temperatures can be more efficient than a Carnot engine, and every reversible engine between them has the same efficiency." },
        { term: "Reversible process", meaning: "A process that can be reversed so that both the system and its surroundings return exactly to their original states." },
      ],
      formulas: [
        { tex: "\\eta = 1 - \\frac{T_2}{T_1}", note: "Carnot efficiency; temperatures in kelvin.", units: "no unit; $T$ in K" },
        { tex: "\\frac{Q_2}{Q_1} = \\frac{T_2}{T_1}", note: "For a Carnot cycle." },
      ],
      points: [
        "Cycle: isothermal expansion at $T_1$ → adiabatic expansion → isothermal compression at $T_2$ → adiabatic compression.",
        "Heat is exchanged only in the isothermal steps.",
        "Carnot's theorem: no engine between two temperatures beats it; independent of working substance.",
        "100% needs $T_2 = 0$ K, which is unattainable.",
      ],
      mistakes: [
        "Don't use °C in the Carnot efficiency.",
        "Don't think the working substance changes the Carnot efficiency.",
      ],
      examTips: [
        "Reject impossible efficiency claims by computing the Carnot limit.",
        "Sketch the cycle on a PV diagram with arrows.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carnot-engine.p-hundred",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Can a heat engine convert all the heat it takes in into work?",
      "options": [
        {
          "text": "No, some heat must always be rejected to a colder sink",
          "correct": true,
          "feedback": "That's the second law."
        },
        {
          "text": "Yes, if there is no friction",
          "feedback": "Even an ideal engine rejects heat."
        },
        {
          "text": "Yes, with a very hot source",
          "feedback": "Only a sink at 0 K would allow it."
        },
        {
          "text": "Yes, a Carnot engine is 100% efficient",
          "feedback": "Carnot efficiency is $1 - T_2/T_1 < 1$."
        }
      ]
    },
    {
      "id": "carnot-engine.p-eff",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the efficiency of a Carnot engine working between 527 °C and 127 °C.",
      "modelAnswer": "In kelvin the temperatures are $T_1 = 800$ K and $T_2 = 400$ K.\nSo the efficiency is $\\eta = 1 - T_2/T_1 = 1 - 400/800 = 0.5$, i.e. 50%."
    },
    {
      "id": "carnot-engine.p-raise-source",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A Carnot engine has an efficiency of 40% with its sink at 300 K. By how much must the source temperature be raised to make the efficiency 50%?",
      "modelAnswer": "From $\\eta = 1 - T_2/T_1$: $0.4 = 1 - 300/T_1$, so the source is at $T_1 = 500$ K.\nFor 50% efficiency, $0.5 = 1 - 300/T_1'$, so the new source temperature is $T_1' = 600$ K.\nSo the source temperature must be raised by 100 K."
    },
    {
      "id": "carnot-engine.p-carnot-cycle",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Describe the four steps of a Carnot cycle. (b) Write the efficiency of a Carnot engine. (c) State Carnot's theorem.",
      "modelAnswer": "(a) Step 1: isothermal expansion at the source temperature $T_1$, absorbing heat $Q_1$ from the source.\nStep 2: adiabatic expansion, in which the gas cools from $T_1$ to $T_2$.\nStep 3: isothermal compression at $T_2$, rejecting heat $Q_2$ to the sink; step 4: adiabatic compression back to $T_1$ and the starting state.\n(b) The efficiency of a Carnot engine is $\\eta = 1 - T_2/T_1$, depending only on the temperatures of the source and sink.\n(c) Carnot's theorem: no engine working between two given temperatures can be more efficient than a reversible Carnot engine, and all reversible engines between them have the same efficiency."
    },
    {
      "id": "carnot-engine.p-ar-carnot",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** No engine working between two temperatures can be more efficient than a Carnot engine.\n**Reason (R):** The efficiency of a Carnot engine is $1 - T_2/T_1$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. It is the most efficient because it is reversible."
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
      "id": "carnot-engine.p-case-carnot",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A Carnot engine works between a source at 600 K and a sink at 300 K. It absorbs 1200 J from the source in each cycle.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carnot-engine.p-case-carnot-1",
          "question": "Its efficiency is",
          "options": [
            {
              "text": "25%",
              "feedback": "$1 - T_2/T_1 = 0.5$."
            },
            {
              "text": "100%",
              "feedback": "Some heat must be rejected."
            },
            {
              "text": "200%",
              "feedback": "Efficiency is less than 100%."
            },
            {
              "text": "50%",
              "correct": true,
              "feedback": "$1 - 300/600$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carnot-engine.p-case-carnot-2",
          "question": "The work done per cycle is",
          "options": [
            {
              "text": "900 J",
              "feedback": "0.5 × 1200 = 600."
            },
            {
              "text": "600 J",
              "correct": true,
              "feedback": "0.5 × 1200."
            },
            {
              "text": "1200 J",
              "feedback": "Half is rejected."
            },
            {
              "text": "300 J",
              "feedback": "50% of 1200."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carnot-engine.p-case-carnot-3",
          "question": "The heat rejected to the sink per cycle is",
          "options": [
            {
              "text": "600 J",
              "correct": true,
              "feedback": "1200 − 600."
            },
            {
              "text": "0",
              "feedback": "A Carnot engine still rejects heat."
            },
            {
              "text": "1200 J",
              "feedback": "Some becomes work."
            },
            {
              "text": "300 J",
              "feedback": "$Q_2/Q_1 = T_2/T_1$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carnot-engine.p-case-carnot-4",
          "question": "To raise the efficiency to 75% with the same sink, the source must be at",
          "options": [
            {
              "text": "800 K",
              "feedback": "300/T₁ = 0.25."
            },
            {
              "text": "900 K",
              "feedback": "That gives 67%."
            },
            {
              "text": "1200 K",
              "correct": true,
              "feedback": "$1 - 300/T_1 = 0.75$."
            },
            {
              "text": "450 K",
              "feedback": "That would lower it."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
