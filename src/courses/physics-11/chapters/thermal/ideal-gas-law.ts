import type { Topic } from "../../schema";
import { ar } from "../shared";

export const idealGasLaw: Topic = {
  id: "ideal-gas-law",
  title: "Ideal-gas equation and absolute temperature",
  summary: "Cool a gas and its pressure falls in a straight line, pointing at one temperature where it would reach zero: −273.15 °C.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You pump your bicycle tyres in the cool morning, then leave the bike in the hot afternoon sun."],
      question: {
        kind: "mcq",
        id: "ideal-gas-law.tyre",
        question: "What happens to the air pressure inside?",
        options: [
          {
            text: "It rises",
            correct: true,
            feedback: "Yes. The volume hardly changes, so a higher temperature means higher pressure: $P \\propto T$ at constant volume.",
          },
          { text: "It falls: hot air is lighter", feedback: "Hot air in the open rises because it expands. Trapped in a tyre, it can't expand much, so its pressure goes up." },
          { text: "No change: the tyre is sealed", feedback: "Sealed means the amount of air is fixed. Its pressure still depends on temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For a fixed amount of gas at constant temperature, $PV$ = constant (**Boyle's law**). At constant pressure, $V/T$ = constant (**Charles' law**).",
        "Combine them and $PV/T$ is constant. Using the number of moles, every low-density gas obeys the same equation.",
      ],
    },
    {
      type: "name-it",
      term: "Ideal-gas equation",
      statement:
        "$\\mu$ is the number of moles and $R = 8.31$ J mol⁻¹ K⁻¹ is the universal gas constant. $T$ must be the **absolute** (kelvin) temperature: $T = t_C + 273.15$.",
      formula: "PV = \\mu R T",
    },
    {
      type: "trap",
      messages: ["A gas at constant pressure is heated from 20 °C to 40 °C."],
      question: {
        kind: "mcq",
        id: "ideal-gas-law.double-celsius",
        question: "What happens to its volume?",
        options: [
          { text: "It rises by about 7%", correct: true, feedback: "Yes. Use kelvin: $V_2/V_1 = 313/293 \\approx 1.07$." },
          { text: "It doubles, since the temperature doubled", feedback: "The Celsius number doubled, but the absolute temperature went from 293 K to 313 K." },
          { text: "It halves", feedback: "Heating at constant pressure makes a gas expand: $V \\propto T$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Hold a gas at constant volume and plot its pressure against Celsius temperature: a straight line. Extend it down and it reaches $P = 0$ at −273.15 °C, whichever gas you use.",
        "That is **absolute zero**, the zero of the Kelvin scale. A kelvin is the same size as a Celsius degree.",
      ],
    },
    {
      type: "predict",
      messages: ["A gas at 27 °C is heated to 127 °C at constant pressure."],
      question: {
        kind: "mcq",
        id: "ideal-gas-law.expand",
        question: "By what factor does its volume change?",
        options: [
          { text: "4/3", correct: true, feedback: "Yes. $400\\text{ K}/300\\text{ K} = 4/3$." },
          { text: "127/27", feedback: "Convert to kelvin first: 300 K and 400 K." },
          { text: "3/4", feedback: "Heating at constant pressure increases the volume." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the volume of 1 mole of an ideal gas at STP (0 °C and $1.013 \\times 10^5$ Pa).",
      steps: [
        "Use kelvin: $T = 273$ K.",
        "$V = \\frac{\\mu RT}{P} = \\frac{1 \\times 8.31 \\times 273}{1.013 \\times 10^5}$.",
        "$V \\approx 0.0224$ m³.",
      ],
      answer: "22.4 litres, for any ideal gas.",
    },
    {
      type: "explain-it",
      id: "ideal-gas-law.explain-zero",
      prompt: "How does a constant-volume gas thermometer point to an absolute zero of temperature?",
      modelAnswer:
        "At constant volume, the pressure of a low-density gas changes linearly with temperature. Plotting pressure against Celsius temperature and extending the straight line to zero pressure gives −273.15 °C for every gas. Since a pressure can't be negative, this is the lowest possible temperature, absolute zero, which is taken as 0 K on the Kelvin scale.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ideal-gas-law.exam-r",
          question: "Write the value and SI unit of the universal gas constant.",
          modelAnswer: "$R = 8.31$ J mol⁻¹ K⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ideal-gas-law.exam-ar-kelvin",
          question:
            "**Assertion (A):** In gas law calculations, temperatures must be in kelvin.\n**Reason (R):** Volume and pressure of an ideal gas are proportional to absolute temperature, not to Celsius temperature.",
          options: ar(0, [
            "Correct. $V \\propto T$ only when $T$ is measured from absolute zero.",
            "R is why kelvin is required, so it does explain A.",
            "R is true: $PV = \\mu RT$ with $T$ in kelvin.",
            "A is true: using °C gives wrong ratios.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ideal-gas-law.exam-cylinder",
          question: "A 10 L cylinder holds oxygen at 27 °C and $2.0 \\times 10^6$ Pa. How many moles does it contain?",
          modelAnswer:
            "$\\mu = PV/RT$ $= (2.0 \\times 10^6 \\times 10 \\times 10^{-3})/(8.31 \\times 300)$ $\\approx 8.0$ mol.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ideal-gas-law.exam-bubble",
          question: "An air bubble's volume doubles as it rises from the bottom of a lake to the surface, at the same temperature. If the surface pressure is 1 atm, the pressure at the bottom is:",
          options: [
            { text: "2 atm", correct: true, feedback: "Yes. Boyle: $P_1V_1 = P_2V_2$; doubling $V$ means the pressure halved on the way up." },
            { text: "0.5 atm", feedback: "The bubble grows as it rises, so the pressure below must be higher." },
            { text: "4 atm", feedback: "$PV$ is constant: double the volume means half the pressure, so it started at 2 atm." },
            { text: "1 atm", feedback: "Then the volume wouldn't change." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Boyle's law", meaning: "At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume." },
        { term: "Charles' law", meaning: "At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature." },
        { term: "Absolute zero", meaning: "The lowest possible temperature, 0 K = −273.15 °C, at which the pressure of an ideal gas would become zero." },
      ],
      formulas: [
        { tex: "PV = \\mu RT", note: "$R = 8.31$ J mol⁻¹ K⁻¹; $T$ in kelvin.", units: "$R = 8.31$ J mol⁻¹ K⁻¹" },
        { tex: "T = t_C + 273.15", note: "Kelvin from Celsius.", units: "K" },
      ],
      points: [
        "Boyle: $PV$ constant at fixed $T$. Charles: $V/T$ constant at fixed $P$.",
        "Absolute zero: −273.15 °C, where an ideal gas's pressure would reach zero.",
        "Constant-volume gas thermometers agree whatever the gas.",
      ],
      mistakes: [
        "Don't use °C in $PV = \\mu RT$.",
        "Don't think doubling the Celsius temperature doubles the volume.",
      ],
      examTips: [
        "Always convert °C to K in gas laws.",
        "Ratio problems: $P_1V_1/T_1 = P_2V_2/T_2$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ideal-gas-law.p-gas-laws",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Boyle's law and Charles' law, and show how they combine into the ideal gas equation.",
      "modelAnswer": "Boyle's law: at constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume, $PV$ = constant.\nCharles' law: at constant pressure, the volume of a fixed mass of gas is proportional to its absolute temperature, $V/T$ = constant.\nCombining them gives $PV/T$ = constant, which for $\\mu$ moles of gas is written $PV = \\mu RT$, with $R = 8.31$ J mol⁻¹ K⁻¹."
    },
    {
      "id": "ideal-gas-law.p-tyre",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A tyre is at a pressure of $2.0 \\times 10^5$ Pa at 27 °C. After a long drive the air inside reaches 47 °C. Assuming the volume does not change, find the new pressure. Why should tyre pressure be checked when the tyres are cold?",
      "modelAnswer": "At constant volume, $P/T$ stays constant, with temperatures in kelvin: 300 K and 320 K.\nSo the new pressure is $P_2 = 2.0 \\times 10^5 \\times 320/300 \\approx 2.13 \\times 10^5$ Pa.\nA warm tyre reads high, so checking it cold gives the correct value and avoids under-filling."
    },
  ],
  // practice-bank:end
};
