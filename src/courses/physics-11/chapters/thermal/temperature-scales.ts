import type { Topic } from "../../schema";
import { ar } from "../shared";

export const temperatureScales: Topic = {
  id: "temperature-scales",
  title: "Temperature, heat and thermometer scales",
  summary: "A doctor says 101 °F; your science book says 38 °C. They're the same fever on two different rulers.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["On a cold morning, a steel railing feels much colder to touch than a wooden bench beside it."],
      question: {
        kind: "mcq",
        id: "temperature-scales.railing",
        question: "Which is actually at the lower temperature?",
        options: [
          {
            text: "Neither: both are at the temperature of the surrounding air",
            correct: true,
            feedback: "Yes. Steel feels colder because it draws heat out of your hand much faster. Temperature and heat flow are different things.",
          },
          { text: "The steel railing", feedback: "It feels colder because it conducts heat away from your skin faster. A thermometer would read the same for both." },
          { text: "The wooden bench", feedback: "Both have been sitting in the same air all night, so they're at the same temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Temperature** measures how hot or cold something is. **Heat** is energy that flows from a hotter body to a colder one because of a temperature difference.",
        "A thermometer uses a property that changes steadily with temperature, such as the length of a mercury column. To put numbers on it you need two fixed points: ice melting and water boiling at standard pressure.",
      ],
    },
    {
      type: "name-it",
      term: "Celsius and Fahrenheit scales",
      statement:
        "Celsius puts the ice point at 0 °C and the steam point at 100 °C (100 divisions). Fahrenheit uses 32 °F and 212 °F (180 divisions). Equal fractions of the way between the fixed points are the same temperature.",
      formula: "\\frac{t_F - 32}{180} = \\frac{t_C}{100}",
    },
    {
      type: "derivation",
      title: "Relation between the Celsius, Fahrenheit and Kelvin scales",
      steps: [
        "Celsius and Fahrenheit use the same two fixed points: the ice point (0 °C, 32 °F) and the steam point (100 °C, 212 °F).",
        "Between them Celsius has 100 divisions and Fahrenheit has 180.",
        "A temperature is the same fraction of the way up on both scales: $\\frac{t_C - 0}{100} = \\frac{t_F - 32}{180}$.",
        "Kelvin uses Celsius-sized degrees but starts at absolute zero: $T = t_C + 273.15$.",
      ],
      result: "\\frac{t_C}{100} = \\frac{t_F - 32}{180}",
    },
    {
      type: "predict",
      messages: ["A child's temperature is 101 °F."],
      question: {
        kind: "mcq",
        id: "temperature-scales.fever",
        question: "What is that in Celsius?",
        options: [
          { text: "About 38.3 °C", correct: true, feedback: "Yes. $t_C = (101 - 32) \\times 100/180 = 69 \\times 5/9 \\approx 38.3$ °C. Normal is about 37 °C (98.6 °F)." },
          { text: "About 56 °C", feedback: "That forgets to subtract 32 first." },
          { text: "About 69 °C", feedback: "$101 - 32 = 69$ Fahrenheit degrees, but a Fahrenheit degree is only $5/9$ of a Celsius degree." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "temperature-scales.minus-forty",
        question: "Is there a temperature at which a Celsius and a Fahrenheit thermometer show the same number?",
        options: [
          { text: "Yes, at −40", correct: true, feedback: "Yes. Put $t_F = t_C = x$: $(x - 32)/180 = x/100$ gives $x = -40$." },
          { text: "No, the scales never agree", feedback: "The lines on a graph of $t_F$ against $t_C$ cross once. Solve $(x - 32)/180 = x/100$." },
          { text: "Yes, at 0", feedback: "0 °C is 32 °F. Try solving for the crossing point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "At what temperature does a Fahrenheit thermometer read exactly twice the Celsius reading?",
      steps: [
        "Let the Celsius reading be $t$, so $t_F = 2t$.",
        "$\\frac{t}{100} = \\frac{2t - 32}{180}$, so $180t = 200t - 3200$.",
        "$20t = 3200$, giving $t = 160$.",
      ],
      answer: "160 °C, which is 320 °F.",
    },
    {
      type: "explain-it",
      id: "temperature-scales.explain-fixed",
      prompt: "Why does a temperature scale need two fixed points, and why are the melting of ice and boiling of water good choices?",
      modelAnswer:
        "Two fixed points set both the zero (origin) of the scale and the size of one degree; one point alone can't do both. Ice melting and water boiling at standard pressure always happen at the same temperatures, and pure water is easy to get anywhere, so every thermometer can be calibrated against them reliably.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "temperature-scales.exam-normal",
          question: "Convert normal body temperature, 37 °C, to Fahrenheit.",
          modelAnswer: "$t_F = \\frac{9}{5}(37) + 32 = 98.6$ °F.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "temperature-scales.exam-ar-heat",
          question:
            "**Assertion (A):** Heat flows from a body at higher temperature to one at lower temperature.\n**Reason (R):** A body with more heat always has a higher temperature.",
          options: ar(2, [
            "R is false: a body doesn't 'contain' heat, and a big cool lake has far more internal energy than a hot spark.",
            "R is false, so it can't be a correct explanation.",
            "Correct. Heat flow is set by temperature difference; R confuses heat with temperature.",
            "A is true: that's the direction of heat flow.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "temperature-scales.exam-graph",
          question: "Sketch a graph of $t_F$ against $t_C$. State its slope and intercept, and explain what they mean.",
          modelAnswer:
            "A straight line $t_F = \\frac{9}{5}t_C + 32$.\nSlope 9/5: one Celsius degree equals 1.8 Fahrenheit degrees (100 divisions vs 180 between the same fixed points).\nIntercept 32: the ice point is 32 °F.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "temperature-scales.exam-scale-x",
          question: "A new scale X marks the ice point as 20 °X and the steam point as 220 °X. What does it read at 50 °C?",
          options: [
            { text: "120 °X", correct: true, feedback: "Yes. 200 X divisions span 100 °C, so 50 °C is 100 divisions above 20: 120 °X." },
            { text: "100 °X", feedback: "Remember the offset: the X scale starts at 20, not 0." },
            { text: "70 °X", feedback: "Each Celsius degree is 2 X degrees here, plus the 20 offset." },
            { text: "110 °X", feedback: "$(t_X - 20)/200 = 50/100$, so $t_X = 120$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Temperature", meaning: "Degree of hotness; decides the direction of heat flow." },
        { term: "Heat", meaning: "Energy transferred because of a temperature difference." },
      ],
      formulas: [
        { tex: "\\frac{t_F - 32}{180} = \\frac{t_C}{100}", note: "Celsius–Fahrenheit conversion." },
      ],
      points: [
        "Fixed points: ice point (0 °C, 32 °F) and steam point (100 °C, 212 °F).",
        "Celsius and Fahrenheit agree at −40.",
        "Body temperature: 37 °C = 98.6 °F.",
      ],
      mistakes: [
        "Don't forget to subtract 32 before converting °F to °C.",
      ],
      examTips: [
        "For any two scales: $(t - \\text{ice})/(\\text{steam} - \\text{ice})$ is the same.",
        "Don't confuse heat with temperature.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "temperature-scales.p-fixed-points",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "At normal atmospheric pressure, pure water freezes and boils at",
      "options": [
        {
          "text": "32 °C and 212 °C",
          "feedback": "32 and 212 are the Fahrenheit values, not Celsius."
        },
        {
          "text": "0 °C and 100 °C",
          "correct": true,
          "feedback": "These are the two fixed points of the Celsius scale."
        },
        {
          "text": "0 K and 100 K",
          "feedback": "In kelvin they are about 273 K and 373 K."
        },
        {
          "text": "−273 °C and 0 °C",
          "feedback": "−273 °C is absolute zero, not the freezing point of water."
        }
      ]
    },
    {
      "id": "temperature-scales.p-minus-40",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At what temperature do the Celsius and Fahrenheit scales give the same reading?",
      "options": [
        {
          "text": "0°",
          "feedback": "0 °C is 32 °F."
        },
        {
          "text": "40°",
          "feedback": "40 °C is 104 °F."
        },
        {
          "text": "−40°",
          "correct": true,
          "feedback": "$F = \\tfrac95 C + 32$ with $F = C$ gives $C = -40$."
        },
        {
          "text": "100°",
          "feedback": "100 °C is 212 °F."
        }
      ]
    },
    {
      "id": "temperature-scales.p-body-temp",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Normal body temperature is 98.6 °F. Express it in degrees Celsius and in kelvin.",
      "modelAnswer": "Using $C = \\tfrac59(F - 32)$, the temperature is $\\tfrac59(98.6 - 32) = 37$ °C.\nIn kelvin it is $37 + 273.15 = 310.15$ K."
    },
    {
      "id": "temperature-scales.p-scales-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is temperature? (b) Describe the Celsius, Fahrenheit and Kelvin scales. (c) Write the relation between them. (d) What is absolute zero? (e) Convert 25 °C to °F and to kelvin.",
      "modelAnswer": "(a) Temperature is a measure of how hot or cold a body is; heat flows from a body at higher temperature to one at lower temperature.\n(b) The Celsius scale puts the ice point at 0 °C and the steam point at 100 °C, while the Fahrenheit scale puts them at 32 °F and 212 °F; the Kelvin scale starts at absolute zero, with steps the same size as Celsius degrees.\n(c) The relations are $\\dfrac{C}{100} = \\dfrac{F - 32}{180}$ and $T = C + 273.15$.\n(d) Absolute zero, 0 K or −273.15 °C, is the lowest possible temperature, where an ideal gas would have zero pressure.\n(e) 25 °C is $\\tfrac95 \\times 25 + 32 = 77$ °F, and in kelvin it is $25 + 273.15 = 298.15$ K."
    },
    {
      "id": "temperature-scales.p-ar-kelvin",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The temperature −10 K is possible.\n**Reason (R):** The Kelvin scale starts at the melting point of ice.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: 0 K is the lowest possible temperature."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: the Kelvin scale starts at absolute zero, and nothing is colder."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "temperature-scales.p-case-scales",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Temperature can be measured on the Celsius, Fahrenheit and Kelvin scales. Water freezes at 0 °C (32 °F, 273.15 K) and boils at 100 °C (212 °F, 373.15 K) at normal pressure.",
      "parts": [
        {
          "kind": "mcq",
          "id": "temperature-scales.p-case-scales-1",
          "question": "25 °C in kelvin is",
          "options": [
            {
              "text": "77 K",
              "feedback": "77 is the Fahrenheit value."
            },
            {
              "text": "25 K",
              "feedback": "Add 273.15."
            },
            {
              "text": "248.15 K",
              "feedback": "Add, don't subtract."
            },
            {
              "text": "298.15 K",
              "correct": true,
              "feedback": "Add 273.15."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-scales.p-case-scales-2",
          "question": "25 °C in Fahrenheit is",
          "options": [
            {
              "text": "57 °F",
              "feedback": "$45 + 32 = 77$."
            },
            {
              "text": "13 °F",
              "feedback": "Multiply by 9/5 and add 32."
            },
            {
              "text": "45 °F",
              "feedback": "Add 32."
            },
            {
              "text": "77 °F",
              "correct": true,
              "feedback": "$\\tfrac95 \\times 25 + 32$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-scales.p-case-scales-3",
          "question": "The temperature that reads the same on the Celsius and Fahrenheit scales is",
          "options": [
            {
              "text": "−40°",
              "correct": true,
              "feedback": "$C = \\tfrac95 C + 32$."
            },
            {
              "text": "100°",
              "feedback": "100 °C is 212 °F."
            },
            {
              "text": "40°",
              "feedback": "40 °C is 104 °F."
            },
            {
              "text": "0°",
              "feedback": "0 °C is 32 °F."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "temperature-scales.p-case-scales-4",
          "question": "Absolute zero is",
          "options": [
            {
              "text": "0 °C",
              "feedback": "That's the ice point."
            },
            {
              "text": "0 °F",
              "feedback": "That's about −18 °C."
            },
            {
              "text": "−100 °C",
              "feedback": "It's −273.15 °C."
            },
            {
              "text": "0 K = −273.15 °C",
              "correct": true,
              "feedback": "The lowest possible temperature."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
