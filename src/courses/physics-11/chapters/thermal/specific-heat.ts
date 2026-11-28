import type { Topic } from "../../schema";
import { ar } from "../shared";

export const specificHeat: Topic = {
  id: "specific-heat",
  title: "Specific heat capacity",
  summary: "At the beach the sand burns your feet at noon while the sea stays cool. Water is hard to heat.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["On a sunny afternoon in Chennai, the sand on Marina Beach is too hot to walk on, but the sea water is pleasantly cool."],
      question: {
        kind: "mcq",
        id: "specific-heat.beach",
        question: "Why, when both get the same sunshine?",
        options: [
          {
            text: "Water needs much more heat to warm up by each degree than sand does",
            correct: true,
            feedback: "Yes. Water has a very high specific heat capacity, so the same energy raises its temperature far less.",
          },
          { text: "The sun shines less on the sea", feedback: "Sea and beach get the same sunshine. They respond to it differently." },
          { text: "Water reflects all the sunlight", feedback: "Water absorbs most of the light that reaches it. It just warms up slowly." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Heat a pan of water by 20 °C, then by 40 °C: the second takes twice as long. Heat twice as much water by 20 °C: also twice as long. Heat the same mass of mustard oil by 20 °C: less time.",
        "So the heat needed depends on the mass, the temperature rise, and the substance.",
      ],
    },
    {
      type: "name-it",
      term: "Specific heat capacity",
      statement:
        "The heat needed to raise the temperature of unit mass of a substance by one degree. SI unit J kg⁻¹ K⁻¹. Water: 4186; edible oil ≈ 1965; aluminium 900; iron 450; copper 386. Per mole instead of per kg, it's the **molar specific heat capacity** $C$ (J mol⁻¹ K⁻¹).",
      formula: "s = \\frac{1}{m}\\frac{\\Delta Q}{\\Delta T} \;\\Rightarrow\; \\Delta Q = m s\\,\\Delta T",
    },
    {
      type: "predict",
      messages: ["You heat 2.0 kg of water from 20 °C to 70 °C."],
      question: {
        kind: "mcq",
        id: "specific-heat.water",
        question: "How much heat does it need?",
        options: [
          { text: "About $4.2 \\times 10^5$ J", correct: true, feedback: "Yes. $Q = 2.0 \\times 4186 \\times 50 \\approx 4.2 \\times 10^5$ J." },
          { text: "About $8.4 \\times 10^3$ J", feedback: "Don't forget the temperature rise: 50 K." },
          { text: "About $5.9 \\times 10^5$ J", feedback: "Use the rise (70 − 20 = 50 K), not the final temperature." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Equal masses of water and edible oil get the same amount of heat."],
      question: {
        kind: "mcq",
        id: "specific-heat.oil",
        question: "Which warms up more?",
        options: [
          { text: "The oil, by about twice as much", correct: true, feedback: "Yes. $\\Delta T = Q/(ms)$: oil's $s$ is about half of water's, so its rise is about double." },
          { text: "The water, because it conducts heat better", feedback: "Conduction affects how quickly heat spreads, not how much the temperature rises for a given heat." },
          { text: "Both the same: equal heat, equal mass", feedback: "The substance matters: $\\Delta T = Q/(ms)$." },
        ],
      },
      after: ["Water's high specific heat makes it a good coolant in car radiators and a good store of heat in hot-water bottles. For gases, it matters whether you heat at constant pressure or constant volume ($C_p$ or $C_v$): more on that in Thermodynamics."],
    },
    {
      type: "worked",
      problem: "A 1500 W electric kettle heats 1.0 kg of water from 25 °C to 100 °C. How long does it take, ignoring heat losses?",
      steps: [
        "Heat needed: $Q = ms\\Delta T = 1.0 \\times 4186 \\times 75$ $\\approx 3.14 \\times 10^5$ J.",
        "The kettle supplies 1500 J every second.",
        "$t = \\frac{3.14 \\times 10^5}{1500}$ $\\approx 209$ s.",
      ],
      answer: "About 3.5 minutes.",
    },
    {
      type: "explain-it",
      id: "specific-heat.explain-breeze",
      prompt: "Use specific heat capacity to explain why coastal areas have milder climates than deserts.",
      modelAnswer:
        "Water has a much higher specific heat capacity than sand or rock, so the sea warms up slowly by day and cools slowly by night. Being next to this large, slowly changing body of water keeps coastal air from getting very hot or very cold. In a desert, the ground has a low specific heat, so it heats up quickly in the day and cools quickly at night, giving extreme temperatures.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "specific-heat.exam-unit",
          question: "Write the SI unit of specific heat capacity and of molar specific heat capacity.",
          modelAnswer: "J kg⁻¹ K⁻¹; J mol⁻¹ K⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "specific-heat.exam-ar-radiator",
          question:
            "**Assertion (A):** Water is used as the coolant in car radiators.\n**Reason (R):** Water has a high specific heat capacity.",
          options: ar(0, [
            "Correct. It can carry away a lot of heat for a small rise in its own temperature.",
            "R is the reason water is chosen, so it does explain A.",
            "R is true: about 4186 J kg⁻¹ K⁻¹.",
            "A is true: radiators circulate water.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "specific-heat.exam-kettle",
          question: "A 1.5 kW electric kettle heats 1.0 kg of water from 25 °C to 100 °C. Ignoring heat losses, how long does it take?",
          modelAnswer:
            "$Q = 1.0 \\times 4186 \\times 75$ $\\approx 3.14 \\times 10^5$ J.\n$t = Q/P$ $= 3.14 \\times 10^5/1500$ $\\approx 209$ s, about 3.5 minutes.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "specific-heat.exam-drill",
          question: "A 5.0 kW drill bores into a 4.0 kg aluminium block for 2.0 minutes. If 60% of its energy heats the block, by how much does the block's temperature rise? ($s_{Al} = 900$ J kg⁻¹ K⁻¹)",
          options: [
            { text: "100 °C", correct: true, feedback: "Yes. $Q = 0.60 \\times 5000 \\times 120 = 3.6 \\times 10^5$ J; $\\Delta T = Q/(ms) = 3.6 \\times 10^5/3600$." },
            { text: "167 °C", feedback: "Only 60% of the energy heats the block." },
            { text: "1.7 °C", feedback: "Convert 2.0 minutes to 120 s." },
            { text: "400 °C", feedback: "Divide by $ms = 4.0 \\times 900 = 3600$ J K⁻¹." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Specific heat capacity", meaning: "Heat needed per unit mass per kelvin; J kg⁻¹ K⁻¹." },
        { term: "Molar specific heat", meaning: "Heat needed per mole per kelvin; J mol⁻¹ K⁻¹." },
      ],
      formulas: [
        { tex: "\\Delta Q = ms\\,\\Delta T", note: "Heat for a temperature change.", units: "$s$: J kg⁻¹ K⁻¹" },
      ],
      points: [
        "Water: 4186 J kg⁻¹ K⁻¹ (very high); iron 450; copper 386; aluminium 900.",
        "High $s$ of water: coolant, hot-water bags, mild coastal climates, sea breeze.",
        "Gases have $C_p$ and $C_v$.",
      ],
      mistakes: [
        "Don't mix grams with J kg⁻¹ K⁻¹.",
      ],
      examTips: [
        "Use the temperature change, not the final temperature.",
        "Power × time = heat when no heat is lost.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "specific-heat.p-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define specific heat capacity and give its SI unit. Why does water's large specific heat make it a good coolant?",
      "modelAnswer": "Specific heat capacity is the heat needed to raise the temperature of 1 kg of a substance by 1 K; its SI unit is J kg⁻¹ K⁻¹.\nWater has a very large specific heat (about 4200 J kg⁻¹ K⁻¹), so it absorbs a lot of heat with only a small rise in temperature, which makes it a good coolant in car radiators."
    },
    {
      "id": "specific-heat.p-ar-coolant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Water is used as a coolant in car radiators.\n**Reason (R):** Water has a low specific heat capacity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: water's is very high."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but water's specific heat is high, which is why it's a good coolant."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
