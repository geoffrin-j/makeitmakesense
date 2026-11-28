import type { Topic } from "../../schema";
import { ar } from "../shared";

export const calorimetry: Topic = {
  id: "calorimetry",
  title: "Calorimetry: heat lost = heat gained",
  summary: "Mix hot water with cold and the result lands in between. Exactly where tells you about specific heats.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You mix a glass of hot water with a glass of cold water of the same size."],
      question: {
        kind: "mcq",
        id: "calorimetry.mix",
        question: "Ignoring losses, where does the final temperature end up?",
        options: [
          { text: "Exactly halfway between", correct: true, feedback: "Yes. Equal masses of the same liquid: the heat the hot water loses, the cold water gains, degree for degree." },
          { text: "Closer to the hot temperature", feedback: "Hot water isn't 'stronger'. Same mass, same $s$: each degree lost equals a degree gained." },
          { text: "Closer to the cold temperature", feedback: "With equal masses of the same liquid, it's the average." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Heat flows from hot to cold until the temperatures are equal. If none escapes, every joule the hot water loses is a joule the cold water gains.",
      ],
    },
    {
      type: "name-it",
      term: "Principle of calorimetry",
      statement:
        "In an isolated system, the heat lost by the hotter parts equals the heat gained by the colder parts. A **calorimeter** is an insulated metal vessel with a stirrer, used to measure heat this way.",
      formula: "\\sum m s\\,\\Delta T_{\\text{lost}} = \\sum m s\\,\\Delta T_{\\text{gained}}",
    },
    {
      type: "predict",
      messages: ["200 g of water at 80 °C is mixed with 300 g of water at 20 °C."],
      question: {
        kind: "mcq",
        id: "calorimetry.unequal",
        question: "What is the final temperature?",
        options: [
          { text: "44 °C", correct: true, feedback: "Yes. $0.2(80 - T) = 0.3(T - 20)$ gives $T = 44$ °C: closer to the larger, cooler mass." },
          { text: "50 °C", feedback: "That's the simple average, but there's more cold water than hot." },
          { text: "56 °C", feedback: "The final temperature is pulled towards the larger mass, which is at 20 °C." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A hot iron ball and a cold aluminium ball of equal mass touch inside an insulated box until they reach the same temperature."],
      question: {
        kind: "mcq",
        id: "calorimetry.different-s",
        question: "Which changes temperature by more?",
        options: [
          { text: "The iron ball", correct: true, feedback: "Yes. Equal heat flows each way. Iron has the lower $s$ (450 vs 900), so its temperature changes about twice as much." },
          { text: "The aluminium ball", feedback: "Same heat in and out; the one with the smaller $s$ changes more, and that's iron." },
          { text: "Both by the same amount", feedback: "Only if their specific heats were equal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 0.20 kg piece of iron at 150 °C is dropped into 0.50 kg of water at 25 °C. Find the final temperature. ($s_{iron} = 450$, $s_{water} = 4186$ J kg⁻¹ K⁻¹; ignore losses)",
      steps: [
        "Let the final temperature be $T$. Heat lost by iron: $0.20 \\times 450 \\times (150 - T) = 90(150 - T)$.",
        "Heat gained by water: $0.50 \\times 4186 \\times (T - 25) = 2093(T - 25)$.",
        "Set them equal: $13\\,500 - 90T = 2093T - 52\\,325$, so $2183\\,T = 65\\,825$.",
      ],
      answer: "About 30 °C. Water's large specific heat means it barely warms up.",
    },
    {
      type: "explain-it",
      id: "calorimetry.explain-jacket",
      prompt: "Why is a calorimeter kept inside an outer wooden jacket packed with glass wool, and why is it stirred?",
      modelAnswer:
        "The principle 'heat lost = heat gained' only works if no heat escapes to or enters from the surroundings. The jacket and glass wool are poor conductors, so they insulate the inner vessel and reduce heat exchange with the room. Stirring spreads heat evenly so the whole mixture reaches one uniform temperature, which the thermometer then reads correctly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "calorimetry.exam-principle",
          question: "State the principle of calorimetry.",
          modelAnswer: "In an isolated system, heat lost by the hot body equals heat gained by the cold body.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "calorimetry.exam-ar-copper",
          question:
            "**Assertion (A):** Calorimeters are usually made of copper.\n**Reason (R):** Copper has a low specific heat capacity and is a good conductor.",
          options: ar(0, [
            "Correct. It takes little heat itself and quickly reaches the mixture's temperature.",
            "R gives the reasons copper is chosen, so it does explain A.",
            "R is true: $s_{Cu} \\approx 386$ J kg⁻¹ K⁻¹, and it conducts well.",
            "A is true: copper calorimeters are standard.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "calorimetry.exam-metal",
          question:
            "A 0.10 kg piece of metal at 100 °C is dropped into 0.20 kg of water at 25 °C. The final temperature is 30 °C. Find the metal's specific heat (ignore the calorimeter).",
          modelAnswer:
            "Heat gained by water $= 0.20 \\times 4186 \\times 5$ $= 4186$ J.\nHeat lost by metal $= 0.10 \\times s \\times 70$.\n$s = 4186/7$ $\\approx 598$ J kg⁻¹ K⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "calorimetry.exam-water-equivalent",
          question: "A copper calorimeter has a mass of 0.10 kg. What mass of water would absorb the same heat for the same temperature rise (its 'water equivalent')? ($s_{Cu} = 386$, $s_w = 4186$ J kg⁻¹ K⁻¹)",
          options: [
            { text: "About 9.2 g", correct: true, feedback: "Yes. $m_w = 0.10 \\times 386/4186 \\approx 9.2 \\times 10^{-3}$ kg." },
            { text: "100 g", feedback: "Copper needs far less heat per degree than water." },
            { text: "About 1.1 kg", feedback: "That inverts the ratio. Multiply by $s_{Cu}/s_w$, which is less than 1." },
            { text: "About 0.92 g", feedback: "$0.10 \\times 386/4186 = 0.0092$ kg $= 9.2$ g." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principle of calorimetry", meaning: "In an isolated system, heat lost by hot bodies = heat gained by cold bodies." },
      ],
      formulas: [
        { tex: "m_1s_1(T_1 - T) = m_2s_2(T - T_2)", note: "Two bodies reaching final temperature $T$.", units: "J" },
      ],
      points: [
        "Final temperature is closer to the body with the larger $ms$.",
        "Calorimeters are copper (low $s$, good conductor) in an insulating jacket.",
        "Water equivalent of a calorimeter = $ms/s_w$.",
      ],
      mistakes: [
        "Don't get a final temperature outside the two starting temperatures.",
      ],
      examTips: [
        "Include the calorimeter's heat if its mass is given.",
        "Check $T$ lies between the starting temperatures.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "calorimetry.p-mix",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "200 g of water at 80 °C is mixed with 300 g of water at 20 °C. Find the final temperature, assuming no heat is lost.",
      "modelAnswer": "Heat lost by the hot water equals heat gained by the cold water: $200 \\times c \\times (80 - T) = 300 \\times c \\times (T - 20)$.\nSo $16\\,000 - 200T = 300T - 6000$, which gives a final temperature of $T = 44$ °C."
    },
    {
      "id": "calorimetry.p-metal-c",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 0.2 kg piece of metal at 150 °C is dropped into 0.15 kg of water at 27 °C. The final temperature is 40 °C. Find the specific heat of the metal, ignoring heat taken by the container. Take $c_{water} = 4200$ J kg⁻¹ K⁻¹.",
      "modelAnswer": "The heat gained by the water is $0.15 \\times 4200 \\times (40 - 27) = 8190$ J.\nThe heat lost by the metal is $0.2 \\times c \\times (150 - 40) = 22c$.\nSetting heat lost equal to heat gained gives $c = 8190/22 \\approx 372$ J kg⁻¹ K⁻¹."
    },
    {
      "id": "calorimetry.p-principle-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State the principle of calorimetry. (b) Describe how the method of mixtures finds the specific heat of a solid. (c) 100 g of a metal at 100 °C is dropped into 200 g of water at 20 °C in a 50 g copper calorimeter ($c = 400$ J kg⁻¹ K⁻¹). The final temperature is 25 °C. Find the specific heat of the metal. Take $c_{water} = 4200$ J kg⁻¹ K⁻¹.",
      "modelAnswer": "(a) When bodies at different temperatures are mixed in an insulated system, the heat lost by the hotter bodies equals the heat gained by the colder ones.\n(b) The solid is heated to a known temperature and dropped quickly into a known mass of water in a calorimeter; the final steady temperature is recorded and heat lost is equated to heat gained.\n(c) The water and calorimeter gain $(0.2 \\times 4200 + 0.05 \\times 400) \\times (25 - 20) = 860 \\times 5 = 4300$ J.\nThe metal loses $0.1 \\times c \\times (100 - 25) = 7.5c$.\nEquating the two gives the specific heat of the metal, $c = 4300/7.5 \\approx 573$ J kg⁻¹ K⁻¹."
    },
    {
      "id": "calorimetry.p-case-mix",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "When hot and cold water are mixed in an insulated container, the heat lost by the hot water equals the heat gained by the cold water. Take $c_{water} = 4200$ J kg⁻¹ K⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "calorimetry.p-case-mix-1",
          "question": "1 kg of water at 80 °C is mixed with 1 kg at 20 °C. The final temperature is",
          "options": [
            {
              "text": "60 °C",
              "feedback": "Equal masses meet in the middle."
            },
            {
              "text": "40 °C",
              "feedback": "(80 + 20)/2 = 50."
            },
            {
              "text": "100 °C",
              "feedback": "It can't be hotter than either."
            },
            {
              "text": "50 °C",
              "correct": true,
              "feedback": "Equal masses: the average."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "calorimetry.p-case-mix-2",
          "question": "The heat lost by the hot water is",
          "options": [
            {
              "text": "4200 J",
              "feedback": "Multiply by the 30 °C drop."
            },
            {
              "text": "336 000 J",
              "feedback": "It drops by 30, not 80."
            },
            {
              "text": "126 000 J",
              "correct": true,
              "feedback": "1 × 4200 × 30."
            },
            {
              "text": "252 000 J",
              "feedback": "1 × 4200 × 30."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "calorimetry.p-case-mix-3",
          "question": "200 g at 80 °C is mixed with 300 g at 20 °C. The final temperature is",
          "options": [
            {
              "text": "32 °C",
              "feedback": "22 000 ÷ 500 = 44."
            },
            {
              "text": "44 °C",
              "correct": true,
              "feedback": "(200 × 80 + 300 × 20)/500."
            },
            {
              "text": "50 °C",
              "feedback": "The masses aren't equal."
            },
            {
              "text": "56 °C",
              "feedback": "There's more cold water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "calorimetry.p-case-mix-4",
          "question": "This method relies on the principle of",
          "options": [
            {
              "text": "Newton's law of cooling",
              "feedback": "That's about the rate of cooling."
            },
            {
              "text": "calorimetry: heat lost = heat gained",
              "correct": true,
              "feedback": "Energy is conserved."
            },
            {
              "text": "thermal expansion",
              "feedback": "It's about heat exchange."
            },
            {
              "text": "conservation of momentum",
              "feedback": "It's about heat."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
